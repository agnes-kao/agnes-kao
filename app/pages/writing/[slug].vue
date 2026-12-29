<script setup lang="ts">
import { SITE_URL, formatDisplayDate, getWritingCategoryClass, hasEnoughTocLinks } from '~/utils/site'

const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const proseContainer = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const isCodeWrapped = ref(false)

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

const displayDate = computed(() => formatDisplayDate(post.value?.date ?? ''))

const tocLinks = computed(() => post.value?.body?.toc?.links ?? [])

// 外部文章只有介紹、不顯示內文與目錄，因此同樣視為沒有側欄
const hasSidebar = computed(() =>
  !post.value?.externalUrl && hasEnoughTocLinks(tocLinks.value)
)

const hasCodeBlocks = ref(false)

function enhanceCodeBlocks(): void {
  const container = proseContainer.value
  if (container) {
    const blocks = container.querySelectorAll('pre')
    hasCodeBlocks.value = blocks.length > 0

    for (const block of blocks) {
      const alreadyEnhanced = block.parentElement?.classList.contains('code-block-wrapper')
      if (!alreadyEnhanced) {
        const wrapper = document.createElement('div')
        wrapper.className = 'code-block-wrapper relative my-6'

        const copyBtn = document.createElement('button')
        copyBtn.type = 'button'
        copyBtn.textContent = '複製'
        copyBtn.className = 'code-copy-btn absolute right-3 top-3 rounded-md border border-line bg-ivory px-2.5 py-1 text-xs font-medium text-navy transition-colors hover:border-navy/40 hover:bg-white'

        copyBtn.addEventListener('click', async () => {
          const codeText = block.textContent ?? ''
          try {
            await navigator.clipboard.writeText(codeText)
            copyBtn.textContent = '已複製'
            window.setTimeout(() => {
              copyBtn.textContent = '複製'
            }, 1500)
          } catch {
            copyBtn.textContent = '複製失敗'
          }
        })

        block.parentNode?.insertBefore(wrapper, block)
        wrapper.appendChild(copyBtn)
        wrapper.appendChild(block)
      }
    }
  }
}

function toggleCodeWrap(): void {
  isCodeWrapped.value = !isCodeWrapped.value
}

onMounted(() => {
  enhanceCodeBlocks()
})

useSeoMeta({
  title: () => `${post.value?.title ?? 'Writing'} — Agnes Kao.`,
  description: () => post.value?.summary ?? '',
  ogTitle: () => `${post.value?.title ?? 'Writing'} — Agnes Kao.`,
  ogDescription: () => post.value?.summary ?? '',
  ogType: 'article',
  ogImage: () => (post.value?.cover ? `${SITE_URL}${post.value.cover}` : undefined)
})
</script>

<template>
  <div v-if="post">
    <!-- Sticky back bar below SiteHeader when scrolling past H1 -->
    <StickyBackBar
      to="/writing"
      label="返回文章列表"
      short-label="Writing"
      :title="post.title"
      :target="titleRef"
    />

    <!-- 沒有側欄目錄時整欄置中；box-content 讓內文實寬維持 720px -->
    <article
      class="mx-auto px-6 pb-20 pt-2 md:px-10 md:pt-4"
      :class="hasSidebar ? 'max-w-6xl' : 'box-content max-w-[720px]'"
    >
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
          <span class="text-xs text-navy-muted">{{ displayDate }}</span>
        </div>

        <h1
          ref="titleRef"
          class="mt-4 text-3xl font-bold leading-snug tracking-tight text-navy md:text-4xl"
        >
          {{ post.title }}
        </h1>

        <p v-if="post.summary" class="mt-4 text-base leading-relaxed text-navy-muted">
          {{ post.summary }}
        </p>

        <div v-if="post.externalUrl" class="mt-6">
          <a
            :href="post.externalUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            <span>前往閱讀完整文章</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div v-if="!post.externalUrl" class="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start">
        <div class="min-w-0 max-w-[720px] flex-1">
          <!-- Mobile collapsible TOC (shown inside ArticleToc when >= 3 headings) -->
          <div class="lg:hidden">
            <ArticleToc :links="tocLinks" />
          </div>

          <div v-if="hasCodeBlocks" class="mb-4 flex justify-end">
            <button
              type="button"
              class="rounded-full border border-line bg-white px-3 py-1 text-xs text-navy-muted transition-colors hover:border-navy/30 hover:text-navy"
              @click="toggleCodeWrap"
            >
              {{ isCodeWrapped ? '程式碼：自動折行' : '程式碼：橫向捲動' }}
            </button>
          </div>

          <div
            ref="proseContainer"
            class="editorial-prose"
            :class="isCodeWrapped ? 'code-wrap-enabled' : ''"
          >
            <ContentRenderer :value="post" />
          </div>

          <div
            v-if="post.tags.length > 0"
            class="mt-10 flex flex-wrap gap-2 border-t border-line pt-6"
          >
            <span
              v-for="tag in post.tags"
              :key="tag"
              class="rounded-full border border-line bg-white px-3 py-1 text-xs text-navy-muted"
            >
              #{{ tag }}
            </span>
          </div>
        </div>

        <!-- Desktop sticky TOC (shown inside ArticleToc when >= 3 headings) -->
        <ArticleToc :links="tocLinks" />
      </div>
    </article>
  </div>
</template>

<style scoped>
.editorial-prose :deep(.code-block-wrapper pre) {
  margin: 0;
  padding-right: 4.5rem;
}

.code-wrap-enabled :deep(pre) {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
