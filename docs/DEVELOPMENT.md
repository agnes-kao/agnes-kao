# 開發說明（Agnes Kao.）

本 repo（`agnes-kao/agnes-kao`）根目錄的 `README.md` 用於顯示 GitHub Profile 頁面；專案架構、開發指令與部署設定統一整理於此文件。

## 技術棧

- **框架**：Nuxt 4（`app/` 目錄結構）
- **內容管理**：`@nuxt/content`
- **樣式與語言**：TypeScript、Tailwind CSS
- **部署平台**：Cloudflare Pages（`https://agnes-kao.cc`，SSG 靜態生成）

## 目錄結構

```text
agnes-kao/
├── README.md                              # GitHub Profile 對外頁
├── .editorconfig                          # 統一縮排 tab = 2 spaces
├── docs/
│   ├── DEVELOPMENT.md                     # 本文件
│   ├── ai/
│   │   ├── AGENTS.md                      # AI 協作總指引
│   │   └── skills/
│   │       └── coding-conventions/
│   │           └── SKILL.md               # 開發慣例與排版規則
│   ├── design/                            # 6 頁品牌與視覺排版參考圖
│   └── templates/
│       └── work-template.md               # 作品集 Markdown 範本
├── content/
│   ├── work/                              # 作品集 Markdown
│   └── writing/                           # 文章 Markdown（待建立）
└── public/
    └── images/
        └── projects/                      # 作品封面圖（對應 frontmatter cover）
```

## 作品集 Frontmatter 規則

| 頁面 / 區塊 | 對應欄位 | 說明 |
| --- | --- | --- |
| 首頁精選 1×3 | `homeFeatured: true` | 依 `order` 排序顯示 |
| Work 列表精選 2×3 | `workFeatured: true` | 依 `order` 排序顯示 |
| Work 分類篩選 | `category` | `web-design` / `frontend` / `personal-projects` |
| Work 下方 Timeline | `workFeatured: false` | 早期接案與未展開項目 |
| Work 內頁（Case Study） | `hasDetail: true` | 啟用詳細頁並預留 `relatedWriting` |

## 開發規範

- AI 協作指引與 Skill 統一存放於 `docs/ai/`，不分散至其他工具專屬目錄。
- 寫碼與排版規則請參考 `docs/ai/skills/coding-conventions/SKILL.md`（縮排 2 spaces、避免 early `return`、避免直接回傳布林值）。
