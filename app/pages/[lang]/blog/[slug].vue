<script setup lang="ts">
import { formatDate, hasLocale } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'
import { jsonLdGraph, ogImageKey, webPageJsonLd } from '#shared/utils/seo'

definePageMeta({
  validate: route => hasLocale(String(route.params.lang ?? '')),
})

const route = useRoute()
const { lang, dict } = useLocale()
const slug = computed(() => String(route.params.slug ?? ''))

const { data: post } = await useAsyncData(
  () => `blog-post-${lang.value}-${slug.value}`,
  async () => {
    const doc = await queryCollection('blog')
      .path(`/${lang.value}/blog/${slug.value}`)
      .first()
    if (!doc || doc.draft) return null
    return doc
  },
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: posts } = await useBlogPosts(lang)

const currentIndex = computed(() => posts.value.findIndex(p => p.slug === slug.value))
const currentSummary = computed(() => posts.value[currentIndex.value])
const minutes = computed(() => currentSummary.value?.minutes ?? 1)
// Posts are sorted newest first, so the next index is the older post.
const newer = computed(() => (currentIndex.value > 0 ? posts.value[currentIndex.value - 1] : undefined))
const older = computed(() => (currentIndex.value >= 0 ? posts.value[currentIndex.value + 1] : undefined))

const publishedIso = computed(() =>
  post.value?.date ? new Date(post.value.date).toISOString() : undefined,
)
const description = computed(() =>
  post.value?.description ?? dict.value.meta.blogDescription,
)

usePageSeo({
  lang,
  path: () => `/blog/${slug.value}`,
  title: () => post.value?.title ?? dict.value.sections.blog,
  description,
  publishedTime: publishedIso,
  jsonLd: () => {
    if (!post.value) return undefined
    const l = lang.value
    const url = `${site.url}/${l}/blog/${slug.value}`
    return jsonLdGraph(
      ...webPageJsonLd(l, `/blog/${slug.value}`, {
        name: post.value.title,
        description: description.value,
        crumbs: [dict.value.sections.blog, post.value.title],
        mainEntity: { '@id': `${url}#post` },
      }),
      {
        '@type': 'BlogPosting',
        '@id': `${url}#post`,
        mainEntityOfPage: { '@id': url },
        url,
        headline: post.value.title,
        description: description.value,
        inLanguage: l,
        image: `${site.url}/og/${l}/${ogImageKey(`/blog/${slug.value}`)}.png`,
        datePublished: publishedIso.value,
        dateModified: publishedIso.value,
        timeRequired: `PT${minutes.value}M`,
        author: { '@type': 'Person', '@id': `${site.url}/#person`, name: site.name, url: `${site.url}/${l}` },
        publisher: { '@id': `${site.url}/#person` },
        isPartOf: { '@type': 'Blog', '@id': `${site.url}/${l}/blog` },
      },
    )
  },
})
</script>

<template>
  <article v-if="post" class="post">
    <p>
      <NuxtLink :to="`/${lang}/blog`" class="text-link">
        {{ dict.blog.back }}
      </NuxtLink>
    </p>
    <h1 class="title">{{ post.title }}</h1>
    <p class="post-meta">
      <time v-if="post.date" :datetime="publishedIso">
        {{ formatDate(lang, post.date, 'long') }}
      </time>
      <template v-if="post.date"> · </template>
      {{ minutes }} {{ dict.blog.minRead }}
    </p>
    <div class="prose">
      <ContentRenderer :value="post" />
    </div>
    <nav v-if="newer || older" class="post-nav" aria-label="Posts">
      <NuxtLink v-if="older" :to="`/${lang}/blog/${older.slug}`" rel="prev">
        <small>← {{ dict.blog.older }}</small>
        {{ older.title }}
      </NuxtLink>
      <span v-else />
      <NuxtLink v-if="newer" :to="`/${lang}/blog/${newer.slug}`" rel="next">
        <small>{{ dict.blog.newer }} →</small>
        {{ newer.title }}
      </NuxtLink>
    </nav>
  </article>
</template>
