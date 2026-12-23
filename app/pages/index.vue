<script setup lang="ts">
import { SITE_CONTACT_EMAIL } from '~/utils/site'

useSeoMeta({
  title: 'Agnes Kao.',
  description: '網頁設計、前端開發、個人專案與技術筆記。'
})

const { data: featuredWorks } = await useAsyncData('home-featured-works', () =>
  queryCollection('work')
    .where('homeFeatured', '=', true)
    .order('order', 'ASC')
    .all()
)

const { data: latestWriting } = await useAsyncData('home-latest-writing', () =>
  queryCollection('writing')
    .order('date', 'DESC')
    .limit(3)
    .all()
)

const topWorks = computed(() => (featuredWorks.value ?? []).slice(0, 3))
const recentPosts = computed(() => latestWriting.value ?? [])
</script>

<template>
  <div class="relative isolate overflow-x-clip">
    <!-- Subtle organic pastel background matching home.jpeg -->
    <img
      src="/images/decor/page-bg-home.svg"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-top"
    >

    <!-- Hero -->
    <section class="mx-auto max-w-6xl px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
      <div class="grid items-center gap-10 md:grid-cols-12">
        <div class="md:col-span-6">
          <h1 class="relative inline-block text-5xl font-bold tracking-tight text-navy md:text-6xl">
            <img
              src="/images/decor/hero-ticks.svg"
              alt=""
              aria-hidden="true"
              class="pointer-events-none absolute -left-8 -top-6 h-10 w-10 select-none"
            >
            Agnes Kao.
          </h1>
          <p class="mt-5 max-w-lg text-base leading-relaxed text-navy-muted md:text-lg">
            記錄網頁設計、前端開發、個人專案與技術隨筆。
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/work"
              class="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>探索我的作品</span>
              <span aria-hidden="true">&rarr;</span>
            </NuxtLink>
            <NuxtLink
              to="/writing"
              class="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-white px-6 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-ivory"
            >
              <span>閱讀技術文章</span>
              <span aria-hidden="true">&rarr;</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Hero geometric abstract visual matching home.jpeg -->
        <div class="hidden md:col-span-6 md:flex md:justify-end" aria-hidden="true">
          <img
            src="/images/decor/hero-visual.svg"
            alt=""
            class="h-auto w-full max-w-[460px] select-none"
          >
        </div>
      </div>
    </section>

    <!-- Selected Works (1x3) -->
    <section class="mx-auto max-w-6xl px-6 py-12 md:px-10">
      <div class="mb-6 flex items-end justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
          <h2 class="text-lg font-bold text-navy md:text-xl">
            精選作品
            <span class="ml-1.5 text-sm font-normal text-navy-muted">Selected Works</span>
          </h2>
        </div>
        <NuxtLink
          to="/work"
          class="inline-flex items-center gap-1 text-xs font-semibold text-navy-muted transition-colors hover:text-navy md:text-sm"
        >
          <span>看更多作品</span>
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <WorkCard
          v-for="item in topWorks"
          :key="item.slug"
          :item="item"
        />
      </div>
    </section>

    <!-- Latest Writing -->
    <section class="mx-auto max-w-6xl px-6 py-12 md:px-10">
      <div class="mb-6 flex items-end justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
          <h2 class="text-lg font-bold text-navy md:text-xl">
            最新文章
            <span class="ml-1.5 text-sm font-normal text-navy-muted">Latest Writing</span>
          </h2>
        </div>
        <NuxtLink
          to="/writing"
          class="inline-flex items-center gap-1 text-xs font-semibold text-navy-muted transition-colors hover:text-navy md:text-sm"
        >
          <span>看更多文章</span>
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>

      <div v-if="recentPosts.length > 0" class="grid gap-6 md:grid-cols-3">
        <WritingCard
          v-for="post in recentPosts"
          :key="post.slug"
          :item="post"
        />
      </div>
      <div
        v-else
        class="rounded-2xl border border-dashed border-line bg-white/60 px-6 py-10 text-center"
      >
        <p class="text-sm text-navy-muted">
          文章陸續整理中，歡迎先瀏覽精選作品。
        </p>
      </div>
    </section>

    <!-- About Preview -->
    <section class="mx-auto max-w-6xl px-6 py-12 md:px-10">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
        <h2 class="text-lg font-bold text-navy md:text-xl">
          關於我
          <span class="ml-1.5 text-sm font-normal text-navy-muted">About</span>
        </h2>
      </div>

      <div class="grid gap-6 rounded-2xl border border-line bg-white p-6 md:grid-cols-12 md:items-center md:p-8">
        <div class="md:col-span-6">
          <p class="text-sm leading-relaxed text-navy-muted md:text-base">
            從網頁與視覺設計出發，延伸至前端工程與產品開發。喜歡用清晰的架構、柔和的視覺語言，把複雜需求整理成好用的數位工具。
          </p>
        </div>

        <div class="flex flex-wrap gap-2 md:col-span-4">
          <span class="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy">Vue / Nuxt</span>
          <span class="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy">TypeScript</span>
          <span class="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy">Tailwind CSS</span>
          <span class="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy">UI/UX</span>
          <span class="rounded-full bg-ivory px-3 py-1 text-xs font-medium text-navy">AI Workflow</span>
        </div>

        <div class="md:col-span-2 md:text-right">
          <NuxtLink
            to="/about"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-opacity hover:opacity-75"
          >
            <span>了解更多</span>
            <span aria-hidden="true">&rarr;</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section class="mx-auto max-w-6xl px-6 pb-20 pt-8 md:px-10">
      <div class="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-white px-6 py-8 sm:flex-row sm:items-center md:px-8">
        <div>
          <h2 class="text-base font-bold text-navy">Contact</h2>
          <p class="mt-1 text-sm text-navy-muted">
            歡迎透過 Email 聯繫合作或技術交流。
          </p>
        </div>
        <a
          :href="`mailto:${SITE_CONTACT_EMAIL}`"
          class="inline-flex items-center rounded-full border border-navy/25 bg-ivory px-5 py-2 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-white"
        >
          {{ SITE_CONTACT_EMAIL }}
        </a>
      </div>
    </section>
  </div>
</template>
