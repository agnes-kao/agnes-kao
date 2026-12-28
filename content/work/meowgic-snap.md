---
title: "神機喵算 Meowgic Snap"
slug: "meowgic-snap"
year: "2026"
category: "personal-projects"
homeFeatured: true
workFeatured: true
order: 2
hasDetail: true
status: "已上線"
role: ["產品規劃", "UI/UX", "全端開發"]
company: "個人專案"
tags: ["Nuxt 4", "Tailwind CSS", "Shadcn Vue", "Supabase", "Resend", "Cloudflare Pages", "Claude Code", "Copilot", "ChatGPT", "Gemini"]
summary: "為現金發薪設計的面額拆解與對帳工具，將繁瑣的換鈔計算轉化為防錯、可回查的發薪流程。"
cover: "/images/projects/meowgic-snap.png"
demoUrl: "https://meowgic-snap.agnes-kao.cc"
repoUrl: ""
relatedWriting:
  - "money-snap-v040-workflow"
  - "money-snap-v040-context"
  - "money-snap-v010"
heroImage: "/images/projects/detail/meowgic-snap/hero.png"
---

## 產品理念與背景痛點
源自妹妹工作室每月發放現金薪資的真實需求。每個月初，負責發薪的人總得先整理資料，再反覆計算每個人該領的金額，接著煩惱「銀行要換多少張千元鈔、百元鈔？」、「如果百鈔不夠怎麼辦？」這類工作沒有創造性，卻不能出任何差錯。

真正卡住時間的往往不是公式，而是每次來源資料格式都不一致（Excel、CSV、或從系統複製出來帶有千分位與貨幣符號的文字），整理格式比計算本身更花力氣。因此決定重新設計整套流程，先推出純瀏覽器本地運算的 PWA 工具 **幫你算兌 Money Snap（v0.1.0～v0.4.0）** 驗證流程與防錯機制，再進一步演進為具備雲端紀錄功能的 **神機喵算 Meowgic Snap**。

## 系統架構與設計決策
- **先在本地驗證，再決定上雲**：初代 Money Snap 不設後端，解析、計算與匯出都在瀏覽器完成，薪資資料不需上傳，先確認流程真的可用。領款總表與個人明細圖片也以 `html2canvas` 在本地產生。等到需要保存與回查紀錄，才在 Meowgic Snap 以 Nuxt 4 搭配 Supabase 加入會員與雲端紀錄。
- **把防錯放進計算流程**：貼上的資料支援彈性格式解析，格式有誤時自動反白定位該行。計算後再比對「輸入總額」與「面額拆解總額」，兩者不符就不顯示結果並提示差額，避免發薪的人拿著錯誤的數字去銀行。
- **可調整的面額拆解**：銀行缺少某種鈔券或硬幣時，可以直接停用該面額，由系統從大到小改用其餘面額遞補。這也代表停用 1 元後可能出現找不開的餘額，因此介面會標示「建議保留」，由對帳機制守住最後一關。
- **無密碼登入與資料隔離**：整合 Supabase Auth 與 Resend SMTP，以 Magic Link 登入，每月只用一次的工具不必再多記一組密碼。紀錄上雲後，透過 PostgreSQL RLS 在資料庫層限制每位使用者只能存取自己的資料，並部署於 Cloudflare Pages 與自訂子網域。
- **兼顧親和感與辨識度的介面設計**：以貓咪主題降低對帳壓力，但可愛只放在語氣，金額、規則與錯誤說明一律寫清楚；並透過形狀與色彩層次區分紙鈔、硬幣與重點面額，領款時一眼就能分辨。
- **以 Design Tokens 支撐雙主題與協作**：統一以 `--ms-*` CSS 變數管理色彩、字體與間距，讓淺深雙主題共用同一套元件。只抽出頁面實際重複的元件，並將基礎無障礙規範寫入文件，讓後續由人或 AI 接手時有同一份依據。

## 成果與反思
目前 **Meowgic Snap** 已正式上線，完成從純本地 PWA 驗證工具（Money Snap）到具備雲端紀錄、無密碼登入與雙主題設計系統的完整演進。

相較於初代 Money Snap 幾乎將畫面與技術交由 AI 執行來快速驗證流程，重構為 Meowgic Snap 除了挑戰更完整的全端架構，也刻意投入時間調校操作上的過渡動畫與介面細節，去掉 AI 生成介面的制式感，讓工具用起來更有人味。

同時，這個專案也改變了我與 AI 協作的方式：不急著寫程式，而是先釐清真正的使用者與 MVP 範疇，將共識寫進 PRD、開發規格書、Design Tokens 與專案指令（Instructions），再交由 AI 依規則逐步實作。把「希望 AI 記住的工作習慣」直接寫進專案，讓跨工具與跨對話都能接上最新狀態；也讓我更確認，AI 能快速產出第一版，但真正影響工具好不好用的，依然是人對流程防錯、使用情境與細節的把關。

## 關鍵畫面與品牌視覺演進
### 產品核心介面（Light 橘白貓／Dark 黑貓）
<div class="gallery-grid gallery-2 gallery-landscape mb-8">
  <figure>
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-1.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-1.png" alt="Meowgic Snap Dark 黑貓主題首頁與空白狀態" loading="lazy">
    </a>
    <figcaption>首頁輸入與空白狀態（Dark 黑貓主題）</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-3.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-3.png" alt="Meowgic Snap 紀錄頁與現金面額拆解" loading="lazy">
    </a>
    <figcaption>紀錄頁 — 區間篩選與現金面額拆解</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-4.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-4.png" alt="Meowgic Snap 紀錄頁客製化日期選擇器" loading="lazy">
    </a>
    <figcaption>紀錄頁 — 客製化自訂日期選擇器</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-2.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-2.png" alt="Meowgic Snap 設定頁面額開關與防呆提醒" loading="lazy">
    </a>
    <figcaption>設定頁 — 面額開關與防呆提醒</figcaption>
  </figure>
</div>

### 品牌視覺演進（Money Snap → Meowgic Snap）
<div class="gallery-grid gallery-3 gallery-landscape mb-8">
  <figure class="gallery-contain">
    <a href="/images/projects/detail/meowgic-snap/money-snap-1.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/money-snap-1.png" alt="初代 Money Snap 幫你算兌圖示 v1" loading="lazy">
    </a>
    <figcaption>Money Snap（幫你算兌）圖示 v1</figcaption>
  </figure>
  <figure class="gallery-contain">
    <a href="/images/projects/detail/meowgic-snap/money-snap-2.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/money-snap-2.png" alt="Money Snap 幫你算兌圖示 v2" loading="lazy">
    </a>
    <figcaption>Money Snap（幫你算兌）圖示 v2</figcaption>
  </figure>
  <figure class="gallery-contain">
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-icon.svg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-icon.svg" alt="神機喵算 Meowgic Snap 三貓計算機主標誌" loading="lazy">
    </a>
    <figcaption>Meowgic Snap（神機喵算）主標誌</figcaption>
  </figure>
</div>

### 標準字與設計規範
<div class="gallery-grid gallery-3 gallery-landscape">
  <figure class="gallery-contain">
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-wordmark-zh.svg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-wordmark-zh.svg" alt="神機喵算中文標準字" loading="lazy">
    </a>
    <figcaption>中文標準字 — 神機喵算</figcaption>
  </figure>
  <figure class="gallery-contain">
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-wordmark-en.svg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-wordmark-en.svg" alt="Meowgic Snap 英文標準字" loading="lazy">
    </a>
    <figcaption>英文標準字 — Meowgic Snap</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/meowgic-snap/meowgic-snap-design-guide.jpg" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/meowgic-snap/meowgic-snap-design-guide.jpg" alt="神機喵算設計規範：軟萌肉球 v1.0" loading="lazy">
    </a>
    <figcaption>設計規範 v1.0（軟萌肉球，點擊放大檢視全頁）</figcaption>
  </figure>
</div>
