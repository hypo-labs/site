# Hypo Labs site

One server-rendered page plus a 404: TanStack Start on Vite, served by Nitro on Vercel. Package manager: pnpm.

Read `PRODUCT.md` before changing copy, claims, tools or brand elements. It says what may be stated publicly, what is unannounced, and what to ask about first.

## Done means

1. `pnpm check` passes (types, then production build). It is the only automated gate; there are no tests or linter.
2. For anything visible, look at the running page (`hypo-dev` in `.claude/launch.json`, port 3417) in each state the change can reach:
   - dark and light: both are designed, with different accents
   - 375px, a laptop-height window (about 1280×720), and above 1760px, where the `3xl` layout starts
   - `prefers-reduced-motion`, and the header's Pause motion button, for anything that moves
3. For the header, safe areas or any `position: fixed` layer, also look in the iOS Simulator. Safari tints the status bar from these layers, and desktop browsers cannot show it.

## Shipping

Vercel deploys every push to `main` to production, with no branch protection in between. Work on a branch and open a PR; each PR gets a preview deployment.

## Facts that live in several places

Change every copy together.

| Fact | Copies |
| --- | --- |
| Number of tools | `TOOLS` in `src/lib/site.ts`; "/ 02" and "Two tools" in `src/routes/index.tsx`; `PRODUCT.md` |
| What Hypo Labs is | hero paragraph and `MANIFESTO` in `src/routes/index.tsx`; `DESCRIPTION` in `src/routes/__root.tsx` |
| Hypothesis statuses | `Status`, `STATUS_STYLE`, `STATUS_KEY` in `src/routes/index.tsx`; `PRODUCT.md` |
| Page background | `--bg` in `src/styles.css`; the `theme-color` hex values in `src/routes/__root.tsx` |
| Logo shape | `src/components/Logo.tsx`; `public/favicon.svg`; `public/og.png` (no generator, redraw by hand) |
| Mono font characters | `UNICODES` in `scripts/subset-mono.sh`; the mono `unicode-range` in `src/routes/__root.tsx` |

`HYPOTHESES` links to tools by position (`TOOLS[0]`), so append new tools at the end.

## Conventions

- **Colour** comes from the tokens at the top of `src/styles.css`, as `light-dark()` pairs. Small text needs 4.5:1 in both themes. The particle colours are separate `--field-*` tokens that `ParticleField` reads at runtime.
- **Motion** is opt-in: the base style is the finished state, and animation goes inside `prefers-reduced-motion: no-preference`. Looping motion also stops under `[data-motion="paused"]`.
- **Mono text** renders only the characters in the font subset; others fall back to a system font. Draw arrows and symbols as SVG, like `DiagonalArrow`.
- **Particles** (`src/lib/particles.ts`) load through a dynamic import to stay out of the main bundle. Type-only imports from that file are fine.
- **Tailwind** scans `src/` only, set by `source()` in `src/styles.css`, so that markdown and agent files stay out of the production CSS.

## Vendored

`.claude/skills/impeccable/` and `.claude/agents/impeccable-*` are a third-party install: update them by reinstalling, and leave them out of searches and refactors.
