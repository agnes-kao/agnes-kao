<script setup lang="ts">
import { SITE_URL } from '~/utils/site'

const route = useRoute()
const canonicalUrl = computed(() => `${SITE_URL}${route.path}`)

useHead({
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl
    }
  ]
})

useSeoMeta({
  ogUrl: canonicalUrl
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
