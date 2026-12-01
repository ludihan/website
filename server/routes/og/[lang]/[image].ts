import type { H3Event } from 'h3'
import { formatDate, getDictionary, hasLocale, type Locale } from '#shared/utils/i18n'
import { profileText, site } from '#shared/data/profile'
import { projects } from '#shared/data/projects'
import type { OgCard } from '../../../utils/og'

async function resolveCard(event: H3Event, lang: Locale, key: string): Promise<OgCard | undefined> {
  const t = profileText[lang]
  const dict = getDictionary(lang)

  switch (key) {
    case 'home':
      return { kicker: 'ludihan', title: site.name, subtitle: t.role }
    case 'about':
      return { kicker: 'about', title: t.about.title, subtitle: t.role }
    case 'projects':
      return { kicker: 'projects', title: dict.sections.projects, subtitle: projects.map(p => p.name).join(' · ') }
    case 'blog':
      return { kicker: 'blog', title: dict.sections.blog, subtitle: dict.meta.blogDescription }
  }

  if (key.startsWith('blog-')) {
    const slug = key.slice('blog-'.length)
    const posts = await getServerPosts(event, lang)
    const post = posts.find(p => p.slug === slug)
    if (post) {
      const date = post.date ? `${formatDate(lang, post.date, 'long')} · ` : ''
      return { kicker: 'blog', title: post.title, subtitle: `${date}${post.minutes} ${dict.blog.minRead}` }
    }
  }
}

export default defineEventHandler(async (event) => {
  const lang = getRouterParam(event, 'lang') ?? ''
  const image = getRouterParam(event, 'image') ?? ''

  if (!hasLocale(lang) || !image.endsWith('.png')) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const card = await resolveCard(event, lang, image.replace(/\.png$/, ''))
  if (!card) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const png = await renderOgPng(card)
  setResponseHeader(event, 'content-type', 'image/png')
  return png
})
