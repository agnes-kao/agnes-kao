export type WorkCategory = 'all' | 'web-design' | 'frontend' | 'side-projects'

export interface WorkCategoryOption {
  value: WorkCategory
  label: string
  shortLabel: string
  badgeClass: string
}

export interface WritingCategoryMeta {
  value: string
  badgeClass: string
  coverBgClass: string
}

export const SITE_URL = 'https://agnes-kao.cc'
export const SITE_CONTACT_EMAIL = 'contact@agnes-kao.cc'
export const SITE_GITHUB_URL = 'https://github.com/tzuchienkao'
export const SITE_TITLE = 'Agnes Kao.'

export const WORK_CATEGORIES: WorkCategoryOption[] = [
  {
    value: 'all',
    label: 'All',
    shortLabel: 'All',
    badgeClass: 'bg-navy text-white border-navy'
  },
  {
    value: 'frontend',
    label: 'Frontend',
    shortLabel: 'Frontend',
    badgeClass: 'bg-soft-green text-navy border-soft-green'
  },
  {
    value: 'side-projects',
    label: 'Side Projects',
    shortLabel: 'Side Projects',
    badgeClass: 'bg-soft-yellow text-navy border-soft-yellow'
  },
  {
    value: 'web-design',
    label: 'Web Design',
    shortLabel: 'Web Design',
    badgeClass: 'bg-explorer-blue text-navy border-explorer-blue'
  }
]

export const WRITING_CATEGORIES = [
  'All',
  'AI 協作',
  '技術筆記',
  '工具探索',
  '個人隨筆'
] as const

export const WRITING_CATEGORY_META: WritingCategoryMeta[] = [
  {
    value: 'AI 協作',
    badgeClass: 'bg-explorer-blue text-navy',
    coverBgClass: 'bg-explorer-blue'
  },
  {
    value: '技術筆記',
    badgeClass: 'bg-soft-green text-navy',
    coverBgClass: 'bg-soft-green'
  },
  {
    value: '工具探索',
    badgeClass: 'bg-soft-yellow text-navy',
    coverBgClass: 'bg-soft-yellow'
  },
  {
    value: '個人隨筆',
    badgeClass: 'bg-soft-purple text-navy',
    coverBgClass: 'bg-soft-purple'
  }
]

export function getWorkCategoryMeta(category: string): WorkCategoryOption {
  let matched = WORK_CATEGORIES[0] as WorkCategoryOption

  for (const option of WORK_CATEGORIES) {
    if (option.value === category) {
      matched = option
    }
  }

  return matched
}

export function getWritingCategoryMeta(category: string): WritingCategoryMeta {
  let matched = WRITING_CATEGORY_META[0] as WritingCategoryMeta

  for (const option of WRITING_CATEGORY_META) {
    if (option.value === category) {
      matched = option
    }
  }

  return matched
}

export function getWritingCategoryClass(category: string): string {
  const badgeClass = getWritingCategoryMeta(category).badgeClass
  return badgeClass
}

export function getWorkCoverBgClass(category: string): string {
  let className = 'bg-soft-yellow'

  if (category === 'web-design') {
    className = 'bg-explorer-blue'
  } else if (category === 'frontend') {
    className = 'bg-soft-green'
  }

  return className
}

export function formatDisplayDate(dateText: string): string {
  const formatted = dateText.replace(/-/g, '.')
  return formatted
}

export function getStartYear(yearText: string): number {
  const match = yearText.match(/\d{4}/)
  let parsedYear = 0

  if (match && match[0]) {
    parsedYear = Number(match[0])
  }

  return parsedYear
}

export interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

const TOC_MIN_HEADINGS = 3

export function flattenTocLinks(links: TocLink[]): TocLink[] {
  const collected: TocLink[] = []

  for (const item of links) {
    collected.push(item, ...(item.children ?? []))
  }

  return collected
}

export function hasEnoughTocLinks(links: TocLink[]): boolean {
  const hasEnough = flattenTocLinks(links).length >= TOC_MIN_HEADINGS
  return hasEnough
}
