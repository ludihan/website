import fs from 'node:fs'
import path from 'node:path'

const locales = ['en', 'pt'] as const
const staticPages = ['', '/about', '/projects', '/blog']

function discoverBlogRoutes(): string[] {
  const routes: string[] = []
  for (const lang of locales) {
    const dir = path.join(process.cwd(), 'content', lang, 'blog')
    if (!fs.existsSync(dir)) continue
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.md')) continue
      const source = fs.readFileSync(path.join(dir, file), 'utf8')
      if (/^---[\s\S]*?^draft:\s*true\s*$[\s\S]*?^---/m.test(source)) continue
      const slug = file.replace(/\.md$/, '')
      routes.push(`/${lang}/blog/${slug}`, `/og/${lang}/blog-${slug}.png`)
    }
  }
  return routes
}

const prerenderRoutes = [
  '/',
  '/404.html',
  '/robots.txt',
  '/sitemap.xml',
  ...locales.flatMap(lang => [
    ...staticPages.map(p => `/${lang}${p}`),
    `/${lang}/blog/rss.xml`,
    ...staticPages.map(p => `/og/${lang}/${p === '' ? 'home' : p.slice(1)}.png`),
  ]),
  ...discoverBlogRoutes(),
]

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/fonts',
    '@nuxt/content',
    '@nuxt/eslint',
  ],

  css: ['~/assets/css/main.css'],

  fonts: {
    families: [
      {
        name: 'Inter',
        provider: 'google',
        weights: ['400 700'],
        styles: ['normal'],
        subsets: ['latin'],
        variableAxis: { opsz: [[14, 32]] },
      },
      {
        name: 'Geist Mono',
        provider: 'google',
        weights: [400, 700],
        styles: ['normal'],
        subsets: ['latin'],
      },
    ],
  },

  content: {
    build: {
      markdown: {
        highlight: {
          theme: 'gruvbox-dark-medium',
        },
        remarkPlugins: {
          'remark-gfm': {},
        },
      },
    },
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: prerenderRoutes,
    },
  },

  hooks: {
    // Workaround for Nuxt 4.7 setting Vite's deprecated `css.devSourcemap` under Vite 8.
    'vite:extendConfig'(config) {
      if (config.css && 'devSourcemap' in config.css) {
        const cssSourcemap = Boolean(config.css.devSourcemap)
        delete config.css.devSourcemap
        const mutable = config as { dev?: { sourcemap?: boolean | { css?: boolean } } }
        mutable.dev ??= {}
        if (typeof mutable.dev.sourcemap !== 'boolean') {
          mutable.dev.sourcemap = { ...mutable.dev.sourcemap, css: cssSourcemap }
        }
      }
    },
  },
})
