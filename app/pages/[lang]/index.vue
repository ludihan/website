<script setup lang="ts">
import { dateLocales, hasLocale } from '#shared/utils/i18n'
import { projects } from '#shared/data/projects'
import { jsonLdGraph, personRef, webPageJsonLd } from '#shared/utils/seo'

definePageMeta({
  validate: route => hasLocale(String(route.params.lang ?? '')),
})

const { lang, dict, profile: t } = useLocale()
const ui = computed(() => dict.value.ui)

usePageSeo({
  lang,
  path: '',
  title: () => dict.value.meta.homeTitle,
  absoluteTitle: true,
  description: () => dict.value.meta.homeDescription,
  preconnect: ['https://raw.githubusercontent.com'],
  jsonLd: () => jsonLdGraph(
    ...webPageJsonLd(lang.value, '', {
      type: 'ProfilePage',
      name: dict.value.meta.homeTitle,
      description: dict.value.meta.homeDescription,
      mainEntity: personRef,
    }),
  ),
})
</script>

<template>
  <div>
    <!--
      The cover: a full-bleed ultramarine poster. An information line across the top, the
      name stacked in two lines at the bottom left, the statement on the same baseline at the
      bottom right.
    -->
    <section class="cover">
    <dl class="cover-info grid">
      <div>
        <dt>{{ t.facts[0]?.label }}</dt>
        <dd>{{ t.place }}</dd>
      </div>
      <div>
        <dt>{{ ui.localTime }}</dt>
        <dd>
          <LocalTime time-zone="America/Manaus" :locale="dateLocales[lang]" fallback="UTC−4" />
        </dd>
      </div>
      <div>
        <dt>{{ ui.currently }}</dt>
        <dd>{{ t.facts[1]?.value }}</dd>
      </div>
      <div>
        <dt>{{ ui.contact }}</dt>
        <dd>
          <ProfileLinks :copy="{ label: t.cta.copyEmail, copiedLabel: t.cta.emailCopied }" />
        </dd>
      </div>
    </dl>
    <div class="cover-main grid">
      <h1 class="cover-name">
        <span>Lucca</span>
        <span>Han</span>
      </h1>
      <p class="cover-lead">{{ t.lead }}</p>
    </div>
  </section>

  <section class="section">
    <SectionHead :n="1" :title="t.workTitle" :more="{ href: `/${lang}/about`, label: t.workAll }" />
    <RoleList :roles="t.roles" />
  </section>

  <section class="section">
    <SectionHead :n="2" :title="ui.index" :more="{ href: `/${lang}/projects`, label: ui.viewAll }" />
    <!-- A modular field: one project per four columns, figure above, caption below. -->
    <ol class="work grid">
      <li v-for="(p, i) in projects" :key="p.id" class="work-item">
        <NuxtLink :to="`/${lang}/projects#${p.id}`" class="work-link">
          <span class="work-fig" :class="{ 'is-tall': p.screenshots[0]!.height > p.screenshots[0]!.width }">
            <img
              :src="p.screenshots[0]!.src"
              :width="p.screenshots[0]!.width"
              :height="p.screenshots[0]!.height"
              :alt="p.screenshots[0]!.alt[lang]"
              sizes="(max-width: 800px) 100vw, 33vw"
              :loading="i === 0 ? 'eager' : 'lazy'"
              :fetchpriority="i === 0 ? 'high' : undefined"
            >
          </span>
          <span class="work-meta">
            <span>{{ String(i + 1).padStart(2, '0') }}</span>
            <span>{{ p.text[lang].period }}</span>
          </span>
          <span class="work-name">{{ p.name }}</span>
          <span class="work-tagline">{{ p.text[lang].tagline }}</span>
          <span class="work-stack">{{ p.stack.slice(0, 3).join(', ') }}</span>
        </NuxtLink>
      </li>
    </ol>
  </section>
  </div>
</template>
