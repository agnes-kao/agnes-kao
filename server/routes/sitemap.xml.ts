import { queryCollection } from '@nuxt/content/server'
import { SITE_URL } from '../../app/utils/site'

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('\'', '&apos;')
}

export default defineEventHandler(async (event) => {
  const staticRoutes = [
    { loc: '/', changefreq: 'weekly', priority: '1.0' },
    { loc: '/work', changefreq: 'weekly', priority: '0.9' },
    { loc: '/writing', changefreq: 'weekly', priority: '0.8' },
    { loc: '/about', changefreq: 'monthly', priority: '0.8' }
  ]

  const works = await queryCollection(event, 'work').all()
  const posts = await queryCollection(event, 'writing').all()

  const workRoutes = works
    .filter(item => item.hasDetail !== false && item.slug)
    .map(item => ({
      loc: `/work/${item.slug}`,
      changefreq: 'monthly',
      priority: '0.7'
    }))

  const writingRoutes = posts
    .filter(item => item.slug)
    .map(item => ({
      loc: `/writing/${item.slug}`,
      lastmod: item.date || undefined,
      changefreq: 'monthly',
      priority: '0.7'
    }))

  const allRoutes = [...staticRoutes, ...workRoutes, ...writingRoutes]

  const urlNodes = allRoutes.map((route) => {
    const loc = `${SITE_URL}${route.loc}`
    const lastmodTag = 'lastmod' in route && route.lastmod
      ? `\n    <lastmod>${escapeXml(String(route.lastmod))}</lastmod>`
      : ''
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodTag}\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes.join('\n')}\n</urlset>\n`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
