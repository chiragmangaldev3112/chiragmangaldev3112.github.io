# Chirag Mangal — Portfolio

**Live:** https://chirag-mangal-portfolio.netlify.app/

A 3D personal portfolio built with React, TypeScript, Vite, Three.js
(react-three-fiber + drei) and GSAP, inspired by
[akashrmalhotra/3d-portfolio](https://github.com/akashrmalhotra/3d-portfolio).

## Development

```bash
npm install
npm run dev
```

## Editing content

All text and links (name, bio, experience, tech stack, projects, contact
copy) live in one place: [`src/data/content.ts`](src/data/content.ts).
Update that file rather than hunting through components. Anything marked
`TODO` in that file is a placeholder that should be reviewed before
publishing:

- The contact form endpoint (`contact.formEndpoint`) is a placeholder —
  create a form at [Formspree](https://formspree.io) (or your own
  backend) and paste your endpoint in.
- A few project descriptions are intentionally short — fill in more
  detail as you're able to share it.

## Deploying to GitHub Pages

This repo ships with `.github/workflows/deploy.yml`, which builds and
deploys automatically on every push to `main` via GitHub Actions.

1. In the repo's GitHub settings → **Pages**, set **Source** to
   "GitHub Actions".
2. `vite.config.ts` sets `base: '/<repo-name>/'` so built asset paths
   resolve correctly under `https://<user>.github.io/<repo-name>/`.
   If you rename the repo, update `base` to match.
3. Push to `main` — the workflow builds and publishes `dist/`.

## Security note

Never commit `.env` files, API keys, or credentials — `.gitignore`
already excludes `.env*`. The contact form endpoint above is safe to
commit (it's a public form ID, not a secret).
