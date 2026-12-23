<script setup lang="ts">
import {
  WORK_CATEGORIES,
  getStartYear,
  getWorkCategoryMeta,
  type WorkCategory
} from '~/utils/site'

useSeoMeta({
  title: 'Work — Agnes Kao.',
  description: '網頁設計、前端開發與個人專案的累積軌跡。'
})

const selectedCategory = ref<WorkCategory>('all')
const sortDirection = ref<'desc' | 'asc'>('desc')

const { data: allWorks } = await useAsyncData('work-list', () =>
  queryCollection('work').order('order', 'ASC').all()
)

const filteredFeatured = computed(() => {
  const list = (allWorks.value ?? []).filter(item => item.workFeatured)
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
})

const timelineItems = computed(() => {
  const list = (allWorks.value ?? []).filter(item => !item.workFeatured)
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
})

function selectCategory(category: WorkCategory): void {
  selectedCategory.value = category
}

function toggleSortDirection(): void {
  sortDirection.value = sortDirection.value === 'desc' ? 'asc' : 'desc'
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-6 pb-20 pt-14 md:px-10 md:pt-20">
    <!-- Page Heading with subtle geometric background accents -->
    <header class="relative pb-10">
      <div
        class="pointer-events-none absolute -top-8 left-0 right-0 h-44 overflow-hidden"
        aria-hidden="true"
      >
        <!-- Subtle architectural grid / crosshairs -->
        <svg
          class="absolute left-[38%] top-2 h-24 w-24 text-navy/10"
          viewBox="0 0 96 96"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
        >
          <path d="M24 0v96M48 0v96M72 0v96M0 24h96M0 48h96M0 72h96" />
        </svg>

        <!-- Tiny pastel geometric dots & shapes -->
        <span class="absolute left-[1%] top-6 h-1.5 w-1.5 rounded-full bg-explorer-blue" />
        <span class="absolute left-[32%] top-2 h-2.5 w-2.5 rotate-45 bg-soft-yellow" />
        <span class="absolute left-[46%] bottom-8 h-2 w-2 rounded-full bg-[#a8cdb7]" />
        <svg
          class="absolute left-[40%] bottom-4 h-7 w-7 text-explorer-blue"
          viewBox="0 0 28 28"
          fill="currentColor"
        >
          <path d="M2 24 22 4v20H2Z" opacity="0.85" />
          <path d="M6 20 18 8v12H6Z" fill="#fbedca" opacity="0.9" />
        </svg>
        <span class="hidden md:block absolute right-12 top-6 h-16 w-16 rounded-2xl border border-line/70 bg-white/40" />
        <span class="hidden md:block absolute right-6 top-16 h-8 w-8 rounded-full bg-soft-purple/60" />
        <span class="hidden md:block absolute right-28 top-12 h-3 w-3 rounded-sm bg-soft-green" />
      </div>

      <div class="relative z-10">
        <h1 class="text-4xl font-bold tracking-tight text-navy md:text-5xl">
          Work
        </h1>
        <p class="mt-3 text-base text-navy-muted">
          網站設計、前端開發與個人專案的累積軌跡。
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
          :class="selectedCategory === option.value
            ? option.badgeClass
            : 'border-line bg-white text-navy-muted hover:border-navy/30 hover:text-navy'"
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
        <span aria-hidden="true">{{ sortDirection === 'desc' ? '↓' : '↑' }}</span>
      </button>
    </div>

    <!-- Featured Works (2x3) -->
    <section v-if="filteredFeatured.length > 0">
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <WorkCard
          v-for="item in filteredFeatured"
          :key="item.slug"
          :item="item"
        />
      </div>
    </section>
    <section
      v-else
      class="rounded-2xl border border-dashed border-line bg-white/60 px-6 py-12 text-center"
    >
      <p class="text-sm text-navy-muted">
        此分類目前尚未收錄精選專案。
      </p>
    </section>

    <!-- Timeline (workFeatured: false) -->
    <section v-if="timelineItems.length > 0" class="mt-16">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
        <h2 class="text-lg font-bold text-navy">
          更多經歷與作品
          <span class="ml-1.5 text-sm font-normal text-navy-muted">Timeline</span>
        </h2>
      </div>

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
