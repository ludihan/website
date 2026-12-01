import { site } from '#shared/data/profile'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-Agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`
})
