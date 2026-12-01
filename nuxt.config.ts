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
      { name: 'Inter', provider: 'google', weights: [400, 700] },
      { name: 'Geist Mono', provider: 'google', weights: [400, 700] },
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
    prerender: {
      crawlLinks: true,
      routes: prerenderRoutes,
    },
  },
})
