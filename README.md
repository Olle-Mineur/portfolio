# ollemineur.me

Personal website and CV.

- `site/` - the website (Astro, static, almost no JavaScript)
- `cv/CV_Engelska.tex` and `cv/CV_Svenska.tex` - my CV in English and Swedish (LaTeX)
- `.github/workflows/deploy.yml` - on every push to `main`: compiles both CVs to PDF, publishes them at `/cv.pdf` and `/cv-sv.pdf`, builds the site and deploys to Cloudflare Pages. The PDFs are also attached to each workflow run as the `cv-pdf` artifact.

## Editing

- Intro, links, "Now" and experience: `site/src/data/site.ts`
- Full history page: `site/src/pages/experience.md`
- Projects: one Markdown file each in `site/src/content/projects/` (`order` sets the position)
- Colors and fonts: `site/src/styles/global.css`
- CV: `cv/CV_Engelska.tex` and `cv/CV_Svenska.tex` (remember to update both)
- 404 page: `site/src/pages/404.astro`
- Link preview image: `site/public/og.jpg`

## Local development

```sh
cd site
npm install
npm run dev
```

## Deployment setup (once)

In the GitHub repo, under Settings → Secrets and variables → Actions:

- Secret `CLOUDFLARE_API_TOKEN` - a Cloudflare API token with the "Cloudflare Pages: Edit" permission
- Secret `CLOUDFLARE_ACCOUNT_ID` - your Cloudflare account ID
- Variable `CLOUDFLARE_PAGES_PROJECT` - the name of the Pages project that serves ollemineur.me

If the Pages project is currently connected to this repo through Cloudflare's own Git integration, turn off its automatic builds so the site isn't built twice.
