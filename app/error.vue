<script setup lang="ts">
import type { NuxtError } from '#app'
import { defaultLocale, getDictionary, hasLocale, locales, type Locale } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'

defineProps<{
  error: NuxtError
}>()

const route = useRoute()

const activeLang = computed<Locale>(() => {
  const segment = route.path.split('/')[1] ?? ''
  return hasLocale(segment) ? segment : defaultLocale
})

const hasEnPosts = useHasBlogPosts('en')
const hasPtPosts = useHasBlogPosts('pt')
const hasPostsByLang = computed(() => ({
  en: hasEnPosts.value,
  pt: hasPtPosts.value,
}))

// A static export serves this one page for every missing URL, so it carries every
// language. The script reads the language from the path before anything paints, and
// the style hides the other translations; without JavaScript it stays in the default.
const pickLanguage = `var l=location.pathname.split("/")[1];if(${JSON.stringify(locales)}.includes(l))document.documentElement.lang=l`
const hideOthers = locales
  .map(l => `html:not([lang="${l}"]) [data-lang="${l}"]{display:none}`)
  .join('')

useHead(() => ({
  htmlAttrs: {
    lang: activeLang.value,
  },
  title: `404 | ${site.name}`,
  meta: [
    { name: 'color-scheme', content: 'light' },
    { name: 'theme-color', content: '#f1efe9' },
  ],
  link: [
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'shortcut icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
  script: [
    { innerHTML: pickLanguage },
  ],
  style: [
    { innerHTML: hideOthers },
  ],
}))
</script>

<template>
  <div v-for="l in locales" :key="`header-${l}`" :data-lang="l">
    <SiteHeader :lang="l" unknown-path />
  </div>

  <main id="content" class="page">
    <section
      v-for="l in locales"
      :key="`content-${l}`"
      :data-lang="l"
      :lang="l"
      class="page-head not-found"
    >
      <h1 class="page-title">404</h1>
      <div class="page-lead grid">
        <p class="facts-title">{{ getDictionary(l).notFound.title }}</p>
        <div class="statement">
          <p>{{ getDictionary(l).notFound.lead }}</p>
          <ul class="inline-links">
            <li>
              <NuxtLink :to="`/${l}`">{{ getDictionary(l).notFound.home }} →</NuxtLink>
            </li>
            <li>
              <NuxtLink :to="`/${l}/projects`">{{ getDictionary(l).notFound.projects }} →</NuxtLink>
            </li>
            <li v-if="hasPostsByLang[l]">
              <NuxtLink :to="`/${l}/blog`">{{ getDictionary(l).notFound.blog }} →</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </main>

  <div v-for="l in locales" :key="`footer-${l}`" :data-lang="l">
    <SiteFooter :lang="l" />
  </div>
</template>
