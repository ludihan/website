import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return { ...savedPosition, behavior: 'instant' }
    }

    if (to.hash) {
      const samePage = to.path === from.path
      const reducedMotion = import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return {
        el: to.hash,
        behavior: samePage && !reducedMotion ? 'smooth' : 'instant',
      }
    }

    return { top: 0, behavior: 'instant' }
  },
}
