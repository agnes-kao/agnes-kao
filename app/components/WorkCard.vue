<script setup lang="ts">
import { getWorkCategoryMeta, getWorkCoverBgClass } from '~/utils/site'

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
  horizontal?: boolean
}>()

const categoryMeta = computed(() => getWorkCategoryMeta(props.item.category))
const placeholderBgClass = computed(() => getWorkCoverBgClass(props.item.category))
const targetPath = computed(() =>
  props.item.hasDetail ? `/work/${props.item.slug}` : '/work'
)
</script>

<template>
  <!-- Horizontal tinted card variant for Home Selected Works matching home.jpeg -->
  <article
    v-if="props.horizontal"
    class="group overflow-hidden rounded-2xl border border-line/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/20"
    :class="placeholderBgClass"
  >
    <NuxtLink
      :to="targetPath"
      class="flex h-full items-center gap-4 p-4"
    >
      <div
        class="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/55 sm:w-28"
      >
        <img
          v-if="props.item.cover"
          :src="props.item.cover"
          :alt="props.item.title"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        >
        <div
          v-else
          class="relative flex h-12 w-12 items-center justify-center"
          aria-hidden="true"
        >
          <span class="absolute -left-1.5 top-1 h-7 w-7 rounded-full bg-white/80" />
          <span class="relative h-8 w-8 rounded-lg border border-navy/15 bg-white/95" />
        </div>
      </div>

      <div class="flex min-w-0 flex-1 flex-col justify-between self-stretch py-0.5">
        <div>
          <h3 class="line-clamp-2 text-sm font-bold leading-snug text-navy md:text-[15px]">
            {{ props.item.title }}
          </h3>
          <p class="mt-1 text-xs text-navy-muted">
            {{ categoryMeta.shortLabel }}
          </p>
        </div>

        <div class="mt-2 flex justify-end">
          <span
            class="inline-flex h-7 w-7 items-center justify-center rounded-full border border-navy/10 bg-white/90 text-xs text-navy transition-colors group-hover:border-navy/30 group-hover:bg-white"
            aria-hidden="true"
          >
            &rarr;
          </span>
        </div>
      </div>
    </NuxtLink>
  </article>

  <!-- Default vertical card for Work List -->
  <article
    v-else
    class="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25"
  >
    <NuxtLink
      :to="targetPath"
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
