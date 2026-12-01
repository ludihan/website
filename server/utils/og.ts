import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { site } from '#shared/data/profile'

export const ogSize = { width: 1200, height: 630 }

export interface OgCard {
  kicker: string
  title: string
  subtitle: string
}

// Satori can't read woff2, and Google Fonts serves a full TTF to clients that don't ask for
// woff2. Each font is downloaded once per build, however many images use it.
const fonts = new Map<string, Promise<ArrayBuffer>>()

function loadFont(family: string, weight: number) {
  const key = `${family}:${weight}`
  let font = fonts.get(key)
  if (!font) {
    font = (async () => {
      const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`)).text()
      const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
      if (!url) throw new Error(`Could not load ${family} ${weight} for the Open Graph images`)
      return (await fetch(url)).arrayBuffer()
    })()
    fonts.set(key, font)
  }
  return font
}

// Shared Open Graph / Twitter card, set like the site's cover: ultramarine, paper-coloured type,
// a hairline header row and the title set large, bold and tight.
export async function renderOgPng({ kicker, title, subtitle }: OgCard): Promise<Uint8Array> {
  const host = new URL(site.url).host
  const [regular, bold] = await Promise.all([loadFont('Inter', 400), loadFont('Inter', 700)])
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
