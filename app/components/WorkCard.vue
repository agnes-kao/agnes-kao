<script setup lang="ts">
import { getWorkCategoryMeta } from '~/utils/site'

interface WorkCardItem {
  title: string
  slug: string
  year: string
  category: string
  summary: string
  cover: string
  hasDetail: boolean
}

const props = defineProps<{
  item: WorkCardItem
  compact?: boolean
}>()

const categoryMeta = computed(() => getWorkCategoryMeta(props.item.category))

const placeholderBgClass = computed(() => {
  let className = 'bg-soft-yellow'

  if (props.item.category === 'web-design') {
    className = 'bg-explorer-blue'
  } else if (props.item.category === 'frontend') {
    className = 'bg-soft-green'
  }

  return className
})
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25"
  >
    <NuxtLink
      :to="props.item.hasDetail ? `/work/${props.item.slug}` : '/work'"
      class="flex h-full flex-col p-5"
    >
      <div
        class="relative flex items-center justify-center overflow-hidden rounded-xl border border-line/60"
        :class="[placeholderBgClass, props.compact ? 'aspect-[16/10]' : 'aspect-[16/10]']"
      >
        <img
          v-if="props.item.cover"
          :src="props.item.cover"
          :alt="props.item.title"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        >
        <div
          v-else
          class="flex h-full w-full items-center justify-center p-6"
          aria-hidden="true"
        >
          <div class="relative flex h-16 w-16 items-center justify-center">
            <span class="absolute -left-2 top-1 h-9 w-9 rounded-full bg-white/75" />
            <span class="relative h-10 w-10 rounded-lg border border-navy/15 bg-white/90" />
            <span class="absolute -bottom-1 -right-2 h-4 w-4 rounded-sm bg-navy/15" />
          </div>
        </div>
      </div>

      <div class="mt-4 flex items-center justify-between gap-2">
        <span
          class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
          :class="categoryMeta.badgeClass"
        >
          {{ categoryMeta.shortLabel }}
        </span>
        <span class="text-xs text-navy-muted">{{ props.item.year }}</span>
      </div>

      <h3 class="mt-3 text-base font-semibold leading-snug text-navy">
        {{ props.item.title }}
      </h3>

      <p
        v-if="props.item.summary"
        class="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-navy-muted"
      >
        {{ props.item.summary }}
      </p>

      <div
        v-if="props.item.hasDetail"
        class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy"
      >
        <span>查看專案</span>
        <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">&rarr;</span>
      </div>
    </NuxtLink>
  </article>
</template>
