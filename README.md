# Tipple Works Co. website

React and Vite site for https://www.tippleworks.com. Vercel deploys `main` to production and every other branch to a preview.

Needs Node 22.

```sh
npm install --legacy-peer-deps
npm run dev      # http://localhost:8080
npm run build
```

Without the Supabase variables in `.env.example`, the site runs on the content in this repository.

## Which content wins

The admin at `/admin` is live. Anything edited there appears on the site.

The CMS was filled from the 2025 site. Where a field still holds that original text, the site shows the 2027 content from this repository instead. The rules are in `src/lib/cms/refresh.ts`. To take over a field, edit it in the admin.

## Add or change a brand

`src/data/brands.ts` is the only place for a brand's spelling, sector, parent, years, scope and logo. This repository is public, so only add brands that are cleared to be named.

1. Add an entry to `brands.ts` with a short `id`.
2. Add the logo source to `scripts/build-logos.py` and run it. It writes a one-colour transparent logo to `public/clients/` and its size to `src/data/logos.json`. The wall evens out visual size from those numbers.
3. Set `caseStudy` to a project slug if the logo should link somewhere.

While the CMS is online, a brand also needs a published entry under Clients in the admin. Unpublishing it there removes it from the wall. A client added only in the admin appears with its uploaded logo.

## Add or change a case study

Create the project in the admin. It gets a page, a tile on Work and any gallery images you upload.

For an art-directed page, add an entry under the same slug in `src/data/caseStudies.ts`:

- `cover`, `inset` and `plates` name images in `src/data/media.json`.
- `homeFeatured` sets the full-screen projects on the homepage. Choosing different featured projects in the admin overrides it.
- `homeGallery` and `workOrder` set the homepage tiles and the Work page order.

State results only when the client has confirmed them.

## Add images

Add the source and crop to `CUTS` in `scripts/build-media.py`, then run `python scripts/build-media.py <name>`. It needs Pillow. It reads sources from the last commit, so commit the source first. Responsive sizes go to `public/work/`.

## Page titles and link previews

Edit `src/data/seo.json`. The build writes one HTML file per route with its own title, description and preview image, plus `sitemap.xml`.
