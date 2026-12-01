<script setup lang="ts">
import { hasLocale } from '#shared/utils/i18n'
import { site } from '#shared/data/profile'
import { projects } from '#shared/data/projects'
import { jsonLdGraph, personRef, webPageJsonLd } from '#shared/utils/seo'

definePageMeta({
  validate: route => hasLocale(String(route.params.lang ?? '')),
})

const { lang, dict } = useLocale()

usePageSeo({
  lang,
  path: '/projects',
  title: () => dict.value.sections.projects,
  description: () => dict.value.meta.projectsDescription,
  preconnect: ['https://raw.githubusercontent.com'],
  jsonLd: () => {
    const l = lang.value
    const url = `${site.url}/${l}/projects`
    return jsonLdGraph(
      ...webPageJsonLd(l, '/projects', {
        type: 'CollectionPage',
        name: dict.value.sections.projects,
        description: dict.value.meta.projectsDescription,
        crumbs: [dict.value.sections.projects],
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: projects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'SoftwareSourceCode',
              '@id': `${url}#${p.id}`,
              url: `${url}#${p.id}`,
              name: p.name,
              alternativeHeadline: p.text[l].tagline,
              description: p.text[l].description,
              codeRepository: p.repo,
              license: `https://spdx.org/licenses/${p.license}.html`,
              keywords: p.stack,
              image: p.screenshots.map(s => s.src),
              author: personRef,
            },
          })),
        },
      }),
    )
  },
})
</script>

<template>
  <div>
    <PageIntro :title="dict.sections.projects" />
    <div class="projects">
      <ProjectCard
        v-for="(p, i) in projects"
        :key="p.id"
        :project="p"
        :n="i + 1"
        :lang="lang"
        :dict="dict.projects"
        :priority="i === 0"
      />
    </div>
  </div>
</template>
