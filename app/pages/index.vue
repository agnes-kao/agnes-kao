<script setup lang="ts">
import { SITE_CONTACT_EMAIL } from '~/utils/site'
import { useParallaxScroll, useScrollReveal } from '~/composables/useScrollMotion'

useSeoMeta({
  title: 'Agnes Kao.',
  description: '前端開發、網頁設計、輕量部署與 AI 協作工作流。'
})

useScrollReveal()
const { getParallaxStyle } = useParallaxScroll(28)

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

const services = [
  {
    title: '介面設計與設計規範',
    subtitle: 'UI / Design System',
    audience: '適合準備把想法做成產品，或畫面風格分散的團隊。',
    description: '梳理操作流程與版面層次，透過 AI 協作把色彩、字級與常用元件整理成清楚的規範，讓畫面一致，設計與開發也更好對焦。',
    cardClass: 'bg-explorer-blue/45 border-explorer-blue/80',
    dotClass: 'bg-accent-blue'
  },
  {
    title: '前端開發與輕量部署',
    subtitle: 'Frontend / Deployment',
    audience: '適合管理後台、數據介面、形象網站與小型工具上線。',
    description: '實作支援手機與桌機的互動介面並完成資料串接；小型專案也能一併處理基礎資料儲存、登入與網域上線。',
    cardClass: 'bg-soft-green/55 border-soft-green/90',
    dotClass: 'bg-accent-green'
  },
  {
    title: 'MVP 試做與 AI 協作',
    subtitle: 'Prototype / AI Workflow',
    audience: '適合有初步構想、想先用小範圍驗證或建立開發規範的專案。',
    description: '先釐清最核心的功能範圍，搭配 AI 協助整理需求文件、設計規範與專案規則，加快試做速度，也讓後續好維護、好交接。',
    cardClass: 'bg-soft-purple/55 border-soft-purple/90',
    dotClass: 'bg-accent-purple'
  }
]

const processSteps = [
  {
    title: '釐清問題與範圍',
    description: '一起盤點使用者、現有流程與優先順序，先釐清要做什麼、暫時不做什麼。',
    dotClass: 'bg-accent-blue'
  },
  {
    title: '設計規範與原型',
    description: '整理資訊架構、畫面原型與共用規範，動手開發前先對齊共識。',
    dotClass: 'bg-accent-green'
  },
  {
    title: '開發與整合驗證',
    description: '依規格實作介面與功能，搭配 AI 協作與自動檢查，邊做邊調整細節。',
    dotClass: 'bg-accent-yellow'
  },
  {
    title: '交付與文件化',
    description: '交付可維護的程式碼與規範文件，確保團隊、合作方或 AI 都能接手維護。',
    dotClass: 'bg-accent-purple'
  }
]

const contactTopics = [
  '介面與設計規範',
  '網站與後台開發',
  'MVP 試做與上線',
  'AI 協作流程'
]
</script>

<template>
  <div class="relative isolate overflow-clip">
    <!-- Subtle organic pastel background matching home.jpeg -->
    <img
      src="/images/decor/page-bg-home.svg"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full object-cover object-top md:block"
      :style="getParallaxStyle(0.18, 180)"
    >
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 overflow-hidden md:hidden"
      :style="getParallaxStyle(0.14, 120)"
    >
      <span class="absolute -right-24 top-16 h-64 w-64 rounded-full bg-soft-yellow/55" />
      <span class="absolute -left-24 top-[22%] h-56 w-56 rounded-full bg-coral/40" />
      <span class="absolute -right-20 top-[44%] h-64 w-64 rounded-full bg-explorer-blue/50" />
      <span class="absolute -left-20 top-[68%] h-60 w-60 rounded-full bg-soft-green/55" />
      <span class="absolute -right-24 bottom-12 h-64 w-64 rounded-full bg-soft-purple/50" />
    </div>

    <!-- Hero -->
    <section class="mx-auto max-w-6xl px-6 pb-14 pt-14 md:px-10 md:pb-20 md:pt-20">
      <div class="grid items-center gap-10 md:grid-cols-12">
        <div class="md:col-span-6">
          <h1 class="relative inline-block text-5xl font-bold tracking-tight text-navy md:text-6xl">
            <img
              src="/images/decor/hero-ticks.svg"
              alt=""
              aria-hidden="true"
              class="pointer-events-none absolute -left-8 -top-6 h-10 w-10 select-none"
              :style="getParallaxStyle(-0.16, 64)"
            >
            Agnes Kao.
          </h1>
          <div class="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#services"
              class="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>我擅長做什麼</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              :href="`mailto:${SITE_CONTACT_EMAIL}`"
              class="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-white/80 px-6 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-white"
            >
              <span>我們聊聊</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        <!-- Hero geometric abstract visual matching home.jpeg -->
        <div class="hidden md:col-span-6 md:flex md:justify-end" aria-hidden="true">
          <img
            src="/images/decor/hero-visual.svg"
            alt=""
            class="h-auto w-full max-w-[460px] select-none"
            :style="getParallaxStyle(0.28, 96)"
          >
        </div>
      </div>
    </section>

    <!-- Services -->
    <section id="services" data-reveal class="mx-auto scroll-mt-24 max-w-6xl px-6 py-10 md:px-10">
      <SectionHeading title="我擅長做什麼" subtitle="What I Do" />

      <div class="grid gap-5 md:grid-cols-3">
        <article
          v-for="service in services"
          :key="service.title"
          class="flex flex-col rounded-2xl border p-6 transition-all hover:-translate-y-0.5 hover:border-navy/20"
          :class="service.cardClass"
        >
          <div class="flex items-center gap-2">
            <span
              class="h-2.5 w-2.5 shrink-0 rounded-full"
              :class="service.dotClass"
              aria-hidden="true"
            />
            <span class="text-xs font-medium text-navy-muted">
              {{ service.subtitle }}
            </span>
          </div>

          <h3 class="mt-3 text-base font-bold text-navy md:text-lg">
            {{ service.title }}
          </h3>

          <p class="mt-2 text-xs font-medium leading-relaxed text-navy/80">
            {{ service.audience }}
          </p>

          <p class="mt-2.5 flex-1 text-sm leading-relaxed text-navy-muted">
            {{ service.description }}
          </p>
        </article>
      </div>
    </section>

    <!-- Process (4-stage timeline with colored dots) -->
    <section id="process" data-reveal class="mx-auto scroll-mt-24 max-w-6xl px-6 py-12 md:px-10">
      <SectionHeading title="怎麼一起做" subtitle="How We Work" margin-class="mb-8" />

      <div class="relative">
        <div
          class="pointer-events-none absolute left-[12.5%] right-[12.5%] top-2.5 hidden h-px bg-line md:block"
          aria-hidden="true"
        />

        <ol class="flex flex-col md:grid md:grid-cols-4 md:gap-5">
          <li
            v-for="stage in processSteps"
            :key="stage.title"
            class="group relative flex items-stretch gap-4 md:flex-col md:items-center md:gap-0 md:text-center"
          >
            <div
              class="flex flex-col items-center md:block"
              aria-hidden="true"
            >
              <div class="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white shadow-xs ring-1 ring-line/80">
                <span
                  class="h-2.5 w-2.5 rounded-full"
                  :class="stage.dotClass"
                />
              </div>
              <span class="w-px flex-1 bg-line group-last:hidden md:hidden" />
            </div>

            <div class="pb-7 group-last:pb-0 md:pb-0">
              <h3 class="text-sm font-bold leading-5 text-navy md:mt-4 md:text-[15px]">
                {{ stage.title }}
              </h3>
              <p class="mt-1.5 text-xs leading-relaxed text-navy-muted">
                {{ stage.description }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- Selected Works (1x3 tinted horizontal cards) -->
    <section data-reveal class="mx-auto max-w-6xl px-6 py-10 md:px-10">
      <SectionHeading title="精選作品" subtitle="Selected Works">
        <template #action>
          <NuxtLink
            to="/work"
            class="inline-flex items-center gap-1 text-xs font-semibold text-navy-muted transition-colors hover:text-navy md:text-sm"
          >
            <span>看更多作品</span>
            <span aria-hidden="true">&rarr;</span>
          </NuxtLink>
        </template>
      </SectionHeading>

      <div class="grid gap-5 md:grid-cols-3">
        <WorkCard
          v-for="item in topWorks"
          :key="item.slug"
          :item="item"
          horizontal
        />
      </div>
    </section>

    <!-- Latest Writing (compact borderless 1x3 cards) -->
    <section data-reveal class="mx-auto max-w-6xl px-6 py-10 md:px-10">
      <SectionHeading title="最新文章" subtitle="Latest Writing">
        <template #action>
          <NuxtLink
            to="/writing"
            class="inline-flex items-center gap-1 text-xs font-semibold text-navy-muted transition-colors hover:text-navy md:text-sm"
          >
            <span>看更多文章</span>
            <span aria-hidden="true">&rarr;</span>
          </NuxtLink>
        </template>
      </SectionHeading>

      <div v-if="recentPosts.length > 0" class="grid gap-5 md:grid-cols-3">
        <WritingCard
          v-for="post in recentPosts"
          :key="post.slug"
          :item="post"
          compact
        />
      </div>
      <div
        v-else
        class="rounded-2xl border border-dashed border-line bg-white/50 px-6 py-10 text-center"
      >
        <p class="text-sm text-navy-muted">
          文章陸續整理中，歡迎先瀏覽精選作品。
        </p>
      </div>
    </section>

    <!-- Light Contact CTA -->
    <section data-reveal class="mx-auto max-w-6xl px-6 pb-20 pt-10 md:px-10">
      <div class="relative overflow-hidden rounded-2xl border border-line/70 bg-white/50 p-6 backdrop-blur-[2px] md:p-8">
        <!-- Geometric pastel accents matching site visual system -->
        <div class="pointer-events-none hidden md:block" aria-hidden="true">
          <span class="animate-gentle-float-slow absolute -bottom-6 right-12 h-16 w-16 rounded-full bg-accent-green-soft/45" />
          <span class="absolute -top-5 right-28 h-12 w-12 rotate-12 rounded-xl bg-accent-blue-soft/45" />
          <span class="animate-gentle-float absolute bottom-3 right-3 h-7 w-7 rounded-full bg-accent-purple/55" />
          <span class="absolute right-5 top-4 h-3 w-3 rounded-sm bg-accent-yellow-bright" />
        </div>

        <div class="relative z-10 grid gap-6 md:grid-cols-12 md:items-center">
          <div class="md:col-span-5">
            <h2 class="text-lg font-bold text-navy md:text-xl">
              有想做的東西，或卡住的介面？
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-navy-muted">
              不管是從零試做小工具，還是把現有畫面整理乾淨，不用想得很完整也沒關係，寄信跟我聊聊目前的狀況，再一起看怎麼往下做。
            </p>
          </div>

          <div class="flex flex-wrap gap-2 md:col-span-4">
            <span
              v-for="topic in contactTopics"
              :key="topic"
              class="rounded-full border border-line/80 bg-white/75 px-3.5 py-1 text-xs font-medium text-navy"
            >
              {{ topic }}
            </span>
          </div>

          <div class="md:col-span-3 md:text-right">
            <a
              :href="`mailto:${SITE_CONTACT_EMAIL}`"
              class="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white/90 px-5 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-white md:text-sm"
            >
              <SocialIcon name="mail" size-class="h-4 w-4 text-navy-muted" />
              <span>{{ SITE_CONTACT_EMAIL }}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
