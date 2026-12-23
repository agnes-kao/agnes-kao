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

## 3. Template 精簡原則

- **`<template>` 盡量不寫判斷式**：避免在屬性綁定或插值中撰寫三元運算子（`? :`）或巢狀條件式。
- 將樣式切換、標籤文字、符號箭頭等邏輯移至 `<script setup>` 的 `computed` 或 helper 函式，讓 template 專注描述結構。

### 範例對照

避免：

```vue
<button
  :class="selectedCategory === category
    ? (category === 'All' ? 'border-navy bg-navy text-white' : `border-transparent ${badgeClass}`)
    : 'border-line bg-white text-navy-muted'"
>
  {{ sortDirection === 'desc' ? '↓' : '↑' }}
</button>
```

建議：

```vue
<button :class="getCategoryButtonClass(category)">
  {{ sortArrow }}
</button>
```

## 4. 共用定義與單一來源

- **色票與動畫 Token**：統一於 `app/assets/css/main.css` 的 `@theme` 定義（例如 `--color-accent-*`、`--color-navy-body`、`--color-code-bg`、`--default-transition-duration`），避免在元件或頁面寫死 hex 色碼與個別 `duration-*`。
- **分類對照表**：跨頁共用的作品／文章分類與色票集中管理於 `app/utils/site.ts`（`WORK_CATEGORIES`、`WRITING_CATEGORY_META`）。
- **共用 UI 元件**：跨頁重複出現的區塊標題統一使用 `app/components/SectionHeading.vue`；重複的社群／聯絡圖示統一使用 `app/components/SocialIcon.vue`。

## 5. 註解與可讀性

- 變數與函式命名需表達意圖，避免無意義縮寫。
- 註解優先說明「為什麼這樣做」而非重複描述程式碼本身。
- 避免重複定義常數與寫死字串，跨頁共用的分類對照與設定集中管理。
