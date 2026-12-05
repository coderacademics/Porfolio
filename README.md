# Saikat Mohanta Portfolio

This is a React portfolio built with Vite and published on GitHub Pages.

## Run locally

```powershell
npm ci
npm run dev
```

Vite prints the local URL. To create and preview a production bundle, run
`npm run build` and then `npm run preview`.

## Update the resume

Portfolio content is in `src/data/resume.json`; the downloadable PDF is
`public/myResume.pdf`. Update the JSON when resume details change and replace
the PDF when you have a new copy. Push the updates to `master`; the GitHub
Actions workflow will build and deploy the site.

The attached PDF is image-based, so `resume.json` is the structured source for
the page text.

## GitHub Pages

This repository is named `Porfolio`, so its production base path is
`/Porfolio/`. The workflow sets that base for production. Local development
uses `/`.

In GitHub repository settings, choose **Settings → Pages → Build and
deployment → Source → GitHub Actions** once.
