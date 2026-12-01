<script setup lang="ts">
import type { Dictionary, Locale } from '#shared/utils/i18n'
import type { Project } from '#shared/data/projects'

const props = withDefaults(defineProps<{
  project: Project
  n: number
  lang: Locale
  dict: Dictionary['projects']
  priority?: boolean
}>(), {
  priority: false,
})

const text = computed(() => props.project.text[props.lang])
</script>

<template>
  <article :id="project.id" class="project grid" :aria-labelledby="`${project.id}-name`">
    <aside class="project-side">
      <span class="project-no" aria-hidden="true">
        {{ String(n).padStart(2, '0') }}
      </span>
      <dl class="facts">
        <div>
          <dt>{{ dict.period }}</dt>
          <dd>{{ text.period }}</dd>
        </div>
        <div>
          <dt>{{ dict.license }}</dt>
          <dd>{{ project.license }}</dd>
        </div>
        <div>
          <dt>{{ dict.stack }}</dt>
          <dd>
            <TagList :items="project.stack" />
          </dd>
        </div>
        <div>
          <dt>{{ dict.source }}</dt>
          <dd>
            <a :href="project.repo" class="text-link" target="_blank" rel="noopener noreferrer">
              {{ project.repo.replace('https://github.com/', 'github/') }}
            </a>
          </dd>
        </div>
      </dl>
    </aside>

    <div class="project-main">
      <header class="project-head">
        <h2 :id="`${project.id}-name`">{{ project.name }}</h2>
        <p>{{ text.tagline }}</p>
      </header>

      <div class="project-media">
        <ProjectGallery :shots="project.screenshots" :lang="lang" :labels="dict" :priority="priority" />
      </div>

      <div class="project-text">
        <p class="project-desc">{{ text.description }}</p>
        <div>
          <h3 class="sr-only">{{ dict.features }}</h3>
          <ol class="project-features">
            <li v-for="f in text.features" :key="f">{{ f }}</li>
          </ol>
        </div>
      </div>
    </div>
  </article>
</template>
