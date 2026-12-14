# Esther Cho — JOURNAL prototype (non-production)

Created: 2026-12-14  
Decision state: PROTOTYPE ONLY — not approved for main or production deployment.

## Purpose
Build a quiet editorial gateway to the author’s life and published books while reserving three clearly identified channels for approved automatic public post display.

## Design language
- Original website palette: deep navy, ivory, muted blue and gold.
- Serif editorial typography, generous white space, limited visual noise.
- No invented social post content, dates or captions.
- Hero and book-story imagery reference **actual assets already hosted on the official Esther Cho website**; archive images are explicitly not represented as Instagram posts.

## Page structure
1. INTRO — The life around the books / 작가의 오늘
2. SOCIAL JOURNAL — official Instagram @unniestable, personal Instagram @esthercho0124, YouTube @SungYeonChoBooks; functional channel filter
3. BEHIND THE BOOKS — Manna on the Table and Big Dreams in Every Color, tied to source material
4. BOOKS — links into existing official book pages
5. FOOTER — author’s verified public profiles and Amazon Author Central

## Verified prototype interactions
- English/Korean text switch
- Filter All / Author Instagram / Personal Instagram / YouTube
- Official outgoing links
- CSS breakpoints for desktop and mobile

## Native Next.js implementation — 2026-12-14

**Production release: 2026-12-14, merge commit `ac12cb983f7373b57130c1da99a393c74f379b99`.**

- `src/components/journal-page.tsx` + `journal-page.module.css`: the real editorial page, author archives, book journeys, responsive layout.
- `src/components/journal-channels.tsx`: functional accessible filters for the three verified sources, with an honest integration-pending state.
- `src/content/journal.ts`: editorial/SEO copy and navigation label for all 10 supported locales.
- `src/content/journal-posts.ts`: typed, intentionally empty post data contract with platform-specific HTTPS URL validation; actual integration has not started.
- `src/app/journal/page.tsx` and `src/app/ko/journal/page.tsx`: English and Korean canonical pages.
- `src/app/[lang]/[section]/page.tsx`: 8 additional static translated routes.
- `src/components/site-header.tsx` and `src/config/navigation.ts`: the JOURNAL link is positioned between BOOKS and STUDIO.
- `src/app/sitemap.ts`: JOURNAL added to all 10 locales.

Static source consistency checks: all JOURNAL CSS classes referenced exist; all 10 locale keys are present; canonical channel URLs, navigation routes and sitemap are wired.

**Build validation blocked**: GitHub Actions branch-only workflow run 49265812981 failed before executing a single build step. GitHub's public run annotations state: “The job was not started because your account is locked due to a billing issue.” Therefore no passing lint or production build can be claimed. The temporary branch QA workflow is removed after diagnosis to avoid shipping test-only workflow configuration.

## Still to implement
1. Restore GitHub Actions billing eligibility and run the original Quality tests on this branch; correct any real lint/build errors.
2. Integrate the three official feeds via authorized APIs or compliant mechanisms. The author approved auto-publication of public posts from both Instagram accounts.
3. Secure source data, deduplicate, preserve original timestamps/links, honor deletions, and configure a reliable failure fallback.
4. Validate 10-locale language copy with editorial reviewers and run accessibility/responsive visual QA.
5. After separate approval, merge to `main` and release. **Do not publish to production before approval.**

## Source references
- Official author: https://www.amazon.com/stores/Sung-Yeon-Cho/author/B0HQCKGCXK
- Author Instagram: https://www.instagram.com/unniestable/
- Personal Instagram: https://www.instagram.com/esthercho0124/
- YouTube: https://www.youtube.com/@SungYeonChoBooks

## 2026-12-14 production verification

- `https://esthercho.pages.dev/journal/` and all nine other language routes returned actual content after merge.
- `https://esthercho.pages.dev/api/journal-youtube` returned live channel uploads with original timestamps via Cloudflare Pages Function. The YouTube RSS proxy uses an edge cache of 20 minutes; on failure the client falls back to verified static videos.
- Two Instagram sources appear as **real, dated public Reel snapshots**, independently verified against original URLs on 2026-12-14. They do NOT auto-refresh without authorized Meta professional-account API credentials.
- The page includes verified real source URLs, explicit date labels, and click-to-load source embeds.
- The book links, original author archive photos and footer official profile links were present on the live website.
- Cloudflare deployed the Next.js static routes and API Function successfully. This demonstrates the Cloudflare build path succeeded, **not** that GitHub Quality lint, audit and all CI checks passed.
- The GitHub Actions Quality run `49269527139` failed *before its job started* due to the GitHub billing lock. CI remains unverified until the billing issue is resolved and the workflow reruns.
- Production branch SHA at release: `ac12cb983f7373b57130c1da99a393c74f379b99`.

## Remaining integration work

1. The author/publisher must authorize Meta Instagram API access separately for `@unniestable` and `@esthercho0124` with eligible account types and corresponding read permissions; never store secrets in repository code.
2. Once authenticated, implement a server-only importer with deletion handling, source verification, deduplication and refresh; replace dated Instagram snapshots with genuine auto-refresh.
3. Re-run GitHub Quality and interactive responsive/browser checks after restoring GitHub Actions billing.
4. Audit accessibility, source synchronization freshness and ISBN/ASIN references regularly.

## Display policy revision — 2026-12-14

**Current editorial decision:** show the latest **three posts per source**, independently selected, rather than the latest nine posts pooled across platforms. Maximum visible posts: nine, grouped in three consecutive sections (author Instagram, personal Instagram, YouTube). No account filter buttons.

- Each channel is sorted by its original post publication time; only its own three newest validated posts are displayed.
- Busy YouTube uploads cannot displace either Instagram account's presence.
- Empty/short account feeds show only actual verified posts; never fill empty slots with fabrications.
- The two Instagram sections currently use three independently verified public Reel snapshots as of 2026-12-14, because those are the latest source-verified records available. **The display now supports photos and multi-image/carousel posts as well as Reels**, choosing the verified original `/p/`, `/reel/`, or `/tv/` Instagram embed route; it does not force every Instagram post into a Reel URL. Photo and carousel entries must first be collected and correctly typed from an authorized source. They do NOT yet represent ongoing automatic synchronization of all Instagram post formats. One author Reel contains no public caption; its neutral UI label is not represented as an author quote.
- YouTube uses its live official RSS feed endpoint when available, and its three verified snapshot posts otherwise.
- Layout and filtering rules were checked at source level for all ten existing locale routes. The live production route should be smoke-tested again after deployment.

### Photo / carousel support verified
- Public Instagram picture-post embedding URL format `https://www.instagram.com/p/{shortcode}/embed/` was verified against an actual `@esthercho0124` photo publication (ID `DgYkxH5EwUI`, published 2026-11-30). This older photo is not added to the latest-three display because later verified Reels exist.
- Carousel/photo entries can enter the independent top-three selection when authenticated metadata is available and they are newer than other post types. On-demand official Instagram embeds are used as a fallback until authorized slide media is available for native in-page rendering.
- Do not claim that Instagram feeds are live until authenticated official media retrieval is active. Do not suggest that displaying only verified Reels means the channel contains only Reels.

### Meta legal pages — publication checkpoint (2026-12-14)

- The public /privacy/, /terms/, and /data-deletion/ routes were added to main and linked in the footer (PR #6, merge 92d5f16).
- All three currently contain authoritative English text and a Korean summary, **not** full translations of the ten site locales.
- Next deliverable: native, accurate translations for en, ko, de, es, fr, it, ja, pt-br, zh-cn, zh-tw, including locale-specific links and metadata. Do not imply those translations already exist.
- A Cloudflare deployment can report Success while the production alias serves an older main commit. Check all three public URLs for actual HTTP 200 and translated content. No blank legal links or false go-live claims.
- Author site has no visitor signup or direct shop checkout today; Meta OAuth still processes authorized author-account connection metadata, so the narrowly scoped privacy and deletion notices must be truthful and accessible.
