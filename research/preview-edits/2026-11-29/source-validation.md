# Preview edits source validation — 2026-11-29

Scope: `/projects`, preview-edits JSON `preview-edits-ad03fa0a-c992-4ff7-a02c-3a2b50e8b74f.json`.

## 02 — 明翹峯 MOUNT GRAND
- JSON selector: `article:nth-of-type(2) img`; requested `src` is the Ricacorp asset `20261118lawkh_明翹峯示範單位_27-scaled.jpg`.
- Ricacorp source article (read directly): https://www.ricacorp.com/articles/2026/11/19/%E6%98%8E%E7%BF%B9%E5%B3%AF%E7%A4%BA%E7%AF%84%E5%96%AE%E4%BD%8D-383%E5%91%8E%E7%84%A1%E6%94%B9%E5%8B%95%E5%85%A9%E6%88%BF%E3%80%8C%E7%9C%BC%E9%8F%A1%E6%88%BF%E3%80%8D/
- Article identifies 明翹峯 at Fort Street/Kin Wah Street and a physical demonstration flat based on 18/F Flat B (383 sq ft).
- Direct image URL returned HTTP 200 `image/jpeg`, 1707 x 2560. Visual inspection: MOUNT GRAND tower model inside its sales gallery; **not an interior of the demonstration flat**. Keep as project-specific gallery/model photo and set truthful alt text accordingly. No crop or watermark removal.
- Existing asset source evidence remains in `research/asset-candidates/mount-grand/evidence.txt`.

## 03 — 擎海 THE ATLAS
- JSON selector: `article:nth-of-type(3) img`; the intermediate article-page URL was not used as an image. Final requested `src` is the HK01 CDN image.
- HK01 source article (read directly): https://www.hk01.com/%E5%9C%B0%E7%94%A2%E6%A8%93%E5%B8%82/60404383/%E6%B2%B9%E5%A1%98%E6%93%8E%E6%B5%B7i%E9%8C%84%E4%B8%89%E5%AE%97%E6%92%BB%E7%B4%B0%E8%A8%82-%E6%B6%89%E4%B8%80%E6%88%BF%E8%87%B3%E4%B8%89%E6%88%BF-%E6%96%99%E5%90%88%E5%85%B1%E6%AE%BA%E8%B3%87%E8%A8%82117-6%E8%90%AC
- Article explicitly identifies 擎海 I in Yau Tong, with recent transaction rescissions.
- Direct CDN returned HTTP 200 `image/jpeg`, 1920 x 1280. Visual inspection: actual green-netted construction site with “THE ATLAS 擎海” site hoarding. Project identity is visible; not an aerial despite old alt text. No crop or watermark removal.

## Unspecified screenshot
- JSON entry index 2 has no `requestedChanges` and only provides an image/context snapshot. No layout/content change is inferred; preserve card layout and other repeated items.

Images are copied byte-for-byte from the user-specified URLs into `public/assets/projects/` to keep the preview and GitHub copy independent of remote hotlink availability.
