# Resume

Source for https://mahadevrs.github.io/Resume/, built with [Astro](https://astro.build).

**To update the resume, edit [`src/data/resume.ts`](src/data/resume.ts).** Everything on the page comes from that file.

## Run locally

```bash
nvm install    # uses the version in .nvmrc
npm ci
npm run dev    # http://localhost:4321/Resume/
```

`npm run build` type-checks and builds the site into `dist/`.

## Deploy

Pushing to `main` builds and publishes the site through GitHub Actions.
In the repo settings, **Pages → Source** must be set to **GitHub Actions**.
