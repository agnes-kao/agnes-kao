---
title: "中控管理後台（IndoChat & OAuth 權限管理）"
slug: "admin-backstage"
year: "2020–2022"
category: "frontend"
homeFeatured: false
workFeatured: false
order: 7
hasDetail: true
status: "團隊專案（專案已停止開發）"
role: ["前端工程師"]
company: "酷堤康科技有限公司"
tags: ["Vue 3", "Vue 2", "Quasar", "Composition API", "Node.js", "Google Maps API", "Tokopedia", "OAuth", "vue-advanced-cropper", "CSV"]
summary: "以 Vue 3 + Quasar 從零搭建 IndoChat 中控管理後台，涵蓋用戶、廣告版位、地標、推播、貼圖與 Tokopedia 商品管理；並優化權限管理系統，將 OAuth Client 與 Scope 設定改為介面操作。"
cover: ""
demoUrl: ""
repoUrl: ""
relatedWriting: []
---

## 專案背景與痛點
中控管理後台由兩套系統組成，服務的對象與要解決的問題各不相同：

- **IndoChat 功能管理系統**：供後台人員集中管理 IndoChat APP 的用戶、廣告版位、地標、推播、貼圖與商品。部分功能原本以 Vue 2 寫在權限管理系統中，搬遷時需面對文件遺漏、接手同仁負責的項目與時程壓力；既有文件與 API 又是以 APP 使用者端為出發點，不能直接照搬成網頁後台的操作。
- **權限管理系統**：OAuth 的 Client 與 Scope 資料原本仰賴後端人員手動操作資料庫，因此由後端發起需求，改以介面完成設定。

## 核心貢獻與技術重點
### IndoChat 功能管理系統
- **從零搭建與版本升級**：以 Quasar 與 Vue 3 建立專案，並將執行環境由 Node.js 14.x 升級至 16.x。
- **產品功能管理**：
  - **用戶管理**：管理用戶的點數與訂單資料。
  - **廣告版位**：管理 APP 內的廣告版位內容。
  - **地標管理**：涵蓋地標建立與審核，並首次串接 Google Maps JavaScript API，在地圖上呈現地點位置與資訊。
  - **推播通知**：支援立即與排程發送，可依裝置、年齡、地區等條件選擇受眾，並儲存為草稿或送出等待核准。
  - **貼圖管理**：以列表呈現貼圖的排序、圖片、數量與啟用狀態，可新增、編輯與上下架。
- **Tokopedia 商品管理**：以第三方 Tokopedia 的商品資料為基礎開發管理介面，讓後台人員將商品新增至自有系統，並顯示於 IndoChat APP。
- **動態表單**：將後端定義的表單欄位，轉換為網頁前端使用的定義，再動態呈現於畫面，例如地標資料的表單。
- **舊模組重構與元件共用**：將 Vue 2 的推播模組改寫為 Composition API，把分散的 `TableList`、`TableListTab1`、`TableListTab2` 等檔案收斂為 `List.vue` 與 `Form.vue`；複雜邏輯拆為子元件，新增與編輯共用同一個表單元件，減少重複的介面與程式。
- **介面操作優化**：統一介面設計與操作邏輯，改善登入 Token 過期時的操作，並減少重複的 request 與載入畫面。以推播為例，表單直接顯示受眾條件與接收用戶總數，未選擇受眾時則提示錯誤並停用送出按鈕。

### 權限管理系統
- **OAuth Client 設定與圖片裁切**：以介面新增、編輯 Client 的名稱、Domain、Secret 與 ID，並可上傳 PNG／JPEG 圖片，透過 `vue-advanced-cropper` 裁切為建議的 1:1 比例作為 Logo。
- **階層式 Scope 勾選**：以字串分割拆解 API 回傳資料並依屬性群組，再綁定至 Quasar `<q-tree>`。子層可任選，即使全部選滿也不等於選擇父層；選擇父層則視為涵蓋全部子層，子層不可再勾選。
- **報表匯出**：透過 `convert-array-to-csv`，依文件需求將資料匯出為 CSV。

## 成果與反思
這個專案最困難的部分是逆向工程：在文件不完整的情況下，從舊程式碼消化並重新梳理邏輯，再以反覆的手動測試確認基本正確性。遇到 API 與規格矛盾時，則綜合雙方要點，用畫面呈現彼此需要的內容。

重構後，推播模組的檔案命名更直覺、重複邏輯更集中；原本需要後端手動處理的權限資料，也有了明確的操作介面。這段經驗讓我學會先理解 APP 端的文件、操作邏輯與 API，再從網頁後台的角度重新規劃畫面與流程。
