import { getDictionary, hasLocale } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export default defineEventHandler(async (event) => {
  const lang = getRouterParam(event, 'lang') ?? ''
  if (!hasLocale(lang)) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const dict = getDictionary(lang)
  const posts = await getServerPosts(event, lang)

  const items = posts
    .map(({ slug, title, date, description }) => {
      const url = `${site.url}/${lang}/blog/${slug}`
      return `<item>
<title>${escapeXml(title)}</title>
<link>${url}</link>
<guid>${url}</guid>
<dc:creator>${escapeXml(site.name)}</dc:creator>${date ? `\n<pubDate>${new Date(date).toUTCString()}</pubDate>` : ''}${
        description ? `\n<description>${escapeXml(description)}</description>` : ''
      }
</item>`
    })
    .join('\n')

  const latest = posts.find(p => p.date)?.date
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escapeXml(`${dict.sections.blog} | ${site.name}`)}</title>
<link>${site.url}/${lang}/blog</link>
<atom:link href="${site.url}/${lang}/blog/rss.xml" rel="self" type="application/rss+xml"/>
<description>${escapeXml(dict.meta.blogDescription)}</description>
<language>${lang}</language>
<managingEditor>${site.email} (${escapeXml(site.name)})</managingEditor>${
  latest ? `\n<lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>` : ''
}
<image>
<url>${site.url}/og/${lang}/blog.png</url>
<title>${escapeXml(`${dict.sections.blog} | ${site.name}`)}</title>
<link>${site.url}/${lang}/blog</link>
</image>
${items}
</channel>
</rss>
`

  setResponseHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return xml
})
