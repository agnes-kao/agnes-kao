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

const defaultOgImage = `${SITE_URL}/images/og-default.png`

useSeoMeta({
  ogUrl: canonicalUrl,
  ogImage: defaultOgImage,
  twitterImage: defaultOgImage
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
