---
title: "印尼稅務系統 TaxBI"
slug: "taxbi"
year: "2020–2022"
category: "frontend"
homeFeatured: false
workFeatured: true
order: 5
hasDetail: true
status: "團隊專案（專案已停止開發）"
role: ["前端工程師"]
company: "酷堤康科技有限公司"
tags: ["Vue 2", "Vue Router", "Vuex", "Highcharts.js", "Element-UI", "CSV", "Agile"]
summary: "參與印尼稅務數據系統 TaxBI 前端開發，負責 Highcharts 圖表整合、Customize Dashboard 動態排版與 CSV 報表匯出。"
cover: "/images/projects/taxbi.png"
demoUrl: ""
repoUrl: ""
relatedWriting: []
heroImage: "/images/projects/detail/taxbi/hero.png"
---

## 專案背景與痛點
於雙週敏捷 Sprint 團隊中開發印尼稅務數據系統 **TaxBI**，專案基礎架構由 Tech Lead 完成，我與兩位前端夥伴協同開發，主要負責數據圖表、動態看板排版與報表匯出等模組。專案整體涵蓋 Smartdraw、Government、Eecomm、Kodecomm 與 Merchant 等五大系統，主要服務需要掌握各地區稅收、商家狀態與交易指標的管理及業務人員。

過去大量的稅務與帳務資料分散在原始數據裡，不同角色關注的指標也不盡相同；因此需要一套能快速判讀趨勢、彈性調整看板重點，並可直接下載報表的工作平台。

## 核心功能與技術實作
- **稅務數據視覺化**：串接 **Highcharts.js** API，將稅務統計資料（如各地區稅收趨勢、前五大行政區與商家統計）整合為清楚的互動圖表。
- **動態排版（Customize Dashboard）**：實作自訂看板功能，讓使用者勾選並拖曳排序想顯示的摘要指標（Summary）與圖表（Charts）；前端將排序設定轉成 JSON 交由後端儲存，下次載入時再依回傳資料動態渲染畫面，滿足不同角色的檢視需求。
- **各式報表匯出**：透過 `convert-array-to-csv` 將稅務與帳單明細資料依文件需求轉換為 CSV 下載，搭配 RESTful API 規範與 Axios 串接資料。

## 跨團隊協作與收穫
在雙週敏捷迭代節奏下，穩定與 PM、UI 設計師（Figma）、後端工程師（Swagger）及 QA（Jira / Confluence）配合推進需求；另曾與 APP 團隊協作，透過 Deep Link 的 Schema 協議實現由網頁端直接開啟行動裝置 APP 的跨端流程。這段經驗強化了我從數據視覺化、彈性看板設定到報表匯出的前端實作能力。
