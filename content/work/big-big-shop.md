---
title: "big big shop 電商維護與香港專案協作"
slug: "big-big-shop"
year: "2019–2020"
category: "frontend"
homeFeatured: false
workFeatured: false
order: 9
hasDetail: true
status: "團隊專案（專案已整併／停運）"
role: ["前端工程師"]
company: "紅鬍子數位有限公司"
tags: ["Vue 1", "Vue CLI 3", "Axios", "RESTful API", "Stripe API", "GTM", "Google Maps API", "Scrum"]
summary: "於紅鬍子數位有限公司期間，主要負責香港電商網站 big big shop（Vue.js 1.0）介面優化、搜尋與購物車改版及 Stripe 金流介接，並協助 Boutir 自動化物流訂單追蹤與 CLUB Travel 搜尋列表開發。"
cover: ""
heroImage: ""
demoUrl: ""
repoUrl: ""
relatedWriting: []
---

## 專案背景與痛點
任職於紅鬍子數位有限公司期間，以 Scrum 敏捷模式與香港團隊跨地協作，主要負責維護以 **Vue.js 1.0** 建置的香港電商網站 **big big shop**（該平台後續於 2022 年併入其他平台），同時支援 **Boutir** 自動化物流與 **CLUB Travel** 等專案的前端功能開發。

電商網站直接面對線上購物的消費者，搜尋、購物車與付款流程只要出現相容性或操作問題，就會影響購買體驗；而接手維護舊版框架專案時，也必須在不影響既有服務運作的前提下，逐步完成介面優化、改版與第三方服務介接。

## 核心貢獻與技術重點
### big big shop 香港電商維護
- **舊版框架維護與核心流程改版**：維護以 Vue.js 1.0 建置的既有站點，優化官網介面並完成搜尋系統與購物車系統改版，改善商品查找與結帳前操作流程。
- **第三方金流與追蹤碼介接**：介接 **Stripe API** 完成線上付款整合，並設置 **GTM（Google Tag Manager）** 追蹤碼以支援數據追蹤需求。
- **多裝置相容性除錯**：針對不同裝置與瀏覽環境進行畫面調整與問題排查，確保電商主要頁面維持一致的瀏覽與操作體驗。
- **資料串接與版控**：採用 **Axios** 並遵循 **RESTful API** 規範串接後端資料，搭配 Git（Command Line／GUI）進行版本控制。

### 其他專案協作
- **Boutir 自動化物流功能（訂單追蹤）**：使用 **Vue CLI 3.0** 建置，負責頁面切版，並透過 **HTML5 `mediaDevices` API** 讀取裝置鏡頭以取得 QR code 訊息，支援物流追蹤流程。
- **CLUB Travel（搜尋列表）**：負責搜尋列表頁面切版，並串接 **Google Maps API** 呈現位置資訊。

### 跨部門與敏捷協作
- **設計規範收斂**：與 UI 設計師透過 **Overflow** 溝通畫面流程，將統一的設計規範整理為共用 CSS 樣式，減少跨頁面重複調整樣式的成本。
- **跨地 Scrum 協作**：與香港的 PM、後端工程師及 QA 以 Scrum 敏捷開發推進，透過 **Jira**、**Swagger** 與 **Bugzilla** 同步需求規格、API 文件與問題回報，掌握彼此開發與測試進度。

## 成果與反思
因為 **Boutir** 與 **CLUB Travel** 屬於範圍較集中的協作項目，合併整理於此更能完整呈現這段期間的交付脈絡。

這段經歷讓我累積了維護既有 **Vue.js 1.0** 電商站點的實務能力——在舊版架構中推進搜尋、購物車與金流改版時，更重視改動範圍控制與多裝置相容性驗證；同時透過與香港團隊使用 Scrum、Jira、Swagger 與 Bugzilla 協作，建立起更穩定的跨地溝通與文件對齊習慣。
