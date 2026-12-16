# aryan.dev

Aryan Kumar's developer portfolio, presented as an interactive Rust codebase.
Each `.rs` file in the explorer is a section of the site. The Rust on screen is
generated from the same data as the designed page next to it, so the two never disagree.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide React.
Fonts (Inter, JetBrains Mono) are self-hosted through npm. There is no backend and no runtime API call.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

Requires Node 20+.

## Update the content

All content lives in `src/data/`, separate from the UI.

| File | What to change |
| --- | --- |
| `profile.ts` | Name, intro, links, typing stats, **email** |
| `projects.ts` | Project cards and detail pages (add `liveUrl` once a deployment exists) |
| `skills.ts` | Skill categories |
| `journey.ts` | Journey timeline |
| `github.ts` | GitHub snapshot (repo count, languages) |

### Still needs your input

- **Email:** set `email` in `src/data/profile.ts`. Until then the Contact page shows a marked placeholder and the "Send Email" button is disabled.
- **Live demos:** BoardReady (Vercel) and NotesSaverApp (GitHub Pages) have live links. Add `liveUrl` to the others if you deploy them, and use the GitHub About "Website" field so it stays discoverable.
- **Screenshots:** none exist in the repositories, so project pages say so. Put images in `public/projects/` and list them in a project's `screenshots` array.
- **Profile photo:** optional. The profile page uses initials until you add one.
- **Social image:** `public/og-image.png` is used for link previews. Most platforms need an absolute URL, so after deploying set `og:image` in `index.html` to `https://<your-domain>/og-image.png`.

## Deploy

The site is fully static and uses hash routing (`#/src/projects.rs`), so refreshes and
deep links work on any host with no rewrite rules.

- **Vercel / Netlify:** import the repo. Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** push to `main` with Pages source set to "GitHub Actions". `.github/workflows/deploy.yml` is included.

## Honesty notes

- The terminal is a simulated interface. It is not a real shell and compiles nothing.
- Projects come from an audit of the public GitHub repositories on 2026-12-12.
- Typing speeds are self-reported, not certified.
- Contribution counts and similar statistics are deliberately left out.

## Keyboard

`Ctrl/⌘ + P` quick-open a file · `Ctrl/⌘ + \`` toggle the terminal · `Esc` close the drawer or dialog.
