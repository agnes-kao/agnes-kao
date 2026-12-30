---
name: code-review
description: 程式碼完成後的子代理人（Subagent）獨立審查規範。凡修改程式邏輯、元件、composable、plugin、路由或樣式後，在 commit 之前使用。
---

# 程式碼完成後的子代理人檢查規範

## 觸發時機

每次完成程式碼修改（包含功能新增、bug 修復、元件調整、plugin／composable 與 CSS 版面異動）後、**向使用者回報完成或執行 `commit` 之前**，必須額外啟動獨立的子代理人（Subagent / Reviewer）檢查本次變更。

## 審查方式

1. 讓子代理人只根據實際的 **`git diff`** 與相關檔案內容進行獨立檢視，避免沿用寫程式當下的假設。
2. 主流程收到審查結果後，先修正所有「嚴重」與「風險」項目，再回報給使用者預覽或 commit。
3. 若該次任務環境無法啟動子代理人，必須明確告知使用者「尚未完成子代理人審查」，不得假裝已完成。

## 必查清單

- **第三方 SDK 與瀏覽器 API 規範**：
  - 核對 API 實際型別與呼叫契約（例如 `gtag.js` 的 `dataLayer` 必須 push `arguments` 物件，而非 rest parameters 產生的 `Array`）。
  - 瀏覽器權限或相容性差異要有 fallback（例如剪貼簿 API 搭配 `execCommand`）。
  - 事件監聽、`IntersectionObserver`、`requestAnimationFrame`、`setTimeout` 等副作用必須在 `onBeforeUnmount` 正確清理。
- **重複觸發與狀態同步**：
  - 檢查初始化邏輯與 router hook／watch 是否重複執行（例如初始載入與 `router.afterEach` 重複送出 `page_view`）。
  - 動態切換篩選、排序或條件渲染時，確認 DOM 狀態與觀察器（如 `data-reveal`）不會卡死在隱藏狀態。
- **RWD、裁切與版面防爆**：
  - 短按鈕、Email、膠囊標籤等不可折行元件是否加上 `whitespace-nowrap` 與 `shrink-0`。
  - 桌機與手機寬度下，容器欄寬是否足夠、圖片比例與對齊（`object-cover`／`object-top`／`object-right`）是否切掉重要文字或主視覺。
- **無障礙與使用者偏好**：
  - 動畫與視差是否尊重 `prefers-reduced-motion`。
  - 互動按鈕是否具備清楚的 `aria-label`／`title` 與鍵盤可操作性。
- **專案規範一致性**：
  - 對照 `docs/ai/skills/coding-conventions/SKILL.md`（2 空格縮排、LF、檔尾換行、避免 early `return`、避免直接回傳布林運算、保持 `<template>` 精簡、集中使用 `@theme` tokens 與 `app/utils/site.ts` 常數）。
  - 確認沒有遺留未使用的 import、註解掉的舊程式碼或殘留除錯輸出。

## 回報格式

子代理人審查完成後，請依嚴重度精簡條列（附上檔案路徑與具體修法）：

1. **嚴重（必改）**：會導致功能失效、資料錯誤、重複送事件或明顯跑版的問題。
2. **風險（建議改）**：特定裝置、瀏覽器或邊界條件可能出錯的隱患。
3. **小調整（可選）**：可讀性或微幅一致性的改善建議。

若審查後沒有發現問題，也需簡短列出本次已確認的關鍵項目。
