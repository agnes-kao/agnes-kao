<script setup lang="ts">
import { SITE_CONTACT_EMAIL, SITE_GITHUB_URL } from '~/utils/site'

useSeoMeta({
  title: 'About — Agnes Kao.',
  description: '關於 Agnes Kao. 的背景、工作經歷與專業技能。'
})

const philosophyItems = [
  {
    title: '設計與工程的雙向語言',
    description: '重視視覺細節與前端實作之間的一致性，把設計規格落實為好維護的介面與元件。',
    cardClass: 'bg-explorer-blue/45 border-explorer-blue/80'
  },
  {
    title: '結構規範與持續維護',
    description: '重視文件化規範、元件化架構與清楚的程式碼結構，追求好協作、好擴展的開發品質。',
    cardClass: 'bg-soft-green/55 border-soft-green/90'
  },
  {
    title: '個人產品與 AI 協作',
    description: '結合 AI 輔助工作流，持續探索從需求釐清、原型驗證到上線的完整開發流程。',
    cardClass: 'bg-soft-purple/55 border-soft-purple/90'
  }
]

const experienceItems = [
  {
    period: '2024–現在',
    title: '個人產品與 AI 協作',
    tag: 'Personal Projects',
    tagClass: 'bg-soft-yellow text-navy',
    dotClass: 'bg-[#dfb663]',
    summary: '探索需求規劃、原型設計與全端實作，開發 CoverMap、Meowgic Snap 等個人專案，並持續優化 AI 協作工作流。'
  },
  {
    period: '2023–2026',
    title: '前端工程師',
    tag: '一零四人力銀行',
    tagClass: 'bg-soft-green text-navy',
    dotClass: 'bg-[#78b895]',
    summary: '參與招募管理（VIP）產品核心模組開發、後台系統重構與履歷點數分配功能。'
  },
  {
    period: '2020–2022',
    title: '前端工程師',
    tag: '系統與數據平台專案',
    tagClass: 'bg-explorer-blue text-navy',
    dotClass: 'bg-[#7aa7df]',
    summary: '從 0 到 1 建置印尼稅務系統 TaxBI、證書管理系統 CodeCert 與 LuckyDraw 開獎管理介面。'
  },
  {
    period: '前期經歷',
    title: '網頁設計與多媒體視覺設計',
    tag: 'Design & Web',
    tagClass: 'bg-coral text-navy',
    dotClass: 'bg-[#d9a490]',
    summary: '累積品牌視覺、網站版面與互動介面設計經驗，建立對字體、色彩、版面與響應式設計的敏感度。'
  }
]

const skillGroups = [
  {
    title: '前端技術',
    subtitle: 'Frontend',
    items: ['Vue 2/3', 'Nuxt 4', 'TypeScript', 'Tailwind CSS', 'Vuex / Pinia', 'RESTful API']
  },
  {
    title: '全端與雲端',
    subtitle: 'Fullstack & Cloud',
    items: ['Cloudflare Pages', 'Workers', 'Node.js', 'Git / GitHub', 'PWA', 'SQLite']
  },
  {
    title: '設計與產品',
    subtitle: 'UI/UX & Design',
    items: ['Figma', 'Web Design', 'Design System', 'RWD', '元件化介面']
  },
  {
    title: '工作流與協作',
    subtitle: 'Workflow',
    items: ['AI Workflow', 'AGENTS.md', 'Agile / Sprint', 'Jest / MSW', 'Jira / Confluence']
  }
]

const interestItems = [
  {
    title: '產品與工具實驗',
    description: '把日常遇到的重複流程或痛點整理成小工具，從小範圍 MVP 開始驗證。',
    dotClass: 'bg-[#78b895]'
  },
  {
    title: '文字與日常觀察',
    description: '透過技術筆記與隨筆紀錄開發脈絡、問題排查過程與工具探索心得。',
    dotClass: 'bg-[#dfb663]'
  },
  {
    title: '技術與架構閱讀',
    description: '持續關注前端架構、設計系統與 AI 協作流程的實務整理與演進。',
    dotClass: 'bg-[#a993d2]'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-6 pb-20 pt-14 md:px-10 md:pt-20">
    <!-- Page Heading aligned with Work & Writing (no 01 | Introduction kicker) -->
    <header class="relative pb-10">
      <img
        src="/images/decor/header-bg-about.svg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none absolute -top-8 left-0 h-48 w-full max-w-6xl select-none object-cover object-left"
      >

      <div class="relative z-10">
        <h1 class="text-4xl font-bold tracking-tight text-navy md:text-5xl">
          About
        </h1>
        <p class="mt-3 max-w-2xl text-base text-navy-muted">
          從設計思維出發，在程式與日常中實踐細緻、穩固的數位產品。
        </p>
      </div>
    </header>

    <!-- Intro Card (Left Identity + Right Philosophy matching about.jpeg) -->
    <section class="grid gap-8 rounded-2xl border border-line bg-white p-6 md:grid-cols-12 md:p-8">
      <div class="flex flex-col justify-between md:col-span-5">
        <div>
          <div
            class="flex h-20 w-20 items-center justify-center rounded-2xl border border-line bg-ivory shadow-xs"
            aria-hidden="true"
          >
            <span class="text-2xl font-bold tracking-tight text-navy">AK.</span>
          </div>

          <h2 class="mt-5 text-2xl font-bold text-navy">
            高慈謙
            <span class="ml-1.5 text-lg font-semibold text-navy-muted">Agnes Kao</span>
          </h2>
          <p class="mt-1 text-sm font-medium text-navy-muted">
            網頁設計 × 前端開發
          </p>
          <p class="mt-4 text-sm leading-relaxed text-navy-muted">
            從網頁與視覺設計延伸至前端系統開發，透過這個網站整理作品、開發過程、架構決策與技術筆記。
          </p>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-2.5">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-navy">
            <svg class="h-3.5 w-3.5 text-[#d97b66]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>新北</span>
          </span>
          <a
            :href="`mailto:${SITE_CONTACT_EMAIL}`"
            class="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy/40 hover:bg-white"
          >
            <svg class="h-3.5 w-3.5 text-navy-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            <span>{{ SITE_CONTACT_EMAIL }}</span>
          </a>
          <a
            :href="SITE_GITHUB_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy/40 hover:bg-white"
          >
            <svg class="h-3.5 w-3.5 text-navy-muted" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
            </svg>
            <span>GitHub</span>
            <span aria-hidden="true" class="text-navy-muted">↗</span>
          </a>
        </div>
      </div>

      <div class="md:col-span-7 md:border-l md:border-line/70 md:pl-8">
        <h3 class="text-sm font-bold text-navy md:text-base">
          關於我的工作方式
          <span class="ml-1.5 text-xs font-normal text-navy-muted">My Philosophy</span>
        </h3>

        <div class="mt-4 space-y-3.5">
          <div
            v-for="item in philosophyItems"
            :key="item.title"
            class="rounded-xl border px-5 py-4"
            :class="item.cardClass"
          >
            <h4 class="text-sm font-bold text-navy">
              {{ item.title }}
            </h4>
            <p class="mt-1 text-xs leading-relaxed text-navy-muted md:text-sm">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 02 Career Journey (open vertical timeline directly on Warm Ivory canvas) -->
    <section class="mt-14">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
        <h2 class="text-lg font-bold text-navy md:text-xl">
          職涯歷程
          <span class="ml-1.5 text-sm font-normal text-navy-muted">Career Journey</span>
        </h2>
      </div>

      <ol class="space-y-6">
        <li
          v-for="(item, index) in experienceItems"
          :key="`${item.period}-${item.title}`"
          class="relative flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6"
        >
          <span class="w-24 shrink-0 pt-0.5 text-xs font-bold tracking-wide text-navy sm:text-right sm:text-sm">
            {{ item.period }}
          </span>

          <div class="relative flex flex-1 items-start gap-4 pb-1">
            <!-- Vertical timeline line connecting dots directly on Warm Ivory -->
            <span
              v-if="index < experienceItems.length - 1"
              class="pointer-events-none absolute -bottom-6 left-[5px] top-4 w-px bg-line"
              aria-hidden="true"
            />
            <span
              class="relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-explorer-blue/40"
              :class="item.dotClass"
              aria-hidden="true"
            />
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-sm font-bold text-navy md:text-base">
                  {{ item.title }}
                </h3>
                <span
                  class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                  :class="item.tagClass"
                >
                  {{ item.tag }}
                </span>
              </div>
              <p class="mt-1.5 text-sm leading-relaxed text-navy-muted">
                {{ item.summary }}
              </p>
            </div>
          </div>
        </li>
      </ol>
    </section>

    <!-- 03 Skills & Tools (2x2 Grid) -->
    <section class="mt-14">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
        <h2 class="text-lg font-bold text-navy md:text-xl">
          專業技能
          <span class="ml-1.5 text-sm font-normal text-navy-muted">Skills &amp; Tools</span>
        </h2>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="group in skillGroups"
          :key="group.title"
          class="rounded-2xl border border-line bg-white p-6"
        >
          <h3 class="text-sm font-bold text-navy md:text-base">
            {{ group.title }}
            <span class="ml-1.5 text-xs font-normal text-navy-muted">{{ group.subtitle }}</span>
          </h3>
          <div class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="skill in group.items"
              :key="skill"
              class="rounded-full border border-line/80 bg-ivory px-3 py-1 text-xs font-medium text-navy"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 04 Focus & Interests (3 Columns) -->
    <section class="mt-14">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
        <h2 class="text-lg font-bold text-navy md:text-xl">
          關注與探索
          <span class="ml-1.5 text-sm font-normal text-navy-muted">Interests</span>
        </h2>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <div
          v-for="item in interestItems"
          :key="item.title"
          class="rounded-2xl border border-line bg-white p-6"
        >
          <div class="flex items-center gap-2.5">
            <span class="h-2.5 w-2.5 shrink-0 rounded-full" :class="item.dotClass" aria-hidden="true" />
            <h3 class="text-sm font-bold text-navy">
              {{ item.title }}
            </h3>
          </div>
          <p class="mt-2.5 text-sm leading-relaxed text-navy-muted">
            {{ item.description }}
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
