<script setup lang="ts">
import { getWorkCategoryMeta } from '~/utils/site'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))

const { data: project } = await useAsyncData(
  () => `work-detail-${slug.value}`,
  () => queryCollection('work').where('slug', '=', slug.value).first()
)

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: '找不到此作品頁面'
  })
}

const { data: allWriting } = await useAsyncData(
  () => `work-related-writing-${slug.value}`,
  () => queryCollection('writing').order('date', 'DESC').all()
)

const relatedPosts = computed(() => {
  const relatedSlugs = project.value?.relatedWriting ?? []
  const list = allWriting.value ?? []
  let matched: typeof list = []

  if (relatedSlugs.length > 0) {
    matched = list.filter(post => relatedSlugs.includes(post.slug))
  }

  return matched
})

const categoryMeta = computed(() =>
  getWorkCategoryMeta(project.value?.category ?? 'all')
)

useSeoMeta({
  title: () => `${project.value?.title ?? 'Work'} — Agnes Kao.`,
  description: () => project.value?.summary ?? ''
})
</script>

<template>
  <article v-if="project" class="mx-auto max-w-4xl px-6 pb-20 pt-10 md:px-10 md:pt-14">
    <NuxtLink
      to="/work"
      class="inline-flex items-center gap-1.5 text-sm text-navy-muted transition-colors hover:text-navy"
    >
      <span aria-hidden="true">&larr;</span>
      <span>返回作品列表</span>
    </NuxtLink>

    <header class="mt-6">
      <div class="flex flex-wrap items-center gap-2.5">
        <span
          class="inline-flex items-center rounded-full px-3 py-0.5 text-xs font-medium"
          :class="categoryMeta.badgeClass"
        >
          {{ categoryMeta.shortLabel }}
        </span>
        <span v-if="project.status" class="text-xs text-navy-muted">
          {{ project.status }}
        </span>
      </div>

      <h1 class="mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl">
        {{ project.title }}
      </h1>

      <p v-if="project.summary" class="mt-4 max-w-2xl text-base leading-relaxed text-navy-muted">
        {{ project.summary }}
      </p>

      <!-- Metadata Grid -->
      <dl class="mt-8 grid gap-6 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt class="text-xs font-medium text-navy-muted">年份</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">{{ project.year }}</dd>
        </div>
        <div>
          <dt class="text-xs font-medium text-navy-muted">角色</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">
            {{ project.role.join('、') }}
          </dd>
        </div>
        <div>
          <dt class="text-xs font-medium text-navy-muted">所屬</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">{{ project.company }}</dd>
        </div>
        <div>
          <dt class="text-xs font-medium text-navy-muted">狀態</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">{{ project.status }}</dd>
        </div>
      </dl>

      <div v-if="project.tags.length > 0" class="mt-5 flex flex-wrap gap-2">
        <span
          v-for="tag in project.tags"
          :key="tag"
          class="rounded-full border border-line bg-white px-3 py-1 text-xs text-navy-muted"
        >
          {{ tag }}
        </span>
      </div>

      <div
        v-if="project.demoUrl || project.repoUrl"
        class="mt-6 flex flex-wrap items-center gap-3"
      >
        <a
          v-if="project.demoUrl"
          :href="project.demoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          <span>前往線上站點</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2 text-xs font-medium text-navy transition-colors hover:border-navy"
        >
          <span>GitHub Repo</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>

    <!-- Cover -->
    <div
      v-if="project.cover"
      class="mt-10 overflow-hidden rounded-2xl border border-line bg-white"
    >
      <img
        :src="project.cover"
        :alt="project.title"
        class="w-full object-cover"
      >
    </div>

    <!-- Case Study Body -->
    <div class="editorial-prose mt-10 max-w-[720px]">
      <ContentRenderer :value="project" />
    </div>

    <!-- Related Writing -->
    <section
      v-if="relatedPosts.length > 0"
      class="mt-16 border-t border-line pt-10"
    >
      <h2 class="mb-6 text-lg font-bold text-navy">
        相關文章
        <span class="ml-1.5 text-sm font-normal text-navy-muted">Related Writing</span>
      </h2>
      <div class="grid gap-6 md:grid-cols-2">
        <WritingCard
          v-for="post in relatedPosts"
          :key="post.slug"
          :item="post"
        />
      </div>
    </section>
  </article>
</template>
