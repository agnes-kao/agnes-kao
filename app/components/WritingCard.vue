<script setup lang="ts">
import { getWritingCategoryClass } from '~/utils/site'

interface WritingCardItem {
  title: string
  slug: string
  date: string
  category: string
  readingTime: string
  summary: string
  cover: string
  externalUrl?: string
}

const props = defineProps<{
  item: WritingCardItem
  featured?: boolean
  row?: boolean
}>()

const badgeClass = computed(() => getWritingCategoryClass(props.item.category))

const isExternal = computed(() => {
  const hasExternalUrl = Boolean(props.item.externalUrl && props.item.externalUrl.length > 0)
  return hasExternalUrl
})

const displayDate = computed(() => props.item.date.replace(/-/g, '.'))

const placeholderBgClass = computed(() => {
  let className = 'bg-explorer-blue'

  if (props.item.category === '技術筆記') {
    className = 'bg-soft-green'
  } else if (props.item.category === '工具探索') {
    className = 'bg-soft-yellow'
  } else if (props.item.category === '個人隨筆') {
    className = 'bg-soft-purple'
  }

  return className
})
</script>

<template>
  <article
    class="group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25"
  >
    <!-- External link mode -->
    <a
      v-if="isExternal"
      :href="props.item.externalUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="flex h-full"
      :class="props.row
        ? 'flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between'
        : (props.featured ? 'flex-col gap-6 p-6 md:flex-row md:items-center' : 'flex-col p-5')"
    >
      <template v-if="props.row">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
          <span class="w-20 shrink-0 pt-0.5 text-xs font-medium text-navy-muted">
            {{ displayDate }}
          </span>
          <div>
            <h3 class="text-base font-semibold leading-snug text-navy group-hover:underline group-hover:decoration-line group-hover:underline-offset-4">
              {{ props.item.title }}
            </h3>
            <p v-if="props.item.summary" class="mt-1.5 line-clamp-1 text-sm text-navy-muted">
              {{ props.item.summary }}
            </p>
            <div class="mt-2.5 flex flex-wrap items-center gap-2">
              <span
                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                :class="badgeClass"
              >
                {{ props.item.category }}
              </span>
              <span class="text-xs text-navy-muted">外部文章</span>
            </div>
          </div>
        </div>
        <span class="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy sm:self-center">
          <span>前往閱讀</span>
          <span aria-hidden="true">↗</span>
        </span>
      </template>

      <template v-else>
        <div
          class="flex items-center justify-center overflow-hidden rounded-xl border border-line/60"
          :class="[
            placeholderBgClass,
            props.featured ? 'aspect-[16/10] w-full shrink-0 md:w-80' : 'aspect-[16/10] w-full'
          ]"
        >
          <img
            v-if="props.item.cover"
            :src="props.item.cover"
            :alt="props.item.title"
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          >
          <div v-else class="relative flex h-16 w-16 items-center justify-center" aria-hidden="true">
            <span class="absolute -left-2 top-1 h-9 w-9 rounded-full bg-white/75" />
            <span class="relative h-10 w-10 rounded-lg border border-navy/15 bg-white/90" />
          </div>
        </div>

        <div class="flex flex-1 flex-col" :class="props.featured ? '' : 'mt-4'">
          <div class="flex flex-wrap items-center gap-2.5">
            <span
              class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
              :class="badgeClass"
            >
              {{ props.featured ? `精選文章 · ${props.item.category}` : props.item.category }}
            </span>
            <span class="text-xs text-navy-muted">{{ displayDate }}</span>
          </div>

          <h3
            class="mt-3 font-semibold leading-snug text-navy"
            :class="props.featured ? 'text-xl md:text-2xl' : 'text-base'"
          >
            {{ props.item.title }}
          </h3>

          <p
            v-if="props.item.summary"
            class="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-navy-muted"
          >
            {{ props.item.summary }}
          </p>

          <span class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
            <span>前往閱讀</span>
            <span aria-hidden="true">↗</span>
          </span>
        </div>
      </template>
    </a>

    <!-- Internal article mode -->
    <NuxtLink
      v-else
      :to="`/writing/${props.item.slug}`"
      class="flex h-full"
      :class="props.row
        ? 'flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between'
        : (props.featured ? 'flex-col gap-6 p-6 md:flex-row md:items-center' : 'flex-col p-5')"
    >
      <template v-if="props.row">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6">
          <span class="w-20 shrink-0 pt-0.5 text-xs font-medium text-navy-muted">
            {{ displayDate }}
          </span>
          <div>
            <h3 class="text-base font-semibold leading-snug text-navy group-hover:underline group-hover:decoration-line group-hover:underline-offset-4">
              {{ props.item.title }}
            </h3>
            <p v-if="props.item.summary" class="mt-1.5 line-clamp-1 text-sm text-navy-muted">
              {{ props.item.summary }}
            </p>
            <div class="mt-2.5 flex flex-wrap items-center gap-2">
              <span
                class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                :class="badgeClass"
              >
                {{ props.item.category }}
              </span>
              <span v-if="props.item.readingTime" class="text-xs text-navy-muted">
                {{ props.item.readingTime }}
              </span>
            </div>
          </div>
        </div>
        <span class="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-navy sm:self-center">
          <span>閱讀</span>
          <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">&rarr;</span>
        </span>
      </template>

      <template v-else>
        <div
          class="flex items-center justify-center overflow-hidden rounded-xl border border-line/60"
          :class="[
            placeholderBgClass,
            props.featured ? 'aspect-[16/10] w-full shrink-0 md:w-80' : 'aspect-[16/10] w-full'
          ]"
        >
          <img
            v-if="props.item.cover"
            :src="props.item.cover"
            :alt="props.item.title"
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          >
          <div v-else class="relative flex h-16 w-16 items-center justify-center" aria-hidden="true">
            <span class="absolute -left-2 top-1 h-9 w-9 rounded-full bg-white/75" />
            <span class="relative h-10 w-10 rounded-lg border border-navy/15 bg-white/90" />
            <span class="absolute -bottom-1 -right-2 h-4 w-4 rounded-sm bg-navy/15" />
          </div>
        </div>

        <div class="flex flex-1 flex-col" :class="props.featured ? '' : 'mt-4'">
          <div class="flex flex-wrap items-center gap-2.5">
            <span
              class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
              :class="badgeClass"
            >
              {{ props.featured ? `精選文章 · ${props.item.category}` : props.item.category }}
            </span>
            <span class="text-xs text-navy-muted">{{ displayDate }}</span>
            <span v-if="props.item.readingTime" class="text-xs text-navy-muted">
              {{ props.item.readingTime }}
            </span>
          </div>

          <h3
            class="mt-3 font-semibold leading-snug text-navy"
            :class="props.featured ? 'text-xl md:text-2xl' : 'text-base'"
          >
            {{ props.item.title }}
          </h3>

          <p
            v-if="props.item.summary"
            class="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-navy-muted"
          >
            {{ props.item.summary }}
          </p>

          <span class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy">
            <span>閱讀文章</span>
            <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">&rarr;</span>
          </span>
        </div>
      </template>
    </NuxtLink>
  </article>
</template>
