<script setup lang="ts">
import { getDictionary, type Locale } from '#shared/utils/i18n'
import { profileText } from '#shared/data/profile'

const props = withDefaults(defineProps<{
  lang: Locale
  unknownPath?: boolean
}>(), {
  unknownPath: false,
})

const dict = computed(() => getDictionary(props.lang))
const t = computed(() => profileText[props.lang])
const hasPosts = useHasBlogPosts(() => props.lang)

const links = computed(() => [
  { href: `/${props.lang}/about`, label: dict.value.nav.about },
  { href: `/${props.lang}/projects`, label: dict.value.nav.projects },
  ...(hasPosts.value ? [{ href: `/${props.lang}/blog`, label: dict.value.nav.blog }] : []),
])
</script>

<template>
  <a href="#content" class="skip-link">
    {{ dict.skip }}
  </a>
  <header class="masthead grid">
    <NuxtLink :to="`/${lang}`" class="masthead-name">
      <strong>Lucca Han</strong>
      <span>{{ t.role }}</span>
    </NuxtLink>
    <nav class="masthead-nav" :aria-label="dict.nav.label">
      <NavLinks :links="links" :highlight="!unknownPath" />
    </nav>
    <LanguageSwitcher :lang="lang" :label="dict.language" :home="unknownPath" />
  </header>
</template>
