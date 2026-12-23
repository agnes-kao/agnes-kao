<script setup lang="ts">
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

const careerStages = [
  {
    step: '01',
    title: '網頁設計與視覺設計',
    description: '多媒體與網頁視覺、品牌網站',
    dotClass: 'bg-[#7aa7df]'
  },
  {
    step: '02',
    title: '網頁設計 × 前端開發',
    description: 'UI 實作、RWD 與前後端串接',
    dotClass: 'bg-[#78b895]'
  },
  {
    step: '03',
    title: '跨領域專案與系統開發',
    description: '企業後台、TaxBI 與 CodeCert',
    dotClass: 'bg-[#dfb663]'
  },
  {
    step: '04',
    title: '個人產品與 AI 協作',
    description: 'Nuxt 全端開發、AI 協作工作流',
    dotClass: 'bg-[#a993d2]'
  }
]

const aboutSkills = [
  'Vue / Nuxt',
  'UI/UX',
  'AI Workflow',
  'Design System',
  'TypeScript',
  'Tailwind CSS'
]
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
    <section class="mx-auto max-w-6xl px-6 pb-14 pt-14 md:px-10 md:pb-20 md:pt-20">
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
          <div class="mt-9 flex flex-wrap items-center gap-3">
            <NuxtLink
              to="/work"
              class="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <span>探索我的作品</span>
              <span aria-hidden="true">&rarr;</span>
            </NuxtLink>
            <NuxtLink
              to="/about"
              class="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-white/80 px-6 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-white"
            >
              <span>關於我</span>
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

    <!-- Selected Works (1x3 tinted horizontal cards) -->
    <section class="mx-auto max-w-6xl px-6 py-10 md:px-10">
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

      <div class="grid gap-5 md:grid-cols-3">
        <WorkCard
          v-for="item in topWorks"
          :key="item.slug"
          :item="item"
          horizontal
        />
      </div>
    </section>

    <!-- Career Experience (4-stage horizontal timeline matching home.jpeg) -->
    <section class="mx-auto max-w-6xl px-6 py-12 md:px-10">
      <div class="mb-8 flex items-end justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
          <h2 class="text-lg font-bold text-navy md:text-xl">
            工作經歷
            <span class="ml-1.5 text-sm font-normal text-navy-muted">Career Experience</span>
          </h2>
        </div>
        <NuxtLink
          to="/about"
          class="inline-flex items-center gap-1 text-xs font-semibold text-navy-muted transition-colors hover:text-navy md:text-sm"
        >
          <span>完整經歷</span>
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>

      <div class="relative">
        <div
          class="pointer-events-none absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-line md:block"
          aria-hidden="true"
        />

        <ol class="grid gap-8 md:grid-cols-4 md:gap-5">
          <li
            v-for="stage in careerStages"
            :key="stage.step"
            class="relative flex flex-col items-start md:items-center md:text-center"
          >
            <div class="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/90 text-xs font-bold tracking-wider text-navy shadow-xs">
              {{ stage.step }}
              <span
                class="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full"
                :class="stage.dotClass"
                aria-hidden="true"
              />
            </div>
            <h3 class="mt-4 text-sm font-bold text-navy md:text-[15px]">
              {{ stage.title }}
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-navy-muted">
              {{ stage.description }}
            </p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Latest Writing (compact borderless 1x3 cards matching home.jpeg) -->
    <section class="mx-auto max-w-6xl px-6 py-10 md:px-10">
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

    <!-- About Preview (translucent airy surface matching home.jpeg) -->
    <section class="mx-auto max-w-6xl px-6 pb-20 pt-10 md:px-10">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
        <h2 class="text-lg font-bold text-navy md:text-xl">
          關於我
          <span class="ml-1.5 text-sm font-normal text-navy-muted">About</span>
        </h2>
      </div>

      <div class="relative overflow-hidden rounded-2xl border border-line/70 bg-white/50 p-6 backdrop-blur-[2px] md:p-8">
        <!-- Geometric pastel accents on far right matching home.jpeg -->
        <div class="pointer-events-none hidden md:block" aria-hidden="true">
          <span class="absolute -bottom-6 right-12 h-16 w-16 rounded-full bg-[#7bc0a6]/45" />
          <span class="absolute -top-5 right-28 h-12 w-12 rotate-12 rounded-xl bg-[#8eb8e5]/45" />
          <span class="absolute bottom-3 right-3 h-7 w-7 rounded-full bg-[#a993d2]/55" />
          <span class="absolute right-5 top-4 h-3 w-3 rounded-sm bg-[#f5c962]" />
        </div>

        <div class="relative z-10 grid gap-6 md:grid-cols-12 md:items-center">
          <div class="md:col-span-5">
            <p class="text-sm leading-relaxed text-navy-muted md:text-base">
              從網頁與視覺設計出發，延伸至前端工程與產品開發。喜歡用清晰的架構、柔和的視覺語言，把複雜需求整理成好用的數位工具。
            </p>
          </div>

          <div class="flex flex-wrap gap-2 md:col-span-5">
            <span
              v-for="skill in aboutSkills"
              :key="skill"
              class="rounded-full border border-line/80 bg-white/75 px-3.5 py-1 text-xs font-medium text-navy"
            >
              {{ skill }}
            </span>
          </div>

          <div class="md:col-span-2 md:text-right">
            <NuxtLink
              to="/about"
              class="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/85 px-4 py-2 text-xs font-semibold text-navy transition-colors hover:border-navy hover:bg-white"
            >
              <span>了解更多</span>
              <span aria-hidden="true">&rarr;</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
