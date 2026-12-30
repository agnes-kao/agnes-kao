<script setup lang="ts">
import { formatDisplayDate, getWritingCategoryMeta } from '~/utils/site'

interface WritingCardItem {
  title: string
  slug: string
  date: string
  category: string
  summary: string
  cover: string
  externalUrl?: string
}

const props = defineProps<{
  item: WritingCardItem
  featured?: boolean
  row?: boolean
  compact?: boolean
}>()

const NuxtLinkComponent = resolveComponent('NuxtLink')

const categoryMeta = computed(() => getWritingCategoryMeta(props.item.category))

const isExternal = computed(() => {
  const hasExternalUrl = Boolean(props.item.externalUrl && props.item.externalUrl.length > 0)
  return hasExternalUrl
})

const linkTag = computed(() => {
  const tag = isExternal.value ? 'a' : NuxtLinkComponent
  return tag
})

const linkProps = computed(() => {
  let attrs: Record<string, string> = {
    to: `/writing/${props.item.slug}`
  }

  if (isExternal.value && props.item.externalUrl) {
    attrs = {
      href: props.item.externalUrl,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  }

  return attrs
})

const displayDate = computed(() => formatDisplayDate(props.item.date))

const metaLabel = computed(() => {
  let label = ''

  if (isExternal.value) {
    label = '外部文章'
  }

  return label
})

const actionText = computed(() => {
  let text = props.row ? '閱讀' : '閱讀文章'

  if (isExternal.value) {
    text = '前往閱讀'
  }

  return text
})

const actionSymbol = computed(() => {
  const symbol = isExternal.value ? '↗' : '→'
  return symbol
})

const actionSymbolClass = computed(() => {
  let className = 'transition-transform group-hover:translate-x-0.5'

  if (isExternal.value) {
    className = ''
  }

  return className
})

const cardLayoutClass = computed(() => {
  let layoutClass = 'flex-col p-5'

  if (props.row) {
    layoutClass = 'flex-row items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-5'
  } else if (props.featured) {
    layoutClass = 'flex-col gap-6 p-6 md:flex-row md:items-center'
  }

  return layoutClass
})

const coverSizeClass = computed(() => {
  let sizeClass = 'aspect-[16/10] w-full'

  if (props.featured) {
    sizeClass = 'aspect-[16/10] w-full shrink-0 md:w-80'
  }

  return sizeClass
})

const categoryLabel = computed(() => {
  let label = props.item.category

  if (props.featured) {
    label = `精選文章 · ${props.item.category}`
  }

  return label
})

const titleSizeClass = computed(() => {
  let sizeClass = 'text-base'

  if (props.featured) {
    sizeClass = 'text-xl md:text-2xl'
  }

  return sizeClass
})

const bodyMarginClass = computed(() => {
  let marginClass = 'mt-4'

  if (props.featured) {
    marginClass = ''
  }

  return marginClass
})
</script>

<template>
  <!-- Compact horizontal variant for Home Latest Writing matching home.jpeg -->
  <article
    v-if="props.compact"
    class="group"
  >
    <component
      :is="linkTag"
      v-bind="linkProps"
      class="flex h-full items-start gap-4 rounded-2xl p-2 transition-colors hover:bg-white/60"
    >
      <div
        class="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line/50"
        :class="categoryMeta.coverBgClass"
      >
        <img
          v-if="props.item.cover"
          :src="props.item.cover"
          :alt="props.item.title"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        >
        <div v-else class="relative flex h-12 w-12 items-center justify-center" aria-hidden="true">
          <span class="absolute -left-1.5 top-1 h-7 w-7 rounded-full bg-white/75" />
          <span class="relative h-8 w-8 rounded-lg border border-navy/15 bg-white/90" />
        </div>
      </div>

      <div class="flex min-w-0 flex-1 flex-col py-0.5">
        <span
          class="inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium"
          :class="categoryMeta.badgeClass"
        >
          {{ props.item.category }}
        </span>

        <h3 class="mt-2 line-clamp-2 text-sm font-bold leading-snug text-navy underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-line">
          {{ props.item.title }}
        </h3>

        <div class="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] text-navy-muted">
          <span class="inline-flex items-center gap-1">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
            <span>{{ displayDate }}</span>
          </span>
          <span v-if="metaLabel" class="inline-flex items-center gap-1">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <span>{{ metaLabel }}</span>
          </span>
        </div>
      </div>
    </component>
  </article>

  <article
    v-else
    class="group overflow-hidden rounded-2xl border border-line bg-white transition-all hover:-translate-y-0.5 hover:border-navy/25"
  >
    <component
      :is="linkTag"
      v-bind="linkProps"
      class="flex h-full"
      :class="cardLayoutClass"
    >
      <template v-if="props.row">
        <div class="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-6">
          <span class="hidden w-20 shrink-0 pt-0.5 text-xs font-medium text-navy-muted sm:block">
            {{ displayDate }}
          </span>
          <div class="min-w-0">
            <h3 class="line-clamp-2 text-sm font-semibold leading-snug text-navy underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-line sm:line-clamp-none sm:text-base">
              {{ props.item.title }}
            </h3>
            <p v-if="props.item.summary" class="mt-1.5 hidden line-clamp-1 text-sm text-navy-muted sm:block">
              {{ props.item.summary }}
            </p>
            <div class="mt-1.5 flex flex-wrap items-center gap-2 sm:mt-2.5">
              <span
                class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium sm:px-2.5 sm:text-xs"
                :class="categoryMeta.badgeClass"
              >
                {{ props.item.category }}
              </span>
              <span class="text-[11px] text-navy-muted sm:hidden">
                {{ displayDate }}
              </span>
              <span v-if="metaLabel" class="hidden text-xs text-navy-muted sm:inline">
                {{ metaLabel }}
              </span>
            </div>
          </div>
        </div>
        <span class="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-navy sm:self-center sm:text-xs">
          <span class="hidden sm:inline">{{ actionText }}</span>
          <span aria-hidden="true" :class="actionSymbolClass">
            {{ actionSymbol }}
          </span>
        </span>
      </template>

      <template v-else>
        <div
          class="flex items-center justify-center overflow-hidden rounded-xl border border-line/60"
          :class="[categoryMeta.coverBgClass, coverSizeClass]"
        >
          <img
            v-if="props.item.cover"
            :src="props.item.cover"
            :alt="props.item.title"
            class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          >
          <div v-else class="relative flex h-16 w-16 items-center justify-center" aria-hidden="true">
            <span class="absolute -left-2 top-1 h-9 w-9 rounded-full bg-white/75" />
            <span class="relative h-10 w-10 rounded-lg border border-navy/15 bg-white/90" />
            <span class="absolute -bottom-1 -right-2 h-4 w-4 rounded-sm bg-navy/15" />
          </div>
        </div>

        <div class="flex flex-1 flex-col" :class="bodyMarginClass">
          <div class="flex flex-wrap items-center gap-2.5">
            <span
              class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
              :class="categoryMeta.badgeClass"
            >
              {{ categoryLabel }}
            </span>
            <span class="text-xs text-navy-muted">{{ displayDate }}</span>
            <span v-if="metaLabel" class="text-xs text-navy-muted">
              {{ metaLabel }}
            </span>
          </div>

          <h3 class="mt-3 font-semibold leading-snug text-navy" :class="titleSizeClass">
            {{ props.item.title }}
          </h3>

          <p
            v-if="props.item.summary"
            class="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-navy-muted"
          >
            {{ props.item.summary }}
          </p>

          <span class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
            <span>{{ actionText }}</span>
            <span aria-hidden="true" :class="actionSymbolClass">
              {{ actionSymbol }}
            </span>
          </span>
        </div>
      </template>
    </component>
  </article>
</template>
