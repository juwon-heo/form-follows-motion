# Form Follows Motion

Research project website, built with [Astro](https://astro.build) as a static site for GitHub Pages.

## Run it on your computer

Requires Node.js 18.20 or newer (22 recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs the finished site to dist/
```

## Where to edit

| What | File |
|---|---|
| Lab name, address, email, menu | `src/data/site.ts` |
| People | `src/data/people.ts` (photos go in `public/media/people/`) |
| Publications | `src/data/publications.ts` |
| Literature list | `src/data/literature.ts` |
| ES run log (history page) | `src/data/runs.ts` |
| Page text | `src/pages/*.astro` |
| Colours and fonts | `src/styles/global.css` |
| Videos and posters | `public/media/` (`name.mp4` + `name.jpg`, used as `<Video name="name" />`) |

Grey text on the site (`class="ph"`) is placeholder copy. Search for `class="ph"` to find everything still to write.

## Publish on GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

The address will be `https://<username>.github.io/<repository>/`.
A repository named `<username>.github.io` is published at `https://<username>.github.io/` instead; the workflow handles both.
