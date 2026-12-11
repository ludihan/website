import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return { ...savedPosition, behavior: 'instant' }
    }

    if (to.hash) {
      const samePage = to.path === from.path
      const reducedMotion = import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const behavior = samePage && !reducedMotion ? 'smooth' : 'instant'

      if (to.hash === '#top') {
        return { top: 0, behavior }
      }

      const top = import.meta.client
        ? Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
        : 0

      return {
        el: to.hash,
        top,
        behavior,
      }
    }

    return { top: 0, behavior: 'instant' }
  },
}
