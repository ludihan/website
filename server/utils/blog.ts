import type { H3Event } from 'h3'
import { queryCollection } from '@nuxt/content/server'
import type { Locale } from '#shared/utils/i18n'

export interface ServerBlogPost {
  slug: string
  path: string
  title: string
  date?: string
  description?: string
  minutes: number
}

function extractText(node: unknown): string {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (Array.isArray(node)) {
    if (typeof node[0] === 'string' && node.length >= 2 && typeof node[1] === 'object' && !Array.isArray(node[1])) {
      return node.slice(2).map(extractText).join(' ')
    }
    return node.map(extractText).join(' ')
  }
  if (typeof node === 'object') {
    const obj = node as Record<string, unknown>
    if (obj.value) return extractText(obj.value)
    if (obj.children) return extractText(obj.children)
  }
  return ''
}

export function estimateReadingMinutes(body: unknown): number {
  const words = extractText(body).split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

export async function getServerPosts(event: H3Event, lang: Locale): Promise<ServerBlogPost[]> {
  const prefix = `/${lang}/blog/`
  const docs = await queryCollection(event, 'blog')
    .where('path', 'LIKE', `${prefix}%`)
    .all()

  return docs
    .filter(doc => !doc.draft)
    .map(doc => ({
      slug: doc.path.startsWith(prefix) ? doc.path.slice(prefix.length) : doc.path.split('/').pop() ?? '',
      path: doc.path,
      title: doc.title,
      date: doc.date,
      description: doc.description,
      minutes: estimateReadingMinutes(doc.body),
    }))
    .sort((a, b) => {
      const ta = a.date ? new Date(a.date).getTime() : 0
      const tb = b.date ? new Date(b.date).getTime() : 0
      return tb - ta
    })
}
