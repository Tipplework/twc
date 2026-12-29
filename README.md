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
2. Run `python scripts/add-logo.py <id> <artwork>`. It writes a one-colour transparent logo to `public/clients/` and its size to `src/data/logos.json`. The wall evens out visual size from those numbers. The options are at the top of the script.
3. Set `caseStudy` to a project slug if the logo should link somewhere.

If no genuine logo exists, leave `logo` out and the wall shows the name.

The admin adds to this list. A client created there appears with its uploaded logo, and a logo or link set there replaces the one here. Unpublishing one of the original 25 clients in the admin removes it from the wall. To remove any other brand, delete it from `brands.ts`.

## Add or change a case study

Create the project in the admin. It gets a page, a tile on Work and any gallery images you upload.

For an art-directed page, add an entry under the same slug in `src/data/caseStudies.ts`. An entry here appears even without a project in the admin.

- `colour` is the page's background and text colour.
- Write `brief`, `thinking`, `expression` and `execution` for that client only. Use facts from the work history.
- `cover` opens the page. Add `film` to play a clip over it, `pair` for two upright images, or `whole` for artwork that must not be cropped.
- `lead`, `board`, `made`, `films` and `out` fill the page in that order. Each inner list is one row, and rows never crop. Use `film:name` for a clip in `public/film/`; it needs a still called `film-name`.
- Images are named in `src/data/media.json`. Describe each one in `src/data/workAlts.ts`. Small artwork also needs a colour there, so it is shown at its own size.
- `homeFeatured` sets the homepage grid (nine projects). Choosing different featured projects in the admin overrides it.
- `workOrder` sets the Work page order.

The grid shows the client logo over a photo. `tilePhotos` picks a different photo from the case cover. The homepage shows twelve client logos, chosen by `featured` in `brands.ts`; the full list is on the About page.

State results only when the client has confirmed them.

## Change the homepage reel

`src/data/reel.ts` lists the shots in order, with a wide and a tall image each and an optional film. `what` is the short label beside the project name. Films need no sound, a wide and a tall version, and ideally less than 3 MB. Set `tallStill` to show phones the photo instead. Keep `seconds` shorter than the film.

## Add images

Run `python scripts/add-image.py <name> <source> [crop]`. It needs Pillow. Responsive sizes go to `public/work/`.

## Previews

Preview deployments read the live site's published content, so they look like production. `VITE_CMS_READ_ONLY=true` turns the admin off there, because an edit on a preview would change the live site.

## Page titles and link previews

Edit `src/data/seo.json`. The build writes one HTML file per route with its own title, description and preview image, plus `sitemap.xml`.
