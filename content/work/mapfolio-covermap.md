---
title: "拾財探集 Mapfolio · CoverMap"
slug: "mapfolio-covermap"
year: "2026"
category: "personal-projects"
homeFeatured: true
workFeatured: true
order: 1
hasDetail: true
status: "已上線"
role: ["產品規劃", "視覺識別", "前端架構"]
company: "個人專案"
tags: ["Vue", "Cloudflare Pages", "Workers AI", "Design System", "Claude Design", "Claude Code", "Gemini", "ChatGPT"]
summary: "保單視覺化與 AI 辨識系統，將繁雜的保險條款轉化為直覺的保障圖鑑。"
cover: "/images/projects/mapfolio-cover.png"
demoUrl: "https://mapfolio-cover.agnes-kao.cc"
repoUrl: ""
relatedWriting: []
heroImage: "/images/projects/detail/mapfolio-cover/hero.png"
---

## 產品理念與背景痛點
「拾財探集 Mapfolio」以「探索、收集，拼出自己的財務樣貌」為核心理念，目標是將個人財務逐步整合成完整的「我的財務地圖（My Financial Map）」。整體規劃涵蓋四個子模組：**CoverMap 保障圖鑑**、**FlowMap 收支小帳本**、**AssetMap 資產收藏冊**，以及 **RetireMap 未來練習簿**。

作為系列首個上線的 MVP，**CoverMap 保障圖鑑**聚焦於**想盤點個人或家庭商業保險、卻不想把敏感個資交給第三方後台的人**（這一版先排除勞保、健保、車險與火險）。相較於直接列出冗長的保險條款與專有名詞，改以「8 張卡片，你收集到幾張？」的收集圖鑑體驗，讓使用者將保單截圖匯入後自動貼上對應卡片，一眼就能看出目前還缺哪一塊保障。

## 系統架構與設計決策
- **前後端分離與職責切分**：採用 Cloudflare Pages 搭配 Worker BFF 架構。串接 AI 解析保單截圖時，嚴格規範 **AI 只輸出標準化 JSON**，確定性的數學加總與圖表 SVG 渲染皆交由前端負責，兼顧解析彈性與結果可控性。
- **Local-First 敏感資料不落地**：不建置後端資料庫，保單明細僅儲存於瀏覽器 `localStorage`（統一命名空間前綴 `mapfolio:cover:v1`），並支援 JSON 匯出與匯入。匯出結構最外層預留 `series: "mapfolio"` 與 `module: "01-cover"` 欄位，為後續跨模組整合成單一財務地圖降低擴充成本。
- **Zero-Cost Demo 與權限分流**：公開網址預設提供一鍵載入假資料的範例模式，訪客無須登入即可完整體驗核心互動，且不會觸發任何 AI API 呼叫；實際執行 AI 保單解析端點時，則須通過 `ADMIN_PASSCODE` 驗證，避免公開 Demo 額度遭到盜刷。
- **視覺識別系統（VIS）**：主品牌以四色開放書本探索地圖呼應四個子模組（探索藍 `#477CF5`、流動綠 `#369B76`、收藏黃 `#C58B24`、未來紫 `#9879D6`），搭配「財」字暖橘四角星芒（`#F59E42`）作為記憶點。全系列統一繪製向量 SVG 圖標、編號膠囊樣式與 `--mapfolio-*` CSS Design Tokens，確保後續模組能直接沿用一致的視覺語言。

## 成果與反思
目前 CoverMap 已正式上線並開放免登入的範例圖鑑體驗。這個專案讓我從「單純實作介面功能」往前推進到系統層級的思考：

- **讓工具安全落地**：在沒有後端資料庫與帳號系統的前提下，透過 Local-First 解決使用者對保單隱私的顧慮，同時用權限分流守住公開 Demo 的 API 成本。
- **為系列預留擴充槓桿**：先把 `localStorage` 命名空間、JSON 交換格式、CSS 變數與 SVG 規範定下來，後續開發 FlowMap、AssetMap、RetireMap 時不必重複造輪子，也能保持整體產品一致性。

後續將沿用同一套資料交換格式與設計系統，視需求依序延伸其餘三個子模組。

## 關鍵流程與視覺系統
<div class="gallery-grid gallery-2 gallery-landscape">
  <figure>
    <a href="/images/projects/detail/mapfolio-cover/mapfolio-cover_1.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/mapfolio-cover/mapfolio-cover_1.png" alt="CoverMap 加入保單步驟 2：個資遮蔽提醒與拖放上傳區" loading="lazy">
    </a>
    <figcaption>加入保單（步驟 2）— 個資遮蔽提醒與截圖拖放區</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/mapfolio-cover/mapfolio-cover_2.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/mapfolio-cover/mapfolio-cover_2.png" alt="CoverMap 加入保單步驟 3：AI 解析進度畫面" loading="lazy">
    </a>
    <figcaption>AI 整理中（步驟 3）— 單張解析進度與狀態回饋</figcaption>
  </figure>
  <figure>
    <a href="/images/projects/detail/mapfolio-cover/mapfolio-cover_3.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/mapfolio-cover/mapfolio-cover_3.png" alt="CoverMap 我的資料抽屜：Local-First 儲存與 JSON 備份" loading="lazy">
    </a>
    <figcaption>我的資料抽屜 — Local-First 本機儲存與 JSON 備份</figcaption>
  </figure>
  <figure class="gallery-contain">
    <a href="/images/projects/detail/mapfolio-cover/mapfolio-system-logo.png" target="_blank" rel="noopener noreferrer">
      <img src="/images/projects/detail/mapfolio-cover/mapfolio-system-logo.png" alt="拾財探集 Mapfolio 產品系列 Logo 定案總覽" loading="lazy">
    </a>
    <figcaption>Mapfolio 系列視覺識別系統（VIS）— 四大子模組標誌與主色規範</figcaption>
  </figure>
</div>
