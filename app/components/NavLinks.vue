<script setup lang="ts">
const props = withDefaults(defineProps<{
  links: { href: string, label: string }[]
  highlight?: boolean
}>(), {
  highlight: true,
})

const route = useRoute()

function isActive(href: string) {
  return props.highlight && (route.path === href || route.path.startsWith(`${href}/`))
}
</script>

<template>
  <NuxtLink
    v-for="(link, i) in links"
    :key="link.href"
    :to="link.href"
    class="nav-link"
    :aria-current="isActive(link.href) ? 'page' : undefined"
  >
    <span class="nav-no">{{ String(i + 1).padStart(2, '0') }}</span>
    {{ link.label }}
  </NuxtLink>
</template>
