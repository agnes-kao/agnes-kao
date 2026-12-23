<script setup lang="ts">
const props = defineProps<{
  to: string
  label: string
  shortLabel: string
  title: string
  /** 捲動超過此元素（通常是頁面 H1）後才顯示 */
  target: HTMLElement | null
}>()

const isVisible = ref(false)
let targetObserver: IntersectionObserver | null = null

function stopObserving(): void {
  if (targetObserver) {
    targetObserver.disconnect()
    targetObserver = null
  }
}

function startObserving(target: HTMLElement | null): void {
  stopObserving()

  if (target && 'IntersectionObserver' in window) {
    targetObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          isVisible.value = !entry.isIntersecting
        }
      },
      {
        rootMargin: '-64px 0px 0px 0px',
        threshold: 0
      }
    )
    targetObserver.observe(target)
  }
}

// H1 的 template ref 在父層掛載後才有值，因此以 watch 等待而非只在 onMounted 讀取
onMounted(() => {
  watch(() => props.target, startObserving, { immediate: true })
})

onBeforeUnmount(stopObserving)
</script>

<template>
  <div
    class="sticky top-16 z-30 border-b border-line/80 bg-ivory/95 backdrop-blur-sm transition-all duration-200"
    :class="isVisible
      ? 'pointer-events-auto translate-y-0 opacity-100'
      : 'pointer-events-none -translate-y-2 opacity-0'"
    :aria-hidden="!isVisible"
  >
    <div class="mx-auto flex h-12 max-w-6xl items-center gap-3 px-6 md:px-10">
      <NuxtLink
        :to="props.to"
        class="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-navy-muted transition-colors hover:text-navy md:text-sm"
        :tabindex="isVisible ? 0 : -1"
      >
        <span aria-hidden="true">&larr;</span>
        <span class="hidden sm:inline">{{ props.label }}</span>
        <span class="sm:hidden">{{ props.shortLabel }}</span>
      </NuxtLink>
      <span class="h-4 w-px shrink-0 bg-line" aria-hidden="true" />
      <p class="truncate text-xs font-semibold text-navy md:text-sm">
        {{ props.title }}
      </p>
    </div>
  </div>
</template>
