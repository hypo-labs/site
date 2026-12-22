# Field notes

Run `pnpm dev:blog` and open `/blog`. The [sample article](posts/what-survives-a-reset.mdx) includes a link to the component catalog at the end.

## Write a draft

1. Add a file in `posts/`. Write the body in Markdown. Start sections with `##`. A heading such as `## The bug` gets the anchor `#section-the-bug`. The template supplies the title, date, reading time and cover.
2. Import the file in [posts.tsx](posts.tsx) and add an `article({...})` entry. Give it a unique lowercase slug, a date in YYYY-MM-DD format and a two-digit or three-digit issue number. Omit `appendix` for a regular article.
3. Supply a React illustration. Use `motion: 'static'` for a still image, `'scroll'` for a reversible sequence, or `'interactive'` for a reader-controlled slider. The illustration receives `progress` from 0 to 1 and a `dark` flag. Make the first frame readable on its own.
4. Check the draft at `/blog/<slug>`. Run `pnpm build:blog` to compile the MDX, then `pnpm check` to restore and verify the normal build.

## Add an author

Save a square profile image in `src/blog/authors/`. Import it in `posts.tsx` and reuse one author object across that person’s articles.

```tsx
import marcosPhoto from './authors/marcos.jpg'

const marcos = { name: 'Marcos Oliveira', photo: marcosPhoto }
```

Set `author: marcos` in the article entry. Omit `photo` if the author has no picture. Keep author photos out of `public/` so the default build excludes them.

## Format an article

Use ordinary Markdown for lists, tables, quotes and links. Put the language and optional filename on the opening line of a code fence.

```js retry.js
await retry(request)
```

Import React components only where the reader needs them. For example, a short aside can use a disclosure.

```mdx
import { Disclosure } from '../Markdown'

<Disclosure title="What happens on timeout?">

The client retries with the **same** request ID.

</Disclosure>
```

## Preview boundary

MDX runs JavaScript. Only import reviewed files from this repository. Keep draft media alongside the components and import it by URL. Files in `public/` ship in every build.

The default registry is empty. Only the explicit local `blog-preview` mode loads drafts. Vercel always gets the empty registry. A production launch needs a separate change to select published posts and update indexing metadata.
