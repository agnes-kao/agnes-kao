# 開發說明（Agnes Kao.）

本 repo（`agnes-kao/agnes-kao`）根目錄的 `README.md` 用於顯示 GitHub Profile 頁面；專案架構、Docker 開發指令與 Cloudflare Pages 部署設定統一整理於此文件。

## 技術棧

- **框架**：Nuxt 4（`app/` 目錄結構）
- **內容管理**：`@nuxt/content` v3（本機 Node 環境搭配 `better-sqlite3` `^12.5.0`）
- **樣式與語言**：TypeScript、Tailwind CSS v4
- **本地環境**：Docker（`node:22-alpine`）
- **部署平台**：Cloudflare Pages（`https://agnes-kao.cc`，`cloudflare-pages-static` 靜態生成）

## 本地開發（Docker）

```bash
# 啟動開發伺服器（http://localhost:3000）
docker compose up --build

# 若修改 package.json 或 Dockerfile，清除舊 node_modules volume 後重建
docker compose down -v
docker compose up --build

# 驗證靜態輸出
docker compose run --rm web npm run generate
```

## Cloudflare Pages 部署設定

- **Cloudflare 帳號**：`Sun889999`
- **Production branch**：`main`
- **Preview deployments**：`All non-production branches`
- **Build command**：`npm run generate`
- **Build output directory**：`dist`
- **Environment variables**：`NODE_VERSION=22`

> **補充說明**：Nitro 在 Cloudflare Pages 環境下會自動套用 `cloudflare-pages-static` preset，將靜態檔案輸出至 **`dist`**（與本機一般 `nuxt generate` 預設的 `.output/public` 不同）。純靜態模式下 build log 顯示的 `D1 database` warning 可忽略，所有頁面與內容都會在建置階段完成 prerender。

## 目錄結構

```text
agnes-kao/
├── README.md                              # GitHub Profile 對外頁
├── AGENTS.md                              # AI 入口檔（指向 docs/ai/）
├── CLAUDE.md                              # Claude Code 入口檔（引入 docs/ai/AGENTS.md）
├── .editorconfig                          # 統一縮排 tab = 2 spaces
├── Dockerfile                             # Node 22 Alpine 開發環境（含 native 編譯套件）
├── docker-compose.yml                     # 開發伺服器與 volume 設定
├── .dockerignore
├── nuxt.config.ts
├── content.config.ts                      # @nuxt/content collections schema
├── tsconfig.json
├── package.json
├── app/
│   ├── app.vue
│   ├── assets/css/main.css                # 設計 token 與 editorial-prose 樣式
│   ├── layouts/default.vue
│   ├── utils/site.ts                      # 共用常數（含 SITE_URL）、分類對照與工具函式
│   ├── plugins/
│   │   └── ga.client.ts                   # GA4（僅於正式網域載入並追蹤 SPA page_view）
│   ├── components/
│   │   ├── SiteHeader.vue
│   │   ├── SiteFooter.vue
│   │   ├── SectionHeading.vue
│   │   ├── SocialIcon.vue
│   │   ├── StickyBackBar.vue
│   │   ├── SearchModal.vue
│   │   ├── WorkCard.vue
│   │   ├── WritingCard.vue
│   │   └── ArticleToc.vue
│   └── pages/
│       ├── index.vue                      # Home
│       ├── about.vue                      # About
│       ├── work/
│       │   ├── index.vue                  # Work 列表與 Timeline
│       │   └── [slug].vue                 # Work Case Study 詳情
│       └── writing/
│           ├── index.vue                  # Writing 列表（年份分組）
│           └── [slug].vue                 # Writing 內頁（條件式 TOC）
├── server/
│   └── routes/
│       └── sitemap.xml.ts                 # 靜態 prerender sitemap.xml
├── content/
│   ├── work/                              # 作品集 Markdown
│   └── writing/                           # 文章 Markdown
├── public/
│   ├── favicon.svg                        # 品牌幾何 favicon（AK.）
│   ├── robots.txt                         # 爬蟲規則與 sitemap 指標
│   └── images/
│       ├── decor/                         # 頁面幾何裝飾 SVG
│       ├── projects/                      # 作品封面圖（對應 frontmatter cover）
│       └── writing/                       # 文章封面圖（僅用於列表卡片）
└── docs/
    ├── DEVELOPMENT.md                     # 本文件
    ├── ai/
    │   ├── AGENTS.md                      # AI 協作總指引
    │   └── skills/
    │       ├── coding-conventions/
    │       │   └── SKILL.md               # 開發慣例與排版規則
    │       └── work-copywriting/
    │           └── SKILL.md               # 作品詳情頁文案規範
    ├── design/                            # 6 頁品牌與視覺排版參考圖
    └── templates/
        └── work-template.md               # 作品集 Markdown 範本
```

## SEO 與 GA4

- **Canonical 與 Open Graph**：全域 `canonical`、`og:url` 設定於 `app/app.vue`（使用 `app/utils/site.ts` 的 `SITE_URL`）；作品與文章內頁各自帶入 `ogTitle`、`ogDescription`、`ogImage`（文章頁另設 `ogType: 'article'`）。
- **Sitemap 與爬蟲**：`nuxt.config.ts` 的 `nitro.prerender.routes` 包含 `'/sitemap.xml'`，`npm run generate` 會自動 prerender `sitemap.xml`。合併上線後至 Google Search Console 提交 `sitemap.xml`。
- **GA4**：評估 ID 設於 `nuxt.config.ts` 的 `runtimeConfig.public.gaMeasurementId`，並由 `app/plugins/ga.client.ts` 限制僅在 `hostname === 'agnes-kao.cc'` 時啟用，避免本機開發或 Preview 部署汙染流量。

## 作品集 Frontmatter 規則

| 頁面 / 區塊 | 對應欄位 | 說明 |
| --- | --- | --- |
| 首頁精選 1×3 | `homeFeatured: true` | 依 `order` 排序顯示 |
| Work 列表精選 2×3 | `workFeatured: true` | 依 `order` 排序顯示 |
| Work 分類篩選 | `category` | `web-design` / `frontend` / `side-projects` |
| Work 下方 Timeline | `workFeatured: false` | 早期接案與未展開項目 |
| Work 內頁（Case Study） | `hasDetail: true` | 啟用詳細頁並預留 `relatedWriting` |

## 開發規範

- AI 協作指引與 Skill 統一存放於 `docs/ai/`，根目錄僅保留極簡的入口檔 `AGENTS.md` 與 `CLAUDE.md`。
- 寫碼與排版規則請參考 `docs/ai/skills/coding-conventions/SKILL.md`（縮排 2 spaces、避免 early `return`、避免直接回傳布林值）。
