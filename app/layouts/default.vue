<script setup lang="ts">
import { site } from '#shared/data/profile'
import { jsonLdGraph, personJsonLd, serializeJsonLd, websiteJsonLd } from '#shared/utils/seo'

const { lang } = useLocale()

useHead(() => ({
  htmlAttrs: {
    lang: lang.value,
  },
  meta: [
    { name: 'color-scheme', content: 'light' },
    { name: 'theme-color', content: '#f1efe9' },
    { name: 'application-name', content: site.name },
    { name: 'author', content: site.name },
    { name: 'creator', content: site.name },
    { name: 'publisher', content: site.name },
    { name: 'robots', content: 'index, follow' },
    { name: 'googlebot', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
    { name: 'format-detection', content: 'telephone=no, address=no, email=no' },
  ],
  link: [
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'shortcut icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
  script: [
    {
      key: 'jsonld-site',
      type: 'application/ld+json',
      innerHTML: serializeJsonLd(jsonLdGraph(websiteJsonLd(lang.value), personJsonLd(lang.value))),
    },
  ],
}))
</script>

<template>
  <div class="layout-shell">
    <SiteHeader :lang="lang" />
    <main id="content" class="page">
      <slot />
    </main>
    <SiteFooter :lang="lang" />
  </div>
</template>
