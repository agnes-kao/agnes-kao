---
title: "BeautyBee 社群平台"
slug: "beautybee"
year: "2018–2019"
category: "frontend"
homeFeatured: false
workFeatured: false
order: 8
hasDetail: true
status: "團隊專案（專案已停止開發）"
role: ["前端工程師"]
company: "香港商台灣邏輯媒體科技有限公司台灣分公司"
tags: ["Vue 2", "Nuxt 2", "Vuex", "Vue Router", "Element-UI", "Storybook", "RESTful API", "WebView"]
summary: "社群平台架構升級與跨端體驗整合，兼顧網頁瀏覽、快速登入與 APP 內容銜接，並收斂團隊開發規範。"
cover: "/images/projects/beautybee.png"
heroImage: "/images/projects/detail/beautybee/hero.png"
demoUrl: ""
repoUrl: ""
relatedWriting: []
---

## 專案背景與痛點
任職於**香港商台灣邏輯媒體科技有限公司台灣分公司**期間參與的 **BeautyBee** 是一套社群平台專案，前期以 Vue.js 搭配 Laravel 的 SPA 架構開發；隨著平台發展出 SSR（伺服器端渲染）需求，團隊後期將全站重構至 **Nuxt 2**。

專案面向需要順暢瀏覽社群內容並快速完成登入的使用者，同時也涉及網頁與 Native APP 之間的跨端銜接。在多人協作的架構轉換期，除了完成功能與 API 串接，也需要把元件、樣式與程式風格收斂成一致的標準，降低後續開發與維護成本。

## 核心貢獻與技術重點
### 架構重構與功能開發
- **SPA 重構至 SSR**：前期基於 Vue 2、Vue Router、Element-UI 與 jQuery 搭配 Laravel 建構 SPA，並以 **Vuex** 處理跨元件狀態管理；後期為達到 SSR 目的，與團隊共同將全站重構至 **Nuxt 2**，棄用前期的 jQuery，全面改以 JavaScript（ES5／ES6）開發。
- **第三方登入串接**：整合 Google 與 Facebook 登入 API，降低社群使用者的註冊與登入操作門檻。
- **非同步資料串接**：與後端協作串接 JSON 格式資料，採用 **Axios** 並遵循 **RESTful API** 規範，以 **Promise** 處理非同步流程。
- **跨端 WebView 與 Schema 串接**：與 APP 團隊合作，透過 **Schema 協定**實現由行動裝置網頁開啟 Native APP；並支援 APP 內的 WebView 頁面開發，讓團隊能在短時間內產出複雜的頁面內容。

### 規範化與跨職能協作
- **CDD 元件統一化**：導入 **Storybook** 落實元件驅動開發（CDD），統一共用元件規格並避免重複開發，提升介面一致性。
- **設計規範落地**：透過 **Zeplin** 與 UI 設計師溝通，將設計規範整理為共用 CSS 樣式，並將圖示轉為 **SVG**，兼顧畫面清晰度與檔案體積。
- **程式碼品質與版控**：遵循團隊 **ESLint** Programming Style 規則，搭配 Git（Command Line／GUI）進行版本控制，維持程式碼可讀性與可維護性。
- **流程與發布協作**：透過 **Jira** 建立階段性任務，讓 PM、QA 與各職能團隊同步掌握進度；並與 SRE 協作監控 **CI/CD** 狀態，熟悉透過 **GitLab** 與 **Jenkins** 完成自動化整合與發布的流程。

## 成果與反思
這個專案讓我完整參與了社群平台從 Vue SPA 演進至 Nuxt 2 SSR 的架構重構，也累積了網頁與 Native APP 透過 Schema 協定及 WebView 銜接的實務經驗。

相較於單純完成頁面開發，更關鍵的收穫是理解跨職能協作如何靠系統化機制降低摩擦——透過 Storybook、ESLint、共用樣式與 Jira 任務拆分，讓設計、前後端、APP、QA 與 SRE 都能在同一個基準上推進，並藉著與 SRE 協作建立對自動化發布流程的整體認識。

## 關鍵畫面展示
<div class="gallery-grid gallery-3 gallery-landscape">
  <figure>
    <a href="/images/projects/detail/beautybee/beautybee-2.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/beautybee/beautybee-2.jpg" alt="BeautyBee 登入頁與第三方登入" loading="lazy">
    </a>
    <figcaption>登入頁 — Google／Facebook 第三方登入串接</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/beautybee/beautybee-4.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/beautybee/beautybee-4.jpg" alt="BeautyBee 註冊興趣主題選擇" loading="lazy">
    </a>
    <figcaption>新用戶引導 — 興趣主題選擇</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/beautybee/beautybee-6.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/beautybee/beautybee-6.jpg" alt="BeautyBee 社群首頁瀑布流" loading="lazy">
    </a>
    <figcaption>社群探索首頁 — 內容瀑布流與推薦欄</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/beautybee/beautybee-8.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/beautybee/beautybee-8.jpg" alt="BeautyBee 個人主頁與貼文牆" loading="lazy">
    </a>
    <figcaption>個人主頁 — 貼文牆與追蹤資訊</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/beautybee/beautybee-12.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/beautybee/beautybee-12.jpg" alt="BeautyBee 搜尋結果頁" loading="lazy">
    </a>
    <figcaption>關鍵字搜尋結果頁</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/beautybee/beautybee-13.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/beautybee/beautybee-13.jpg" alt="BeautyBee 主題標籤專頁" loading="lazy">
    </a>
    <figcaption>話題標籤專頁</figcaption>
  </figure>
</div>
