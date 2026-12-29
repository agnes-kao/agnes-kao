<script setup lang="ts">
import { SITE_CONTACT_EMAIL } from '~/utils/site'
import { useParallaxScroll, useScrollReveal } from '~/composables/useScrollMotion'

useSeoMeta({
  title: 'About — Agnes Kao.',
  description: '關於 Agnes Kao. 的背景、工作經歷與專業技能。'
})

useScrollReveal()
const { getParallaxStyle } = useParallaxScroll(28)

const philosophyItems = [
  {
    title: '以 AI 串連設計與前端',
    description: '從介面構想、設計規範（Design Tokens）到前端元件實作，透過 AI 協作對齊細節，縮短設計到開發的落差。',
    cardClass: 'bg-explorer-blue/45 border-explorer-blue/80'
  },
  {
    title: '為人與 AI 寫好結構與規範',
    description: '重視元件化架構與文件化規則（如 AGENTS.md / Skills），讓產出一致、好驗證，也方便後續維護與交接。',
    cardClass: 'bg-soft-green/55 border-soft-green/90'
  },
  {
    title: '先釐清需求，再快速驗證',
    description: '搭配 AI 輔助整理 PRD 與核心範圍，先用小規模原型確認方向，再推進到穩定上線。',
    cardClass: 'bg-soft-purple/55 border-soft-purple/90'
  }
]

const sideProjectHighlight = {
  title: '實驗與協作專案',
  tag: 'Side Projects × AI',
  tagClass: 'bg-white/80 text-navy border border-accent-yellow/40',
  summary: '將 AI 工具（Claude、Copilot 等）導入 Side Projects，建立從需求釐清、規格擬定、原型驗證到上線部署的工作流，開發保障圖鑑 CoverMap、神機喵算 Meowgic Snap 與預約簿 Bookdex。'
}

const experienceItems = [
  {
    period: '2022/08–2026/04',
    title: '前端工程師',
    tag: '一零四資訊科技',
    tagClass: 'bg-soft-green text-navy',
    dotClass: 'bg-accent-green',
    summary: '以 Vue 2 / Vue 3（Vuex、Pinia）負責產品維運、前置工法擬定與工時估算；較大型項目繪製 UML 類別圖拆解架構，後期導入 AI 工具協助分析與單元測試，並曾擔任 Mentor 引導新人。'
  },
  {
    period: '2020/08–2022/08',
    title: '網頁前端工程師',
    tag: '酷堤康科技',
    tagClass: 'bg-explorer-blue text-navy',
    dotClass: 'bg-accent-blue',
    summary: '使用 Vue 2、Quasar、Element UI 與 HighCharts 開發系統與中控後台，包含證書管理系統 CodeCert（動態表單與 Electron.js 印表機串接）、印尼稅務系統 TaxBI（協作開發與報表圖表整合）及 LuckyDraw 開獎管理介面。'
  },
  {
    period: '2019/10–2020/08',
    title: '前端工程師',
    tag: '紅鬍子數位',
    tagClass: 'bg-explorer-blue text-navy',
    dotClass: 'bg-accent-blue',
    summary: '維護香港電商 Big Big Shop（Vue 1.0），涵蓋搜尋與購物車改版、Stripe 金流介接與跨裝置除錯；並協作 Boutir 訂單追蹤（QR code 掃描）與 CLUB Travel 搜尋列表（Google Maps API）。'
  },
  {
    period: '2018/08–2019/07',
    title: '前端工程師',
    tag: '台灣邏輯媒體',
    tagClass: 'bg-explorer-blue text-navy',
    dotClass: 'bg-accent-blue',
    summary: '開發 BeautyBee 社群平台（Vue 2、Element UI、Storybook），前期為 SPA，後期隨 SSR 需求與團隊共同重構至 Nuxt.js 2.x，並串接 Google / Facebook 登入與 WebView / Schema 喚起原生 App。'
  },
  {
    period: '2018/03–2018/08',
    title: '前端工程師',
    tag: '1828集團 - 王老吉茶館',
    tagClass: 'bg-explorer-blue text-navy',
    dotClass: 'bg-accent-blue',
    summary: '參與訂飲料 App 前期 wireframe 規劃與 POS API 規範對接，並維護點點商城 DDLife 的 RWD 切版與購物車改版。'
  },
  {
    period: '2010/04–2018/02',
    title: '網頁設計師',
    tag: '台灣角川、嚮網科技、城邦原創、星炫',
    tagClass: 'bg-coral text-navy',
    dotClass: 'bg-accent-coral-soft',
    summary: '負責 WalkerLand、JapanWalker 等大型營運網站與企業官網的視覺風格、RWD 佈局、UI/UX 優化與跨瀏覽器相容性，累積 7–8 年網頁設計基礎。'
  }
]

const skillGroups = [
  {
    title: '前端技術',
    subtitle: 'Frontend',
    items: ['Vue 2/3', 'Nuxt 4', 'React', 'TypeScript', 'Tailwind CSS', 'Vuex / Pinia', 'RESTful API']
  },
  {
    title: '全端與雲端',
    subtitle: 'Fullstack & Cloud',
    items: ['Cloudflare Pages', 'Workers', 'Supabase', 'Node.js', 'Git / GitHub', 'PWA', 'SQLite']
  },
  {
    title: '設計與產品',
    subtitle: 'UI/UX & Design',
    items: ['Figma', 'Web Design', 'Design System', 'Design Tokens', 'PRD / 規格整理', 'RWD', '元件化介面']
  },
  {
    title: '工作流與協作',
    subtitle: 'Workflow',
    items: ['AI Workflow', 'AGENTS.md', 'Skills', 'Agile / Sprint', 'Jest / MSW', 'Jira / Confluence']
  }
]

const interestItems = [
  {
    title: '三隻貓老奶奶',
    description: '平常和住在桃園的三位貓老奶奶相伴，是最單純的牽掛，也提醒自己慢下來照顧生活。',
    dotClass: 'bg-accent-yellow',
    link: {
      label: '北園三貓',
      url: 'https://www.facebook.com/miaokeeper'
    }
  },
  {
    title: '重量訓練',
    description: '持續維持重量訓練習慣，2026 年取得初級國民體適能指導員與 CPR+AED 認證。若有運動指導或體適能相關的合作需求，歡迎來信聊聊。',
    dotClass: 'bg-accent-green',
    location: '新北永和 / 桃園中壢',
    emailLabel: '來信聊聊'
  },
  {
    title: '明信片與郵票',
    description: '喜歡蒐集明信片與郵票、玩 Postcrossing，逢年過節或旅行時也會寄明信片給親友，珍惜實體質感與人之間的溫度。',
    dotClass: 'bg-accent-purple'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl overflow-clip px-6 pb-20 pt-14 md:px-10 md:pt-20">
    <!-- Page Heading aligned with Work & Writing (no 01 | Introduction kicker) -->
    <header class="relative pb-10">
      <img
        src="/images/decor/header-bg-about.svg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none absolute -top-8 left-0 h-48 w-full max-w-6xl select-none object-cover object-right md:object-left"
        :style="getParallaxStyle(0.18, 64)"
      >

      <div class="relative z-10">
        <h1 class="text-4xl font-bold tracking-tight text-navy md:text-5xl">
          About
        </h1>
        <p class="mt-3 max-w-2xl text-base text-navy-muted">
          前端開發與網頁設計背景，整理我的工作方式、經歷與日常。
        </p>
      </div>
    </header>

    <!-- Intro Card (Left Identity + Right Philosophy matching about.jpeg) -->
    <section data-reveal class="grid gap-8 rounded-2xl border border-line bg-white p-6 md:grid-cols-12 md:p-8">
      <div class="flex flex-col justify-between md:col-span-5">
        <div>
          <div class="flex items-center gap-4">
            <div
              class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-line bg-ivory shadow-xs"
              aria-hidden="true"
            >
              <span class="text-xl font-bold tracking-tight text-navy">AK.</span>
            </div>
            <div>
              <h2 class="text-2xl font-bold text-navy">
                Agnes Kao.
              </h2>
              <p class="mt-0.5 text-sm font-medium text-navy-muted">
                前端開發｜具網頁設計背景
              </p>
            </div>
          </div>
          <p class="mt-5 text-sm leading-relaxed text-navy-muted">
            網頁設計出身，對能互動、跳脫平面的東西特別有興趣——從早期 Flash (RIP)、檢視原始碼改網頁，到 2015 年和夥伴試過行動餐車創業，後來一步步轉職成為前端工程師。現在透過這個網站整理作品、開發過程與技術筆記；合作支援遠端，也歡迎雙北與桃園實體聊聊。
          </p>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-2.5">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-navy">
            <svg class="h-3.5 w-3.5 text-accent-coral" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>新北 / 桃園</span>
          </span>
          <a
            :href="`mailto:${SITE_CONTACT_EMAIL}`"
            class="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-navy transition-colors hover:border-navy/40 hover:bg-white"
          >
            <SocialIcon name="mail" size-class="h-3.5 w-3.5 text-navy-muted" />
            <span>{{ SITE_CONTACT_EMAIL }}</span>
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
    <section data-reveal class="mt-14">
      <SectionHeading title="職涯歷程" subtitle="Career Journey" />

      <div class="mb-8 rounded-2xl border border-accent-yellow/40 bg-soft-yellow/45 px-6 py-5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-accent-yellow" aria-hidden="true" />
          <h3 class="text-sm font-bold text-navy md:text-base">
            {{ sideProjectHighlight.title }}
          </h3>
          <span
            class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
            :class="sideProjectHighlight.tagClass"
          >
            {{ sideProjectHighlight.tag }}
          </span>
        </div>
        <p class="mt-2 text-sm leading-relaxed text-navy-muted">
          {{ sideProjectHighlight.summary }}
        </p>
      </div>

      <ol class="space-y-6">
        <li
          v-for="(item, index) in experienceItems"
          :key="`${item.period}-${item.title}`"
          class="relative flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6"
        >
          <span class="w-32 shrink-0 whitespace-nowrap pt-0.5 text-xs font-bold tracking-wide text-navy empty:hidden sm:text-right sm:text-sm sm:empty:block">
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
    <section data-reveal class="mt-14">
      <SectionHeading title="專業技能" subtitle="Skills & Tools" />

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
    <section data-reveal class="mt-14">
      <SectionHeading title="關注與探索" subtitle="Interests" />

      <div class="grid gap-5 md:grid-cols-3">
        <div
          v-for="item in interestItems"
          :key="item.title"
          class="flex flex-col rounded-2xl border border-line bg-white p-6"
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
          <div v-if="item.location || item.link || item.emailLabel" class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
            <span
              v-if="item.location"
              class="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory/70 px-3 py-1 text-xs font-medium text-navy"
            >
              <svg class="h-3.5 w-3.5 text-accent-coral" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{{ item.location }}</span>
            </span>
            <a
              v-if="item.link"
              :href="item.link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-xs font-medium text-navy-muted transition-colors hover:text-navy"
            >
              <span>{{ item.link.label }}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              v-if="item.emailLabel"
              :href="`mailto:${SITE_CONTACT_EMAIL}`"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-navy-muted transition-colors hover:text-navy"
            >
              <SocialIcon name="mail" size-class="h-3.5 w-3.5" />
              <span>{{ item.emailLabel }}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
