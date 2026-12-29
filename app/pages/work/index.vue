<script setup lang="ts">
import {
  WORK_CATEGORIES,
  getStartYear,
  getWorkCategoryMeta,
  type WorkCategory,
  type WorkCategoryOption
} from '~/utils/site'
import { useParallaxScroll, useScrollReveal } from '~/composables/useScrollMotion'

useSeoMeta({
  title: 'Work — Agnes Kao.',
  description: '前端開發、網頁設計，以及實驗與協作專案的累積軌跡。'
})

const { refresh } = useScrollReveal()
const { getParallaxStyle } = useParallaxScroll(28)

const route = useRoute()
const router = useRouter()
const lastWorkCategory = useState<WorkCategory>('work-list-category', () => 'all')

function parseCategoryQuery(value: unknown): WorkCategory {
  let category: WorkCategory = 'all'
  if (typeof value === 'string' && WORK_CATEGORIES.some(option => option.value === value)) {
    category = value as WorkCategory
  }
  return category
}

const selectedCategory = ref<WorkCategory>(parseCategoryQuery(route.query.category))
const sortDirection = ref<'desc' | 'asc'>('desc')

watch(
  () => route.query.category,
  (value) => {
    const parsed = parseCategoryQuery(value)
    selectedCategory.value = parsed
    lastWorkCategory.value = parsed
  },
  { immediate: true }
)

const { data: allWorks } = await useAsyncData('work-list', () =>
  queryCollection('work').order('order', 'ASC').all()
)

function filterAndSortWorks(isFeatured: boolean) {
  const list = (allWorks.value ?? []).filter(item => item.workFeatured === isFeatured)
  let filtered = list

  if (selectedCategory.value !== 'all') {
    filtered = list.filter(item => item.category === selectedCategory.value)
  }

  const sorted = [...filtered].sort((a, b) => {
    const yearA = getStartYear(a.year)
    const yearB = getStartYear(b.year)
    let diff = a.order - b.order

    if (yearA !== yearB) {
      diff = sortDirection.value === 'desc' ? yearB - yearA : yearA - yearB
    }

    return diff
  })

  return sorted
}

const filteredFeatured = computed(() => filterAndSortWorks(true))
const timelineItems = computed(() => filterAndSortWorks(false))

const timelineSectionClass = computed(() => {
  const marginClass = filteredFeatured.value.length > 0 ? 'mt-16' : 'mt-2'
  return marginClass
})

const sortArrow = computed(() => {
  const arrow = sortDirection.value === 'desc' ? '↓' : '↑'
  return arrow
})

function getCategoryButtonClass(option: WorkCategoryOption): string {
  let className = 'border-line bg-white text-navy-muted hover:border-navy/30 hover:text-navy'

  if (selectedCategory.value === option.value) {
    className = option.badgeClass
  }

  return className
}

function selectCategory(category: WorkCategory): void {
  selectedCategory.value = category
  lastWorkCategory.value = category
  router.replace({
    query: category === 'all' ? {} : { category }
  })
}

function toggleSortDirection(): void {
  sortDirection.value = sortDirection.value === 'desc' ? 'asc' : 'desc'
}

watch([selectedCategory, sortDirection], () => {
  refresh()
})
</script>

<template>
  <div class="mx-auto max-w-6xl overflow-clip px-6 pb-20 pt-14 md:px-10 md:pt-20">
    <!-- Page Heading with exported SVG background matching work_list.jpeg -->
    <header class="relative pb-10">
      <img
        src="/images/decor/header-bg-work.svg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none absolute -top-8 left-0 h-44 w-full max-w-6xl select-none object-cover object-right md:object-left"
        :style="getParallaxStyle(0.18, 64)"
      >

      <div class="relative z-10">
        <h1 class="text-4xl font-bold tracking-tight text-navy md:text-5xl">
          Work
        </h1>
        <p class="mt-3 text-base text-navy-muted">
          前端開發、網頁設計，以及實驗與協作專案的累積軌跡。
        </p>
      </div>
    </header>

    <!-- Filters & Sort -->
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="option in WORK_CATEGORIES"
          :key="option.value"
          type="button"
          class="rounded-full border px-4 py-1.5 text-xs font-medium transition-all md:text-sm"
          :class="getCategoryButtonClass(option)"
          @click="selectCategory(option.value)"
        >
          {{ option.label }}
        </button>
      </div>

      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy/30"
        @click="toggleSortDirection"
      >
        <span>依時間排序</span>
        <span aria-hidden="true">{{ sortArrow }}</span>
      </button>
    </div>

    <!-- Featured Works (2x3) -->
    <section v-if="filteredFeatured.length > 0" data-reveal>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <WorkCard
          v-for="item in filteredFeatured"
          :key="item.slug"
          :item="item"
        />
      </div>
    </section>
    <section
      v-else-if="timelineItems.length === 0"
      data-reveal
      class="rounded-2xl border border-dashed border-line bg-white/60 px-6 py-12 text-center"
    >
      <p class="text-sm text-navy-muted">
        此分類目前尚未收錄精選作品。
      </p>
    </section>

    <!-- Timeline (workFeatured: false) -->
    <section
      v-if="timelineItems.length > 0"
      data-reveal
      :class="timelineSectionClass"
    >
      <SectionHeading title="更多經歷與作品" subtitle="Timeline" />

      <ul class="divide-y divide-line rounded-2xl border border-line bg-white">
        <li
          v-for="item in timelineItems"
          :key="item.slug"
          class="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <span class="w-24 shrink-0 text-xs font-medium text-navy-muted">
              {{ item.year }}
            </span>
            <div>
              <NuxtLink
                v-if="item.hasDetail"
                :to="`/work/${item.slug}`"
                class="text-sm font-semibold text-navy underline decoration-line underline-offset-4 transition-colors hover:decoration-navy"
              >
                {{ item.title }}
              </NuxtLink>
              <p v-else class="text-sm font-semibold text-navy">
                {{ item.title }}
              </p>
              <p v-if="item.summary" class="mt-1 text-xs leading-relaxed text-navy-muted">
                {{ item.summary }}
              </p>
            </div>
          </div>

          <span
            class="inline-flex w-fit shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
            :class="getWorkCategoryMeta(item.category).badgeClass"
          >
            {{ getWorkCategoryMeta(item.category).shortLabel }}
          </span>
        </li>
      </ul>
    </section>
  </div>
</template>
