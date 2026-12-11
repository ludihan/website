<script setup lang="ts">
import { getDictionary, type Locale } from '#shared/utils/i18n'
import { profileText, site } from '#shared/data/profile'

const props = defineProps<{
  lang: Locale
}>()

const t = computed(() => profileText[props.lang])
const ui = computed(() => getDictionary(props.lang).ui)
const hasPosts = useHasBlogPosts(() => props.lang)

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const channels = [
  { name: 'Email', href: `mailto:${site.email}`, text: site.email, external: false },
  { name: 'LinkedIn', href: site.linkedin, text: strip(site.linkedin), external: true },
  { name: 'GitHub', href: site.github, text: strip(site.github), external: true },
]

const year = new Date().getFullYear()

function scrollToTop(event: MouseEvent) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
  if (event.currentTarget instanceof HTMLElement) {
    event.currentTarget.blur()
  }
}
</script>

<template>
  <footer class="colophon">
    <p class="colophon-label">{{ ui.contact }}</p>
    <ul class="channels">
      <li v-for="(c, i) in channels" :key="c.name" class="channel grid">
        <span class="channel-label">
          <span>{{ String(i + 1).padStart(2, '0') }}</span>
          {{ c.name }}
        </span>
        <a
          :href="c.href"
          class="channel-link"
          :target="c.external ? '_blank' : undefined"
          :rel="c.external ? 'me noopener noreferrer' : undefined"
        >
          {{ c.text }}
        </a>
        <span class="channel-end">
          <span v-if="c.external" aria-hidden="true">↗</span>
          <CopyEmailButton
            v-else
            :email="site.email"
            :label="t.cta.copyEmail"
            :copied-label="t.cta.emailCopied"
          />
        </span>
      </li>
    </ul>
    <div class="grid colophon-foot">
      <p class="colophon-copy">
        © {{ year }} {{ site.name }}
      </p>
      <p v-if="hasPosts" class="colophon-rss">
        <a :href="`/${lang}/blog/rss.xml`">RSS</a>
      </p>
      <p class="colophon-top">
        <a href="#top" @click.prevent="scrollToTop">{{ ui.top }} ↑</a>
      </p>
    </div>
  </footer>
</template>
