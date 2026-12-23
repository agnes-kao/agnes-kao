<script setup lang="ts">
const isSearchOpen = ref(false)

function openSearch(): void {
  isSearchOpen.value = true
}

function closeSearch(): void {
  isSearchOpen.value = false
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-ivory text-navy">
    <SiteHeader @open-search="openSearch" />

    <main class="flex-1 w-full">
      <slot />
    </main>

    <SiteFooter />

    <SearchModal :open="isSearchOpen" @close="closeSearch" />
  </div>
</template>
