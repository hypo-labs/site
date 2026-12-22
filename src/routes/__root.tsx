import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { NotFound } from '#/components/NotFound'
import { SITE_URL, SITE_TITLE } from '#/lib/site'
import appCss from '../styles.css?url'
// Self-hosted variable fonts. Importing the files with ?url gives us the hashed
// asset path, so the <link rel=preload> and the @font-face below hit the same URL.
import archivoUrl from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url'
// Slim subset (ASCII + a few symbols, weights 400–700, ~8 KB): see scripts/subset-mono.sh
import monoUrl from '../assets/fonts/jetbrains-mono-subset.woff2?url'

const LATIN =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'

const fontFaces = `
@font-face{font-family:"Archivo Variable";font-style:normal;font-display:swap;font-weight:100 900;font-stretch:62% 125%;src:url(${archivoUrl}) format("woff2");unicode-range:${LATIN}}
@font-face{font-family:"JetBrains Mono Variable";font-style:normal;font-display:swap;font-weight:400 700;src:url(${monoUrl}) format("woff2");unicode-range:U+0020-007E,U+00B7,U+2014,U+2019}
`

const DESCRIPTION =
  'Beneath the hype, there is only the Hypothesis. Hypo Labs is an open R&D organization building developer and AI primitives to test what actually works in software engineering.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { name: 'description', content: DESCRIPTION },
      { name: 'color-scheme', content: 'dark light' },
      { name: 'theme-color', content: '#0b0b10', media: '(prefers-color-scheme: dark)' },
      { name: 'theme-color', content: '#ecebe4', media: '(prefers-color-scheme: light)' },
      { property: 'og:title', content: SITE_TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:image', content: `${SITE_URL}/og.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Hold your hype. Hypo Labs.' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'preload', href: archivoUrl, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: monoUrl, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <style dangerouslySetInnerHTML={{ __html: fontFaces }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
