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
}

const props = defineProps<{
  item: WritingCardItem
  featured?: boolean
}>()

const badgeClass = computed(() => getWritingCategoryClass(props.item.category))
</script>

<template>
  <article
    class="group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25"
  >
    <NuxtLink
      :to="`/writing/${props.item.slug}`"
      class="flex h-full flex-col gap-5 p-5"
      :class="props.featured ? 'md:flex-row md:items-center md:p-6' : ''"
    >
      <div
        v-if="props.item.cover"
        class="overflow-hidden rounded-xl border border-line/60 bg-ivory"
        :class="props.featured ? 'aspect-[16/10] w-full shrink-0 md:w-72' : 'aspect-[16/10] w-full'"
      >
        <img
          :src="props.item.cover"
          :alt="props.item.title"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        >
      </div>

      <div class="flex flex-1 flex-col">
        <div class="flex flex-wrap items-center gap-2.5">
          <span
            class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
            :class="badgeClass"
          >
            {{ props.item.category }}
          </span>
          <span class="text-xs text-navy-muted">{{ props.item.date }}</span>
          <span v-if="props.item.readingTime" class="text-xs text-navy-muted">
            {{ props.item.readingTime }}
          </span>
        </div>

        <h3
          class="mt-3 font-semibold leading-snug text-navy"
          :class="props.featured ? 'text-xl' : 'text-base'"
        >
          {{ props.item.title }}
        </h3>

        <p
          v-if="props.item.summary"
          class="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-muted"
        >
          {{ props.item.summary }}
        </p>
      </div>
    </NuxtLink>
  </article>
</template>
