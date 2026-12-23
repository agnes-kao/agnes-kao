<script setup lang="ts">
import { WRITING_CATEGORIES, getWritingCategoryClass } from '~/utils/site'

useSeoMeta({
  title: 'Writing — Agnes Kao.',
  description: 'AI 協作、技術筆記、工具探索與個人隨筆。'
})

const selectedCategory = ref<string>('All')

const { data: allPosts } = await useAsyncData('writing-list', () =>
  queryCollection('writing').order('date', 'DESC').all()
)

const filteredPosts = computed(() => {
  const list = allPosts.value ?? []
  let result = list

  if (selectedCategory.value !== 'All') {
    result = list.filter(post => post.category === selectedCategory.value)
  }

  return result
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
</script>

<template>
  <div class="mx-auto max-w-5xl px-6 pb-20 pt-14 md:px-10 md:pt-20">
    <header class="pb-10">
      <h1 class="text-4xl font-bold tracking-tight text-navy md:text-5xl">
        Writing
      </h1>
      <p class="mt-3 text-base text-navy-muted">
        關於 AI 協作、技術實作、工具探索與日常隨筆的記錄。
      </p>
    </header>

    <!-- Category Filter -->
    <div class="mb-8 flex flex-wrap items-center gap-2 border-b border-line pb-5">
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
        {{ category }}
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
        <h2 class="mb-5 text-sm font-bold tracking-wider text-navy-muted">
          {{ group.year }}
        </h2>
        <div
          class="grid gap-6"
          :class="hasFeaturedTopCard ? 'md:grid-cols-2' : 'grid-cols-1'"
        >
          <WritingCard
            v-for="post in group.posts"
            :key="post.slug"
            :item="post"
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
        目前尚無文章，未來新增的 Markdown 文章會自動依年份呈現於此。
      </p>
    </section>
  </div>
</template>
