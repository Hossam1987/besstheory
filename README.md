# BESS Market Dashboard — Vercel Fixed Package

This package fixes the Vercel message:

> React failed to load. Check that vendor scripts are present alongside index.html and the files are accessible.

## What was wrong

Your dashboard README expects this structure:

```text
index.html
vendor/
  react.production.min.js
  react-dom.production.min.js
vercel.json
package.json
```

But the uploaded GitHub files had the React files at the repository root, not inside `vendor/`.
The page therefore loaded `index.html`, but the browser could not load the React scripts, so the app failed.

## Fixed structure in this ZIP

```text
package.json
vercel.json
build-static.js
public/
  index.html
  vendor/
    react.production.min.js
    react-dom.production.min.js
  react.production.min.js              # fallback copy
  react-dom.production.min.js          # fallback copy
```

Vercel runs `npm run build`, which copies `public/` into `dist/`.

## Vercel settings

Use these settings:

```text
Framework Preset: Other
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

## GitHub deployment checklist

1. Unzip this package.
2. Upload the contents of this folder to GitHub.
3. The GitHub repository root must contain:
   - `package.json`
   - `vercel.json`
   - `build-static.js`
   - `public/`
4. In Vercel, set Root Directory to the same folder that contains `package.json`.
5. Redeploy with Clear Build Cache.

## Local test

```bash
npm install
npm run build
npx serve dist
```
