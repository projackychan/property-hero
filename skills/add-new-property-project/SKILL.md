---
name: add-new-property-project
description: Use when adding a Hong Kong first-hand residential property project to an existing Property Hero or similar Vite landing-site directory, including research, project cards, detail routes, images, WhatsApp CTAs, SEO metadata, and release verification.
---

# Add a New Property Project

## Core contract

Treat every new development as a data-integrity and route-integrity change, not just a visual copy task. Complete the project only when the facts are traceable, missing fields remain visibly missing, every CTA uses the configured contact number, and the deep route works independently.

## Required workflow

1. **Inspect the existing site before editing.** Read the main renderer, shared styles, route manifest, asset directory, package scripts, and project instructions. Identify the current project data shape, detail-page pattern, fallback behavior, and every WhatsApp/telephone entry point.
2. **Create a source-backed fact sheet.** Prefer the vendor's designated website or sales brochure, then cross-check with at least one reputable independent property source. Record source URL and date for address, vendor/developer, blocks, units, layouts, saleable area, material date, transport/location claims, and any other fact intended for copy. Resolve conflicts in favor of the latest official source; downgrade a claim to a general statement when the exact figure is not stable.
3. **Separate confirmed, pending, and forbidden fields.** Confirmed facts may appear as facts. Every new project must have its advertising/property number researched. Search the vendor or reputable agent advertising pages and cross-check the EAA-style number across at least two sources. Render it as `物業編號：<verified number>`. Do not confuse a portal-specific reference such as Centaline `2534` with the advertising property number. Use `物業編號：資料待提供` only after documenting that the required number remains unavailable; never invent one from a URL suffix or estate code. Do not invent price, price list, payment plan, management fee, sales status, transaction count, testimonial, school claim, view, or distance. Use `以發展商最新公布及售樓說明書為準` for mutable official information.
4. **Audit imagery before use.** Prefer user-supplied or clearly vendor-designated project imagery. For public search images, save a local copy in the site's asset folder, record the source URL, and label visible captions and meaningful alt text `公開圖片／僅供參考`. Do not describe a public search image as a verified real-life exterior, showflat, view, or official rendering unless the source explicitly supports that description. If the available imagery is not enough for an honest hero, ask the user for official or on-site images instead of filling the gap with generic stock.
5. **Add the index card.** Add the project to `/` and `/projects` using the site's existing card structure. Include district, neighbourhood, project name, English name, verified short facts, `物業編號：<verified advertising/property number>`; use `資料待提供` only when targeted research cannot find the required number, image-use label, and a real link to the project detail route. Keep the card itself a single accessible link; do not leave a visual-only card or nest links inside another link.
6. **Add the independent detail route.** Add an explicit route branch for the new slug. Reuse the established visual system and interaction components only after replacing every project-specific string: title, description, canonical URL, hero copy, facts, story, gallery alt/captions, form options, WhatsApp prefill, footer, and project code. Unknown paths must not silently render a different project's page; use a clear fallback or existing 404 behavior.
7. **Wire every CTA consistently.** Use the configured WhatsApp number `+852 5324 1737` as digits `85253241737` in every `wa.me` URL. Check header CTA, hero CTA, form submit message, reserve contact, floating desktop CTA, mobile CTA, footer, and index-card enquiry links. Search the source for old phone numbers and old project names after editing.
8. **Update route and SEO declarations.** Add the detail path to `public/manus-routes.json` with a truthful title. Keep `/`, `/projects`, and all existing project routes. Update page title, description, Open Graph title/description, and canonical URL inside the route renderer if the app uses client-side route rendering. Never put a property ID or invented dynamic route in the manifest.
9. **Validate from the project root.** Run `npm run build` and `git diff --check`. Verify that the build contains `index.html`, `manus-routes.json`, and each new image. Start or reuse the declared dev server and request `/`, `/projects`, the new detail route, every existing detail route, and `/manus-routes.json`; require HTML 200 for pages and JSON 200 for the manifest. Inspect the returned text for the new project, correct CTA number, correct canonical/title, no old project residue, and visible `僅供參考` labels where needed.
10. **Checkpoint only the verified change.** Review the diff, preserve the user's existing architecture, commit intended files, and push to the project's canonical `origin/main` when the surrounding project workflow authorizes checkpointing. Report the resulting checkpoint SHA; do not call a local commit a checkpoint.

## Project data contract

Use a small explicit object or equivalent record for each project:

```js
{
  slug: 'mount-grand',
  nameZh: '明翹峯',
  nameEn: 'MOUNT GRAND',
  district: '港島',
  neighbourhood: '北角',
  propertyId: 'E000019788', // Replace with the verified advertising/property number for the current project
  address: '香港北角堡壘街 66 號與建華街 57 號',
  developer: '佳明集團',
  units: '46 伙',
  layouts: '兩房為主；另有天台特色戶',
  area: '約 383–388 平方呎',
  materialDate: '預計 2027 年 6 月 30 日（以最新官方資料為準）',
  image: '/assets/mount-grand-reference.jpg',
  imageLabel: '公開圖片／僅供參考',
  sources: ['https://www.mountgrand.com.hk/']
}
```

Adapt field names to the existing code, but preserve the meaning of each required field. Do not copy this example's values into another project.

## Red flags and counters

| Temptation | Required response |
|---|---|
| “The portal reference looks like a property number.” | Compare at least two agent/property pages; use the verified advertising number, not a portal-only reference. |
| “The image is on a reputable site, so it is official and real.” | Record the source and label it public/reference imagery unless provenance says otherwise. |
| “The old detail route is close enough.” | Add an explicit route branch and test the deep URL. |
| “The headline CTA was updated.” | Search and verify all eight CTA surfaces, including form-generated WhatsApp text. |
| “The date/distance is in a search snippet.” | Confirm against the latest official source or use a less precise statement. |
| “Build passed, so routing is done.” | Request each route and `/manus-routes.json`; build success alone is insufficient. |

## Final acceptance scan

Before delivery, search for: `5711 4282`, stale project names, `wa.me/` URLs that are not `85253241737`, `物業編號` values not backed by at least two sources, image alt text that omits `僅供參考` for public imagery, and a fallback branch that maps unknown paths to another project. Resolve every hit or document why it is intentionally retained.
