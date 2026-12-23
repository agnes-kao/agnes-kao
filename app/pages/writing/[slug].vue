<script setup lang="ts">
import { getWritingCategoryClass } from '~/utils/site'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))

const { data: post } = await useAsyncData(
  () => `writing-detail-${slug.value}`,
  () => queryCollection('writing').where('slug', '=', slug.value).first()
)

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: '找不到此文章'
  })
}

const badgeClass = computed(() =>
  getWritingCategoryClass(post.value?.category ?? '')
)

const tocLinks = computed(() => post.value?.body?.toc?.links ?? [])

useSeoMeta({
  title: () => `${post.value?.title ?? 'Writing'} — Agnes Kao.`,
  description: () => post.value?.summary ?? ''
})
</script>

<template>
  <article v-if="post" class="mx-auto max-w-5xl px-6 pb-20 pt-10 md:px-10 md:pt-14">
    <NuxtLink
      to="/writing"
      class="inline-flex items-center gap-1.5 text-sm text-navy-muted transition-colors hover:text-navy"
    >
      <span aria-hidden="true">&larr;</span>
      <span>返回文章列表</span>
    </NuxtLink>

    <!-- No hero banner on article detail per design spec -->
    <header class="mt-6 max-w-[720px]">
      <div class="flex flex-wrap items-center gap-3">
        <span
          class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
          :class="badgeClass"
        >
          {{ post.category }}
        </span>
        <span class="text-xs text-navy-muted">{{ post.date }}</span>
        <span v-if="post.readingTime" class="text-xs text-navy-muted">
          {{ post.readingTime }}
        </span>
      </div>

      <h1 class="mt-4 text-3xl font-bold leading-snug tracking-tight text-navy md:text-4xl">
        {{ post.title }}
      </h1>

      <p v-if="post.summary" class="mt-4 text-base leading-relaxed text-navy-muted">
        {{ post.summary }}
      </p>
    </header>

    <div class="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start">
      <div class="min-w-0 flex-1 max-w-[720px]">
        <!-- Mobile collapsible TOC (shown inside ArticleToc when >= 3 headings) -->
        <div class="lg:hidden">
          <ArticleToc :links="tocLinks" />
        </div>

        <div class="editorial-prose">
          <ContentRenderer :value="post" />
        </div>

        <div
          v-if="post.tags.length > 0"
          class="mt-10 flex flex-wrap gap-2 border-t border-line pt-6"
        >
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="rounded-full bg-white px-3 py-1 text-xs text-navy-muted border border-line"
          >
            #{{ tag }}
          </span>
        </div>
      </div>

      <!-- Desktop sticky TOC (shown inside ArticleToc when >= 3 headings) -->
      <ArticleToc :links="tocLinks" />
    </div>
  </article>
</template>
