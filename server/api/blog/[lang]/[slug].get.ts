import { queryCollection } from '@nuxt/content/server'
import { hasLocale } from '#shared/utils/i18n'

export default defineEventHandler(async (event) => {
  const lang = getRouterParam(event, 'lang') ?? ''
  const slug = getRouterParam(event, 'slug') ?? ''

  if (!hasLocale(lang) || !slug) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const doc = await queryCollection(event, 'blog')
    .path(`/${lang}/blog/${slug}`)
    .first()

  if (!doc || doc.draft) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found' })
  }

  // Only select metadata needed for prev/next navigation (skip bodies).
  const siblings = (await queryCollection(event, 'blog')
    .where('path', 'LIKE', `/${lang}/blog/%`)
    .select('path', 'title', 'date', 'draft')
    .all())
    .filter(p => !p.draft)
    .map(p => ({
      slug: p.path.slice(`/${lang}/blog/`.length),
      title: p.title,
      date: p.date,
    }))
    .sort((a, b) => {
      const ta = a.date ? new Date(a.date).getTime() : 0
      const tb = b.date ? new Date(b.date).getTime() : 0
      return tb - ta
    })

  const index = siblings.findIndex(p => p.slug === slug)
  const newer = index > 0 ? siblings[index - 1] : undefined
  const older = index >= 0 ? siblings[index + 1] : undefined

  return {
    post: doc,
    minutes: estimateReadingMinutes(doc.body),
    newer: newer ? { slug: newer.slug, title: newer.title } : undefined,
    older: older ? { slug: older.slug, title: older.title } : undefined,
  }
})
