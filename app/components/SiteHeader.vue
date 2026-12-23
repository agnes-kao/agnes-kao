<script setup lang="ts">
const emit = defineEmits<{
  openSearch: []
}>()

const route = useRoute()

const navItems = [
  { label: 'Work', to: '/work' },
  { label: 'Writing', to: '/writing' },
  { label: 'About', to: '/about' }
]

function isNavActive(targetPath: string): boolean {
  const currentPath = route.path
  const isActive = currentPath === targetPath || currentPath.startsWith(`${targetPath}/`)
  return isActive
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line/80 bg-ivory/95 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
      <NuxtLink
        to="/"
        class="text-lg font-bold tracking-tight text-navy transition-opacity hover:opacity-75"
      >
        Agnes Kao.
      </NuxtLink>

      <nav class="flex items-center gap-6 md:gap-8" aria-label="主導覽">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="relative py-1 text-sm transition-colors"
          :class="isNavActive(item.to) ? 'font-semibold text-navy' : 'font-normal text-navy-muted hover:text-navy'"
        >
          {{ item.label }}
          <span
            v-if="isNavActive(item.to)"
            class="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-navy"
          />
        </NuxtLink>

        <button
          type="button"
          class="inline-flex h-8 w-8 items-center justify-center rounded-full text-navy-muted transition-colors hover:bg-white hover:text-navy"
          aria-label="開啟全站搜尋"
          @click="emit('openSearch')"
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
      </nav>
    </div>
  </header>
</template>
