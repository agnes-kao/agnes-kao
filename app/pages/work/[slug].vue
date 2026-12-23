<script setup lang="ts">
import { getWorkCategoryMeta, getWorkCoverBgClass } from '~/utils/site'

interface MinimarkSection {
  title: string
  accentClass: string
  barClass: string
  iconName: 'doc' | 'layers' | 'check' | 'link'
  nodes: unknown[]
}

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

const coverBgClass = computed(() =>
  getWorkCoverBgClass(project.value?.category ?? 'all')
)

const sectionThemes: Array<{
  accentClass: string
  barClass: string
  iconName: 'doc' | 'layers' | 'check' | 'link'
}> = [
  {
    accentClass: 'bg-explorer-blue/50 text-navy',
    barClass: 'bg-[#7aa7df]',
    iconName: 'doc'
  },
  {
    accentClass: 'bg-soft-green/60 text-navy',
    barClass: 'bg-[#78b895]',
    iconName: 'layers'
  },
  {
    accentClass: 'bg-soft-yellow/60 text-navy',
    barClass: 'bg-[#dfb663]',
    iconName: 'check'
  },
  {
    accentClass: 'bg-soft-purple/60 text-navy',
    barClass: 'bg-[#a993d2]',
    iconName: 'link'
  }
]

function extractNodeText(node: unknown): string {
  let text = ''

  if (typeof node === 'string') {
    text = node
  } else if (Array.isArray(node)) {
    const parts: string[] = []
    for (let index = 2; index < node.length; index += 1) {
      parts.push(extractNodeText(node[index]))
    }
    text = parts.join('')
  }

  return text.trim()
}

const contentSections = computed<MinimarkSection[]>(() => {
  const rawNodes = project.value?.body?.value
  const sections: MinimarkSection[] = []

  if (Array.isArray(rawNodes)) {
    let currentTitle = ''
    let currentNodes: unknown[] = []

    const pushCurrentSection = (): void => {
      if (currentTitle.length > 0 || currentNodes.length > 0) {
        const themeIndex = sections.length % sectionThemes.length
        const theme = sectionThemes[themeIndex] ?? sectionThemes[0]!
        sections.push({
          title: currentTitle,
          accentClass: theme.accentClass,
          barClass: theme.barClass,
          iconName: theme.iconName,
          nodes: currentNodes
        })
      }
    }

    for (const node of rawNodes) {
      const isHeading = Array.isArray(node) && node[0] === 'h2'
      const isDivider = Array.isArray(node) && node[0] === 'hr'

      if (isHeading) {
        pushCurrentSection()
        currentTitle = extractNodeText(node)
        currentNodes = []
      } else if (!isDivider) {
        currentNodes.push(node)
      }
    }

    pushCurrentSection()
  }

  return sections
})

function buildSectionDoc(nodes: unknown[]) {
  const baseBody = project.value?.body
  return {
    ...(project.value ?? {}),
    body: {
      ...(baseBody ?? { type: 'minimark' }),
      value: nodes
    }
  }
}

// 第二個區塊固定為架構／核心貢獻，內容最長，桌面版獨佔右側寬欄
const MAIN_SECTION_INDEX = 1

// 第四個區塊起屬於補充資訊，橫跨整列放在最下方，避免左欄疊得比右欄長太多
const FULL_SECTION_START_INDEX = 3

const hasMainSection = computed(() => contentSections.value.length > MAIN_SECTION_INDEX)

// 最後一列用 1fr 吸收右欄多出的高度，避免左欄短卡之間被撐開
const sectionGridRows = computed(() => {
  const splitCount = Math.min(contentSections.value.length, FULL_SECTION_START_INDEX)
  const sideCount = Math.max(splitCount - 1, 1)
  const rows = [...Array<string>(sideCount - 1).fill('auto'), '1fr'].join(' ')
  return rows
})

function getSectionLayoutClass(index: number): string {
  let layoutClass = 'section-side'

  if (index === MAIN_SECTION_INDEX) {
    layoutClass = 'section-main'
  } else if (index >= FULL_SECTION_START_INDEX) {
    layoutClass = 'section-full'
  }

  return layoutClass
}

const titleRef = ref<HTMLElement | null>(null)
const isSubHeaderVisible = ref(false)
let headingObserver: IntersectionObserver | null = null

onMounted(() => {
  const target = titleRef.value
  if (target && 'IntersectionObserver' in window) {
    headingObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          isSubHeaderVisible.value = !entry.isIntersecting
        }
      },
      {
        rootMargin: '-64px 0px 0px 0px',
        threshold: 0
      }
    )
    headingObserver.observe(target)
  }
})

onBeforeUnmount(() => {
  if (headingObserver) {
    headingObserver.disconnect()
    headingObserver = null
  }
})

useSeoMeta({
  title: () => `${project.value?.title ?? 'Work'} — Agnes Kao.`,
  description: () => project.value?.summary ?? ''
})
</script>

<template>
  <div v-if="project">
    <!-- Sticky Sub-header below SiteHeader when scrolling past H1 -->
    <div
      class="sticky top-16 z-30 border-b border-line/80 bg-ivory/95 backdrop-blur-sm transition-all duration-200"
      :class="isSubHeaderVisible
        ? 'pointer-events-auto translate-y-0 opacity-100'
        : 'pointer-events-none -translate-y-2 opacity-0'"
      :aria-hidden="!isSubHeaderVisible"
    >
      <div class="mx-auto flex h-12 max-w-6xl items-center gap-3 px-6 md:px-10">
        <NuxtLink
          to="/work"
          class="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-navy-muted transition-colors hover:text-navy md:text-sm"
          :tabindex="isSubHeaderVisible ? 0 : -1"
        >
          <span aria-hidden="true">&larr;</span>
          <span class="hidden sm:inline">返回作品列表 Work</span>
          <span class="sm:hidden">Work</span>
        </NuxtLink>
        <span class="h-4 w-px shrink-0 bg-line" aria-hidden="true" />
        <p class="truncate text-xs font-semibold text-navy md:text-sm">
          {{ project.title }}
        </p>
      </div>
    </div>

    <article class="relative mx-auto max-w-6xl px-6 pb-20 pt-2 md:px-10 md:pt-4">
      <NuxtLink
        to="/work"
        class="inline-flex items-center gap-1.5 text-sm text-navy-muted transition-colors hover:text-navy"
      >
        <span aria-hidden="true">&larr;</span>
        <span>返回作品列表 Work</span>
      </NuxtLink>

      <!-- Header with subtle geometric accents matching work_detail.jpeg -->
      <header class="relative mt-6">
        <div class="pointer-events-none absolute -top-4 right-0 hidden h-28 w-44 md:block" aria-hidden="true">
          <span class="absolute right-8 top-0 h-14 w-14 rounded-lg border border-line/70" />
          <span class="absolute right-12 top-4 h-px w-20 bg-line/80" />
          <span class="absolute bottom-6 left-6 h-2.5 w-2.5 rounded-full bg-[#a8cdb7]" />
          <span class="absolute right-24 top-2 h-2 w-2 rounded-full bg-soft-yellow" />
          <span class="absolute bottom-2 right-16 h-6 w-6 rotate-12 rounded-md bg-explorer-blue/80" />
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <span
            class="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
            :class="categoryMeta.badgeClass"
          >
            {{ categoryMeta.label }}
          </span>
        </div>

        <h1
          ref="titleRef"
          class="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-navy md:text-4xl"
        >
          {{ project.title }}
        </h1>

      <p v-if="project.summary" class="mt-3 max-w-2xl text-sm leading-relaxed text-navy-muted md:text-base">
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

      <!-- Metadata Grid Card (4 columns with subtle vertical dividers) -->
      <dl class="mt-8 grid divide-y divide-line/80 rounded-2xl border border-line bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        <div class="px-6 py-5">
          <dt class="text-xs font-medium text-navy-muted">年份</dt>
          <dd class="mt-1.5 text-sm font-semibold text-navy">{{ project.year }}</dd>
        </div>
        <div class="px-6 py-5 sm:border-l sm:border-line/80 lg:border-l-0">
          <dt class="text-xs font-medium text-navy-muted">角色</dt>
          <dd class="mt-1.5 text-sm font-semibold text-navy">
            {{ project.role.join(' / ') }}
          </dd>
        </div>
        <div class="px-6 py-5 sm:border-t sm:border-line/80 lg:border-t-0">
          <dt class="text-xs font-medium text-navy-muted">技術棧</dt>
          <dd class="mt-1.5 text-sm font-semibold text-navy">
            {{ project.tags.slice(0, 4).join(' · ') }}
          </dd>
        </div>
        <div class="px-6 py-5 sm:border-l sm:border-t sm:border-line/80 lg:border-l-0 lg:border-t-0">
          <dt class="text-xs font-medium text-navy-muted">狀態</dt>
          <dd class="mt-1.5 text-sm font-semibold text-navy">{{ project.status }}</dd>
        </div>
      </dl>
    </header>

    <!-- Full-width Cover Showcase Frame -->
    <div
      class="mt-8 overflow-hidden rounded-2xl border border-line bg-white p-2.5 md:p-3"
    >
      <div
        class="overflow-hidden rounded-xl border border-line/60"
        :class="project.cover ? 'bg-ivory' : `${coverBgClass} flex aspect-[16/8] items-center justify-center`"
      >
        <img
          v-if="project.cover"
          :src="project.cover"
          :alt="project.title"
          class="w-full object-cover"
        >
        <div v-else class="relative flex h-24 w-24 items-center justify-center" aria-hidden="true">
          <span class="absolute -left-5 top-2 h-14 w-14 rounded-full bg-white/80" />
          <span class="relative h-16 w-16 rounded-2xl border border-navy/15 bg-white/95" />
          <span class="absolute -bottom-2 -right-4 h-8 w-8 rounded-md bg-navy/15" />
        </div>
      </div>
    </div>

    <!-- Modular Case Study Section Cards (desktop: narrow side stack + wide main column) -->
    <section
      v-if="contentSections.length > 0"
      class="section-grid mt-8 grid items-start gap-6"
      :class="{ 'has-main': hasMainSection }"
      :style="{ '--section-rows': sectionGridRows }"
    >
      <div
        v-for="(section, index) in contentSections"
        :key="`${section.title}-${index}`"
        class="flex min-w-0 flex-col rounded-2xl border border-line bg-white p-6"
        :class="getSectionLayoutClass(index)"
      >
        <div
          v-if="section.title"
          class="mb-4 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5"
          :class="section.accentClass"
        >
          <div class="flex items-center gap-2.5">
            <span class="w-1 shrink-0 self-stretch rounded-full" :class="section.barClass" aria-hidden="true" />
            <h2 class="text-sm font-bold leading-snug text-navy md:text-base">
              {{ section.title }}
            </h2>
          </div>

          <svg
            v-if="section.iconName === 'doc'"
            class="h-4 w-4 shrink-0 text-navy-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
            <path d="M14 2v6h6" />
            <path d="M8 13h8" />
            <path d="M8 17h5" />
          </svg>
          <svg
            v-else-if="section.iconName === 'layers'"
            class="h-4 w-4 shrink-0 text-navy-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m12 3 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5" />
            <path d="m3 16 9 5 9-5" />
          </svg>
          <svg
            v-else-if="section.iconName === 'check'"
            class="h-4 w-4 shrink-0 text-navy-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <svg
            v-else
            class="h-4 w-4 shrink-0 text-navy-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10.5 5.4" />
            <path d="M14 11a5 5 0 0 0-7.07 0L4.8 13.12a5 5 0 0 0 7.07 7.07l1.62-1.6" />
          </svg>
        </div>

        <div class="section-prose flex-1">
          <ContentRenderer :value="buildSectionDoc(section.nodes)" />
        </div>

        <div
          v-if="index === MAIN_SECTION_INDEX && project.tags.length > 0"
          class="mt-5 flex flex-wrap gap-2 border-t border-line/70 pt-4"
        >
          <span
            v-for="tag in project.tags"
            :key="tag"
            class="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy-muted"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </section>

    <!-- Fallback if body has no parsed minimark array -->
    <section
      v-else
      class="mt-8 rounded-2xl border border-line bg-white p-6 md:p-8"
    >
      <div class="editorial-prose max-w-[760px]">
        <ContentRenderer :value="project" />
      </div>
    </section>

    <!-- Related Writing (reusing WritingCard row mode) -->
    <section
      v-if="relatedPosts.length > 0"
      class="mt-14"
    >
      <h2 class="mb-4 text-lg font-bold text-navy">
        相關文章
        <span class="ml-1.5 text-sm font-normal text-navy-muted">Related Writing</span>
      </h2>
      <div class="space-y-3">
        <WritingCard
          v-for="post in relatedPosts"
          :key="post.slug"
          :item="post"
          row
        />
      </div>
    </section>
  </article>
  </div>
</template>

<style scoped>
@media (min-width: 1024px) {
  .section-grid.has-main {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    grid-template-rows: var(--section-rows);
  }

  .has-main .section-side {
    grid-column: 1;
  }

  .has-main .section-main {
    grid-column: 2;
    grid-row: 1 / -1;
  }

  .has-main .section-full {
    grid-column: 1 / -1;
  }
}

.section-prose {
  font-size: 0.9375rem;
  line-height: 1.75;
  color: #2c3e58;
}

.section-prose :deep(h3) {
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-navy);
}

.section-prose :deep(h3:first-child) {
  margin-top: 0;
}

.section-prose :deep(p) {
  margin-bottom: 0.85rem;
}

.section-prose :deep(p:last-child) {
  margin-bottom: 0;
}

.section-prose :deep(ul),
.section-prose :deep(ol) {
  margin-bottom: 0.85rem;
  padding-left: 1.25rem;
}

.section-prose :deep(ul) {
  list-style-type: disc;
}

.section-prose :deep(ol) {
  list-style-type: decimal;
}

.section-prose :deep(li) {
  margin-bottom: 0.4rem;
}

/* 只歸零卡片結尾的清單（含最後一項的巢狀清單），保留中間項目的間距 */
.section-prose :deep(li:last-child),
.section-prose > :deep(div > :is(ul, ol):last-child),
.section-prose > :deep(div > :is(ul, ol):last-child > li:last-child > :is(ul, ol):last-child) {
  margin-bottom: 0;
}

.section-prose :deep(code) {
  padding: 0.1rem 0.35rem;
  border-radius: 0.3rem;
  background-color: #f3f1ea;
  font-size: 0.85em;
  color: var(--color-navy);
  white-space: nowrap;
}

.section-prose :deep(hr) {
  margin: 1rem 0;
  border-color: var(--color-line);
}
</style>
