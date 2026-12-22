import { fileURLToPath } from 'node:url'
import mdx from '@mdx-js/rollup'
import type { Root } from 'hast'
import { visit } from 'unist-util-visit'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// A fenced block can name its file after the language, e.g. ```js example.js.
function codeFilenames() {
  return (tree: Root) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'pre') return
      const code = node.children[0]
      const meta = code?.type === 'element' && code.data?.meta
      if (typeof meta === 'string') node.properties['data-file'] = meta
    })
  }
}

// Nitro builds the server for whatever host it runs on (it auto-detects
// Vercel from the build environment and emits .vercel/output).
export default defineConfig(({ mode }) => {
  // Only an explicit local preview may import drafts, their components and media.
  const preview = mode === 'blog-preview' && !process.env.VERCEL
  const registry = preview ? './src/blog/preview.tsx' : './src/blog/posts.tsx'
  return {
    resolve: {
      tsconfigPaths: true,
      alias: {
        '#blog-posts': fileURLToPath(new URL(registry, import.meta.url)),
        '#blog-index': fileURLToPath(new URL(preview ? registry : './src/blog/published.ts', import.meta.url)),
      },
    },
    plugins: [
      tailwindcss(),
      tanstackStart(),
      nitro(),
      {
        ...mdx({
          remarkPlugins: [remarkGfm],
          rehypePlugins: [[rehypeSlug, { prefix: 'section-' }], codeFilenames],
        }),
        enforce: 'pre',
      },
      viteReact(),
    ],
  }
})
