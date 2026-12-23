---
title: "神機喵算 Meowgic Snap"
slug: "meowgic-snap"
year: "2026"
category: "personal-projects"
homeFeatured: true
workFeatured: true
order: 2
hasDetail: true
status: "已上線"
role: ["產品規劃", "UI/UX", "全端開發"]
company: "個人專案"
tags: ["Nuxt 4", "Tailwind CSS", "Shadcn Vue", "Supabase", "Resend", "Cloudflare Pages"]
summary: "從瀏覽器本地 PWA（幫你算兌 Money Snap）演進至 Nuxt 4 + Supabase 的現金面額與對帳工具。"
cover: "/images/projects/meowgic-snap.png"
demoUrl: "https://meowgic-snap.agnes-kao.cc"
repoUrl: ""
relatedWriting:
  - "money-snap-v040-workflow"
  - "money-snap-v040-context"
  - "money-snap-v010"
---

## 01｜產品理念與背景痛點
源自妹妹工作室每月手動計算現金薪資面額配比的真實需求，先推出本地端 PWA 工具 **幫你算兌 Money Snap（v0.1.0～v0.4.0）** 驗證流程，再進一步重構為具備雲端紀錄功能的 **神機喵算 Meowgic Snap**。

## 02｜系統架構與設計決策
- **無密碼登入**：整合 Supabase Auth 與 Resend SMTP，提供 Magic Link 登入體驗。
- **資料安全與部署**：透過 PostgreSQL RLS 隔離使用者紀錄，並部署於 Cloudflare Pages 與自訂子網域。

## 03｜成果與反思
說明從 Vanilla JS / PWA 重構到 Nuxt 4 全端架構的取捨與開發心得。