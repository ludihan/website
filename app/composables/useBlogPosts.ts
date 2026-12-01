import type { Locale } from '#shared/utils/i18n'

export interface BlogPostSummary {
  slug: string
  path: string
  title: string
  date?: string
  description?: string
  minutes: number
}

export function useBlogPosts(lang: MaybeRefOrGetter<Locale>) {
  const resolvedLang = computed(() => toValue(lang))

  return useFetch<BlogPostSummary[]>(
    () => `/api/blog/${resolvedLang.value}`,
    {
      key: () => `blog-posts-${resolvedLang.value}`,
      default: () => [],
    },
  )
}

export function useHasBlogPosts(lang: MaybeRefOrGetter<Locale>) {
  const { data } = useBlogPosts(lang)
  return computed(() => data.value.length > 0)
}
