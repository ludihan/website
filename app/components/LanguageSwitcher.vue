<script setup lang="ts">
import { localeNames, locales, type Locale } from '#shared/utils/i18n'

const props = withDefaults(defineProps<{
  lang: Locale
  label: string
  home?: boolean
}>(), {
  home: false,
})

const route = useRoute()

const rest = computed(() =>
  props.home ? '' : route.path.split('/').slice(2).join('/'),
)

function targetPath(targetLocale: Locale) {
  return `/${targetLocale}${rest.value ? `/${rest.value}` : ''}`
}
</script>

<template>
  <div class="lang-switcher" role="group" :aria-label="label">
    <template v-for="l in locales" :key="l">
      <span v-if="l === lang" aria-current="true" :title="localeNames[l]">
        {{ l }}
      </span>
      <NuxtLink v-else :to="targetPath(l)" :hreflang="l" :title="localeNames[l]">
        {{ l }}
      </NuxtLink>
    </template>
  </div>
</template>
