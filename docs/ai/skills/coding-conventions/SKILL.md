---
name: coding-conventions
description: Agnes Kao. 個人網站的程式碼撰寫慣例與縮排排版規則。撰寫或修改 Vue、Nuxt、TypeScript、CSS、Markdown 或設定檔時套用。
---

# Coding Conventions

## 1. 縮排與排版

- 全專案統一使用 **`tab` = 兩格空白（2 spaces）**。
- 換行符號使用 `LF`，檔案結尾保留一筆換行（與根目錄 `.editorconfig` 一致）。
- 撰寫 HTML / Vue template / CSS / TypeScript / YAML 時維持一致的 2 spaces 層級縮排。

## 2. 函式與控制流程

- **避免 early `return`**：函式盡量維持單一出口，使用清楚的 `if / else` 結構與結果變數集中回傳，降低閱讀與除錯時的跳躍成本。
- **避免直接回傳布林值**：不要寫 `return true` 或 `return false`（包含在條件判斷內提前回傳）；改以語意清楚的布林變數承接結果，最後統一 `return result`（或直接回傳明確的比較表達式）。

### 範例對照

避免：

```ts
function isWorkFeatured(item: WorkItem): boolean {
  if (!item.workFeatured) {
    return false
  }
  if (!item.hasDetail) {
    return false
  }
  return true
}
```

建議：

```ts
function isWorkFeatured(item: WorkItem): boolean {
  const isFeatured = Boolean(item.workFeatured && item.hasDetail)
  return isFeatured
}
```

```ts
function getProjectLabel(category: string): string {
  let label = 'All Projects'

  if (category === 'web-design') {
    label = '01｜Web Design'
  } else if (category === 'frontend') {
    label = '02｜Frontend'
  } else if (category === 'personal-projects') {
    label = '03｜Personal Projects'
  }

  return label
}
```

## 3. 註解與可讀性

- 變數與函式命名需表達意圖，避免無意義縮寫。
- 註解優先說明「為什麼這樣做」而非重複描述程式碼本身。
- 避免重複定義常數與寫死字串，跨頁共用的分類對照與設定集中管理。
