# Field notes

Run `pnpm dev` and open `/blog` for the public list. Run `pnpm dev:blog` to include local drafts and the [component demo](posts/what-survives-a-reset.mdx).

For a post that already appears elsewhere, set `originalUrl` to the original article’s full URL. The template uses it for the canonical link and `og:url`. Credit the original in the MDX and use absolute URLs for links back to that site.

## Write a draft

1. Add a file in `posts/`. Write the body in Markdown. Start sections with `##`. A heading such as `## The bug` gets the anchor `#section-the-bug`. The template supplies the title, date, reading time and cover.
2. Import the file in [preview.tsx](preview.tsx) and follow the demo entry. Give it a unique lowercase slug, a date in YYYY-MM-DD format and a two-digit or three-digit issue number. Omit `appendix` for a regular article.
3. Supply a React illustration. Use `motion: 'static'` for a still image, `'scroll'` for a reversible sequence, or `'interactive'` for a reader-controlled slider. The illustration receives `progress` from 0 to 1 and a `dark` flag. Make the first frame readable on its own.
4. Check the draft at `/blog/<slug>`. Run `pnpm build:blog` to compile the MDX, then `pnpm check` to restore and verify the normal build.

## Publish a post

Move the summary into [published.ts](published.ts), newest first. The homepage features the first entry. Import the MDX in [posts.tsx](posts.tsx) and register it in `bodies` under the same slug. Remove the draft entry and imports from `preview.tsx`.

Write a distinct title and description. Keep the slug stable after publication. Set `date` to the publication date. Add `updated` in YYYY-MM-DD format when the article changes substantially.

For a custom link preview, export the cover as a 1200 × 630 PNG in `public/social/` and set `socialImage` to its path, such as `/social/harvest-engineering.png`. Add the file when you publish. The site uses its default card if you omit it.

The public list drives the article metadata, JSON-LD, [RSS feed](https://hypolabs.co/blog/feed.xml) and [sitemap](https://hypolabs.co/sitemap.xml). The feed links to the 20 newest posts here. The sitemap lists original articles. A post with `originalUrl` points search engines back to the original publisher.

Run `pnpm check`. Check the homepage, `/blog` and the article before pushing to `main`. Vercel deploys that branch to production. CI reads the built HTML, checks each article against the index and feeds, and verifies that the demo returns 404. You can run the same check against a running production build with `python3 scripts/check-blog.py http://localhost:3000`.

## Illustrate a post

Keep artwork in a folder beside the MDX file. [Harvest Engineering](posts/harvest/HarvestIllustration.tsx) uses a static landscape and moves the sun, birds and rice as the reader scrolls. The same scene works in reverse. Pause motion freezes the current frame. Reduced motion shows the first frame.

Use `currentColor` for ink, `var(--bg)` for paper and `var(--accent)` for details. Use `useId()` for SVG patterns and masks that repeat on a page. Give each scene a short text description. Check the crop in both themes at phone, tablet and desktop widths.

## Add an author

Save a square profile image in `src/blog/authors/`. Import it in the summary file and reuse one author object across that person’s articles.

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

Only local `blog-preview` builds include `preview.tsx`. Vercel and the default build use the published list. Keep draft imports out of the public list and article registry.
