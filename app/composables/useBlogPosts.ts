import type { Locale } from '#shared/utils/i18n'

export interface BlogPostSummary {
  slug: string
  path: string
  title: string
  date?: string
  description?: string
  minutes: number
}

function estimateReadingMinutes(body: unknown): number {
  const text = extractText(body)
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

function extractText(node: unknown): string {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (Array.isArray(node)) {
    // Minimark element tuple: [tag, props, ...children]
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

export function slugFromContentPath(lang: Locale, contentPath: string): string {
  const prefix = `/${lang}/blog/`
  return contentPath.startsWith(prefix) ? contentPath.slice(prefix.length) : contentPath.split('/').pop() ?? ''
}

export function useBlogPosts(lang: MaybeRefOrGetter<Locale>) {
  const resolvedLang = computed(() => toValue(lang))

  return useAsyncData(
    () => `blog-posts-${resolvedLang.value}`,
    async (): Promise<BlogPostSummary[]> => {
      const l = resolvedLang.value
      const docs = await queryCollection('blog')
        .where('path', 'LIKE', `/${l}/blog/%`)
        .all()

      return docs
        .filter(doc => !doc.draft)
        .map(doc => ({
          slug: slugFromContentPath(l, doc.path),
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
    },
    { default: () => [] },
  )
}

export function useHasBlogPosts(lang: MaybeRefOrGetter<Locale>) {
  const resolvedLang = computed(() => toValue(lang))

  const { data } = useAsyncData(
    () => `has-blog-posts-${resolvedLang.value}`,
    async () => {
      const l = resolvedLang.value
      const docs = await queryCollection('blog')
        .where('path', 'LIKE', `/${l}/blog/%`)
        .select('path', 'draft')
        .all()
      return docs.some(doc => !doc.draft)
    },
    { default: () => false },
  )

  return computed(() => Boolean(data.value))
}
