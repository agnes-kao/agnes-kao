<script setup lang="ts">
import { SITE_CONTACT_EMAIL, SITE_GITHUB_URL } from '~/utils/site'

useSeoMeta({
  title: 'About — Agnes Kao.',
  description: '關於 Agnes Kao. 的背景、工作經歷與關注領域。'
})

const experienceItems = [
  {
    period: '2023–2026',
    title: '前端工程師',
    company: '一零四人力銀行',
    summary: '參與招募管理（VIP）產品核心模組開發、後台系統重構與履歷點數分配功能。'
  },
  {
    period: '2020–2022',
    title: '前端工程師',
    company: '系統與數據平台專案',
    summary: '從 0 到 1 建置印尼稅務系統 TaxBI、證書管理系統 CodeCert 與 LuckyDraw 開獎管理介面。'
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-6 pb-20 pt-14 md:px-10 md:pt-20">
    <!-- AK. Geometric Badge + Intro with exported SVG background matching about.jpeg -->
    <section class="relative flex flex-col gap-8 sm:flex-row sm:items-center">
      <img
        src="/images/decor/header-bg-about.svg"
        alt=""
        aria-hidden="true"
        class="pointer-events-none absolute -top-8 left-0 h-48 w-full max-w-6xl select-none object-cover object-left"
      >
      <div
        class="relative z-10 flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-line bg-white shadow-sm"
        aria-hidden="true"
      >
        <span class="text-2xl font-bold tracking-tight text-navy">AK.</span>
      </div>

      <div class="relative z-10">
        <h1 class="text-4xl font-bold tracking-tight text-navy md:text-5xl">
          About
        </h1>
        <p class="mt-3 max-w-xl text-base leading-relaxed text-navy-muted">
          我是 Agnes Kao.（高慈謙），專注於網頁設計、前端開發與 AI 協作工作流，透過這個網站整理作品、開發過程與技術筆記。
        </p>
      </div>
    </section>

    <!-- Experience -->
    <section class="mt-14">
      <div class="mb-6 flex items-center gap-3">
        <span class="h-px w-6 bg-navy/40" aria-hidden="true" />
        <h2 class="text-lg font-bold text-navy">
          工作經歷
          <span class="ml-1.5 text-sm font-normal text-navy-muted">Experience</span>
        </h2>
      </div>

      <ol class="divide-y divide-line rounded-2xl border border-line bg-white">
        <li
          v-for="item in experienceItems"
          :key="`${item.period}-${item.company}`"
          class="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:gap-8"
        >
          <span class="w-28 shrink-0 text-xs font-medium text-navy-muted">
            {{ item.period }}
          </span>
          <div>
            <h3 class="text-base font-semibold text-navy">
              {{ item.title }}
              <span class="ml-2 text-sm font-normal text-navy-muted">{{ item.company }}</span>
            </h3>
            <p class="mt-1.5 text-sm leading-relaxed text-navy-muted">
              {{ item.summary }}
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Links -->
    <section class="mt-12 rounded-2xl border border-line bg-white p-6 md:p-8">
      <h2 class="text-base font-bold text-navy">Contact</h2>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <a
          :href="`mailto:${SITE_CONTACT_EMAIL}`"
          class="inline-flex items-center rounded-full bg-navy px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          {{ SITE_CONTACT_EMAIL }}
        </a>
        <a
          :href="SITE_GITHUB_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center rounded-full border border-line bg-ivory px-5 py-2 text-sm font-medium text-navy transition-colors hover:border-navy"
        >
          GitHub
        </a>
      </div>
    </section>
  </div>
</template>
