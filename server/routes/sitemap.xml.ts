import { locales } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'
import { projects } from '#shared/data/projects'

interface SitemapPage {
  path: string
  lastModified?: Date
  images?: string[]
}

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const latest = (dates: (Date | undefined)[]) =>
  dates.reduce<Date | undefined>((a, d) => (d && (!a || d > a) ? d : a), undefined)

export default defineEventHandler(async (event) => {
  const postsByLang = Object.fromEntries(
    await Promise.all(locales.map(async l => [l, await getServerPosts(event, l)] as const)),
  )

  // Only posts that exist in every language, so the hreflang alternates are real pages.
  const enPosts = postsByLang.en ?? []
  const sharedPosts: SitemapPage[] = enPosts
    .filter(p => locales.every(l => (postsByLang[l] ?? []).some(other => other.slug === p.slug)))
    .map(p => ({
      path: `/blog/${p.slug}`,
      lastModified: p.date ? new Date(p.date) : undefined,
    }))

  const pages: SitemapPage[] = [
    { path: '' },
    { path: '/about' },
    { path: '/projects', images: projects.flatMap(p => p.screenshots.map(s => s.src)) },
    { path: '/blog', lastModified: latest(sharedPosts.map(p => p.lastModified)) },
    ...sharedPosts,
  ]

  const urls = pages.flatMap(({ path, lastModified, images }) =>
    locales.map((lang) => {
      const loc = `${site.url}/${lang}${path}`
      const lastmodTag = lastModified ? `<lastmod>${lastModified.toISOString()}</lastmod>` : ''
      const imageTags = (images ?? [])
        .map(src => `<image:image><image:loc>${escapeXml(src)}</image:loc></image:image>`)
        .join('')
      return `<url><loc>${escapeXml(loc)}</loc>${lastmodTag}${imageTags}</url>`
    }),
  )

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`
})
