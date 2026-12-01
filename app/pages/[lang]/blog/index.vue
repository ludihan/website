<script setup lang="ts">
import { formatDate, hasLocale } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'
import { jsonLdGraph, personRef, webPageJsonLd } from '#shared/utils/seo'

definePageMeta({
  validate: route => hasLocale(String(route.params.lang ?? '')),
})

const { lang, dict } = useLocale()
const { data: posts } = await useBlogPosts(lang)

usePageSeo({
  lang,
  path: '/blog',
  title: () => dict.value.sections.blog,
  description: () => dict.value.meta.blogDescription,
  jsonLd: () => {
    const l = lang.value
    return jsonLdGraph(
      ...webPageJsonLd(l, '/blog', {
        type: 'Blog',
        name: `${dict.value.sections.blog} | ${site.name}`,
        description: dict.value.meta.blogDescription,
        crumbs: [dict.value.sections.blog],
        author: personRef,
        blogPost: posts.value.map(({ slug, title, description, date }) => ({
          '@type': 'BlogPosting',
          '@id': `${site.url}/${l}/blog/${slug}`,
          url: `${site.url}/${l}/blog/${slug}`,
          headline: title,
          description,
          datePublished: date ? new Date(date).toISOString() : undefined,
          author: personRef,
        })),
      }),
    )
  },
})
</script>

<template>
  <div>
    <PageIntro :title="dict.sections.blog">
    <p class="statement">{{ dict.meta.blogDescription }}</p>
  </PageIntro>

  <div class="section">
    <p v-if="posts.length === 0" class="post-empty">
      {{ dict.blog.empty }}
    </p>
    <ol v-else class="post-list">
      <li v-for="post in posts" :key="post.slug">
        <NuxtLink :to="`/${lang}/blog/${post.slug}`" class="post-row grid">
          <span class="post-date">
            <time v-if="post.date" :datetime="new Date(post.date).toISOString()">
              {{ formatDate(lang, post.date, 'long') }}
            </time>
          </span>
          <span class="post-title">
            <strong>{{ post.title }}</strong>
            <span v-if="post.description">{{ post.description }}</span>
          </span>
          <span class="post-minutes">
            {{ post.minutes }} {{ dict.blog.minRead }}
          </span>
        </NuxtLink>
      </li>
    </ol>
    <p class="post-rss">
      <a :href="`/${lang}/blog/rss.xml`" class="text-link">
        {{ dict.blog.rss }}
      </a>
    </p>
  </div>
  </div>
</template>
