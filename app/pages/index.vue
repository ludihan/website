<script setup lang="ts">
import { defaultLocale, getDictionary, localeNames, locales } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'

definePageMeta({
  layout: 'blank',
})

const enMeta = getDictionary('en').meta
const redirectScript = `location.replace("/" + (/^pt(-|$)/i.test(navigator.language) ? "pt" : "${defaultLocale}"))`

useSeoMeta({
  title: enMeta.homeTitle,
  description: enMeta.homeDescription,
})

useHead({
  link: [
    { rel: 'canonical' as const, href: `${site.url}/` },
    ...locales.map(l => ({ rel: 'alternate' as const, hreflang: l, href: `${site.url}/${l}` })),
    { rel: 'alternate' as const, hreflang: 'x-default', href: `${site.url}/` },
  ],
  script: [
    { innerHTML: redirectScript },
  ],
  noscript: [
    { innerHTML: `<meta http-equiv="refresh" content="0;url=/${defaultLocale}">` },
  ],
})
</script>

<template>
  <noscript>
    <ul>
      <li v-for="l in locales" :key="l">
        <a :href="`/${l}`" :hreflang="l">
          {{ localeNames[l] }}
        </a>
      </li>
    </ul>
  </noscript>
</template>
