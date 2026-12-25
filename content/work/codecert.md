---
title: "證書管理系統 CodeCert"
slug: "codecert"
year: "2020–2022"
category: "frontend"
homeFeatured: true
workFeatured: true
order: 6
hasDetail: true
status: "團隊專案（專案已停止開發）"
role: ["前端工程師"]
company: "酷堤康科技有限公司"
tags: ["Vue 2", "Vue Router", "Vuex", "Element-UI", "Electron.js", "Jest", "MSW"]
summary: "從 0 到 1 建置證書管理與核發系統，涵蓋多層級權限控管、動態表單渲染、CSV 批次匯入及 Electron.js 印表機硬體串接。"
cover: "/images/projects/codecert.png"
demoUrl: ""
repoUrl: ""
relatedWriting: []
---

## 專案背景與痛點
首次參與具備完整系統規模的前端專案，服務對象為需要核發與管理 **Healthy Card（健康證明）** 與 **Diploma（文憑／學位證書）** 等官方憑證的作業人員與各層級管理者。

從憑證建立、審核（Approve & Reject）、查詢追蹤（View & Trace）、額度控管（Quota / Stampcode）到批次匯入與實體列印，整套流程環環相扣；若權限邊界不清或表單欄位難以驗證，很容易在大量核發時造成錯誤。專案目標是從 0 到 1 建立一套可控、可批次處理的核發管理系統。

*(註：因公司後續發展考量，此專案已停止開發。)*

## 前端架構與核心挑戰
- **多層級權限控管（Account & Role Management）**：釐清不同角色層級（如 `Admin2`、`Operator`）的權限關係，動態控制可訪問頁面與操作功能（建立／查詢帳號、重設密碼、停用帳號、證書數量與額度管理），降低誤操作風險。
- **動態表單與欄位驗證（Dynamic Form Rendering）**：與後端共同定義 API 欄位回傳格式，搭配 HTML 屬性與 Element-UI 驗證規則，透過動態資料還原設計稿與步驟式表單（Main Info → Additional Info → Preview），減少不同證書格式重複刻寫頁面的成本。
- **批次匯入與 Electron.js 印表機串接**：實作單次與 CSV 批次匯入流程（Import → Upload → Verify），並透過 **Electron.js** 與實體印表機溝通，以迴圈機制完成單次／批次證書列印。
- **元件化與測試基礎**：採用 Vue 2（Vue Router、Vuex）、Element-UI 與 Axios（遵循 RESTful API 規範），導入 CDD（Component Driven Development）統一元件設計，搭配 ESLint 規範及 Jest + Mock Service Worker（MSW）撰寫整合測試，讓多人協作維持一致品質。

## 跨職能協作與經驗沉澱
與後端（Swagger）、UI 設計師（Figma）、PM 與 QA（Jira / Confluence）協作完成從 0 到 1 的系統交付。這段經驗除了累積複雜表單與軟硬體整合的實戰能力，也讓我在專案期間開始協助帶領新進資淺前端工程師，透過問題排除、技術交流與實務經驗分享，把個人排查問題的方式轉化為團隊可用的經驗。
