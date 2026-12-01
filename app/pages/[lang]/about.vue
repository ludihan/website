<script setup lang="ts">
import { hasLocale } from '#shared/utils/i18n'
import { jsonLdGraph, personRef, webPageJsonLd } from '#shared/utils/seo'

definePageMeta({
  validate: route => hasLocale(String(route.params.lang ?? '')),
})

const { lang, dict, profile: t } = useLocale()
const a = computed(() => t.value.about)

usePageSeo({
  lang,
  path: '/about',
  title: () => a.value.title,
  description: () => dict.value.meta.aboutDescription,
  jsonLd: () => jsonLdGraph(
    ...webPageJsonLd(lang.value, '/about', {
      type: 'AboutPage',
      name: a.value.title,
      description: dict.value.meta.aboutDescription,
      mainEntity: personRef,
      crumbs: [a.value.title],
    }),
  ),
})
</script>

<template>
  <div>
    <PageIntro :title="a.title">
    <dl class="facts">
      <div v-for="f in t.facts" :key="f.label">
        <dt>{{ f.label }}</dt>
        <dd>{{ f.value }}</dd>
      </div>
      <div>
        <dt>{{ dict.ui.contact }}</dt>
        <dd>
          <ProfileLinks />
        </dd>
      </div>
    </dl>
    <p class="statement">{{ a.summary }}</p>
  </PageIntro>

  <section class="section">
    <SectionHead :n="1" :title="a.focusTitle" />
    <!-- Four equal columns, each opened by a rule and lettered a–d. -->
    <div class="focus grid">
      <article v-for="(f, i) in a.focus" :key="f.title" class="focus-item">
        <span class="focus-no">{{ String.fromCharCode(97 + i) }}</span>
        <h3>{{ f.title }}</h3>
        <p>{{ f.text }}</p>
        <TagList :items="f.tags" />
      </article>
    </div>
  </section>

  <section class="section">
    <SectionHead :n="2" :title="t.workTitle" />
    <RoleList :roles="t.roles" />
  </section>

  <section class="section">
    <SectionHead :n="3" :title="t.educationTitle" />
    <EducationList :entries="t.education" :coursework-label="a.courseworkLabel" />
  </section>

  <section class="section">
    <SectionHead :n="4" :title="t.skillsTitle" />
    <SkillsList :labels="t.skillLabels" :languages="{ title: a.languagesTitle, items: a.languages }" />
  </section>
  </div>
</template>
