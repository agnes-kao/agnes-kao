<script setup lang="ts">
import { WRITING_CATEGORIES, getWritingCategoryClass } from '~/utils/site'

useSeoMeta({
  title: 'Writing — Agnes Kao.',
  description: 'AI 協作、技術筆記、工具探索與個人隨筆。'
})

const selectedCategory = ref<string>('All')
const sortDirection = ref<'desc' | 'asc'>('desc')

const { data: allPosts } = await useAsyncData('writing-list', () =>
  queryCollection('writing').order('date', 'DESC').all()
)

const totalCount = computed(() => (allPosts.value ?? []).length)

const filteredPosts = computed(() => {
  const list = allPosts.value ?? []
  let result = list

  if (selectedCategory.value !== 'All') {
    result = list.filter(post => post.category === selectedCategory.value)
  }

  const sorted = [...result].sort((a, b) => {
    const compare = a.date.localeCompare(b.date)
    const order = sortDirection.value === 'desc' ? -compare : compare
    return order
  })

  return sorted
})

const hasFeaturedTopCard = computed(() => {
  const shouldUseFeatured = filteredPosts.value.length >= 4
  return shouldUseFeatured
})

const featuredPost = computed(() => {
  const list = filteredPosts.value
  const item = hasFeaturedTopCard.value ? list[0] : null
  return item
})

const groupedByYear = computed(() => {
  const list = hasFeaturedTopCard.value
    ? filteredPosts.value.slice(1)
    : filteredPosts.value
  const groups = new Map<string, typeof list>()

  for (const post of list) {
    const year = post.date.slice(0, 4) || '未分類'
    const existing = groups.get(year) ?? []
    existing.push(post)
    groups.set(year, existing)
  }

  return Array.from(groups.entries()).map(([year, posts]) => ({
    year,
    posts
  }))
})

function selectCategory(category: string): void {
  selectedCategory.value = category
}

function toggleSortDirection(): void {
  sortDirection.value = sortDirection.value === 'desc' ? 'asc' : 'desc'
}

function getCategoryLabel(category: string): string {
  let label = category

  if (category === 'All') {
    label = `All (${totalCount.value})`
  }

  return label
}
</script>

<template>
  <div class="mx-auto max-w-5xl px-6 pb-20 pt-14 md:px-10 md:pt-20">
    <header class="relative pb-10">
      <h1 class="text-4xl font-bold tracking-tight text-navy md:text-5xl">
        Writing
      </h1>
      <p class="mt-3 text-base text-navy-muted">
        技術筆記、AI 協作工作流與日常工具探索的思考紀錄。
      </p>
      <div class="pointer-events-none absolute right-2 top-0 hidden h-16 w-16 md:block" aria-hidden="true">
        <span class="absolute right-0 top-0 h-10 w-10 rounded-xl border border-line bg-white/60" />
        <span class="absolute bottom-0 left-0 h-5 w-5 rounded-full bg-soft-purple/80" />
      </div>
    </header>

    <!-- Category Filter & Sort -->
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="category in WRITING_CATEGORIES"
          :key="category"
          type="button"
          class="rounded-full border px-4 py-1.5 text-xs font-medium transition-colors md:text-sm"
          :class="selectedCategory === category
            ? (category === 'All' ? 'border-navy bg-navy text-white' : `border-transparent ${getWritingCategoryClass(category)}`)
            : 'border-line bg-white text-navy-muted hover:border-navy/30 hover:text-navy'"
          @click="selectCategory(category)"
        >
          {{ getCategoryLabel(category) }}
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

    <template v-if="filteredPosts.length > 0">
      <!-- Featured Top Card when >= 4 articles -->
      <section v-if="featuredPost" class="mb-12">
        <WritingCard :item="featuredPost" featured />
      </section>

      <!-- Year-grouped vertical list without pagination -->
      <section
        v-for="group in groupedByYear"
        :key="group.year"
        class="mb-12"
      >
        <h2 class="mb-4 text-sm font-bold tracking-wider text-navy">
          {{ group.year }}
        </h2>
        <div class="space-y-3">
          <WritingCard
            v-for="post in group.posts"
            :key="post.slug"
            :item="post"
            :row="hasFeaturedTopCard"
            :featured="!hasFeaturedTopCard"
          />
        </div>
      </section>
    </template>

    <section
      v-else
      class="rounded-2xl border border-dashed border-line bg-white/60 px-6 py-16 text-center"
    >
      <p class="text-sm text-navy-muted">
        此分類目前尚無文章。
      </p>
    </section>
  </div>
</template>
