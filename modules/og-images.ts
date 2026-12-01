import fs from 'node:fs'
import path from 'node:path'
import { addDevServerHandler, defineNuxtModule } from '@nuxt/kit'
import { defineEventHandler, setResponseHeader } from 'h3'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { formatDate, getDictionary, hasLocale, locales, type Locale } from '../shared/utils/i18n'
import { profileText, site } from '../shared/data/profile'
import { projects } from '../shared/data/projects'

const ogSize = { width: 1200, height: 630 }

interface OgCard {
  kicker: string
  title: string
  subtitle: string
}

interface ParsedPostMeta {
  slug: string
  title: string
  date?: string
  minutes: number
}

function readBlogPostsMeta(rootDir: string, lang: Locale): ParsedPostMeta[] {
  const dir = path.join(rootDir, 'content', lang, 'blog')
  if (!fs.existsSync(dir)) return []

  const posts: ParsedPostMeta[] = []
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.md')) continue
    const raw = fs.readFileSync(path.join(dir, file), 'utf8')
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    const fm = fmMatch?.[1] ?? ''
    if (/^draft:\s*true\s*$/m.test(fm)) continue

    const title = fm.match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1] ?? file.replace(/\.md$/, '')
    const date = fm.match(/^date:\s*["']?(.+?)["']?\s*$/m)?.[1]
    const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '')
    const words = body.split(/\s+/).filter(Boolean).length

    posts.push({
      slug: file.replace(/\.md$/, ''),
      title,
      date,
      minutes: Math.max(1, Math.ceil(words / 200)),
    })
  }
  return posts
}

function resolveCard(rootDir: string, lang: Locale, key: string): OgCard | undefined {
  const t = profileText[lang]
  const dict = getDictionary(lang)

  switch (key) {
    case 'home':
      return { kicker: 'ludihan', title: site.name, subtitle: t.role }
    case 'about':
      return { kicker: 'about', title: t.about.title, subtitle: t.role }
    case 'projects':
      return { kicker: 'projects', title: dict.sections.projects, subtitle: projects.map(p => p.name).join(' · ') }
    case 'blog':
      return { kicker: 'blog', title: dict.sections.blog, subtitle: dict.meta.blogDescription }
  }

  if (key.startsWith('blog-')) {
    const slug = key.slice('blog-'.length)
    const post = readBlogPostsMeta(rootDir, lang).find(p => p.slug === slug)
    if (post) {
      const date = post.date ? `${formatDate(lang, post.date, 'long')} · ` : ''
      return { kicker: 'blog', title: post.title, subtitle: `${date}${post.minutes} ${dict.blog.minRead}` }
    }
  }
}

function createRenderer(rootDir: string) {
  let fontsPromise: Promise<[Buffer, Buffer]> | undefined

  function loadFonts() {
    fontsPromise ??= Promise.all([
      fs.promises.readFile(path.join(rootDir, 'server/assets/fonts/inter-400.ttf')),
      fs.promises.readFile(path.join(rootDir, 'server/assets/fonts/inter-700.ttf')),
    ])
    return fontsPromise
  }

  return async function renderOgPng({ kicker, title, subtitle }: OgCard): Promise<Uint8Array> {
    const host = new URL(site.url).host
    const [regular, bold] = await loadFonts()
    const paper = '#f1efe9'

    const vnode = {
      type: 'div',
      props: {
        style: {
          width: ogSize.width,
          height: ogSize.height,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '40px 56px 56px',
          background: '#1c3fd1',
          color: paper,
          fontFamily: 'Inter',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                justifyContent: 'space-between',
                paddingBottom: 18,
                borderBottom: `1px solid ${paper}`,
                fontSize: 26,
              },
              children: [
                {
                  type: 'span',
                  props: {
                    style: { fontWeight: 700 },
                    children: site.name,
                  },
                },
                {
                  type: 'span',
                  props: {
                    style: { textTransform: kicker === 'ludihan' ? 'none' : 'capitalize' },
                    children: kicker === 'ludihan' ? host : kicker,
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: { display: 'flex', flexDirection: 'column', gap: 28 },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: title.length > 30 ? 92 : 168,
                      fontWeight: 700,
                      letterSpacing: title.length > 30 ? -4 : -10,
                      lineHeight: 0.88,
                      marginLeft: -6,
                    },
                    children: title,
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: { fontSize: 34, lineHeight: 1.25, opacity: 0.85 },
                    children: subtitle,
                  },
                },
              ],
            },
          },
        ],
      },
    }

    const svg = await satori(vnode as Parameters<typeof satori>[0], {
      ...ogSize,
      fonts: [
        { name: 'Inter', data: regular, weight: 400, style: 'normal' },
        { name: 'Inter', data: bold, weight: 700, style: 'normal' },
      ],
    })

    const resvg = new Resvg(svg, {
      fitTo: { mode: 'width', value: ogSize.width },
    })
    return resvg.render().asPng()
  }
}

export default defineNuxtModule({
  meta: {
    name: 'og-images',
  },
  setup(_options, nuxt) {
    const rootDir = nuxt.options.rootDir
    const renderOgPng = createRenderer(rootDir)

    // Serve OG images on the fly in dev without bundling native binaries into Nitro server builds.
    addDevServerHandler({
      route: '/og',
      handler: defineEventHandler(async (event) => {
        const match = event.path.match(/^\/([^/]+)\/([^/]+)\.png$/)
        if (!match) return
        const [, lang, key] = match
        if (!lang || !key || !hasLocale(lang)) return
        const card = resolveCard(rootDir, lang, key)
        if (!card) return
        const png = await renderOgPng(card)
        setResponseHeader(event, 'content-type', 'image/png')
        return png
      }),
    })

    // Generate static OG PNGs directly into Nitro's public output directory at build time.
    nuxt.hook('nitro:build:public-assets', async (nitro) => {
      const publicDir = nitro.options.output.publicDir
      const staticKeys = ['home', 'about', 'projects', 'blog']

      for (const lang of locales) {
        const postKeys = readBlogPostsMeta(rootDir, lang).map(p => `blog-${p.slug}`)
        const outDir = path.join(publicDir, 'og', lang)
        await fs.promises.mkdir(outDir, { recursive: true })

        for (const key of [...staticKeys, ...postKeys]) {
          const card = resolveCard(rootDir, lang, key)
          if (!card) continue
          const png = await renderOgPng(card)
          await fs.promises.writeFile(path.join(outDir, `${key}.png`), png)
        }
      }
    })
  },
})
