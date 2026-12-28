<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  subtitle?: string
  marginClass?: string
}>(), {
  subtitle: '',
  marginClass: 'mb-6'
})
</script>

<template>
  <div class="flex items-end justify-between gap-4" :class="props.marginClass">
    <div class="flex items-center gap-3">
      <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
      <h2 class="text-lg font-bold text-navy md:text-xl">
        {{ props.title }}
        <span
          v-if="props.subtitle"
          class="ml-1.5 text-sm font-normal text-navy-muted"
        >
          {{ props.subtitle }}
        </span>
      </h2>
    </div>

    <slot name="action" />
  </div>
</template>
