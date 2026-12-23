<script setup lang="ts">
import { getWorkCategoryMeta, getWritingCategoryClass } from '~/utils/site'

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

const coverBgClass = computed(() => {
  let className = 'bg-soft-yellow'

  if (project.value?.category === 'web-design') {
    className = 'bg-explorer-blue'
  } else if (project.value?.category === 'frontend') {
    className = 'bg-soft-green'
  }

  return className
})

useSeoMeta({
  title: () => `${project.value?.title ?? 'Work'} — Agnes Kao.`,
  description: () => project.value?.summary ?? ''
})
</script>

<template>
  <article v-if="project" class="mx-auto max-w-5xl px-6 pb-20 pt-10 md:px-10 md:pt-14">
    <NuxtLink
      to="/work"
      class="inline-flex items-center gap-1.5 text-sm text-navy-muted transition-colors hover:text-navy"
    >
      <span aria-hidden="true">&larr;</span>
      <span>返回作品列表 Work</span>
    </NuxtLink>

    <header class="relative mt-6">
      <div class="pointer-events-none absolute right-2 top-0 hidden h-16 w-20 md:block" aria-hidden="true">
        <span class="absolute right-0 top-0 h-10 w-10 rounded-xl border border-line bg-white/60" />
        <span class="absolute bottom-0 left-2 h-6 w-6 rounded-full bg-explorer-blue" />
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <span
          class="inline-flex items-center rounded-full px-3 py-0.5 text-xs font-medium"
          :class="categoryMeta.badgeClass"
        >
          {{ categoryMeta.label }}
        </span>
      </div>

      <h1 class="mt-4 text-3xl font-bold tracking-tight text-navy md:text-4xl">
        {{ project.title }}
      </h1>

      <p v-if="project.summary" class="mt-4 max-w-2xl text-base leading-relaxed text-navy-muted">
        {{ project.summary }}
      </p>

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
          <span>Live Demo</span>
          <span aria-hidden="true">↗</span>
        </a>
        <a
          v-if="project.repoUrl"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white px-5 py-2 text-xs font-medium text-navy transition-colors hover:border-navy"
        >
          <span>GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <!-- Metadata Grid (matching work_detail.jpeg) -->
      <dl class="mt-8 grid gap-6 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt class="text-xs font-medium text-navy-muted">年份</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">{{ project.year }}</dd>
        </div>
        <div>
          <dt class="text-xs font-medium text-navy-muted">角色</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">
            {{ project.role.join(' / ') }}
          </dd>
        </div>
        <div>
          <dt class="text-xs font-medium text-navy-muted">技術棧</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">
            {{ project.tags.slice(0, 4).join(' · ') }}
          </dd>
        </div>
        <div>
          <dt class="text-xs font-medium text-navy-muted">狀態</dt>
          <dd class="mt-1 text-sm font-semibold text-navy">{{ project.status }}</dd>
        </div>
      </dl>
    </header>

    <!-- Cover -->
    <div
      class="mt-10 overflow-hidden rounded-2xl border border-line"
      :class="project.cover ? 'bg-white' : `${coverBgClass} flex aspect-[16/8] items-center justify-center`"
    >
      <img
        v-if="project.cover"
        :src="project.cover"
        :alt="project.title"
        class="w-full object-cover"
      >
      <div v-else class="relative flex h-24 w-24 items-center justify-center" aria-hidden="true">
        <span class="absolute -left-4 top-2 h-14 w-14 rounded-full bg-white/80" />
        <span class="relative h-16 w-16 rounded-2xl border border-navy/15 bg-white/95" />
        <span class="absolute -bottom-2 -right-3 h-7 w-7 rounded-md bg-navy/15" />
      </div>
    </div>

    <!-- Full Tag List -->
    <div v-if="project.tags.length > 0" class="mt-6 flex flex-wrap gap-2">
      <span
        v-for="tag in project.tags"
        :key="tag"
        class="rounded-full border border-line bg-white px-3 py-1 text-xs text-navy-muted"
      >
        {{ tag }}
      </span>
    </div>

    <!-- Case Study Body -->
    <div class="editorial-prose mt-10 max-w-[760px]">
      <ContentRenderer :value="project" />
    </div>

    <!-- Related Writing (horizontal white card rows matching work_detail.jpeg) -->
    <section
      v-if="relatedPosts.length > 0"
      class="mt-16 border-t border-line pt-10"
    >
      <h2 class="mb-5 text-lg font-bold text-navy">
        相關文章
        <span class="ml-1.5 text-sm font-normal text-navy-muted">Related Writing</span>
      </h2>
      <div class="space-y-3">
        <template v-for="post in relatedPosts" :key="post.slug">
          <a
            v-if="post.externalUrl"
            :href="post.externalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white px-6 py-5 transition-all hover:border-navy/25 sm:flex-row sm:items-center"
          >
            <div>
              <h3 class="text-sm font-semibold text-navy group-hover:underline group-hover:decoration-line group-hover:underline-offset-4">
                {{ post.title }}
              </h3>
              <div class="mt-2 flex flex-wrap items-center gap-2.5">
                <span
                  class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                  :class="getWritingCategoryClass(post.category)"
                >
                  {{ post.category }}
                </span>
                <span class="text-xs text-navy-muted">{{ post.date.replace(/-/g, '.') }}</span>
                <span class="text-xs text-navy-muted">外部文章</span>
              </div>
            </div>
            <span class="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy">
              <span>前往閱讀</span>
              <span aria-hidden="true">↗</span>
            </span>
          </a>

          <NuxtLink
            v-else
            :to="`/writing/${post.slug}`"
            class="group flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white px-6 py-5 transition-all hover:border-navy/25 sm:flex-row sm:items-center"
          >
            <div>
              <h3 class="text-sm font-semibold text-navy group-hover:underline group-hover:decoration-line group-hover:underline-offset-4">
                {{ post.title }}
              </h3>
              <div class="mt-2 flex flex-wrap items-center gap-2.5">
                <span
                  class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                  :class="getWritingCategoryClass(post.category)"
                >
                  {{ post.category }}
                </span>
                <span class="text-xs text-navy-muted">{{ post.date.replace(/-/g, '.') }}</span>
              </div>
            </div>
            <span class="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy">
              <span>閱讀文章</span>
              <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">&rarr;</span>
            </span>
          </NuxtLink>
        </template>
      </div>
    </section>
  </article>
</template>
