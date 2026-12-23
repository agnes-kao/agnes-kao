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
company: "前公司專案"
tags: ["Vue 2", "Vue Router", "Vuex", "Element-UI", "Electron.js", "Jest", "MSW"]
summary: "從 0 到 1 建置證書管理與核發系統，涵蓋多層級權限控管、動態表單渲染、CSV 批次匯入及 Electron.js 印表機硬體串接。"
cover: "/images/projects/codecert.png"
demoUrl: ""
repoUrl: ""
relatedWriting: []
---

## 01｜專案背景與產品應用
首次參與具備完整系統規模的前端專案開發。主要應用於 **Healthy Card（健康證）** 與 **Diploma（文憑／學位證書）** 等官方憑證的核發與管理流程。專案包含證書建立、審核（Approve & Reject）、查詢追蹤（View & Trace）、批次匯入（Batch Import）以及帳號與證書額度（Quota / Stampcode）管理。

*(註：因公司後續發展考量，此專案已停止開發。)*

---

## 02｜前端架構與核心挑戰

### 技術堆疊
* **核心框架**：Vue.js 2.x 全家餐（Vue Router、Vuex）、Element-UI。
* **開發與測試**：CDD（Component Driven Development）元件統一化、Axios（遵循 RESTful API 規範）、Jest 整合測試、Mock Service Worker（MSW）撰寫 Mock API、ESLint 團隊規範。
* **硬體串接**：Electron.js API 串接印表機硬體。

### 三大關鍵挑戰與實作亮點
1. **多層級系統權限設計（Account & Role Management）**
   * 釐清不同層級角色（如 `Admin2`、`Operator` 等）之間的權限關係，設計對應的權限控管機制，動態顯示可訪問的頁面與操作功能（如建立／查詢帳號、重設密碼、停用帳號、證書數量／額度管理）。
2. **動態表單與欄位驗證（Dynamic Form Rendering）**
   * 與後端同仁共同討論並定義 API 欄位回傳格式，遵循 HTML 標籤所需屬性並符合 Element-UI 組件與驗證規則，實現透過動態資料還原設計稿、步驟式表單（Main Info → Additional Info → Preview）與欄位檢查。
3. **Electron.js 串接印表機與批次作業（Batch Processing）**
   * 實作單次與批次檔案上傳（如 CSV 匯入流程：Import → Upload → Verify）。
   * 透過 **Electron.js** 與實體印表機溝通，並運用迴圈機制完成單次／批次證書列印功能。

---

## 03｜跨職能協作與團隊帶領
* **跨團隊協作**：與後端透過 Swagger 串接 API；與 UI 設計師透過 Figma 協同開發；與 PM、QA 透過 Jira / Confluence 管理階段性任務；並曾配合 APP 團隊透過 Deep Link 的 Schema 協議實現行動裝置開啟 APP。
* **經驗傳承**：專案期間協助帶領新進資淺前端工程師，進行問題排除、技術交流與實務經驗分享。

---

## 04｜同系列關聯專案
* **印尼稅務系統 TaxBI**：負責 CSV 報表匯出、單次／批次檔案上傳、HighCharts 圖表串接與帳號權限控管。
* **LuckyDraw 開獎系統管理介面**：結合 Quasar.js 與 `vue-advanced-cropper` 實作圖片裁切上傳、獎項設置與報表匯出。