<script setup lang="ts">
import { getWorkCategoryMeta, type WorkCategory } from '~/utils/site'

interface MinimarkSection {
  title: string
  accentClass: string
  barClass: string
  iconName: 'doc' | 'layers' | 'check' | 'link'
  nodes: unknown[]
}

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const lastWorkCategory = useState<WorkCategory>('work-list-category', () => 'all')
const backToWorkPath = computed(() =>
  lastWorkCategory.value !== 'all'
    ? `/work?category=${lastWorkCategory.value}`
    : '/work'
)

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

const sectionThemes: Array<{
  accentClass: string
  barClass: string
  iconName: 'doc' | 'layers' | 'check' | 'link'
}> = [
  {
    accentClass: 'bg-explorer-blue/50 text-navy',
    barClass: 'bg-accent-blue',
    iconName: 'doc'
  },
  {
    accentClass: 'bg-soft-green/60 text-navy',
    barClass: 'bg-accent-green',
    iconName: 'layers'
  },
  {
    accentClass: 'bg-soft-yellow/60 text-navy',
    barClass: 'bg-accent-yellow',
    iconName: 'check'
  },
  {
    accentClass: 'bg-soft-purple/60 text-navy',
    barClass: 'bg-accent-purple',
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

interface LightboxImage {
  src: string
  alt: string
  caption: string
}

const lightboxOpen = ref(false)
const lightboxItems = ref<LightboxImage[]>([])
const lightboxIndex = ref(0)

const activeLightboxItem = computed(() =>
  lightboxItems.value[lightboxIndex.value] ?? null
)

function closeLightbox(): void {
  lightboxOpen.value = false
}

function stepLightbox(delta: number): void {
  const total = lightboxItems.value.length
  if (total > 1) {
    lightboxIndex.value = (lightboxIndex.value + delta + total) % total
  }
}

function handleContentClick(event: MouseEvent): void {
  const target = event.target as HTMLElement | null
  if (!target) return

  const anchor = target.closest('a') as HTMLAnchorElement | null
  const img = (target.closest('img') ?? anchor?.querySelector('img')) as HTMLImageElement | null
  if (!img) return

  const href = anchor?.getAttribute('href') ?? img.currentSrc ?? img.src
  const isImageLink = /\.(jpe?g|png|webp|gif|svg)(\?.*)?$/i.test(href)
  if (!isImageLink) return

  event.preventDefault()

  const container = event.currentTarget as HTMLElement
  const allImgs = Array.from(container.querySelectorAll('.section-prose img')) as HTMLImageElement[]
  const items: LightboxImage[] = allImgs.map((el) => {
    const parentLink = el.closest('a') as HTMLAnchorElement | null
    const figure = el.closest('figure')
    const captionEl = figure?.querySelector('figcaption')
    return {
      src: parentLink?.getAttribute('href') ?? el.currentSrc ?? el.src,
      alt: el.alt || '',
      caption: captionEl?.textContent?.trim() || el.alt || ''
    }
  })

  const clickedIndex = allImgs.indexOf(img)
  lightboxItems.value = items
  lightboxIndex.value = clickedIndex >= 0 ? clickedIndex : 0
  lightboxOpen.value = true
}

function handleLightboxKeydown(event: KeyboardEvent): void {
  if (!lightboxOpen.value) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowRight') stepLightbox(1)
  else if (event.key === 'ArrowLeft') stepLightbox(-1)
}

onMounted(() => {
  window.addEventListener('keydown', handleLightboxKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleLightboxKeydown)
})

useSeoMeta({
  title: () => `${project.value?.title ?? 'Work'} — Agnes Kao.`,
  description: () => project.value?.summary ?? ''
})
</script>

<template>
  <div v-if="project">
    <!-- Sticky back bar below SiteHeader when scrolling past H1 -->
    <StickyBackBar
      :to="backToWorkPath"
      label="返回作品列表 Work"
      short-label="Work"
      :title="project.title"
      :target="titleRef"
    />

    <article class="relative mx-auto max-w-6xl px-6 pb-20 pt-2 md:px-10 md:pt-4">
      <NuxtLink
        :to="backToWorkPath"
        class="inline-flex items-center gap-1.5 text-sm text-navy-muted transition-colors hover:text-navy"
      >
        <span aria-hidden="true">&larr;</span>
        <span>返回作品列表 Work</span>
      </NuxtLink>

      <!-- Header with exported SVG background matching work_detail.jpeg -->
      <header class="relative isolate mt-6">
        <img
          src="/images/decor/header-bg-work-detail.svg"
          alt=""
          aria-hidden="true"
          class="pointer-events-none absolute -top-8 left-0 -z-10 h-52 w-full select-none object-cover object-left"
        >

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

    <!-- Full-width Hero Showcase Frame (hidden when both heroVideo and heroImage are empty) -->
    <div
      v-if="project.heroVideo || project.heroImage"
      class="mt-8 overflow-hidden rounded-2xl border border-line bg-white p-2.5 md:p-3"
    >
      <div class="overflow-hidden rounded-xl border border-line/60 bg-ivory">
        <video
          v-if="project.heroVideo"
          :src="project.heroVideo"
          :poster="project.heroPoster || undefined"
          controls
          playsinline
          muted
          preload="metadata"
          class="mx-auto block max-h-[560px] w-auto max-w-full"
        />
        <img
          v-else
          :src="project.heroImage"
          :alt="project.title"
          class="mx-auto object-cover"
        >
      </div>
    </div>


    <!-- Modular Case Study Section Cards (desktop: narrow side stack + wide main column) -->
    <section
      v-if="contentSections.length > 0"
      class="section-grid mt-8 grid items-start gap-6"
      :class="{ 'has-main': hasMainSection }"
      :style="{ '--section-rows': sectionGridRows }"
      @click="handleContentClick"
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

    <!-- Lightweight Image Lightbox -->
    <Teleport to="body">
      <div
        v-if="lightboxOpen && activeLightboxItem"
        class="fixed inset-0 z-50 flex items-center justify-center bg-navy/85 p-4 backdrop-blur-sm md:p-8"
        role="dialog"
        aria-modal="true"
        :aria-label="activeLightboxItem.caption || activeLightboxItem.alt || '圖片放大檢視'"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          class="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-lg text-white transition-colors hover:bg-white/25"
          aria-label="關閉預覽"
          @click="closeLightbox"
        >
          ✕
        </button>

        <button
          v-if="lightboxItems.length > 1"
          type="button"
          class="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl text-white transition-colors hover:bg-white/25 md:left-6"
          aria-label="上一張"
          @click="stepLightbox(-1)"
        >
          ‹
        </button>

        <figure class="flex max-h-[90vh] max-w-5xl flex-col items-center gap-3">
          <img
            :src="activeLightboxItem.src"
            :alt="activeLightboxItem.alt"
            class="max-h-[80vh] w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl"
          >
          <figcaption
            v-if="activeLightboxItem.caption"
            class="text-center text-sm text-white/90"
          >
            {{ activeLightboxItem.caption }}
            <span
              v-if="lightboxItems.length > 1"
              class="ml-2 text-xs text-white/60"
            >
              ({{ lightboxIndex + 1 }} / {{ lightboxItems.length }})
            </span>
          </figcaption>
        </figure>

        <button
          v-if="lightboxItems.length > 1"
          type="button"
          class="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-xl text-white transition-colors hover:bg-white/25 md:right-6"
          aria-label="下一張"
          @click="stepLightbox(1)"
        >
          ›
        </button>
      </div>
    </Teleport>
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
  color: var(--color-navy-body);
}

.section-prose :deep(h3) {
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-navy);
  scroll-margin-top: 6.5rem;
}

.section-prose :deep(h3:first-child) {
  margin-top: 0;
}

.section-prose :deep(p a) {
  color: #2c5b9e;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: rgba(44, 91, 158, 0.45);
  text-underline-offset: 3px;
  transition: color 0.2s ease, text-decoration-color 0.2s ease;
}

.section-prose :deep(p a:hover) {
  color: var(--color-navy);
  text-decoration-color: var(--color-navy);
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
  background-color: var(--color-code-bg);
  font-size: 0.85em;
  color: var(--color-navy);
  white-space: nowrap;
}

.section-prose :deep(hr) {
  margin: 1rem 0;
  border-color: var(--color-line);
}

/* 作品圖庫（寫在 scoped CSS 中，避免 Tailwind 未掃描 content/*.md 導致比例與格線失效） */
.section-prose :deep(.gallery-grid) {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}

@media (min-width: 640px) {
  .section-prose :deep(.gallery-grid.gallery-2),
  .section-prose :deep(.gallery-grid.gallery-3),
  .section-prose :deep(.gallery-grid.gallery-4) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .section-prose :deep(.gallery-grid.gallery-3) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .section-prose :deep(.gallery-grid.gallery-4) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.section-prose :deep(.gallery-grid figure) {
  margin: 0;
}

.section-prose :deep(.gallery-grid figure a) {
  display: block;
  overflow: hidden;
  border-radius: 0.75rem;
  border: 1px solid var(--color-line);
  background-color: var(--color-ivory);
}

.section-prose :deep(.gallery-grid figure img) {
  display: block;
  width: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.3s ease;
}

.section-prose :deep(.gallery-grid.gallery-landscape figure img) {
  aspect-ratio: 16 / 9;
}

.section-prose :deep(.gallery-grid.gallery-portrait figure img) {
  aspect-ratio: 3 / 4;
}

.section-prose :deep(.gallery-grid figure.gallery-contain a) {
  background-color: #ffffff;
}

.section-prose :deep(.gallery-grid figure.gallery-contain img) {
  object-fit: contain;
  object-position: center;
  padding: 0.5rem;
}

.section-prose :deep(.gallery-grid figure a:hover img) {
  transform: scale(1.02);
}

.section-prose :deep(.gallery-grid figcaption) {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: var(--color-navy-muted);
}
</style>
