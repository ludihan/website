import { getDictionary, locales, openGraphLocales, type Locale } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'
import { ogImageKey, serializeJsonLd } from '#shared/utils/seo'

export interface PageSeoOptions {
  lang: MaybeRefOrGetter<Locale>
  /** Path after `/<lang>`, e.g. `""`, `"/about"`, `"/blog/hello"`. */
  path: MaybeRefOrGetter<string>
  title: MaybeRefOrGetter<string>
  /** When true, skips the `%s | Lucca Han` title template. */
  absoluteTitle?: boolean
  description: MaybeRefOrGetter<string>
  publishedTime?: MaybeRefOrGetter<string | undefined>
  jsonLd?: MaybeRefOrGetter<object | undefined>
  preconnect?: string[]
}

export function usePageSeo(options: PageSeoOptions) {
  const lang = computed(() => toValue(options.lang))
  const path = computed(() => toValue(options.path))
  const rawTitle = computed(() => toValue(options.title))
  const fullTitle = computed(() =>
    options.absoluteTitle ? rawTitle.value : `${rawTitle.value} | ${site.name}`,
  )
  const description = computed(() => toValue(options.description))
  const publishedTime = computed(() => toValue(options.publishedTime))
  const jsonLd = computed(() => toValue(options.jsonLd))

  const canonicalUrl = computed(() => `${site.url}/${lang.value}${path.value}`)
  const ogImageUrl = computed(() => `${site.url}/og/${lang.value}/${ogImageKey(path.value)}.png`)
  const ogAlt = computed(() =>
    path.value === '' ? getDictionary(lang.value).meta.ogAlt : fullTitle.value,
  )

  useSeoMeta({
    title: fullTitle,
    description,
    ogType: () => (publishedTime.value ? 'article' : 'website'),
    ogSiteName: site.name,
    ogTitle: fullTitle,
    ogDescription: description,
    ogUrl: canonicalUrl,
    ogImage: ogImageUrl,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: ogAlt,
    ogLocale: () => openGraphLocales[lang.value],
    ogLocaleAlternate: () =>
      locales.filter(l => l !== lang.value).map(l => openGraphLocales[l]),
    articlePublishedTime: () => publishedTime.value,
    articleModifiedTime: () => publishedTime.value,
    articleAuthor: () => (publishedTime.value ? [`${site.url}/${lang.value}/about`] : undefined),
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: ogImageUrl,
  })

  useHead(() => {
    const alternateLinks = [
      ...locales.map(l => ({
        rel: 'alternate' as const,
        hreflang: l,
        href: `${site.url}/${l}${path.value}`,
      })),
      {
        rel: 'alternate' as const,
        hreflang: 'x-default',
        href: path.value === '' ? `${site.url}/` : `${site.url}/en${path.value}`,
      },
      {
        rel: 'canonical' as const,
        href: canonicalUrl.value,
      },
      {
        rel: 'alternate' as const,
        type: 'application/rss+xml' as const,
        href: `${site.url}/${lang.value}/blog/rss.xml`,
      },
      ...(options.preconnect ?? []).map(href => ({
        rel: 'preconnect' as const,
        href,
      })),
    ]

    const scripts = jsonLd.value
      ? [{
          key: `jsonld-${path.value || 'home'}`,
          type: 'application/ld+json' as const,
          innerHTML: serializeJsonLd(jsonLd.value),
        }]
      : []

    return {
      link: alternateLinks,
      script: scripts,
    }
  })
}
