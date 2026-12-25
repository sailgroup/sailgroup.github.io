# REVIEW.md — QA report and items for the lab to confirm

This is the Phase 5 quality-assurance record for the SAIL website rebuild. It documents what was
verified, the content decisions that affect what appears on the site, and a short list of items a
human at the lab may want to confirm or change. Nothing here blocks the site from going live; these
are accuracy and editorial notes.

Generated 2026-06-13; updated 2026-06-14 after the Phase 6 refinement round (per-paper thumbnails,
25-photo lightbox gallery, header/favicon/grid/home-figure polish), the Phase 7 round (left-filling
people grid, real alumni photos + personal pages, research-area figures, review-pass fixes), and the
Phase 8 round (publication thumbnails on mobile, auto-updating footer year, transparent header logo,
og:image social card + favicon/manifest, intrinsic image dimensions for CLS, security review). Build of
record: GitHub Actions (see `DECISIONS.md` D2). Live-site visual QA is in section 7.

---

## 1. Build and technical QA

| Check | Result |
| --- | --- |
| Jekyll build on CI (`dev`) | Pass (green) |
| `CNAME` preserved in output | `sail.kookmin.ac.kr` present |
| Internal links resolving | 13 pages, 0 broken |
| Image `src` resolving | 0 broken (incl. 41 publication thumbnails + 25 gallery photos, verified loading on the live site, section 7) |
| `<img>` missing `alt` | 0 |
| `<html lang>` | `en` on every page |
| One `<h1>` per page, no heading-level skips | Pass (pi page h1→h3 skip found and fixed to h2) |
| Skip-to-content link | Present |
| Filter buttons expose `aria-pressed` | Yes |
| `<title>` / meta description / viewport | Present on every page |
| External link spot-checks (DOIs, ORCID, Scholar, Group Guide, related labs) | All HTTP 200 |

Each of the 41 publications renders with its real graphical-abstract thumbnail beside the citation, at
88×66 on desktop and 64×48 on phones (the thumbnail was hidden on mobile through Phase 7 and was
restored on explicit request in Phase 8, D19; the earlier empty figure-box bug from Liquid treating
`""` as truthy is fixed). The PI name (`Joonyoung F. Joung` / `Joonyoung Francis Joung`) is
bold-highlighted in all 41 author lists.

---

## 2. Content cross-check against the live Wix site

Source of truth: `sailabjfjoung.wixsite.com/sail` (PI, Members, Alumni pages), re-fetched in Phase 5.

**People — current members (5/5 match the live site):**

| Name | Korean | Role |
| --- | --- | --- |
| Heejeong Kim | 김희정 | Postdoctoral Researcher |
| Jihwan Kim | 김지환 | M.S. Student (live: "Master course") |
| Seonbin Kim | 김선빈 | M.S. Student (live: "Master course") |
| Hyejeong Jeon | 전혜정 | Undergraduate Researcher (UROP) |
| Siyeol In | 인시열 | Undergraduate Researcher (UROP) |

The live site lists no member emails or join dates publicly. Emails and join months were carried
over from the Phase 0 extraction of the individual member entries; they are not invented. If any are
stale, edit `_data/members.yml`.

**PI — verified against the live PI page:** name (Joonyoung F. Joung / Joonyoung Francis Joung /
정준영), title (Assistant Professor, from March 2025), department (Applied Chemistry), college
(Science and Technology), email, phone, and **office "Rm 229, College of Law" (법학관 229호)** all
match verbatim. The Law-building office for a Chemistry appointment is unusual but is exactly what the
site states — kept as-is. The B.S. (Inha University) is shown without a city, so no city is asserted.

**Alumni — all 6 real entries match the live site:** Chanjoong Kim (김찬중, note: Global PBL program,
Irvine, CA), Yongpyo Cho (조용표), Jinwoo Lee (이진우), Hanbyul Baik (백한별), Hyojin Lee (이효진),
Yumin Kim (김유민) — all Undergraduate Researchers (UROP). The live site's repeated note
"Undergrad. at Kookmin Univ." duplicates the role and was not carried as a separate field. The live
`/alumni-1` page does carry an ID photo for each of the 6 (the earlier "no alumni photos" note was
wrong): all 6 were harvested and now appear on the alumni cards, and each alumnus has a personal page
like the members (DECISIONS D18). No portrait is invented for anyone (the "no fake photos" rule holds).

---

## 3. Items for the lab to confirm  ⟵ please review

1. **Two joke alumni entries are intentionally excluded.** The live Alumni page contains two
   non-personnel/pet entries:
   - *Rosua Chung (정개념)* — role "PhDog Graduate", "House of Treats University"
   - *Camus Chung (정까뮈)* — role "PostDOGtoral Fellow", "School of Existential Barking"

   These read as an inside joke (likely lab dogs) rather than real alumni, so they are **not** on the
   new site. If they should appear (e.g., on a fun "lab life" section), add them to `_data/alumni.yml`.
   This is the one content decision most worth a human call.

2. **PI appointment without a date.** The live PI page lists a fourth role, "Research Professor,
   Research Institute for Natural Science, Korea University", with no period. It is included on the
   PI page with an empty date, placed alongside the 2020–2022 Korea University postdoc (the formal
   Korean title 연구교수 most likely covers that same period). If you have exact dates, add them in
   `_data/pi.yml`; if it duplicates the postdoc line, delete it.

3. **Member emails / join dates.** Not shown publicly on Wix; verify the values in
   `_data/members.yml` are current before relying on them.

---

## 4. Editorial / design decisions that affect content

- **Per-paper figures are now included** (DECISIONS D15, superseding D12). Every one of the 41 papers
  carries its real graphical abstract / TOC figure from the publisher of record, normalized to a
  uniform 360×270 white thumbnail (`assets/images/pubs/pub-<id>.jpg`) shown at 88×66 beside the
  citation on desktop and 64×48 on phones (the mobile thumbnail was restored in Phase 8, D19). The
  earlier blocker (ACS/Wiley/Elsevier/MDPI bot-wall a
  plain fetch so the `og:image` could not be read) was cleared with a headed real Chrome for the
  JS-challenged publishers and by resolving Elsevier DOIs to their PII for the open image CDN. These
  are the papers' own published abstracts, not invented filler, so the "no fakes" rule holds.
- **Publication topics:** 19 of 41 papers carry a single topic tag (mostly early
  spectroscopy/optics papers tagged "Optical property analysis", and the retrosynthesis/reaction
  papers tagged "Reaction pathway prediction"). These were reviewed and are accurate; multi-tagging
  was not forced. Adjust `themes:` in `_data/publications.yml` if a paper should surface under more
  filters.
- **Photos:** the full 25 genuine photos from the live gallery were migrated (bounded to ≤1600 px),
  each with its verbatim bilingual title/caption from the Wix gallery data (the first pass's 15-photo,
  no-caption premise was corrected; DECISIONS D16). Selecting a photo opens an accessible lightbox
  (focus trap, Esc/arrow keys, overlay-click close) showing the full image with its caption.
- **Language:** English-primary, with Korean kept in `*_ko` data fields for a future toggle
  (DECISIONS D9).
- **Kookmin University marks** (DECISIONS D17): the official English wordmark is in the footer, the
  Kookmin emblem sits in the header beside the enlarged SAIL wordmark (divider-separated, dropped on
  narrow phones to protect the wordmark), and the favicon/PWA icon set is the emblem on a circular
  white disc. All link to the English university site.
- **People grid and home figure** (DECISIONS D17, refined in D18): members and alumni are laid out
  three per row; the row block is centred but the cards fill from the left, so an incomplete final row
  stays left-aligned (matching `coley.mit.edu/people`) rather than centering a lone pair. Card spacing
  was opened up. The home hero carries the FlowER model-architecture figure (panel c of Fig. 1) from the
  lab's Nature 2025 paper, framed and attributed.
- **Alumni photos and pages** (DECISIONS D18): the 6 alumni now show real ID portraits harvested from
  the live `/alumni-1` page, and each has a personal page (the `_alumni` collection) like the members.
- **Research-area figures** (DECISIONS D18): each of the four research areas shows a real figure from one
  of the lab's own papers (JACS Au 2021, Nature 2025/FlowER, ACS Cent. Sci. 2025, Sci. Data 2020),
  captioned with a link to the paper; the page is a single-column zigzag so each figure has room.

---

## 5. Accessibility

Static audit across all 13 pages: `lang` set, one `h1` per page, no heading-level skips (the single
pi-page skip was fixed), skip-link present, descriptive link text (no "click here"), content images
have `alt`, filter controls expose `aria-pressed`, nav toggle exposes `aria-expanded`. Brand orange
for body text uses the darkened accessible ink (`#b9560f`) rather than the lighter brand orange to
keep contrast on white.

Phase 6 additions kept the same bar: the publication thumbnails are decorative (the citation sits
immediately beside them) and carry an intentional empty `alt=""` so screen readers do not announce a
redundant image; the photo-gallery triggers are real `<button>`s whose `aria-label` carries the
photo's title and caption; the lightbox is a labelled `role="dialog"` `aria-modal` with a focus trap,
Escape-to-close, and arrow-key navigation, verified working on the live site (section 7). A full
screen-reader pass and an automated Lighthouse run on the live URL remain recommended as follow-ups
but no blocking issues were found.

---

## 6. Deployment

Pages "Source" is set to GitHub Actions. All phase work was verified on `dev` (build job runs, deploy
job gated to `main`); `main` is updated only after review passes. The Phase 6 work was verified green
on `dev` (run 27469987391), fast-forwarded to `main`, and deployed (run 27470002969, build + deploy
both green). The custom domain `https://sail.kookmin.ac.kr` serves the new build over HTTPS with the
`CNAME` preserved; all assets return 200 (root `/favicon.ico` added so the browser's implicit probe
no longer 404s). The live-site visual QA below (section 7) was run against this deployment.

---

## 7. Live-site visual QA (Phase 6)

Run against the deployed site at `https://sail.kookmin.ac.kr` with headless Chrome (Puppeteer) at
desktop (1280 px) and mobile (390 px) widths, after forcing every image to load and awaiting
`decode()` so `naturalWidth` is authoritative (the first pass's "broken" reports were lazy-load
timing artifacts; on the settled pass every image decodes). Pages covered: home, research, pi,
members, alumni, publications, photos, and one member personal page.

| Check | Result |
| --- | --- |
| HTTP status, all 14 page-views (7 pages × 2 widths) | All 200 |
| Uncaught JS / page errors | 0 across all pages |
| Broken images (after force-load + decode) | 0 — all 41 publication thumbnails and all 25 gallery photos decode; PI, member, cover, header and footer logos all load |
| Em dashes in rendered text | 0 on every page |
| Publication thumbnails | 41 present, 41 loaded (desktop); hidden on mobile for a clean list |
| Members grid | 5 people, three per row (`[3, 2]`) on desktop; 2-up on phone |
| Alumni grid | 6 people, three per row (`[3, 3]`) on desktop; initials avatars (no source photos) |
| Home architecture figure | Present and loaded (FlowER Fig. 1c, Nature 2025) |
| Photos lightbox | Opens on click; shows full image + title + bilingual caption + "1 / 25" counter; arrow key advances to "2 / 25"; Escape closes |
| Header SAIL wordmark height | 56 px desktop / 44 px mobile (enlarged from the prior ~28 px) |
| Header Kookmin emblem | Loads beside the wordmark on desktop |
| Member personal page back-link | Text is "Members" with no "←" arrow; no arrow character anywhere on the page |
| Favicon / PWA icons | `favicon.ico`, `favicon-16/32`, `apple-touch-icon`, `icon-192/512` all 200; circular Kookmin emblem |

No defects found. Screenshots were captured for each page at both widths during the audit (local QA
artifacts, not committed). Remaining recommended follow-ups are unchanged from section 5 (a manual
screen-reader pass and a Lighthouse run on the live URL).

### Phase 7 update (2026-06-14)

Re-run after the Phase 7 deploy (run 27478631803) across 9 pages at desktop (1280 px) and mobile
(390 px) — 18 page-views — with the same force-load + `decode()` method, plus geometry checks on the
people grids and the nav active-state.

| Check | Result |
| --- | --- |
| HTTP status, all 18 page-views | All 200 |
| Uncaught JS / page errors | 0 across all pages |
| Broken images (after force-load + decode) | 0 (the photos lightbox placeholder was changed from an empty `src=""` to a 1×1 transparent data-URI, so it no longer reads as a broken image and the HTML is valid) |
| Em dashes in rendered text | 0 on every page |
| Members grid fills from the left | 5 people in rows of **[3, 2]** on desktop, both rows starting at the **same left edge** (the leftover pair fills from the left, not centered); 2-up and left-aligned on phone |
| Alumni grid | 6 people in rows of **[3, 3]** on desktop, all showing **real harvested ID photos** (0 initials avatars); 2-up on phone |
| Alumni personal pages | `/alumni/<slug>/` returns 200 with the portrait loaded and the name (e.g. "Chanjoong Kim 김찬중"); every alumni card links to its page |
| Research-area figures | 4 present, 4 loaded; single-column zigzag |
| Nav section highlight | /pi/ (and its deep pages) mark **Members + Principal Investigator** current; /alumni/ and /alumni/<slug>/ mark **Members + Alumni**; one current item per other top-level page |
| Kookmin University links | every KMU link resolves to `english.kookmin.ac.kr` (the footer "Links" entry was corrected from the Korean `www.` host); no `www.kookmin.ac.kr` anywhere |
| Member personal page | portrait loads, name renders, "Members" back-link present |

No defects found.

### Phase 8 update (2026-06-14)

Re-run after the Phase 8 deploy (run 27482222116) across 9 pages at three widths — mobile 360 px,
tablet 768 px, desktop 1280 px (27 page-views) — with the same force-load + `decode()` method, plus
targeted checks for each Phase 8 item: mobile publication thumbnails, the footer year, the header-logo
transparency (drawn to a canvas and read), the SEO/social meta, and horizontal overflow at 360 px.

| Check | Result |
| --- | --- |
| HTTP status, all 27 page-views (9 pages × 3 widths) | All 200 |
| Uncaught JS / page errors | 0 across all pages and widths |
| Broken images (after force-load + decode) | 0 at every width |
| Horizontal overflow at 360 px (`scrollWidth − clientWidth`) | 0 on every page (no page scrolls sideways on a phone) |
| Em dashes in rendered text | 0 on every page |
| **Publication thumbnails on mobile (360 px)** | **41 of 41 displayed and decoded**, each 64×48 (`grid-template-columns: 64px 1fr`); the earlier `display:none` on phones is gone |
| **Footer year** | `#footer-year` reads **2026** from the client script (`new Date().getFullYear()`); the build-time year is the no-JS fallback |
| **Header SAIL logo over the dark footer** | the wordmark's corner-pixel alpha is **0** (transparent) on the live PNG — no white box; natural width 224 px as expected |
| **og:image** | present on the home page, `https://sail.kookmin.ac.kr/assets/images/og-image.png`, the image itself returns **HTTP 200** and decodes at **1200×630** |
| Twitter card | `summary_large_image`; `twitter:image` set to the same card |
| Canonical / description / JSON-LD | all present |
| SVG favicon / PWA manifest / referrer policy | `favicon.svg`, `/site.webmanifest`, and `referrer = strict-origin-when-cross-origin` all present in `<head>` |
| `site.webmanifest` / `robots.txt` / `sitemap.xml` reachable | all **200** |
| LCP hero intrinsic dimensions | `width="1244" height="560"` with `fetchpriority="high"` (covers, PI portrait, and research figures likewise carry explicit dimensions, for CLS) |

No defects found across mobile, tablet, and desktop. The recommended manual follow-ups are unchanged
from section 5 (a screen-reader pass and a Lighthouse run on the live URL).

### Phase 9 update (2026-06-14)

Re-run after the Phase 9 deploy (run 27484568379) for the PI-feedback redesign round (D20): Pretendard
type, per-paper detail pages with Korean abstracts, a colored multi-select topic filter,
journal/DOI/preprint logos, and member icon links plus auto-listed papers. Live checks were run against
`https://sail.kookmin.ac.kr` over the home page, the publications index, all 41 detail pages, and all 5
member pages.

| Check | Result |
| --- | --- |
| HTTP status (home, index, 41 detail pages, 5 member pages) | All 200 |
| **Korean abstract on every paper** | **41 of 41** `/publications/:id/` pages render a non-empty `초록` (Korean lengths 474–693 chars on the sampled set) |
| **English abstract block** | present on 41/41, in a collapsible "Original abstract (English)" `<details>` |
| Unicode in abstracts (encoding) | μm, ×, π-π, Förster, ΔpKb, °C, ν0-n all render correctly (UTF-8, no mojibake) on the sampled pages |
| Journal logo / DOI logo | **41/41** detail pages show a journal logo and a DOI logo |
| Preprint logo | 4/41 (arXiv/ChemRxiv), correctly only where the entry has a `preprint_url` |
| **PI name bold** | `<strong class="pi">` on **41/41** detail pages (Joonyoung F. Joung / Joonyoung Francis Joung) |
| Topic filter | color dots (`pub-filter__dot`) + per-topic `data-theme-slug` present; multi-select wired in `pubs.js` |
| Publications list cleanup | no "peer-reviewed" lead line; every year heading is a bare 4-digit year (0 with counts), years 2026 down to 2015 |
| Home | loads Pretendard; no "recent work" section; full-width hero lead present |
| Member pages | 5/5 show icon links (`icon-links`); the auto-list publications section is empty on all 5 because no current member is yet an author on the 41 listed papers (the list is wired and will populate when a member's paper is added) |
| Font | site renders in Pretendard (`--font-serif` aliases the sans); no serif face remains |

No defects found. The recommended manual follow-ups are unchanged from section 5 (a screen-reader pass
and a Lighthouse run on the live URL).

## 8. Phase 9.1 update (2026-06-14) — hero width fix + R0–R12 re-verification

The hero was bleeding to the viewport edge (`.hero__inner { max-width: none }`) while every
other section stayed at `--container` (1140px), so on wide screens it looked wider than the
rest of the page. The override was removed; the hero now uses the standard container, its
edges line up with the nav and all sections below, and the description still spans the full
content width. This supersedes the "full-width hero lead present" note in section 7.
Deployed (main run 27485080347, build + deploy green) and re-verified live with a fresh
13-point check:

| Req | Check | Result |
| --- | --- | --- |
| R0 | Pretendard in CSS; `--font-serif` aliases the sans (no serif face) | PASS |
| R1 | hero uses `.container` (no `.hero__inner` override); 1440px screenshot edges align with nav + sections | PASS |
| R2 | home hero has no research/publications/people pill buttons | PASS |
| R3 | home has no "recent work" section | PASS |
| R4 | publications page has no "peer-reviewed papers, newest first" lead | PASS |
| R5 | year headings are bare 4-digit years (no per-year count) | PASS |
| R6 | `/publications/39/` renders a Korean 초록 + English collapsible | PASS |
| R7 | colored chips (dot + `data-theme-slug`); multi-select OR logic in `pubs.js` | PASS |
| R8 | member page renders the MEMBERS eyebrow above the photo | PASS |
| R9 | member social links render as `icon-link` with svg/img, not text | PASS |
| R10/R12 | `member.html` lists papers from the one `publications.yml` by name/alias; 0 current members are authors, so the section is correctly empty | PASS |
| R11 | detail 39 = journal logo + DOI image + ChemRxiv preprint; 37 = arXiv preprint; 41 = no preprint (conditional hides it), still logo + DOI | PASS |

All 13 checks pass. No defects found.

## 9. Phase 10 update (2026-06-14) — functional verification (PI round 2)

The PI pushed back on a prior superficial "looks fine" report and asked for each feature to be
checked for actual function, not markup presence. Everything below was verified against the
real CI artifact (the build of record), not the local source — with a headless-Chrome CDP
click test for the filter, and positive/negative controls for the member auto-add.

| # | What was verified | How | Result |
| --- | --- | --- | --- |
| 1 | Site JS ships in the build | `pubs.js`, `nav.js`, `photos.js` present in the artifact (1644 / 1300 / 2397 B) | PASS |
| 2 | Topic filter actually filters | CDP: load publications, click "Quantum chemical modeling" → visible papers 42 → 15, every one of the 15 carries that theme; click "All" → back to 42 | PASS |
| 3 | Filter chips select | CDP: 9 chips found, clicked chip gains `active` class | PASS |
| 4 | Member auto-add (R10) — positive | id-999 test paper authored by "Jihwan Kim" → jihwan-kim page shows it under one "Publications" heading | PASS |
| 5 | Member auto-add (R10) — negative | seonbin-kim (not an author) shows 0 member-pubs | PASS |
| 6 | Detail-page generator | `/publications/999/` built from the YAML entry with no `_publications` stub (42 detail dirs total) | PASS |
| 7 | DOI/preprint badges on the list | 46 `pub-badge` total: 42 `doi.png`, 3 `arxiv.png`, 1 `chemrxiv.png`; 0 leftover `btn--ghost` text buttons | PASS |
| 8 | Scholar logo | 1 `scholar.png` on the PI page, 0 leftover generic SVGs | PASS |
| 9 | News feed | 8 items render (1 event, 4 people, 3 publication); home teaser shows 3 cards | PASS |
| 10 | Left-aligned titles | all 7 pages use `container page-head` (no `container-narrow`) | PASS |

The id-999 test paper (checks 4–6) was a throwaway entry added only to exercise the live
mechanisms; it was removed before deploy, so jihwan-kim is correctly empty again. The design
review the PI asked for was done from full-page screenshots at 1440px and 390px across home,
news, publications, members, and research: spacing and positioning are clean at both widths;
the only blank regions in the captures are `loading="lazy"` journal covers, a headless-capture
artifact, not a site defect. No outstanding defects.

## 10. Phase 11 update (2026-06-14) — refactor + optimization pass (D22), parity-proven

A deep internals refactor (contributor ergonomics + code quality) with the hard
requirement of **zero change to what sighted visitors see**. Proven by building
the site on CI before and after and diffing the Pages artifact.

**Parity method.** Baseline = the deployed `_site` (CI Pages artifact of the
pre-refactor `main`). After each change, the `dev` artifact was downloaded and
compared with a script that normalizes whitespace and the build-time timestamp.

| Evidence | Result |
| --- | --- |
| Pages present before vs after | 61 HTML both; 41 publication detail + 5 member + 6 alumni pages all generated from `_data`, none lost |
| **Page body** (everything a visitor sees), every page | **byte-identical** to baseline after whitespace normalization (DRY includes + generator produce the same DOM) |
| `<head>` changes | only invisible meta: `og:type` article→website on the 52 generated pages (seo-tag), added JSON-LD, and `lang="ko"` attributes — no visible text/layout |
| Compiled CSS | shrank 28158→27421 B (dead rules removed); no computed style changed (selectors had no element) |
| `REFACTOR_PLAN.md`/`CONTRIBUTING.md` leaking into the build | fixed (added to `_config.yml` exclude); not published |
| Build-time validator | green on current data; fails with a readable message on a planted bad entry |
| CI html-proofer | runs 3 checks (Images, Links, Scripts), 68 internal links across 61 files, **0 failures** |

**Functional verification (headless-Chrome CDP, against the refactored CI
artifact).** Not markup-eyeballing — real clicks:

| # | Check | Result |
| --- | --- | --- |
| 1 | Topic filter narrows | click a chip → visible papers 41 → 2, every visible one carries that theme | PASS |
| 2 | "All" resets | → back to 41 | PASS |
| 3 | Photos lightbox | click a thumbnail → lightbox opens, title set, counter "1 / 25" | PASS |
| 4 | Esc closes lightbox | → `hidden` | PASS |
| 5 | Mobile nav toggle (390px) | click → `.site-nav.is-open`, `aria-expanded=true` | PASS |
| 6 | Generated member page | `/members/jihwan-kim/` renders "Jihwan Kim 김지환" from data (no stub) | PASS |
| 7 | Detail-page JSON-LD | `/publications/41/` has a valid `ScholarlyArticle` block | PASS |
| 8 | JS / page errors | 0 across the tested pages | PASS |

8/8 functional checks pass; the live post-deploy smoke re-confirmed the same on
`https://sail.kookmin.ac.kr` (see the deploy note below).

---

## RECOMMENDATIONS (needs human sign-off) — deferred, not executed

These would change what sighted visitors see, need a human fact/decision, or
carry regression risk against the "no visual change" mandate, so they were
logged rather than done.

1. **Responsive `srcset` for photos and publication thumbnails.** Would cut
   mobile bandwidth, but needs newly generated image derivatives (and re-checking
   every gallery/thumb visually). Deferred to avoid a visual-regression risk;
   worth doing as a dedicated image-pipeline task. *(2026-09-29: done in D40, the
   CI image step's smaller copies; layout checked identical, section 16.)*
2. **Self-host / preload Pretendard.** The font CSS loads render-blocking from
   jsDelivr. Self-hosting or `preload`+`font-display: swap` would improve first
   paint but changes font loading behavior — wants a human perf/QA check.
   *(2026-07-12: done in 0f9310a. Pretendard's subsets are served from
   `assets/fonts/pretendard/` with `font-display: swap`, and the CSP allows only the
   site's own origin.)*
3. **Lighthouse + screen-reader pass on the live URL.** Recommended since Phase 5;
   still outstanding. The `lang="ko"` and JSON-LD added in D22 should help the SEO/
   a11y scores; verify with a real run. *(2026-09-29: Lighthouse run on the live URL
   before and after D40, section 16. The screen-reader pass is still outstanding.)*
4. **`Person` JSON-LD on member/alumni pages** (only the PI has it). Minor SEO
   upside; optional. *(Done on 2026-06-17, 8f9994f.)*
5. **Merge the duplicate adjacent links** (photo + name → same URL) in the people
   grid cards into one link, for slightly cleaner screen-reader output. Left as-is
   to avoid a markup change with no visible benefit.
6. Pre-existing human items still open from §3 are unchanged: the two joke "dog"
   alumni (kept excluded), the dateless PI "Research Professor" appointment, and
   verifying member emails/join dates.

## 11. README-path verification (2026-06-14) — adding content end-to-end

Confirmed on real CI builds that following `README.md`/`CONTRIBUTING.md` to add
content works and that mistakes are caught, not shipped.

**Happy path (build green, artifact checked).** Added a test member, a paper
(id 999) authored by them, and a news item — one entry each. Result: the paper's
`/publications/999/` detail page and the member's `/members/zzz-testperson/` page
were both generated from data with no stub; the paper auto-listed on the member's
page under a "Publications" heading (the `publications.yml` → member-page link,
matched on author name); the news item appeared on `/news/` and the home teaser;
the paper appeared on the list under its year. All test entries were then removed.

**Failure path (build red, as intended).** Planting three mistakes — a member
with no `role`, a paper `image:` pointing at an un-uploaded file, and a news
`category: awrd` typo — failed the build at the validator with one message:

```
SAIL data validation failed (3 problem(s)). Fix the _data/*.yml entries below...
 - members.yml "Zzz Testperson": missing required field `role`.
 - publications.yml id 999: `image: pub-999.jpg` not found in assets/images/pubs/.
 - news.yml "...test news": `category: awrd` is not one of people, publication, award, talk, event.
```

The site was never touched (the build aborts before deploy). The logic review
also hardened the validator to reject a quoted `year` and an unquoted news `date`
with a clear message — both would otherwise mix value types and crash the year-
group / date sort rather than fail cleanly.

## 12. Per-member external publications (2026-06-14, D23)

Members/alumni can now list their own papers (not on the lab Publications page)
via an optional `publications:` field. Verified on real CI builds:

| Check | Result |
| --- | --- |
| Existing pages unchanged (feature dormant) | all 61 page bodies byte-identical to the deployed site (artifact diff) |
| Renders when data added (temp paper on the postdoc) | "Publications" section shows the paper; title links to its **DOI** (`target=_blank`), not a dead `/publications/` link; owner's name **bold**; single-column `pub--nofig`; journal as text |
| Merge + order | personal papers merge with name-matched lab papers, de-duped by DOI/title, newest first |
| Validation | required fields / integer year / URL doi / image existence checked per entry; build fails clearly on a mistake |

The test entry was removed before deploy.

## 13. Production-readiness audit (2026-06-14)

A measured, evidence-based pass over the live site (headless Chrome), beyond the
functional crawl.

**Crawl (all 60 sitemap pages, desktop + mobile):** every page HTTP 200, exactly
one `<h1>`, `alt` on every image, 0 broken images, 0 uncaught JS errors, and no
horizontal overflow at 390 px.

**Core Web Vitals (desktop):** home LCP 117 ms / CLS 0; publications LCP 139 ms /
CLS 0.083; photos LCP 327 ms / CLS 0 — all within Google's "good" thresholds.
DOM sizes 200–765 nodes; home loads in ~9 requests.

**Accessibility (axe-core 4.10, WCAG 2 A/AA):** the first pass found borderline
issues (ratios 3.85–4.49 vs the 4.5 AA threshold) — `--orange-ink` on tinted
backgrounds (eyebrows, the "More news" link, the Publication news tag), the green
topic tag on its tint, color-only figure-caption links, an `<aside>` nested in
`<main>` on the PI page, and redundant gallery `alt`. All were fixed (darkened
`--orange-ink` to `#ad4f0a` and the green topic to `#1f7a33`, underlined the
caption links, changed the PI card to a `<div>`, made the gallery image
decorative). A re-run is **0 violations across all 11 audited page types**.

Remaining items are unchanged from §10 RECOMMENDATIONS (responsive `srcset`,
self-hosting Pretendard, a manual screen-reader pass) and the content notes in
§3 — none blocking.

---

## 14. Final production audit (2026-07-13, commit 8fcf379)

Run after the July 2026 changes (people photo folder and About section, D36; branch
ruleset; em dash sweep, D37). Everything below was verified against the deployed
build and the live site.

- **Repo state:** dev == main == origin at `8fcf379`, working tree clean; the latest
  Actions runs on both branches are green (build, validator, html-proofer, deploy).
  `main` is now covered by the `protect-main` ruleset (force pushes and branch
  deletion blocked; normal pushes unaffected).
- **Deployed build audit (artifact of 8fcf379):** 65 pages plus 24 legacy redirect
  stubs. Every page has a unique `<title>`, a unique meta description, and a
  canonical link; all 180 JSON-LD blocks parse as valid JSON; the sitemap (64 URLs)
  matches the built file set exactly and excludes the noindex redirects; all 5
  journal covers ship with their `-full.jpg` counterpart. The only duplicate
  description is 404.html sharing the site default with the home page, which is
  harmless because 404 responses are not indexed.
- **Live sweep:** all 64 sitemap URLs return 200; `/llms.txt`, `/llms-full.txt`,
  `/feed.xml`, `/robots.txt`, `/favicon.ico`, `/site.webmanifest`, and the CSS
  return 200; the legacy `/members|alumni/<slug>/` stubs serve their meta-refresh
  redirect; a bogus URL returns 404; `sailgroup.github.io` 301s to the custom
  domain and plain http 301s to https.
- **Browser sweep (live, headless Chrome):** 15 representative pages (all 9
  top-level pages plus 3 person and 3 publication pages) at 1440 px and 390 px,
  30 loads in total: zero console errors, zero page errors, zero failed requests.

---

## 15. Visual pass and fixes (2026-09-28, D38)

Verified on the CI artifact of `dev` commit b01a4dc (run 36406300276: build, validator,
html-proofer, image step, upload all green), served locally and driven with headless
Chrome, before publishing.

- **Pages:** all 69 sitemap URLs plus 404, at 1440 px and 390 px, and 12 representative
  pages also at 768 px (152 loads): zero console errors or warnings (so no CSP
  violation), zero page errors, zero failed requests, zero horizontal overflow, zero
  broken images, no `.eyebrow` element and no uppercase-transformed text anywhere.
  `<html lang>` is `ko` on `/positions/` only, `en` elsewhere.
- **Home:** section headings read Recent news, Research, Journal covers, Contact. The
  four research rows match `research.yml` title and body word for word (no
  truncation); each figure sits left of its text (208 px wide, 88 px on phones);
  title and figure link to the same `/research/#<slug>`, and all four ids exist on
  the Research page, landing below the sticky header. Hero has no glow or figure
  shadow, the header is solid white without blur, the footer address is upright.
- **Papers:** 1-41 still show 초록 with the English abstract folded; 42-45 (English
  only) now show it in full under "Abstract"; 46-47 have no abstract and show none.
  Every paper page has the plain "Publications" back link and a bold PI name without
  the highlighter.
- **Topic tags (text on tint):** Quantum 4.53, Representation 4.71, Property 5.79,
  Generative 7.31, Spectroscopic 7.81, Dataset 9.95, Reaction 10.50 (was 2.12-6.80).
  Active filter, white on fill: 4.91-12.14. Clicking every chip on and off returns
  the list to all 47 papers.
- **Fixes:** PI contact icons are inline with their text (all 6 rows); person pages
  show a centred Members/Alumni back link; Positions card titles have an 8 px gap;
  Korean text wraps between words.
- **axe-core (WCAG 2 A/AA)** on 12 page types: one finding, the "Award" news pill
  (4.27:1, a colour predating this pass and first used in June), fixed in D38.
- **Images:** the CI step reduced 2 of 90 uploads in the built copy
  (people/YOOYEONJU.jpg 978 KB to 40 KB at 640x800; pubs/pub-44.png 172 KB to
  145 KB); the repository files are unchanged. `/.well-known/security.txt` is present
  in the v5 artifact.
- **Content:** no file under `_data/` changed in D38. The data corrections requested
  afterwards (D39) are verified in section 16.

## 16. Data corrections and review follow-up (2026-09-29, D39 and D40)

Verified on a local build of the working tree made the way CI makes it (the image step
in `node:24` with the locked `sharp`, then `jekyll build` in `ruby:3.3` with Bundler in
deployment mode against the committed `Gemfile.lock`, then html-proofer: passed on 96
files), compared with a build of d098025, served locally and driven with headless
Chrome.

- **D39 in the build:** paper 44 shows "Early View" and links
  `https://doi.org/10.1002/bkcs.70213`; paper 42's title ends "Quantum Dots for
  Photovoltaics" and marks "Hyung Min Kim*"; paper 43 lists "Betar M. Gallant" and
  "T. Alan Hatton"; the Members grid shows "M.S./Ph.D. Integrated Course" twice; papers
  43 and 45 show the ChemRxiv and J. Alloys Compd. logos; the Alumni intro reads
  "Former members of the Spectroscopy and AI Lab at Kookmin University."
- **Content (D40):** `_data/` byte-identical to d098025. Visible text (`innerText`,
  `textContent`, `<html lang>`) identical on all 70 pages at 1350 and 390 px; the 26
  redirect stubs byte-identical. With the intended changes normalised out (D40), no
  other difference remains in any page's HTML.
- **Layout:** every element's box, after fonts and images load, identical on all 70
  pages at 1350, 1024, 700, 600 and 390 px, except paper 42's `<img>` at 600 and 700 px
  (469 to 500 px wide, same centre; the box differs from about 545 to 720 px);
  screenshots of that figure from 540 to 736 px are byte-identical.
- **Metadata:** all 193 JSON-LD blocks parse. 45 ScholarlyArticles, none with a
  `publisher` or a "..." author, each with the PI's author entry carrying
  `<site>/pi/#person`; none for papers 46 and 47, which also have no `citation_*`
  tags. The 8 alumni carry `alumniOf` only. The PI page's title is the PI's name and
  its description is byte-identical. `og:locale` is `en_US`, `ko_KR` on Positions.
  `/feed.xml` and its `<link>` are gone. `security.txt` `Expires` is the build time
  plus 330 days. `robots.txt`, `sitemap.xml` and `site.webmanifest` are unchanged.
- **llms.txt / llms-full.txt:** the ten entries match the Publications page order (47
  down to 38) and link each paper's page; the alumni URLs, the PI's biography,
  education and career, and all 20 news items (order, date, body, link) match the data
  and the pages. No em dashes.
- **Site sweep** (`.qa/tools/qa-site.js`: all 70 pages at 1440 and 390 px, 12
  representative pages also at 768 px): no console errors or CSP violations, no failed
  requests, no horizontal overflow, no broken images; axe-core (WCAG 2 A/AA, the 12
  pages at 1440 px) finds nothing.
- **srcset:** `sizes` against the drawn width at every viewport width from 320 to
  1600 px: gallery 1.000 to 1.034, covers 0.989 to 1.087, publication thumbnails
  1.000. Image bytes for the whole /photos/ page: 7,178 KB before; after, 1,438 KB on
  a desktop at 1x, 3,178 KB at 2x, 3,647 KB on a 375 px phone at 2x, 6,090 KB on a
  390 px phone at 3x.
- **Font swap** (Pretendard held back 1.5 s): /positions/ layout shift 0.26 to 0.0002
  on a phone and 0.06 to 0.26 (it varies run to run) to 0.0005 on a desktop; other
  pages unchanged (at most 0.003).
- **Lighthouse** (local, base to new, before the review fixes, which touch only
  metadata and text): Positions performance 65 to 82 on mobile and 84 to 99 on desktop,
  CLS 0.29 to 0; paper 1 mobile CLS 0.12 to 0.013; bytes on /photos/ 7,533 to 1,807
  KiB (desktop), home 933 to 562 KiB (desktop).
- **Image step on the repository** (90 images): 3 rewritten in the build copy
  (people/YOOYEONJU.jpg 978 KB to 40 KB, its EXIF removed; pubs/pub-44.png 172 KB to
  145 KB; people/anonymous.png drops a 25-byte text chunk, pixels identical); 85
  renditions for 80 images. On synthetic uploads (Linux filesystem): EXIF orientations
  3, 6 and 8 end up the right way round; PNG metadata removed with identical pixels;
  JPG and WebP metadata removed; GPS, HEIC and TIFF uploads warned; truncated and
  corrupt files left as uploaded with a warning; `x.jpg` and `x.JPG` do not share
  renditions; no temporary files left; a second run changes nothing; without CI or
  `--local` it exits without touching anything.
- **Header emblem:** the 160 px file drawn at 30, 36 and 46 px at 1x to 3x is
  visually identical to the 1024 px original.
- **Build tools:** the CONTRIBUTING commands work as written (`bundle lock` makes no
  change; the full local build passes html-proofer; the `docker` volume syntax works in
  PowerShell and, with `MSYS_NO_PATHCONV=1`, in Git Bash).
- **README path, end to end** (a scratch copy, edited only as the README describes: a
  new paper 48 with a figure, a new member with a photo, a news item linking to
  `/members/<slug>/`, a gallery photo, a journal cover pointing at paper 48, and one
  member moved to alumni; the gallery photo and paper 48's figure carried a GPS
  position, the cover none, as the step does not check covers): the build, the data
  check and html-proofer pass, and 34 checks hold. The paper page is generated (PI in
  bold, citation tags, the PI linked in its JSON-LD, figure sized); it heads the
  Publications list with a smaller thumbnail; it is listed on the pages of the new
  member, a current member and an alumnus who co-authored it. The new member has a page,
  a card on Members, and `/members/` and `/alumni/` redirects; the graduated member moved
  from Members to Alumni under the same address, with `alumniOf`. The news item shows on
  the home page and News with the link printed as `/people/<slug>/`; the photo leads the
  gallery with its smaller copies; the cover opens the full-size viewer and links to
  paper 48. `llms.txt` counts 48 papers and lists paper 48 first; `llms-full.txt`, the
  sitemap (without the redirects) and the image list include the new entries. The GPS
  warnings appear, and the served copies have no EXIF and are 1600, 1200 and 800 px.
- **Reviews:** four separate reviews (templates and SEO, CI and images, content and
  docs, and a last pass over the fixes) found nothing above low severity. Their fixes
  are in D40; one suggestion, a scheduled monthly rebuild for `security.txt`, was
  declined for the reason given there.
- **Deployed and verified live** (dev run 36474295882 and main run 36474498473, both
  green; `main` fast-forwarded to 9b3af2c with no PI commits in between): the CI
  artifact matches the local build file for file (445 files; only `security.txt`'s
  `Expires` differs). On https://sail.kookmin.ac.kr the 95 HTML pages, `llms.txt`,
  `llms-full.txt`, `sitemap.xml`, `robots.txt`, `site.webmanifest` and `main.css` are
  byte-identical to that build; all 175 image URLs (`src` and `srcset`) load; the 13
  people pages, their 26 `/members/` and `/alumni/` addresses and the 47 paper pages
  return 200; a missing address returns the 404 page and `/feed.xml` is gone.
- **Lighthouse on the live URL** (d098025 on 2026-09-28 against 9b3af2c, one run
  each): /photos/ on mobile, performance 87 to 96, LCP 4.1 to 2.7 s, 2,501 to 1,435 KiB
  (desktop 7,451 to 1,710 KiB); home 683 to 442 KiB on mobile and 861 to 489 KiB on
  desktop; /publications/ 480 to 328 KiB on mobile; /positions/ on desktop, performance
  87 to 100, CLS 0.267 to 0; papers 1 and 44 on mobile, CLS 0.060 and 0.015 to 0. The
  single mobile runs after the deploy also showed a later first paint on four pages
  (/publications/ 1.04 to 1.89 s), which three repeat runs each on /publications/,
  /positions/ and home did not (1.09 to 1.53 s). A local A/B of the two builds in ABBA
  order (four mobile runs per page, served without compression) finds no slowdown:
  first paint the same or earlier on /publications/, /positions/, home and /pi/; largest
  paint earlier on /publications/ and home and the same within run-to-run noise on the
  other two.
- **Live browser checks** (after the deploy): the full sweep (`.qa/tools/qa-site.js`
  against https://sail.kookmin.ac.kr: all 70 pages at 1440 and 390 px, 12 also at 768,
  axe-core on 12) finds no problems. The interactive parts work: on Publications each
  of the 7 topic chips shows exactly the papers that carry it, two chips show the papers
  with both, a year heading hides when it has none, and "All" shows all 47 again; the
  cover viewer on the home page and Photos opens the full-size cover, links to its
  paper, moves with the arrow keys and closes with Escape, returning focus; the photo
  viewer opens the 1600 px photo and moves and closes the same way; the member hover
  photo loads; the phone menu opens and closes; a missing address gets the 404 page;
  and no console error occurs. Every person page lists exactly the lab papers whose
  author list names the person (by name or `author_aliases`), as before. `http://` and
  `sailgroup.github.io` addresses redirect to https://sail.kookmin.ac.kr.

## 17. Review fixes and data corrections (2026-09-29, D41 and D42)

Verified on the CI builds of the two commits (dev runs 36554022773 for the fixes and
36554778179 for the data, both green, the image step strict: 90 images checked, 3
rewritten, 85 renditions, no failures), served locally and driven with headless Chrome;
the live site (9774b2e) is the "before".

- **D41 in the build:** the 14 corrected papers show the new titles, names, marks and
  issues; on each page the heading, the JSON-LD `headline` and `citation_title` agree;
  `citation_issue` is 36, 4 and 3 for 27, 38 and 39. Every changed value matches the
  publisher's page (paper 9: Crossref); the evidence was read from the pages, not only
  from Crossref.
- **Header** (default font size): the menu button shows at 992, 1024, 1080 and 1100 px
  and not at 1101, 1180, 1280 and 1440 px; at every width both logos keep their
  proportions (220.1x56 and 46x46), no nav label wraps where the nav shows, and nothing
  overflows. With a 20 px default font (a Chrome profile setting) the menu shows up to
  1375 px; from 1376 px "Group Guide" takes two lines (header 84 px instead of 82) and
  nothing overflows. The open menu's rows span the menu at 390 and 1024 px; Escape
  closes it and focus returns to the menu button.
- **Footer:** "SAIL" is 24 px white with no top margin at 1440, 768 and 390 px, and
  level with the column titles at 1440 px.
- **Publications:** the empty-result line is hidden at load; two topics with no common
  paper (Quantum chemical modeling and Representation learning) show it and no year
  group; "Show all papers" brings back all 47 and focuses "All". The ChemRxiv badges are
  the 136x40 file drawn 24 px tall.
- **Paper pages:** paper 44's figure sits below its title at 768 and 999 px (4 and 3
  title lines) and beside it at 1000 and 1440 px, with no overflow. Paper 43 shows the
  ChemRxiv logo 44 px and the badge 38 px tall, `citation_doi`
  `10.26434/chemrxiv.15005144/v1`, and that DOI as the article's `sameAs`.
- **PI page:** the contact list sits beside the 240 px photo at 561, 768 and 860 px, and
  below it at 560 px (320 px photo) and 861 px (280 px), with no overflow.
- **Metadata:** on 10 pages `color-scheme` is "only light", there is no robots meta, and
  every JSON-LD block parses; `/404.html` and a missing address (status 404) carry
  `noindex`. On Positions the page is `ko` and the skip link, header, footer and heading
  `en`; on the home page the header and footer carry no `lang` of their own. Both JSON-LD
  logos are the square file, which is served. The PI page's `og:image` and
  `twitter:image` are the portrait, and its Person has the image and the university's
  URL; paper 44's article has its figure as `image` and its DOI as `sameAs`. A
  `/members/<slug>/` redirect has an absolute canonical. `llms.txt`'s four research
  lines are whole (215 to 646 characters).
- **Print:** on paper 1 the folded English abstract opens on `beforeprint` and folds
  again on `afterprint`.
- **Before and after** (screenshots, live site against the build): the header at 1024,
  1080 and 1101 px; the footer; the PI page at 768 px; paper 44 at 768 and 1000 px (the
  same at 1000); the home research rows at 390 px; paper 43's head; and the home page at
  390 px under Chrome's forced dark mode (before: a dark page, the logo and the menu
  icon nearly invisible; after: the light design unchanged).
- **Site sweep** (`.qa/tools/qa-site.js`, its phone research-row check updated to the new
  layout; all 70 pages at 1440 and 390 px, 12 also at 768 px, axe-core on 12): no
  problems, on the build before and after the data commit. **Functional checks**
  (`.qa/tools/functional.js`, served locally): 22 of 22 pass. **HTML** (html-validate,
  standard rules, all 96 built pages): no errors except paper 29's bare "<" in its
  abstract, which the live site has too (D42).
- **Image step:** on a copy of the images, a corrupt JPG fails the run with
  `IMAGES_STRICT=true` (exit 1, the warning and a closing message) and without it passes
  with the warning (exit 0), as on `main`.
- **Deployed and verified live** (dev run 36558572454 and main run 36558704178, both
  green, the main run's image step with the same result as above; `main` fast-forwarded
  to a0fac09 with no PI commits in between): the build of a0fac09, whose changes are in
  the records and docs alone, matches the build checked above file for file (446 files;
  only `security.txt`'s `Expires` differs). On https://sail.kookmin.ac.kr all 96 HTML files
  (the 404 page included), `llms.txt`, `llms-full.txt`, `robots.txt`, `security.txt`,
  `sitemap.xml`, `site.webmanifest`, the three stylesheets and four scripts, the square
  logo and both ChemRxiv files are byte-identical to the deployed build, and all 227
  image URLs (`src` and `srcset`) load. Read from the live pages: the home page's square
  logo, the PI page's `og:image` and Person, `noindex` on `/404.html` and status 404 for
  a missing address, paper 43's preprint DOI, the `lang` marks on Positions, the hidden
  empty-result line, the titles of 7 and 36 and issue 36 of 27 (17 checks).
  `qa-site.js` on the live site: all 70 pages at 1440 and 390 px, 12 also at 768 px,
  axe-core on 12, no problems; `functional.js` on the live site: 22 of 22 pass.

## 18. Footer and home page ending (2026-09-29, D43)

Verified on the CI builds of the five commits (dev runs 36567799089, 36567928711,
36568247471, 36568492332 and 36568903983, all green), served locally and driven with
headless Chrome; the live site (3a0d5b5) is the "before".

- **Footer links:** on every page they are the menu's pages in menu order, then Kookmin
  University: News, Research, Principal Investigator, Members, Alumni, Publications,
  Positions, Group Guide (new tab), Photos, Kookmin University. `qa-site.js` checks this on
  all 70 pages at each width it tests, with no link wrapping.
- **Layout at the default font size** (12 widths, 1440 to 360 px): brand, Links and
  Contact, left to right, from 1101 px; from 721 to 1100 px the brand on its own row with
  Links and Contact side by side; one column at 720 px and below. The links are two columns
  of five everywhere; none wraps and nothing overflows. The footer is 396 px tall on a
  desktop (356 before), 594 px on a tablet (553) and 777 px at 390 px (736). A build with
  three columns down to 861 px wrapped "Principal Investigator" and "Kookmin University"
  there; switching at the menu breakpoint (9e2b069) fixed it.
- **With a 20 px default font** (a Chrome profile setting): three columns from 1376 px, as
  the menu; where the Links column is narrower than 18em the list is one column, so no label
  wraps at 1920, 1440, 1376, 1375, 1100, 768 or 390 px and nothing overflows. Without the
  container query the two long labels wrapped at 1376 px and wider and at 768 and 390 px.
- **Home:** the section headings are Recent news, Research and Journal covers. On / and
  /photos/ the grey band meets the footer (no gap at 1440 or 390 px); /research/,
  /publications/, /pi/, /news/, /positions/, /members/ and the 404 page keep the 112 px
  margin above it.
- **Before and after** (screenshots, live site against the build): the footer at 1440, 1024
  and 390 px, and the end of the home page at 1440 and 390 px.
- **Site sweep** (`qa-site.js`, updated for D43: the home headings and the footer checks
  above; all 70 pages at 1440 and 390 px, 12 also at 768 px, axe-core on 12): no problems.
  **Functional checks** (served locally): 22 of 22 pass. **HTML** (html-validate, all 96
  pages): no errors except paper 29's bare "<" (D42).
- **Deployed and verified live** (dev run 36577929821 and main run 36578027829, both
  green, the image step in both with 90 images checked, 3 rewritten, 85 renditions and no
  failures; `main` fast-forwarded to 91d300a with no PI commits in between): the build of
  91d300a, whose changes after 53d1a37 are in the records alone, matches the build checked
  above file for file (446 files; only `security.txt`'s `Expires` differs). On
  https://sail.kookmin.ac.kr all 96 HTML files (the 404 page included), `llms.txt`,
  `llms-full.txt`, `robots.txt`, `security.txt`, `sitemap.xml`, `site.webmanifest`, the
  three stylesheets and four scripts are byte-identical to the deployed build, and all 227
  image URLs (`src` and `srcset`) load. Read from the live pages: the home page's headings
  (Recent news, Research, Journal covers; no Contact section) and its 14 images, the
  footer's Kookmin University logo among them, all loaded; the space above the footer, 0
  on / and /photos/ and the 112 px margin on /research/, /publications/, /positions/ and
  the 404 page, at 1440 and 390 px. `qa-site.js` on the live site, its footer checks
  included: all 70 pages at 1440 and 390 px, 12 also at 768 px, axe-core on 12, no
  problems; `functional.js` on the live site: 22 of 22 pass; the D42 spot checks
  (`d42-spot.js`): 17 of 17.

## 19. Code link on papers (2026-09-30, D44)

Verified on a local build of the change in Docker (`ruby:3.3`, with CI's image step and
html-proofer), with test `code:` addresses on five papers that were never committed: 44
(DOI, arXiv, GitHub), 37 (DOI, arXiv, GitHub), 25 (DOI, GitHub), 47 (submitted: GitHub
alone) and 36 (a gitlab.com address). The live site (0733789) is the "before".

- **Publications list:** paper 44 reads DOI, arXiv, GitHub, then its topic tags, where the
  PI marked; the GitHub mark is 24 × 24 px like the DOI logo, and the logos and tags share
  one centre line. Paper 47 shows the GitHub mark before its tags; paper 36 the grey code
  icon. At 390 and 320 px the logos stay on one line with the tags below them, as on the
  live site. The page's height and every paper's position at 1440 px match the live site.
- **Paper pages** 44 and 36: DOI, arXiv, then the code link, each 38 px high.
- **Member page** (Jihwan Kim, tags hidden there): paper 47 shows the GitHub mark alone.
- **`llms-full.txt`:** a `Code:` line for exactly the five test papers.
- **Validation:** a code address without `https://` (`github.com/...`) stops the build with
  "publications.yml id 47: `code` should be a full URL (http...), got: github.com/...".
- **Checks:** html-proofer passed. Site sweep (`qa-site.js`: all 70 pages at 1440 and 390
  px, 12 also at 768 px, axe-core on 12, among them /publications/, paper 44 and Jihwan
  Kim's page with their test links): no problems.
- **Before the deploy** (dev run 36706420691, green): the CI build against the live site,
  file by file. Only `main.css` (the `.paper__code` selectors) and `security.txt`'s
  `Expires` differ among the 109 text files, and all 226 image URLs load.
- **Deployed and verified live** (the feature and README's note):
  - runs: dev 36707956222 and main 36708030157, all green;
  - `main` was fast-forwarded to 9940f49 with no PI commits in between;
  - on https://sail.kookmin.ac.kr the 109 text files and the two new icons are byte-identical
    to the deployed build, and all 226 image URLs load.
- **Paper 47's link, deployed and verified live:**
  - runs: dev 36710197352 and main 36710435741, both green;
  - `main` was fast-forwarded to 9cfa3c4 with no PI commits in between;
  - before the deploy, the CI build differed from the live site only where paper 47 shows:
    the Publications list, its page, the pages of Jihwan Kim and Chanjoong Kim, and
    `llms-full.txt`; `security.txt`'s `Expires` also differed;
  - after the deploy the 109 text files and the two icons on the live site are
    byte-identical to the deployed build, and all 227 image URLs load (the GitHub icon is
    now one of them);
  - on the live site paper 47 shows the GitHub mark before its tags on the list (1440 and
    390 px), on its page and on Chanjoong Kim's page, with no console errors, broken images
    or overflow.
- **Paper 44** has no code link: its Data Availability Statement (Wiley) reads "available
  from the corresponding author upon reasonable request", and its arXiv text names no
  repository. GitHub code search for its DOI or arXiv number finds nothing.

## 20. Code link made easy to add (2026-09-30, D45)

Verified on local builds in Docker (`ruby:3.3`, with CI's image step and html-proofer).

- **Data:** each of the 47 papers has exactly one `code:` line; 46 are empty and paper 47's
  is `https://github.com/sailgroup/MEMo`, as before.
- **No change to the site:** html-proofer passed. Compared with the live site file by file,
  108 of the 109 text files are identical; the other is `security.txt`, whose `Expires` is
  written at build time. All 227 image URLs load.
- **The new checks:** on a scratch copy with four slips put in, the build stopped
  ("validation failed (4 problem(s))") with:
  - "publications.yml id 45: `code: https://github.com/sailgroup/...` still has the
    example's "..."; put the real address, or leave it empty ("")."
  - "publications.yml id 43: the abstract contains `code: "https://github.com/sailgroup/y"`,
    so that line was read as part of the abstract. Start it with two spaces, the same as
    `abstract:`, not four."
  - "publications.yml id 42: `code` should be a full URL (http...), got: github.com/sailgroup/z"
  - "publications.yml id 44: `code` is written twice (lines 92 and 94), and only the last
    one counts. Keep one `code:` line."

  None of the new checks fires on the committed data.
- **Deployed and verified live:**
  - runs: dev 36713021505 and main 36713165048, all green;
  - before the deploy the CI build differed from the live site only in `security.txt`'s
    `Expires` (108 of the 109 text files identical);
  - `main` was fast-forwarded to 8b68fe7 with no PI commits in between;
  - after the deploy the 109 text files on https://sail.kookmin.ac.kr are byte-identical to
    the deployed build, and all 227 image URLs load;
  - on github.com the README's new section renders with its anchor
    (`#논문에-코드-링크-달기-github-아이콘`), which the table at the top links to, and the
    file the edit link opens (`_data/publications.yml` on `main`) exists.
- **Annotations (after the final review):** on the copy with the four slips, a build with
  `GITHUB_ACTIONS=true` printed the four problems as `::error title=Data check::...` lines,
  and a build without it printed none. On GitHub, a build of a temporary branch with one
  slip (paper 46's `code` without `https://`; started by hand, so no deploy) failed with the
  annotation "Data check: publications.yml id 46: `code` should be a full URL (http...),
  got: github.com/sailgroup/test" beside "Process completed with exit code 1.". The run and
  the branch were deleted afterwards.
- **The PI's first use:** a7ccd56 added links to papers 34, 36, 37 and 38; main run
  36716007804 is green and the live Publications list shows five code icons.
- **Annotation change deployed:** dev 36716558349 and main 36716690891, both green; `main`
  was fast-forwarded to ddee767 with no PI commits in between; the live site's 109 text
  files are byte-identical to the deployed build and all 227 image URLs load.

## 21. Dataset link on papers (2026-09-30, D46)

Verified on a local build in Docker (`ruby:3.3`, with CI's image step and html-proofer), on
the data as of the PI's 6065770.

- **Against the live site:** html-proofer passed. Of the 109 text files only these differ:
  the Publications list, the pages of papers 21, 34 and 37, `main.css` (the `.paper__data`
  selectors), `llms-full.txt` (a `Dataset:` line for exactly 21, 34 and 37) and
  `security.txt`'s `Expires`. The only image not yet live is `figshare.svg`. No member page
  lists these three papers, so none changed.
- **Screens:** at 1440 px paper 37's row reads DOI, arXiv, GitHub, Figshare, then its tags,
  the Figshare mark at the DOI logo's size; at 390 and 320 px the four stay on one line with
  the tags below. Paper 21 reads DOI, Figshare. On paper 37's page the four sit in that order
  at 38 px (1440 and 390 px).
- **Which icon:** with test addresses on papers 16 to 20 (never committed), figshare.com,
  acs.figshare.com, `https://FigShare.com/...` and dx.doi.org/10.6084/... got the Figshare
  mark; zenodo.org and doi.org/10.5281/... (a Zenodo DOI) got the grey dataset icon.
- **Checks:** on a copy with four slips the build stopped ("validation failed (4
  problem(s))"), and with `GITHUB_ACTIONS=true` it printed each as an annotation:
  - "publications.yml id 44: the abstract contains `dataset: "https://zenodo.org/records/9"`,
    so that line was read as part of the abstract. ..."
  - "publications.yml id 20: `dataset` should be a full URL (http...), got:
    figshare.com/articles/x"
  - "publications.yml id 18: `dataset: https://doi.org/10.6084/m9.figshare...` still has the
    example's "..."; ..."
  - "publications.yml id 19: `dataset` is written twice (lines 1297 and 1298), and only the
    last one counts. Keep one `dataset:` line."
- **Deployed and verified live:**
  - runs: dev 36718544914 and main 36718673535, all green;
  - before the deploy the CI build differed from the live site in the same seven files as
    the local build; its Publications list has three Figshare marks (21, 34, 37), four GitHub
    marks and one grey code icon (36), and its `llms-full.txt` three `Dataset:` lines;
  - `main` was fast-forwarded to 9a31ba0 with no PI commits in between;
  - after the deploy the 109 text files and the two new icons on https://sail.kookmin.ac.kr
    are byte-identical to the deployed build, and all 229 image URLs load;
  - on the live Publications page paper 37 reads DOI, arXiv, GitHub, Figshare and paper 21
    DOI, Figshare, every image loaded and there are no console errors;
  - on github.com the README's renamed section has the anchor the table at the top links to
    (`#논문에-코드와-데이터-링크-달기-github-figshare-아이콘`).

## 22. Search, page translation and repository settings (2026-10-13, D47, D48)

Verified on the CI builds of `dev` (there is no local Ruby), then on the live site.

- **Search metadata:** on the dev build every one of the 69 pages has a meta description of
  25 to 160 characters and JSON-LD that parses. Titles read "Joonyoung F. Joung (정준영)",
  "Chanjoong Kim (김찬중)" and "Electron flow matching for generative reaction mechanism
  prediction (Nature, 2025)", each followed by "| Spectroscopy and AI Lab"; papers 46 and
  47 (no DOI or preprint yet) keep their plain titles. The lab's JSON-LD lists SAIL,
  Joonyoung F. Joung Lab and 인공지능화학연구실 as other names and github.com/sailgroup as
  sameAs; the PI's lists Korea University and Inha University as alumniOf; paper 37 carries
  its DOI as identifier; Chanjoong Kim's page links https://chanjoongx.com.
- **Page translation** (Google's Translate Element on the built pages): "Nature", the other
  journal names and the cover captions stay as written, the PI's Korean abstracts stay word
  for word, and no name is doubled. The PI's bio translates whole ("정준영 F.는 국민대학교
  화학과 조교수입니다."). The education and career lines translate one by one ("물리화학 박사"
  above "고려대학교 박성남 교수", where they used to run together), and the English page's
  two CV blocks are pixel-identical to before at 1280, 1024, 768 and 390 px.
- **Full QA sweep** (`.qa/tools/qa-site.js` on the dev build at 5aea45f): 70 pages, 152
  loads, no problems.
- **What the deploy would change** (the live site against the dev build, all 69 sitemap
  pages, before deploying): visible text on no page; links on two (the chanjoongx.com link
  on Alumni and on Chanjoong Kim's page); browser titles on 59 (13 people, the PI, 45
  papers); meta descriptions on 58. Members, News, Photos, Positions and papers 46 and 47
  were identical in all four. Off the pages, `llms.txt` and `llms-full.txt` replace the
  one-line description and add lines (nothing else is removed), and the IndexNow key file
  is new. The only data change is Chanjoong Kim's `website`.
- **Repository settings (D48),** read back after each change: the description, website and
  nine topics; secret scanning and push protection enabled (first scan: no alert; a search
  of the whole history for token formats beforehand: none); Dependabot security updates
  (no open alert); private vulnerability reporting; Wiki and Projects off.
- **Deployed and verified live:**
  - runs: dev 38355251057, 38356073147, 38356430997 and 38359653323, main 38359746272, all
    green; the pinned actions ran in the last two (deploy-pages in the main run);
  - `main` was fast-forwarded from 6946649 to 1e4da1d with no PI commits in between;
  - IndexNow sent 67 of the 69 pages (all but News and Positions); api.indexnow.org answered
    202 and Naver 200;
  - the 110 files compared on https://sail.kookmin.ac.kr are byte-identical to the deployed
    build (paper 34's page answered 503 once, then 200 and identical), and all 229 image
    URLs load;
  - all 69 pages match the build in title, description, visible text and links, and the key
    file is served.

## 23. Design review fixes, citations, figures and checks (2026-10-13 and 2026-10-14, D49, D50, D52, D53, D54)

Verified on a local build of `dev` (Docker `ruby:3.3`, the commands CI runs) and on the CI
build of `dev` at 0badb6f, against the live site (`main` at d1886d4) at the same viewports.

- **Build and checks:** html-proofer checked 126 internal links and the link targets in 70
  files (96 files), with no failure. axe-core 4.14.0 (WCAG 2.2 A and AA) found no violation on
  the 70 pages and the open phone menu, locally and in CI (run 38457279655, whose image step
  checked 129 images, rewrote 3 and listed 85 smaller copies for 120). No dash in the added
  lines or in the commit messages.
- **Menu and header:** links in reach in the open phone menu: at 844x390 and 667x375, 6 of 11
  before and all 11 now; at 320x256 (400% zoom), 3 before and all 11 now. Keyboard stops that
  lead to "/" fell from 3 to 2. The bar keeps the live site's eight items and shows above
  1,100px as before (D51 grouped them to show it from 880px; taken back, D52).
- **Footer:** at 390px, 777px tall before, 628px now, with the base line kept (598px without it).
- **Publications:** author names split over two lines: 50 of 363 at 390px and 101 at 320px
  before, none now. The first paper on a 390px phone starts at y 423 (was 601). A paper
  page's English abstract ran 107 characters a line, now 87.
- **Line length and first screen:** the home research rows ran 105 to 113 characters a line
  and the PI bio 89; now at most 75 and 71. At 1536x864 the space above the lab line is 56px
  (was 104) and the home figure's caption ends at 818px (was 866, below the fold); at
  1024x768 the figure is whole.
- **Figures and viewer:** paper 37 showed a 360x270 thumbnail in a 444x310 frame; it now
  shows its 1420x1600 figure at 373x420 under the title, and a click opens it in the viewer.
  The viewer now closes on a click anywhere on its backdrop: 32 to 73% of the screen, where
  22 to 24% did before. Each of the 40 larger figures was matched against its thumbnail
  (aligned score at least 0.88; the two lowest, 21 and 23, also checked by eye).
- **Photos on phones** (a throttled local run): the first photo 79 KB instead of 172 KB, and
  the largest paint at 1.6 s instead of 3.9 s.
- **Logo:** the SVG against the PNG at 224x57 differs by 1.6 of 255 on average; 5,617 bytes.
- **Scheduled checks, dry runs:** the link check read 80 outside links in 70 s and found none
  that needs a look (LinkedIn refuses scripts: HTTP 999). The new-paper watch read 50 ORCID
  works; two are not on the site (an SSRN preprint and a 2019 correction). Neither workflow
  is added: both were taken out before the deploy, with the accessibility check (D53).
- **Before and after:** 30 views from 320 to 1536px wide (pages, the phone menu, the
  dropdown, the viewers, the footer), captured on the live site and on the dev build and
  put side by side on one page for the maintainer; the dev views taken again from CI's build
  at 0badb6f after D52.
- **What the deploy would change** (the live site against CI's build of `dev` at 0badb6f, all
  69 sitemap pages, the text split into what the page shows, what only screen readers get and
  what shows after a click; D52): browser titles and meta descriptions on no page; no link
  removed; shown text removed or changed on no page. Of the 991 strings in `_data`, the 715
  the live site shows are all still shown. Shown text added: the BibTeX entries (44 papers,
  each under a "BibTeX" heading), the paper count, "BibTeX for all papers" and the line of the
  three people pages on PI, Members and Alumni. For screen readers: "(opens in a new tab)" on
  such links, names for the new buttons and the figures, and the emblem's name gone with the
  emblem's place in the accessibility tree. After a click: the viewers' names and the BibTeX
  copy button; the filter's no-result sentence moved from its hidden box into the count line,
  word for word. Links added: the phone number's `tel:`, `/publications.bib`, the home figure
  and the 40 paper figures.
- **After D53** (the three checks taken out, ddde611; CI run 38463633407, against run
  38457279655 at 0badb6f): the built site is the same, file for file, in all 492 files but
  `security.txt`, whose `Expires` is written at build time. The text check above holds for
  ddde611.
- **Deployed and verified live:**
  - runs: dev 38463633407 and 38463978085, main 38465994849, all green;
  - `main` was fast-forwarded from d1886d4 to c9f9d4c with no PI commits in between;
  - IndexNow sent all 69 pages (the markup of every page changed); api.indexnow.org and
    Naver answered 200;
  - the 158 files compared on https://sail.kookmin.ac.kr are byte-identical to the deployed
    build (the 40 larger figures, the SVG logo and `/publications.bib` among them), and all
    269 image URLs load;
  - all 69 pages match the build in shown text, screen-reader text, links, head tags and
    JSON-LD, and the machine files (`llms.txt`, `llms-full.txt`, the sitemap, `robots.txt`,
    `security.txt`, the web manifest) are the build's and, but for `security.txt`'s
    `Expires`, the same as before the deploy;
  - on the live site the open phone menu reaches all 11 links at 844x390, 667x375 and
    320x256; the footer is 628px tall at 390px with its base line; 2 keyboard stops lead to
    "/"; the menu button shows up to 1,100px and the bar of eight items from 1,101px, with
    no overflow;
  - `functional.js` on the live site: 22 of 22 pass (its viewer selectors now those of the
    one viewer; no member has a hover photo at present, so that check finds none);
    `d42-spot.js`: 17 of 17.
- **Members three to a row again** (after the deploy, on the maintainer's request; 0e8694e,
  dev run 38483457434, main run 38483628415): /members/ showed its four cards in one row from
  1000px; now three, then the fourth in the middle of the second row, at every width from
  721px, and two and two on phones as before. /alumni/ is unchanged (three rows of three; on
  phones the ninth card centred). Only `main.css` and its map changed, so no page's HTML did
  and IndexNow sent nothing; the 111 files compared on the live site are byte-identical to
  the deployed build.
- **Safari's engine (WebKit)** (2026-10-14, the maintainer's request; Playwright 1.63.0 with
  WebKit 26.6 on Windows, `.qa/tools/webkit-check.cjs`, gitignored). On the live site:
  - 69 pages at 1440x900, at 390x664 (an iPhone 13 as Safari shows it, touch) and at
    320x568: no script error or warning, failed request, broken image or CSP violation;
  - the phone menu holds the page behind it, reaches all 11 links at 390x664, 750x342,
    844x390 and 320x256, and closes on a tap below it; the Members dropdown opens from its
    button and closes on Escape; the bar from 1,101px;
  - the topic filter (its count, the address, a reload, All); no author name split at 390
    or 320px; the cover, figure and photo viewers (arrow keys, the next button, a swipe, a
    tap on the backdrop); BibTeX opens and copies;
  - members 3+1 and 2+2, alumni 3+3+3 and 2+2+2+2+1, the lone card centred; the footer
    628px tall at 390px; a missing page answers 404.
  - One fault: papers 12, 14 and 16 scrolled sideways on phones (a side effect of D38's
    `keep-all` in WebKit). D54 (e1aadd7 and 805f549) fixes it: on the 805f549 build
    (dev run 38492536108) WebKit passes 34 of 34 with no page wider than the screen, and a
    Korean title in the h1 still breaks between words; Chrome is unchanged (the 47 paper heads
    the same as live at 320, 390 and 1440px; `functional.js` 22 of 22).

## 24. GitHub organization in the footer (2026-10-14, D55)

Verified on the CI build of `dev` at c93b97a (run 38523187785), served locally, against the
live site (`main` at 5dc775c) at the same viewports.

- **Build and text:** the run is green (Jekyll, html-proofer). `text-check.py` over the 69
  sitemap pages: shown text gone, changed or added 0; screen-reader text added on all 69, the
  mark's name "SAIL on GitHub (opens in a new tab)" only; text shown after a click unchanged; of
  the 991 `_data` strings, the 719 the live site shows are all still shown.
- **Chrome, the home page at 1,440, 1,280, 1,101, 1,100, 1,024, 861, 768, 721, 720, 414, 390,
  375, 360 and 320px:** no sideways scroll at any width. The mark is 28 by 28px, 20px right of
  the emblem and centred on it. The emblem keeps its proportions (203 by 30px; 163 by 24 at
  320px), where the live site squeezes it to 197, 182, 167 and 134px wide at 390, 375, 360 and
  320px. The footer is as tall as live at 1,101px and up and at 720px and below (1px less at
  320px), and 9px shorter from 721 to 1,100px (D55). Keyboard: the emblem, the mark, then
  News; the focus ring is orange. Opacity 0.85, 1 on hover; white.
- **`functional.js`:** 22 of 22 on the served build.
- **WebKit** (Playwright 1.63.0, WebKit 26.6, the artifact answered under the live origin):
  `webkit-check.cjs` 34 of 34 (69 pages at 1440x900, 390x664 and 320x568 with no script
  error, failed request or sideways overflow; the footer check included). The brand row
  measures as in Chrome at 1,440, 1,024, 414, 390, 375, 360 and 320px; on the live site WebKit
  squeezes the emblem the same way (ratio 4.44 at 320px against 6.77).
- **Live** (deployed with D54, main run 38524053641): `livecmp.js` 110 of 110 files
  byte-identical to the deployed build, 269 image URLs 200; `functional.js` 22 of 22; the
  footer measures as on the build at 1,440, 1,024, 390, 360 and 320px; `webkit-check.cjs` 34 of
  34 on the live site (papers 12, 14 and 16 no longer wider than a phone screen, D54).

## 25. People grid fills from the left again (2026-10-22, D49 as changed, D18)

The maintainer asked about the fourth member sitting in the middle of the second row of
/members/. cbd2abe removes the three rules that centred a lone last card (D49), so the people
grids place their cards as before D49. The PI's two `publications.yml` commits (8a0ff19,
f57b395, already live) came into `dev` first, by fast-forward.

- **Build** (`dev` run 39779997999, green): `livecmp.js` against the live site, 108 of 110
  files byte-identical; the two that differ are `main.css` and `security.txt` (its Expires),
  so no page's HTML or text changed. 269 image URLs 200.
- **Chrome, card positions on the served build at 1,440, 1,000, 768, 600, 390 and 320px:**
  /members/ three, then the fourth under the first from 721px (live: in the middle column);
  two and two on phones as before. /alumni/ three rows of three as before; on phones the
  ninth card under the first column (live: centred). No sideways scroll.
- **`functional.js`:** 21 of 22 on the served build; the one miss is the 404 test, because
  Python's server answers a missing page with its own page (`404.html` is byte-identical to
  live). 22 of 22 on the live site before and after the deploy.
- **WebKit:** `webkit-check.cjs` (its people check now expects a lone last card under the
  first) 34 of 34 on the build: members 3+1 and 2+2, alumni 3+3+3 and 2+2+2+2+1, the lone
  card at the left.
- **Live** (main run 39786023302): `livecmp.js` 110 of 110 files byte-identical to the
  deployed build, 269 image URLs 200; card positions as on the build; `functional.js` 22 of
  22; `webkit-check.cjs` 34 of 34. IndexNow sent one page (Bing 200, Naver 200) although no
  page's HTML changed; the script reports a page it cannot fetch from the live site as
  changed, which is the likely cause.

## 26. A quieter design, a finder on Publications and a News timeline (2026-10-23, D56)

The maintainer reviewed two drafts as before-and-after pictures and approved the second.
Built locally in Docker (`ruby:3.3`, the Gemfile.lock versions) while drafting, then on `dev`
at eb90616 (run 39914495024; the first push, fcedcbf, was run 39913516031), served locally and compared with the live site (`main` at 1b1b5e3).

- **Build and text:** the run is green (images strict, Jekyll, html-proofer over 96 files; the
  one warning, paper 46's journal "Submitted" without a logo, is the PI's entry as live).
  `text-check.py` over the 69 sitemap pages: the only page whose shown text differs is
  /publications/. There the eight topic buttons read "All47", "Spectroscopic analysis28" and
  so on (each name unchanged, its new count after it, which the check reads as one changed
  line each), and the 11 year links are new. Screen-reader text added on that page only (" papers" after each
  count, the names "Years", "Change the search and topics" and "Show all papers");
  the "/" key hint is new inside the search, which shows once the script runs. Of the 995
  `_data` strings, the 722 the live site shows are all still shown, and none is newly shown.
- **`functional.js`:** 21 of 22 on the served build; the one miss is the 404 test, as in
  section 25 (Python's server answers a missing page with its own page).
- **`qa-site.js`** (70 pages at 1,440, 768 and 390px, axe-core on the 12 key pages):
  no problems. Topic tags 8.86:1, a chosen topic 14.1:1.
  Four expectations were out of date and were brought up to date: from 1,000px a research
  figure takes what the 55ch text leaves (487px on the live site, 520 here; the check still
  wanted D42's 208); the cover viewer's paper link is `#cover-lightbox .lightbox__paper a`
  since D49; the home figure may have a 1px hairline edge (no shadow, D56); a translucent fill
  is laid over white before its contrast is measured. On fcedcbf, axe found the chosen
  topic's count at 4.47:1 (the muted grey on black at 8%), fixed in eb90616.
- **WebKit:** `webkit-check.cjs` (playwright-core 1.61.1, WebKit 26.5; the script's first line
  still names 1.63.0), the artifact answered under the live origin: 35 of 35, every page at
  1,440, 390 and 320px with no script error, failed request or sideways scroll. On fcedcbf
  32 of 35: with the phone menu open at 750x342 (a phone held sideways), 844x390 and 320x256
  (400% zoom), the Members and Alumni links scrolled into view ended a fraction of a pixel
  below the screen, being 40.69px tall; Chrome measured the same. eb90616 gives the menu 12px
  of scroll padding: 11 of 11 links in reach at those three sizes and at 390x664.
- **Footer:** taller than before (Chrome): 554 against 396px at 1,440px, 679 against 627 at
  390, 864 against 789 at 320.
- **Phone width:** no sideways scroll on any page at 390 or 320px (above). A screen-reader word
  inside the topic row (absolutely placed) widened the phone page to 1,544px until the topic
  button became its containing block (`position: relative`).
- **Publications by hand:** "/" focuses the search; "kim" leaves 25 of 47 papers, marks 53
  matches and writes `?q=kim`; Escape clears both. A topic capsule clicked in the list filters
  in place (the clicked paper's top 402px before and after) and writes `?topic=`. Reaction
  pathway prediction with the search "perovskite" gives "No paper matches the search and the
  selected topics.", and "Show all papers" brings back 47. The keyboard focus ring is the orange one
  (`#ad4f0a`, 8px corners) on the topic buttons.
- **Live** (main run 39918618477; IndexNow 51 pages, Bing 200, Naver 200): `livecmp.js` 152 of
  152 files byte-identical to the deployed build (every text file, the 40 `-full` figures,
  the SVG logo and `publications.bib`), 270 image URLs 200; `functional.js` 22 of 22;
  `webkit-check.cjs` 35 of 35; screenshots at 1,440 and 390px match the review pictures.

## 27. /pi/, /members/ and /alumni/ as one document (2026-10-23, D57)

The maintainer reviewed the draft as before-and-after pictures and approved it. Built locally
in Docker (`ruby:3.3`, the Gemfile.lock versions) while drafting, then on `dev` at 87af58b
(run 39929215435), served locally and compared with the live site (`main` at 7bd20c6). Before
the commit a separate review of the change found four faults; three were fixed (below).

- **Build and text:** the run is green (images strict, Jekyll, html-proofer; the one warning, paper 46's journal
  "Submitted" without a logo, is the PI's entry as live). `text-check.py` over the 69 sitemap pages: no sentence
  changed or removed on any page. /pi/, /members/ and /alumni/ now show the other two parts
  as well (148 shown lines and 84 screen-reader texts added there, all of them text the site
  already shows on another page). On /members/ and /alumni/ the page's own heading and lead
  now come after the PI's part in the document, which the check counts as four lines gone
  and added again; the page opens at them. Of the 995 `_data` strings, the 722 the live site
  shows are all still shown, and none is newly shown.
- **The people document** (a script of its own, playwright-core 1.61.1 with Edge, WebKit 26.5
  and Firefox, at 1,440x900 and 390x844, and the menu at 320 to 414px): 64 of 64 in Chrome and
  Firefox, 59 of 59 in WebKit (whose Tab, like Safari's by default, skips links, so its five
  keyboard checks are left out). Each address opens
  at its part, with one h1 (that part's heading) and both menus marking it, and no sideways
  scroll; the three-part menu, the header's dropdown and the phone menu scroll to a part in
  place and close; Back returns to the PI at the top and Forward to the part; scrolling to
  the top or the foot changes the address and title; a reload keeps the place; /members/#alumni,
  /pi/#members, /alumni/#pi and /pi/#alumni open at the part named (/members/#alumni five
  times); no script error. From the review: the first Tab on /members/ and /alumni/ goes
  into that part and the page does not move; the skip link on /alumni/ stays at the alumni;
  the PI's Education heading is 16px with its rule on /pi/ and on /members/; the menu is
  one row (under 45px) with the heading clear of it at 320, 360, 375, 390 and 414px. Three faults were found and fixed while drafting: Chrome's
  `scroll-initial-target` ignored the part's scroll-margin and opened with the heading under
  the menu (the menu's height moved into the page's scroll-padding); Safari stopped its
  smooth scroll to a `#part` when the script changed the address during it (the address now
  waits until the page has loaded and stopped moving); and Safari's own scroll to a `#part`
  sometimes stopped short on a phone (people-start.js now places it).
- **`functional.js`:** 21 of 22 on the served artifact; the one miss is the 404 test, as in section 25
  (Python's server answers a missing page with its own page).
- **`qa-site.js`** (70 pages at 1,440, 768 and 390px, axe-core on the 12 key pages): no problems.
- **WebKit:** `webkit-check.cjs`, the artifact answered under the live origin: 35 of 35. Its
  people-grid count read the page's first grid, which on /alumni/ is now the members'; it
  reads the grid of the part the address opens at.
- **Weight** (Edge, the artifact under the live origin against the live site, first view,
  everything received by load and 1.5 s after): the HTML is 38KB on each address (15.5,
  18.6 and 22.5KB before) and the received total grows because the browser fetches the
  lazy photos of the neighbouring parts early: at 1,440px /pi/ 257 to 448KB, /members/ 356
  to 722KB, /alumni/ 565 to 727KB; at 390px 252 to 357, 356 to 597 and 560 to 704KB.
- **Not changed:** in WebKit a Tab into the header's buttons from partway down a page
  scrolls the page up until the button clears the scroll-padding: 68px on any page of the
  live site, 118px on these three, whose padding includes the menu.
- **Live:** (main run 39930843253; IndexNow 69 pages, Bing 200, Naver 200): `livecmp.js` 154 of
  154 files byte-identical to the deployed build, 270 image URLs 200; `functional.js` 22 of
  22 (the 404 test passes on the live site); `webkit-check.cjs` 35 of 35; the people document's
  checks 64 of 64 in Chrome and Firefox and 59 of 59 in WebKit; `qa-site.js` over the 70
  pages, no problems; `d42-spot.js` 17 of 17; the links of the 69 sitemap pages all answer,
  except LinkedIn, which answers automated requests with its 999; page weight as measured on
  the artifact above.

## 28. Review of D56 and D57, a fix for search engines, and D58 (2026-10-23)

Three deploys on one evening, each checked on the `dev` run's artifact and then on the live
site. The tools are those of sections 26 and 27 (`.qa/tools/`, the people document's script),
with Edge, WebKit 26.5 and Firefox through playwright-core 1.61.1.

**Review of D56 and D57** (3c74f86, on the maintainer's request for a review from every side:
code, bugs, security, design on phones, desktops and monitors). Fixed: a year link on
Publications stopped 88px low (scroll-margin on top of scroll-padding); a page under a menu
item (a paper, a person) carried aria-current; the paper search folded a Hangul syllable to its
first consonant; an empty volume left a comma; a gallery photo opened nothing without scripts;
paper thumbnails were cut to 4:3 renditions; Windows contrast themes (the phone menu button,
the current page, the logos, the glass); a large default text size (the header bar measured,
the container in rem); short screens (the people menu scrolls with the page below 500px of
height); print; wider letter spacing; long titles at 320px; the first three photos of the
members or alumni load at once (phone LCP 2.3 s to 1.5 s); unused rules removed and no source
map in the published CSS.
- **Artifact** (`dev` run 39942855159): `qa-site.js` no problems; `text-check.py`, no shown line
  changed on the 69 pages, one screen-reader name added (the Publications capsule);
  `functional.js` 21 of 22 (the 404 test, as before); `webkit-check.cjs` 35 of 35; the people
  document 64 of 64 in Chrome; every year link lands at its year (0 mismatched at 1,440 and
  390px).
- **Live** (main run 39944118402; IndexNow 68 pages, Bing 200, Naver 200): `livecmp.js` 154 of
  154 files identical to the deployed build, 270 image URLs 200; `functional.js` 22 of 22;
  `webkit-check.cjs` 35 of 35; the people document 64, 59 and 64 (Chrome, WebKit, Firefox);
  `qa-site.js` no problems; `d42-spot.js` 17 of 17; links all answer except LinkedIn's 999.

**A fix for search engines** (73e77c6). The SEO review found that a renderer whose window is
as tall as the page (Googlebot renders so) saw the page's foot and so the alumni as the part in
view: `people.js` renamed /pi/ and /members/ "Alumni" (title and address), the title a search
engine takes. Such a window now keeps the part the address names. `dev` run 39945201170, main
run 39945323629; live, 6 of 6 addresses keep their title in a window as tall as the page at
1,024 and 412px.

**D58** (9f67ed7): large monitors, the footer's icons, the design polish, the credit, the
search data and the Korean in the head. Built locally while drafting (Docker `ruby:3.3`),
then on `dev` (run 39953553880): the CSS, llms.txt and humans.txt of the artifact are byte for
byte the local build's; the HTML differs only by the `srcset` the image step writes in CI.
- **Text:** `text-check.py` over the 69 pages against the live site: the footer's email and
  phone lines are no longer shown text (they are the icons' names and, with a mouse, the
  labels under the icons, which the check still counts as text, so it lists only "GitHub" as
  added). Of the 995 `_data` strings, the 722 the live site shows are all still shown.
- **Head:** every meta description within 160 characters; every JSON-LD block on the 96 built
  HTML files parses; WebSite only on the home page, WebPage on Research, News, Photos and
  Positions, the PI and the two lists on the three people addresses; paper 46 has no
  "Submitted" journal anywhere; no `favicon.svg` reference; `main.css` starts with the credit
  and no byte order mark.
- **Large monitors:** a build with only the monitor, footer and credit changes put every
  element of the 70 pages at 1,440 and 390px where it was, except in the footer; at 1,920px
  the root stays 16px and the container 1,140px; 2,560px gives 18px and a 1,282.5px
  container, 3,440 and 3,840px 20px and 1,425px, no sideways scroll.
- **Footer labels** (Edge): each label shows under its icon on hover or focus, stays while the
  pointer moves onto it and along it, and its text can be selected; a focused icon's label
  gives way to the hovered one; none shows at 720px and below; no sideways scroll at 1,440,
  1,100, 1,024, 800, 720 and 640px.
- **Review before the commit:** a separate review of the whole change found the footer label
  out of reach of the pointer and the capsule's count button without a pressed state; both
  fixed, as in D58.
- **Artifact checks:** `qa-site.js` no problems; `functional.js` 21 of 22 (the 404 test);
  `webkit-check.cjs` 35 of 35; the people document 64 of 64 in Chrome and Firefox and 59 of 59
  in WebKit; year links 0 mismatched; the tall window 6 of 6. The modes script (contrast
  theme, large text, short screens, print, letter spacing) shows only the header's growth
  under a large default text, as described in D58, and the 21px sideways scroll at a 24px
  default and 320px on Publications that the live site already had.
- **Not changed:** Chrome sometimes restores a reload of /members/ to the members' heading
  instead of the reader's place (1 run in 3 of the people script, on the deployed build of
  3c74f86 as on this one; 10 of 10 when the case runs alone).
- **Live** (main run 39955241670; IndexNow 69 pages, Bing 200, Naver 200): `livecmp.js` 155
  of 155 files identical to the deployed build (`humans.txt` is new), 270 image URLs 200;
  `functional.js` 22 of 22; `webkit-check.cjs` 35 of 35; the people document 64, 59 and 64
  (Chrome, WebKit, Firefox); the tall window 6 of 6; the footer labels as above; `qa-site.js`
  over the 70 pages, no problems; `d42-spot.js` 17 of 17; the links of the 69 sitemap pages
  all answer except LinkedIn's 999 (two images answered 503 in the burst of requests and 200
  when asked again); page weight at 1,440px, first view, /pi/ 455KB, /members/ 730KB,
  /alumni/ 734KB.

## 29. The favicon (2026-10-23, D59)

The tab, home-screen and app icons changed from Kookmin's emblem to the SAIL wordmark (5ac0dfe).
- **Mock-ups:** two rounds at real size, in light and dark tab bars, a Google result and an
  iPhone home screen, with the 16px icon enlarged pixel for pixel (`.qa/favicon-2610/`).
- **Local build** (Docker `ruby:3.3`) against one of 2650b82, the live commit: 8 files differ,
  the seven icons (`favicon.ico` at the root and in `assets/images/`, `favicon-16.png`,
  `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), and
  `.well-known/security.txt`, whose `Expires` is written at build time. No page changed.
- **Artifact** (`dev` run 39964410347): the seven icons byte for byte the committed files (the
  image step leaves them as they are).
- **Live** (main run 39964709684; IndexNow found 0 of 69 pages changed): the seven icons answer
  200 with their image types and are the committed files; the home page links the same four
  icons and the manifest, and keeps the Search Console tag.

## 30. The PI's review (2026-10-24, D60)

- **Local build** (Docker: `node:24` image step, `ruby:3.3` Jekyll build, html-proofer): built
  in 23 s with the one known warning (46 has no journal logo); html-proofer passed on 96 files
  and 175 internal links.
- **Output:** the pages of 45, 43 and 13 show the formulas in their headings and keep them
  plain in `<title>`, og:title, citation_title, the description, alt texts, the
  ScholarlyArticle headline and the breadcrumb; no `<sub>` or `<sup>` in any meta tag,
  JSON-LD block, llms.txt or llms-full.txt; every JSON-LD block on the 96 pages parses.
  `/publications.bib` writes `CsPbBr\textsubscript{3}/Cs\textsubscript{4}PbBr\textsubscript{6}`
  and `Mg\textsuperscript{2+}` (43 has no DOI, so no entry). frame-src is youtube-nocookie.com
  on the home page and `'none'` on the others.
- **People pages:** /pi/ has the PI only, /members/ 4 cards, /alumni/ 9 cards in one row
  ("Undergraduate Researchers"), and none has the one-document markup left.
- **In Chrome** (local serve, 12 pages at 1440 and 390px): no console error, CSP violation or
  horizontal overflow. A click on the interview's poster puts a focused youtube-nocookie.com
  frame in its place, and the video plays. The Publications search for cspbbr3, cs4pbbr6,
  mg2+ and "co2 production" finds one paper each and marks CsPbBr3, Cs4PbBr6, Mg2+ and CO2
  whole across the `<sub>`/`<sup>`.
- **Justified text:** word gaps measured on six pages (Home, Research, PI, News, paper 37,
  Positions): lines with a gap over three spaces, `wrap` 24 of 133 at 1440px, 27 of 139 at
  1000px, 29 of 159 at 768px, 31, 23 and 26 at 700, 640 and 600px, 40 of 178 at 480px and
  81 of 232 at 390px; hence justified from 600px, flush left below.
- **Text against the live site** (`.qa/tools/text-check.py`, 69 pages): no data string the
  live site shows is missing from the build. The visible lines gone from a page are the parts
  /pi/, /members/ and /alumni/ no longer share (each is on its own page), and the two BibTeX
  titles; added: the interview's caption and length, the Alumni row heading, the news links.
- **Code review of the commit** (ab0aaf6 against d156e48): ten findings, seven fixed and
  three left with their reasons (D60, "Review before deploy"). After the fixes the local
  build, html-proofer, the Chrome checks and the text check give the results above again,
  and the row rule passes 14 roles in Ruby ("Postdoctoral Researcher" postdoc, "M.S./Ph.D.
  Integrated Course" phd, "Master's student" ms, "European" and "Webmaster" no row).
- **Live** (2026-10-24, after main run 40087604973): 16 addresses answer 200, CNAME and the
  IndexNow key among them. /alumni/ has its one row with the small photos; Home's CSP allows
  youtube-nocookie.com frames (`'none'` elsewhere) and a click on the poster plays the video
  in place; the Publications search marks CsPbBr3, Cs4PbBr6, Mg2+ and CO2 whole. In Chrome
  no console error, CSP violation or horizontal overflow; WebKit (`.qa/tools/webkit-check.cjs`)
  35 passed, 0 failed.

## 31. Positions in English; Korean and English searches (2026-10-24, D61)

- **Local build** (Docker, as CI), before and after the review fixes below: html-proofer
  passes; every JSON-LD block on the built pages parses (130).
- **The two pages:** /positions/ is `lang="ko"` with the title "모집 안내 (Positions):
  국민대학교 인공지능화학연구실 | Spectroscopy and AI Lab"; /positions/en/ is `lang="en"`,
  "Positions at SAIL, Kookmin University | Spectroscopy and AI Lab". Each has its own
  canonical, hreflang links for ko, en and x-default (the Korean page) and
  og:locale:alternate for the other; the WebPage JSON-LD says `inLanguage` ko and en. The
  English guide links carry `hreflang="ko"` and the new-tab note; on the Korean page the
  note is in Korean. The sitemap lists /positions/en/.
- **Text against the live site** (`.qa/tools/text-check.py`, 70 pages; it now counts a page
  that is not live yet as all added): no visible or screen-reader line gone or changed on
  any page; added: on /positions/ the switch's 한국어 and English and its name 언어, and for
  screen readers " (새 탭에서 열림)" on the three guide links (the live page has no note
  there); and the new /positions/en/. No data string the live site shows is missing from
  the build.
- **In Chrome** (local serve, both pages at 1440 and 390px): no console error or horizontal
  overflow; the switch sits between the heading and the lead, the current language raised;
  the header marks the Positions section on both pages.
- **WebKit** (Playwright's WebKit, the build served at the site's own address): on an iPhone
  13 and at 1440px the switch is a segmented control, and a tap on English opens
  /positions/en/ with English marked and its four cards; `webkit-check.cjs` over the build,
  35 passed, 0 failed.
- **Validator** (two broken copies of the build folder): with `lang: english` in
  `translations.yml`, one English paragraph and one guide link gone, and 융합하여 changed in
  `overview.ko`, the build stopped on the language code and on the page's `lang` not
  matching it, and the log named the paragraphs (1 against 2), the guide links (1 against
  2) and both descriptions (Home, Positions) that no longer quote the overview. With no
  `positions_en.yml` and `translations: position` in `positions.html`, it stopped on all
  three (the English data, the page not naming its group, a group that does not exist).
  The real tree logs only the known warning (paper 46, "Submitted", has no journal logo).
- **Code review** before the commit: ten findings, eight taken (DECISIONS D61, "Review
  before deploy"). The build, the text check and both browsers ran again after the fixes.
- **Word gaps in the cards** (measured as in D60, after the screenshots showed wide gaps): at
  1440px, lines with a gap over three spaces were 38% of the Korean cards' and 29% of the
  English, none in either page's prose. With the cards flush left (DECISIONS D61), the
  share over eight pages (Home, Research, PI, Members, News, a paper and both Positions
  pages) falls from 16% to 10% at 1440px and from 14% to 8% at 800px. On the rebuilt site:
  html-proofer passes, the text check is as above, Chrome shows no console error or
  overflow, WebKit passes the switch on both sizes, and `functional.js` passes 22 of 22.
- **On hold** (DECISIONS D61): with the English page taken out, the local build passes
  html-proofer; the sitemap, llms.txt, llms-full.txt and /positions/ name no /positions/en/,
  and /positions/ has no hreflang link or switch. Against the live site (69 pages): no
  visible line gone, changed or added; for screen readers, " (새 탭에서 열림)" on the three
  guide links of /positions/. The validator logs only the known warning.
- **Live** (main run 40093449809, 2026-10-24): /positions/ has the Korean title, no hreflang
  link and no switch, and /positions/en/ answers 404. Home's description, the lab's 17
  knowsAbout entries and its department are in the head; the cards are no longer in the
  justified list of main.css. `text-check.py` against the build: no line gone, changed or
  added on any of the 69 pages. WebKit 35 of 35, `functional.js` 22 of 22.
- **Translation:** an independent check of `positions_en.yml` against `positions.yml`, item
  by item, found it faithful but for one addition (the graduate section had the IDP
  "discussed" before applying; the Korean asks for a consultation, and the guide discusses
  the IDP after admission) and a few shifts in wording (a request read as a description,
  "when" for "if", "vacation" for 방학, "Background:" for 필요 지식). All were taken.
- **Writing:** the English text of the page (645 words) and the added doc lines have no em
  or en dash; the lint gives RULE 0, TELL 0 and DENS 0 on both.

## 32. Every Alumni row; the interview larger, with its own thumbnail (2026-10-24, D62)

- **Local build** (Docker, as CI): the image step, Jekyll and html-proofer pass.
- **Text against the live site** (`text-check.py`, 69 pages): no visible or screen-reader
  line gone or changed on any page. Added, on /alumni/ only: the names of the three empty
  rows (Postdoctoral Researchers, Ph.D. Students, M.S. Students, in `people_groups.yml`
  since D60) and "None yet." under each. No data string the live site shows is missing.
- **Home in Chrome** (local serve): at 1440 and 1920px the overview is 520px wide (3 lines,
  about 62 characters each) and the poster 524x295, its left edge at the first research
  row's text (x 734 at 1440px); at 1100px 480px (4 lines, about 47) and 524x295, the edges
  again in line; at 1000 and 800px one column, the overview 576px (3 lines) above a 576x324
  poster; at 390px the poster is 355x200. No sideways overflow at any of the six widths.
  A click plays the video in place in a 524x295 youtube-nocookie.com frame, focused.
- **Alumni in Chrome:** at 1440px the empty rows are 85, 68 and 68px tall, "None yet." on
  the baseline of its row's name (x 390, the people's column); at 800px the same; at 390px
  under the name, the rows 90 to 97px. The undergraduates' first photo is at 595px from the
  top at 1440px (339px live). No overflow.
- **No errors** (`runtime.js`: twelve pages at 1440 and 390px): no console error, CSP
  violation or overflow; the formula search still marks CsPbBr3, Cs4PbBr6, Mg2+ and CO2
  whole. `functional.js` 22 of 22. WebKit (`webkit-check.cjs` over the build under the
  site's address) 35 of 35.
- **CI** (dev run 40095404007): green, with only the known warning (paper 46 has no journal
  logo). Its artifact is the local build file for file but for security.txt's date;
  `functional.js` on the artifact 22 of 22.
- **Live** (main run 40096521714, 2026-10-24): the poster has the same bytes as YouTube's
  thumbnail and main.css those of the build; /alumni/ shows "None yet." three times. In
  Chrome the sizes match the build (524x295 at 1440 and 1100px, edges on the research rows'
  text; 576x324 at 1000px; 355x200 at 390px) and the video plays in place at 524x295.
  `text-check.py` against the build: no line gone, changed or added on any of the 69 pages.
  `runtime.js`: no console error, CSP violation or overflow. WebKit 35 of 35,
  `functional.js` 22 of 22.
- **The records deploy** (main run 40097038700, docs only): IndexNow listed /publications/32/
  as changed. The live page and the build are the same file byte for byte, so the check most
  likely could not reach the page at that moment (the script reports such a page as
  changed); one extra notice, nothing changed on the site.

## 33. A house for a person's website (2026-10-24, D63)

- **Local build** (Docker, as CI): the image step, Jekyll and html-proofer pass. The house is
  on two pages (/alumni/ and /people/chanjoong-kim/), the chain on none.
- **Text against the live site** (`text-check.py`, 69 pages): no visible or screen-reader
  line gone, changed or added.
- **In Chrome at 2x** (Chanjoong Kim's card at 1440 and 390px, his page's buttons): the house
  sits in the row at the mail icon's width; the card's link box is 24x24 and the page's
  button 38x38, as before.
- **CI** (dev run 40097521650): green, with only the known warning. Its artifact is the
  local build but for security.txt's date; the main run's artifact is the dev run's.
- **Full review of the live site** (main run 40097608919, 2026-10-24):
  - `livecmp.js` with the deployed artifact (extras: the 40 `-full` figures, the covers'
    5 `-full` copies, the SVG logo, the home poster, `publications.bib`): 160 files
    identical, 271 image URLs 200.
  - `qa-site.js`: 70 pages (the sitemap's 69 and the 404), 152 loads at 1440, 768 and
    390px: NO PROBLEMS (status, console errors and CSP, failed requests, overflow, broken
    images, `lang`, the footer, the research rows word for word, the English abstracts).
  - `text-check.py` against the build: no line gone, changed or added on any of the 69
    pages, and no data string missing.
  - `functional.js` 22 of 22; WebKit 35 of 35; `runtime.js`: no console error, CSP
    violation or overflow on twelve pages at two widths, the video plays in place, and the
    formula search marks CsPbBr3, Cs4PbBr6, Mg2+ and CO2 whole.
  - The sitemap, robots.txt, llms.txt, llms-full.txt, publications.bib, security.txt,
    humans.txt and the IndexNow key answer 200, an unknown address the site's 404. The
    house is on /alumni/ and /people/chanjoong-kim/, the chain nowhere.

## 34. BibTeX for a paper with only a preprint (2026-10-25, D64)

- **Local build** (Docker, as CI, without the image step): Jekyll and html-proofer pass, with
  only the known warning (46's "Submitted" has no logo). `/publications.bib` against the live
  file: its first comment line and two new entries (kim2026wavenumber, byun2026continuous);
  the 44 entries already there are the same byte for byte.
- **The rule in Ruby** (`cite`, eleven cases): doi.org/10.48550/arXiv, arxiv.org/abs with a
  version, arxiv.org/pdf and a four-digit number give `@misc` with `howpublished =
  {arXiv:<n>}` (a DOI only for the DOI link); a ChemRxiv DOI gives `@article` with `journal =
  {ChemRxiv}`; a paper's own DOI wins over its preprint; bioRxiv, another site, an empty or
  missing field and a look-alike domain give no entry.
- **In LaTeX** (tectonic, eight styles: plainnat, unsrt, achemso, rsc, elsarticle-num,
  naturemag, IEEEtran, apsrev4-2): the built entry of 46 prints "arXiv:2610.30746" in all
  eight; that of 43 prints "ChemRxiv" in all eight and its DOI in the four that print or link
  a journal paper's DOI. The forms compared are listed in D64.
- **Text against the live site** (`text-check.py`, 69 pages): no line gone or changed. Lines
  are added on /publications/43/ and /publications/46/ only (the "BibTeX" summary, the
  entry's lines, and the Copy button inside it); no data string missing.
- **In Chrome** (46, 43 and 45 at 1440 and 390px, served locally): the entry opens, Copy says
  "Copied" and the clipboard holds the entry exactly; no console error, no sideways scroll.
  47 has no BibTeX block, as before.
- **CI** (dev run 40188916651): green, with only the known warning. Against the live site,
  its artifact differs in five files: /publications/43/ and /publications/46/ (the BibTeX
  block added), `publications.bib` (byte for byte the local build's), and the build dates in
  security.txt and humans.txt; 149 files identical, 271 image URLs 200.
- **The dev artifact before the deploy:** `qa-site.js` 70 pages, 152 loads: NO PROBLEMS;
  WebKit 35 of 35 (`SITE_DIR`); `functional.js` 21 of 22, the one failure the local python
  server's own 404 page (WebKit's 404 check, under the live origin, passes); `text-check.py`
  as for the local build; the Copy check as above.
- **Live** (main run 40189870706, 2026-10-25): `livecmp.js` with the deployed artifact (the
  extras as in section 33 and `publications.bib`): 154 files identical, 271 image URLs 200;
  43, 46 and `publications.bib` are the dev artifact's bytes. `qa-site.js`: NO PROBLEMS;
  `functional.js` 22 of 22; WebKit 35 of 35; `text-check.py` against the deployed artifact:
  no line gone, changed or added; the Copy check on 46, 43 and 45 at both widths passes.
  /publications.bib, /llms.txt, the sitemap, robots.txt, security.txt and the IndexNow key
  answer 200, an unknown address the site's 404.

## 35. Research in Korean (2026-10-25, D65)

- **Local build** (Docker, as CI): Jekyll and html-proofer pass (internal links and hashes
  in 71 files). The only warning is the known one (46's "Submitted" has no logo); the two
  that ec91eed's build gave for the home and Positions descriptions are gone.
- **The built head:** /research/ is `lang="en"`, /research/ko/ `lang="ko"`. Both list
  hreflang en (/research/), ko (/research/ko/) and x-default (/research/), and name the
  other's locale in og:locale:alternate; each is its own canonical. Titles "Research | ..."
  and "연구 분야 (Research): 국민대학교 인공지능화학연구실 | ..."; the Korean page's WebPage
  node says `inLanguage: ko`. The sitemap, llms.txt and llms-full.txt list /research/ko/.
- **The Korean page's text:** the lead, the four headings and bodies are `research.yml`'s
  Korean; the figures' descriptions are `figure_alt_ko`; no element is marked `lang="en"`
  but the heading "Research" (no Korean field is empty). The area ids are the English
  page's.
- **In Chrome** (local build, 13 widths from 1920 to 320px, both pages): no sideways
  scroll, broken image or console message; the switch marks the page it is on, and the
  header marks Research on both. Word gaps in the area texts (lines with a gap over three
  spaces): before the change 30% (English) and 22% (Korean) at 768px; after it 0% from 721
  to 1023px, 3% to 7% from 1024px, 0% to 3% at 600 and 720px (one column), flush left on
  phones as before.
- **Home:** not changed in this round. It shows the PI's new English since ec91eed; its
  rows measure 3% to 4% of lines over three spaces (10% at 721 to 768px).
- **CI** (dev run 40201558825, f174b70): green, with only the known warning. Its artifact
  equals the local build but for security.txt's `Expires`.
- **The dev artifact before a deploy:** `qa-site.js` over the 70 sitemap pages and the 404
  (it now expects `lang="ko"` on /research/ko/ too): NO PROBLEMS, the four area anchors
  clear of the header. WebKit 35 of 35 (`SITE_DIR`). `functional.js` 21 of 22, the one
  failure the local python server's own 404 page, as in section 34. `text-check.py`
  against the live site: no line gone or changed on any page; added are the new page
  (/research/ko/) and, on /research/, the switch's two names and its label "Language"; no
  data string the live site shows is missing.

## 36. Home in Korean (2026-10-25, D66)

- **Local build** (Docker, as CI): Jekyll and html-proofer pass, with only the known
  warning. Against the D65 build, the files that differ are /index.html, /ko/ (new),
  llms.txt, the sitemap and security.txt. /index.html differs in its head only (the hreflang
  links en, ko and x-default and `og:locale:alternate`); its body is byte for byte the same,
  and /photos/ (which shares the covers include) is unchanged.
- **The built /ko/:** `lang="ko"`, its own canonical, hreflang as on /, og:locale ko_KR,
  frame-src for the interview as on /. The hero's lead is overview.ko's first sentence, the
  four area rows are research.yml's Korean and link /research/ko/#<the English id>; the
  heading, the section headings and links, the news, the interview and the covers carry
  `lang="en"` (the header and footer already did on a Korean page). The header marks Home.
  No page's HTML links /ko/ (only the heads' hreflang, the sitemap and llms.txt).
- **In Chrome** (local build, 9 widths from 1920 to 320px, / and /ko/): no sideways scroll,
  broken image or console message. Lines with a gap over three spaces in the justified text
  of /ko/: 0% to 2% from 1000px, 6% at 768px and 12% at 721px (the English home 10% at both),
  flush left on phones.
- **CI** (dev run 40203551259, 0b39f2f): green, with only the known warning; its artifact
  equals the local build but for security.txt's `Expires`.
- **The dev artifact before a deploy:** `qa-site.js` (now expecting `lang="ko"` on /ko/ too):
  72 pages, 158 loads, NO PROBLEMS. WebKit 35 of 35 (71 pages at 1440, 390 and 320px, no
  error and no sideways scroll). `functional.js` 21 of 22, the one failure the local python
  server's own 404 page. On /ko/ in Chrome: the figure viewer opens as "그림 보기" with the
  focus on "닫기 (Esc)", Escape closes it and returns the focus to the figure, and the
  interview plays in place (youtube-nocookie.com), no console message. `text-check.py`
  against the live site (71 pages): no line gone or changed on any page; lines are added on
  /ko/, /research/ko/ and /research/ (the switch) only.

## 37. The Korean pages' figures in English, and the deploy (2026-10-26, D65, D66)

- **Local build** (Docker, as CI): Jekyll and html-proofer pass, with only the known
  warning (the build no longer asks for `figure_alt_ko`). Against the D66 build only /ko/,
  /research/ko/ and security.txt differ: on /ko/ the hero figure is `lang="en"` with the
  English home's description, caption and aria-label, and its viewer is `lang="en"` with
  "Figure viewer" and "Close (Esc)"; on /research/ko/ each figure is `lang="en"` with
  `figure_alt` and "From our work in <journal> (<year>).". Every English page is byte for
  byte as before. `research.yml` equals ec91eed's. On the main text of /ko/, 정준영 now
  appears once, in the kicker.
- **CI** (dev run 40204863327, 83e3a86): green, with only the known warning; its artifact
  equals the local build but for security.txt and humans.txt (the build date).
- **The dev artifact before the deploy:** `qa-site.js`: 72 pages, 158 loads, NO PROBLEMS.
  WebKit 35 of 35 (`SITE_DIR`). `functional.js` 21 of 22, the one failure the local python
  server's own 404 page. On /ko/ in Chrome: the figure viewer opens as "Figure viewer" with
  the focus on "Close (Esc)" (both inside `lang="en"`), Escape closes it and returns the
  focus to the figure, no console message; no image on /research/ko/ has a Korean alt.
  `text-check.py` against the live site (D64's deploy): no line gone or changed on any page;
  lines are added on /ko/, /research/ko/ and /research/ (the switch) only; no data string
  the live site shows is missing.
- **Live** (main run 40205679840, 2026-10-26, ec91eed to 83e3a86): `livecmp.js` with the
  deployed artifact: 114 files identical, 271 image URLs 200. `qa-site.js`: NO PROBLEMS;
  `functional.js` 22 of 22; WebKit 35 of 35; `text-check.py` against the deployed artifact:
  no line gone, changed or added. The /ko/ figure and viewer check above passes live.
  /ko/, /research/ko/, /llms.txt, the sitemap (which lists /ko/ and /research/ko/),
  robots.txt, security.txt and the IndexNow key answer 200, an unknown address the site's
  404; the live home's head lists hreflang en (/), ko (/ko/) and x-default (/).

## 38. The lab's people linked from author lists (2026-10-30, D67)

- **Data, before the build:** in `publications.yml`, exact names (the `*`, `†` and `‡` marks
  off) link the PI on 47 papers, Jihwan Kim on 45, 46 and 47 and Chanjoong Kim on 46 and 47,
  the papers the substring match of `member-pubs.html` already puts on their pages. Every
  entry of the PI is exactly `name` or `name_full`, so bolding by exact name marks what the
  substring replace marked. The papers from elsewhere (Heejeong Kim's 37, Seonbin Kim's 1)
  hold no lab person's name but the page owner's. No author string holds HTML.
- **Paper 45:** Crossref gives its Jihwan Kim the ORCID 0009-0005-0693-9590, the one on his
  page. The ORCID OpenAlex attaches (0000-0001-6112-3213) is a researcher of the same name at
  IPMA, Portugal.
- **CI** (dev run 40987897887, e6177d1): green; Jekyll and html-proofer pass.
- **The dev artifact against the live site** (0939e96): of 115 files 62 are byte for byte the
  same. 50 differ only by the links in their author lists and, on paper 45, by Jihwan Kim's
  JSON-LD author entry: the Publications list, the 47 paper pages, /people/jihwan-kim/ and
  /people/chanjoong-kim/. The other 3 are main.css (the `.author a` selectors), security.txt's
  `Expires` and humans.txt. On /publications/ 47 links go to /pi/ (the bold name inside, as
  before), 3 to Jihwan Kim and 2 to Chanjoong Kim, and the paper pages carry the same; a
  person's page links the PI and the other member, never its owner. Every JSON-LD block on
  the 50 pages parses.
- **Behaviour** (Chrome on the artifact served locally, 14 checks): at rest a linked name has
  the list's ink and weight and a transparent underline; under the pointer the underline is
  the logo orange; Tab from paper 47's title lands on "Jihwan Kim" with the focus ring; the
  PI's link holds the bold name and leaves the `*` outside; the finder's "chanjoong" shows 2
  papers and marks the name in both; a click opens /people/jihwan-kim/; Heejeong Kim's papers
  from elsewhere have no links; no sideways scroll at 390px; no console message.
- **The usual checks:** `qa-site.js` 72 pages, 158 loads, NO PROBLEMS (axe included).
  `functional.js` 22 of 22, on a local server that answers an unknown path with the site's
  404 page. WebKit 35 of 35 (`SITE_DIR`). `text-check.py` against the live site (71 pages):
  no line gone, changed or added, and no data string the live site shows is missing.
- **Live** (main run 40989773093, 2026-10-30, 0939e96 to 41c6d8c): IndexNow sent 50 URLs,
  Bing 200, Naver 200. `livecmp.js` with the deployed artifact: 114 files identical, 271
  image URLs 200. `qa-site.js`: 72 pages, 158 loads, NO PROBLEMS. `functional.js` 22 of 22;
  WebKit 35 of 35; the 14 link checks above pass on the live site; `text-check.py` against
  the deployed artifact: no line gone, changed or added.

## 39. The PI's awards under Career Summary (2026-10-31, D68)

- **Data:** `pi.yml` `awards` parsed equals the seven entries the PI sent, in the same order.
- **CI:** dev run 41164940362 (3e840c3) and dev run 41165022943 (6271494, after the merge of
  the PI's e2e70f7): green; the validator, Jekyll and html-proofer pass.
- **The artifact** (6271494): /pi/ has the headings Education, Career Summary and Awards in
  that order and seven award rows with the PI's names, places and dates. The PI's Person
  JSON-LD parses and carries seven `award` strings ("name, org, date"); `llms-full.txt` lists
  the same seven after Career.
- **Looks** (Chrome on the artifact, 1440, 768 and 390 px): the award rows have the career
  rows' type: names 16px 600 in `--ink`, places 16px in `--ink-2`, dates 14px in `--muted`;
  the heading has the same computed style. No sideways scroll, no console message. At 390 px
  three long names take two lines, as long career roles do.
- **The usual checks:** `functional.js` 22 of 22 on a local server that answers an unknown
  path with the 404 page; WebKit 35 of 35 (`SITE_DIR`). `text-check.py` against the live site
  (71 pages; the data dump made with PyYAML, Docker not running): no line gone or changed;
  22 lines added, all on /pi/: the heading "Awards" and the seven awards' names, places and
  dates. No data string the live site shows is missing.
  `qa-site.js` on the artifact: NO PROBLEMS (axe included).
- **Live** (main run 41166000941, 2026-10-31, e2e70f7 to c7a118d): IndexNow sent /pi/, the one
  changed page; Bing 200, Naver 200. `livecmp.js` with the deployed artifact: 114 files
  identical, 275 image URLs 200. /pi/ shows 13 rows (2 education, 4 career, 7 awards).
  `text-check.py` against the deployed artifact: no line gone, changed or added.
  `functional.js` 22 of 22, WebKit 35 of 35, `qa-site.js` NO PROBLEMS.
- **The photo viewer** (the PI's 12:39 message): in a fresh Chrome, at 1440 and 390 px, the
  first photo opens in the viewer at 1600x1067 (174,302 bytes, `max-age=600`). The PI's
  broken image was the two-byte file cached at 12:29 (D68).

## 40. Guards and guides for editing on GitHub; the lab's room (2026-10-31, D69, D70)

- **Before:** the PI's failed `main` runs whose logs remain (2026-09-07 twice, 2026-07-22)
  were all stopped by the validator with a message the PI acted on (image names with
  typos, themes renamed in one file). The emptied photo of D68 passed the build.
- **The new checks, in Docker** (ruby:3.3, the locked gems, `GITHUB_ACTIONS=true`): the tree
  builds. A two-byte photo and `date: 2026.10` without quotes stop the build with two
  annotations: "assets/images/photos/261016_개교80주년_기념식.jpg is not an image a browser
  can show (2 bytes)..." and "pi.yml awards entry 1: put `date` in quotes...; without them it
  is read as the number 2026.1". `name: Award: Pioneering` gives a `YAML` annotation for
  `_data/pi.yml` line 60 (the line), a tab gives line 2 of its file (the line), and an indent
  one space short gives line 57, where the awards list begins, worded so. Every one of the
  203 files in `assets/images/` starts like an image.
- **CI** (dev run 41167505367, 1f3c948): green; no annotation on the clean tree.
- **The artifact** (1f3c948): the contact block reads Rm 229, College of Law; Rm 501,
  College of Science; the email; the phone; Scholar, ORCID, GitHub. The flask is 16px in
  the icons' grey, rows 9px apart, the text of the first four rows starts at one x, at
  1440, 900 and 390 px; no sideways scroll, no console message. `text-check.py` against the
  live site: the contact line gains "Rm 501, College of Science" (nothing removed), and a
  screen reader gains "Office:" and "Lab:". `functional.js` 22 of 22, WebKit 35 of 35,
  `qa-site.js` 72 pages, 158 loads, NO PROBLEMS.
- **Live** (main run 41167941250, 3d53a9c to 1f3c948): IndexNow sent /pi/; Bing 200, Naver
  200. `livecmp.js`: 114 files identical, 275 image URLs 200. `text-check.py` against the
  deployed artifact: no line gone, changed or added. `functional.js` 22 of 22, WebKit 35 of
  35, `qa-site.js` 72 pages, 158 loads, NO PROBLEMS. The README on GitHub shows the new
  sections.

## 41. Two Chemworld articles on News (2026-11-01, D71)

- **CI** (dev run 41212808897, cb65664): green.
- **The artifact** (cb65664): `text-check.py` against the live site changes /news/ only, out
  of 71 pages: no line gone or changed; added are the two items (date, "Media", title, body,
  "Read the article") and twice "(opens in a new tab)" for a screen reader. Each article link
  opens in a new tab with the external mark. At 1440 and 390 px the two items read in full
  with the rose dot on the timeline. `llms-full.txt` lists both with their links. Served
  locally, `functional.js` 22 of 22.
- **Live** (main run 41213213903, 3169dfc to cb65664): IndexNow sent /news/; Bing 200, Naver
  200. `livecmp.js`: 114 files identical, 275 image URLs 200. `text-check.py` against the
  deployed artifact: no line gone, changed or added. `functional.js` 22 of 22. The live CSS
  carries the Media colour.

## 42. Press articles on MEMo under its News item (2026-11-05, D72)

- **Before:** `origin/main` had moved from 3552c0b to 4a45755 with the PI's seven commits
  (paper 48; paper 47's volume and figure). Two of their runs failed and deployed nothing:
  943d7fc on a YAML slip the build named by file and line (D69), c496a35 on paper 48
  without `year`. The PI fixed both within four minutes, and the last run, 41980407740,
  deployed 4a45755. `dev` fast-forwarded to it, and f172698 went on top.
- **CI** (dev run 42012266465, f172698): green.
- **The artifact** (f172698): `text-check.py` against the live site changes /news/ only, out
  of 72 pages: no line gone or changed; added is "In the press: Seoul Shinmun Edaily
  Financial News" on the MEMo item's link row, with "(opens in a new tab)" for a screen
  reader. No sideways overflow at 1440, 768, 390 or 320 px; from 390 px down the row wraps
  as FlowER's does. `llms-full.txt` lists the three. Served locally, `functional.js` 22 of
  22. The `_data` dump for `text-check.py` came from PyYAML (Docker was not running).
- **Live** (main run 42012761561, 4a45755 to f172698): IndexNow sent /news/; Bing 200, Naver
  200. `livecmp.js` (pub-47.png as an extra): 115 files identical, 277 image URLs 200.
  `text-check.py` against the deployed artifact: no line gone, changed or added.
  `functional.js` 22 of 22.

## 43. The "and" before paper 48's last author (2026-11-05, D73)

- **Intent:** Crossref lists the paper's eight authors with Boyoung Y. Park last; no other
  entry in `_data` has an "and" in its authors.
- **CI** (dev run 42027431910, 513ee56): green.
- **The artifact** (513ee56) against the live site: two files differ, `security.txt` (its
  Expires) and /publications/48/, where the last `citation_author` and the last JSON-LD
  author lose "and " and the BibTeX shown on the page reads "Joonyoung F. Joung and Boyoung
  Y. Park"; the rest of its ScholarlyArticle is unchanged. `/publications.bib` changes in
  that one line. `text-check.py`: the one visible line changed is that BibTeX line; the
  author line above it still reads as the PI wrote it. Served locally, `functional.js` 22
  of 22.
- **Live** (main run 42027795344, 49b70f6 to 513ee56): IndexNow sent /publications/48/; Bing
  200, Naver 200. `livecmp.js`: 115 files identical, 277 image URLs 200; `/publications.bib`
  equals the deployed one (its one "and and" is inside paper 45's title, "Ligand and
  Composition"). `text-check.py` against the deployed artifact: no line gone, changed or
  added. `functional.js` 22 of 22.

## 44. Kookmin University's story on MEMo, and its row on one line (2026-11-09, D74, D75)

- **Before:** `origin/main` had moved from 9fbca45 to c158508 with the PI's two commits of
  2026-11-06 (the OPRD-Imp entry). The run of 5c79969 failed and deployed nothing; the run
  of c158508 (42159533068) deployed it. `dev` fast-forwarded to it, and d29b898 went on top.
- **The post:** the PI's address (with the board's paging and search parameters) and
  `view.do?dataSeq=1077214` both answer 200 with the same post. Its nine paragraphs equal,
  one by one, the release as Hankyoreh printed it (1286199).
- **D74, CI** (dev run 42579962518, d29b898): green.
- **D74, the artifact:** `text-check.py` against the live site changes /news/ only, out of
  73 pages: the MEMo row's one line gains "Kookmin University news", and a screen reader
  one "(opens in a new tab)". The link opens in a new tab with the external mark;
  `llms-full.txt` lists it. No sideways overflow at 1440, 768, 390 or 320px; the row took
  two lines on desktops ("Read the paper" alone, then the four links), three at 768px,
  four at 390 and five at 320. Served locally, `functional.js` 22 of 22.
- **D74, live** (main run 42580591655, c158508 to d29b898): IndexNow sent /news/; Bing 200,
  Naver 200. `livecmp.js` (pub-47.png as an extra): 117 files identical, 277 image URLs
  200. `text-check.py` against the deployed artifact: no line gone, changed or added.
- **D75, measured first** on the live page, the row changed in Chrome, lines at 1920, 1536,
  1440, 1366, 1280, 1024, 768, 390 and 360px: as D74 went live 2 2 2 2 2 2 3 4 4; without
  Edaily 2 2 2 2 2 2 3 3 3; without Edaily and with "Kookmin University" 1 1 1 1 1 1 3 3 3;
  without Seoul Shinmun 1 1 1 1 1 1 2 3 3; the university's story beside "Read the paper"
  and the three articles under it 2 2 2 2 2 2 2 3 4.
- **D75, CI** (dev run 42581341591, e1dc876): green.
- **D75, the artifact:** `text-check.py` against the live site: the same line now reads "In
  the press: Kookmin University Seoul Shinmun Financial News", and a screen reader hears one
  "(opens in a new tab)" fewer; nothing else changes on the 73 pages. The row takes one
  line at 1920, 1440, 1280 and 1024px and three at 768, 390, 360 and 320px, with no
  sideways overflow and no console message. Served locally, `functional.js` 22 of 22.
- **D75, live** (main run 42581593758, d29b898 to e1dc876): IndexNow sent /news/; Bing 200,
  Naver 200. `livecmp.js` (pub-47.png as an extra): 117 files identical, 277 image URLs
  200. `text-check.py` against the deployed artifact: no line gone, changed or added. The
  live row has the same line counts at those eight widths. `functional.js` 22 of 22.

## 45. The old person addresses redirect without noindex (2026-11-09, D76)

- **Before:** the live site's 73 sitemap pages answered 200, indexable, each with its own
  canonical, and a crawl from the home and the sitemap (154 URLs) found no link to an old
  address; each of the 26 old addresses carried noindex beside its canonical and refresh.
  In the repository the old addresses' noindex was the only one the site served from D25
  until D42 gave the 404 page its own.
- **CI** (dev run 42601301003, 804f98e): green.
- **The artifact** (804f98e) against the live site: of 116 text files, 89 identical; the 26
  old addresses differ exactly by the noindex gone and the refresh made absolute (each
  checked against the markup expected for its slug), and `security.txt` by its Expires.
  The sitemap lists no old address, and noindex is left on the 404 page alone. Every
  sitemap page is byte for byte the live one, so `text-check.py` had nothing to compare.
  Served locally, the 26 old addresses open in Chrome on their own /people/<slug>/ page,
  titled, with no console error; `functional.js` 22 of 22.
- **Live** (main run 42605983448, 70f4eac to 804f98e): IndexNow listed 0 of 73 sitemap
  pages and sent nothing. `livecmp.js`: 116 files identical, 277 image URLs 200. The 26 old
  addresses: none with noindex, each refreshing to its own absolute address, and in Chrome
  each lands on its page, titled, with no console error. `functional.js` 22 of 22. A crawl
  of the live site: the 73 sitemap pages as before, no internal link to an old address.
- **Left to the maintainer:** in Search Console, URL inspection of /people/hyojin-lee/ and
  Request indexing, then Validate fix on "Excluded by 'noindex' tag".

## 46. The header floats as a capsule of glass (2026-11-09, D77)

- **Before** (a local build: the D76 artifact 804f98e with the new `main.css`, compiled with
  Dart Sass 1.105.0 as CI does, and the new `nav.js`):
  - `qa-site.js`: 74 pages, 162 loads, NO PROBLEMS. `functional.js` 22 of 22.
    `webkit-check.cjs` (`SITE_DIR`) 35 of 35, once its topic check stopped expecting 47
    papers (it now counts `_data/publications.yml`: 49).
  - A D77 check in Chrome, 224 of 224 with no console error, at five desktop widths from
    1,101px to 2,560px and eight phone and tablet sizes: the header's height and
    `--header-h`; the capsule's place, hidden at the top, half faded at 16px, shown at 400px;
    the logo and the last link inside its round ends; a click in the gap above it and a tap
    beside it reach the page; the dropdown hanging from its item at the top and the gap below
    the capsule once scrolled, the strip from the item's foot to the panel (off by 0.00px),
    mouse paths from the label into the panel that keep it open, the other links clickable
    while it is open; the keyboard (open, Tab in, Escape back); an anchor on /research/ 16px
    under the header, the /pi/ aside 24px and the /publications/ rail 20px; the phone sheet
    the gap under the capsule, the capsule shown while it is open, the page dimmed, the last
    link in reach, a tap below the sheet or beside the capsule closing it; reduced motion,
    reduced transparency and forced colours.
  - WebKit 26.6 knows the timeline and its range, and the capsule, the dropdown and the phone
    menu behave as in Chrome (10 of 10).
  - Larger text: with a 20px default font the bar shows from 1,376px and the strip is there
    too; with the WCAG text spacing the bar wraps to two rows at 1,101px, 1,280px and 1,440px
    (the case left in D77).
  - Contrast, the worst pixel under each label: the menu 4.95:1, the dropdown 5.00, the menu
    over the footer 5.13, the video's mark 6.68, the Publications capsule 6.68, the phone
    menu 8.47.
  - The header at 13 widths from 320px to 2,560px, scrolled over the home figure: the
    capsule clear of the window's sides, nothing outside it, no sideways scroll.
  - An independent read of the diff found no serious defect. From its points the
    `@supports` now asks for the timeline's range as well, and under the menu breakpoint the
    bar's box is the capsule's (a tap beside the capsule had reached the header and left an
    open menu open). A page too short to scroll shows the capsule at once (D77).
- **CI** (dev run 42625087139, b4f5077): green.
- **The artifact** (b4f5077) against the live site: of 116 text files, 113 identical;
  `main.css`, `nav.js` and `security.txt` (its Expires) differ. Every page's HTML is byte
  for byte the live one, so no line of text changed (D52) and `text-check.py` had nothing to
  compare. Its `main.css` is byte for byte the local compile, and the whole build is the
  tested local one but for `security.txt`. Served locally: `functional.js` 22 of 22, the D77
  check 224 of 224; `webkit-check.cjs` (`SITE_DIR`) 35 of 35.
- **Live** (main run 42626910371, d5a0115 to b4f5077): IndexNow listed 0 of 73 sitemap
  pages and sent nothing. `main.css` and `nav.js` byte for byte the build. `livecmp.js`, run
  twice: every text file identical but `security.txt`, and 277 image URLs 200; each run had
  one 503 in the minutes after the deploy (photo-04-1200w.jpg, then
  /alumni/chanjoong-kim/), each 200 three times when asked again, the page identical to the
  build. `functional.js` 22 of 22. The D77 check 224 of 224. `webkit-check.cjs` 35 of 35, and
  the capsule in WebKit 10 of 10.

## 47. Where alumni are now; undergraduates' roles read "UROP" (2026-11-15, D78)

- **Rounds on dev, each shown to the PI through the maintainer:** 71051e3 (the place under
  the role, black; the page's last line), cefc64c (no "Former member" line; a grey "Now"
  before the place), c37d536 (roles "UROP"), 66d7f9c (no "Now"; the alumnus's role grey).
  Before the first, the colours were tried on the live pages in Chrome with the new notes
  put in (three greys for the place, two sizes on the page); after cefc64c, three shots of
  the page's line (no word, "Now" at the place's size, a smaller "Now").
- **CI** (dev run 43719620687, 66d7f9c): green.
- **The artifact** (66d7f9c) against the live site, `text-check.py` on 73 pages: only
  /alumni/, /members/ and the ten undergraduates' pages change. Gone or changed: the roles
  "Undergraduate Researcher (UROP)" (12), "Undergraduate Researcher" (6), "Visiting
  Undergraduate Student (EPFL)" (2); "Former member, Spectroscopy and AI Lab, Department of
  Chemistry, Kookmin University" (9); "Global PBL program, Irvine, CA" (2). Added: "UROP"
  (18), "Visiting UROP" (2) and the places (18 lines); for screen readers "Now:" (18). Every
  data string the live site shows, the build shows. Served locally: `functional.js` 22 of 22;
  /alumni/ at 1,440, 1,024, 768, 390 and 320px and three alumni pages at 1,440 and 390px with
  no sideways scroll; computed colours: the place #1d1d1d at 500, the role #6b6b6b, on the
  page the place 16px with a 12px gap above. The undergraduate row at 1,440px is 682px tall
  (678px on the live site before).
- **Live** (main run 43720121238, 1f566c1 to 66d7f9c): IndexNow sent 12 pages, Bing 200,
  Naver 200. `livecmp.js`: 116 of 116 text files identical, 277 image URLs 200.
  `text-check.py` against the deployed artifact: 0 lines gone or changed, 0 added.
  `functional.js` 22 of 22.
- **Kookmin's names, checked after the deploy:** english.kookmin.ac.kr, Academics, College of
  Science and Technology lists "Department of Applied Chemistry" and "Department of Nano and
  Electronic Physics"; chem.kookmin.ac.kr (응용화학부) says "Dept of Applied Chemistry";
  moip.go.kr/en is titled "Ministry of Intellectual Property". Siyeol In's line was
  "Nanoelectronic Physics" (a Kookmin news story) and now follows the list. Dev run
  43721515149 (a4edc61): `text-check.py` only that line on /alumni/ and his page,
  `functional.js` 22 of 22 served locally, no sideways scroll from 1,440px to 320px; the
  line takes three lines on a desktop card, and the row 701px. Main run 43721698292:
  IndexNow 2 pages (Bing 200, Naver 200); live `livecmp.js` 116 of 116 identical, 277 image
  URLs 200; `text-check.py` 0 and 0; `functional.js` 22 of 22.
- **Open:** Siyeol In's department is as the PI remembered it ("인가"); Yeonju Yoo, a current
  member, reads "UROP" as the PI's "every undergraduate" has it. Either is one line of
  people.yml if the PI says otherwise.
- **2027 names (checked 2026-11-16):** Kookmin's 2027 정시 admissions guide ("학칙 개정에
  따른 모집단위 변경") renames both departments for students entering in 2027: 나노전자물리학과
  becomes 양자융합공학과, and 응용화학부's 바이오의약전공 and 나노소재전공 become 바이오의과학과
  and 에너지반도체화학공학과 (new colleges 바이오융합대학 and 양자융합대학). The notes keep
  today's names: the change is for new students, and whether students already enrolled move
  is not known. In March 2027 look at english.kookmin.ac.kr's list again.

## 48. The Map view of the publications (2026-12-25, D79)

- **CI** (dev run 51629014513, bfb1548): green. The checks below are on its artifact unless
  they say otherwise.
- **The list is as it was.** `text-check.py` against the live site, 76 pages: 0 lines gone or
  changed, 0 added; two labels hidden without JavaScript, "List" and "Map". The place, size,
  colours and font of all 1,711 elements of /publications/ at eight widths (320 to 2,560px),
  the working copy against the live site: only the title's row differs (its two boxes; the
  title and everything under it stay where they were).
- **The map,** a new local test (73 checks, Chrome): the switch by mouse, Space and Enter, the
  address (and opened from it), Back to the same place, five quick clicks; every topic, a search, a
  search with no result; a line, a paper and a station under the mouse and clicked; Tab down
  the papers; the window resized six times, each equal to a fresh page; the browser's text
  size at 24 and 32px; 20 widths from 320 to 3,200px with no sideways scroll, no overlap, each
  station level with its title and in its topic's colour; printing; reduced motion; no
  JavaScript; axe (WCAG 2.2 A and AA) 0 on both views at 1,440 and 390px; no console message.
- **WebKit 26.6 and Firefox 155:** 20 checks each at 1,440, 1,024, 820, 390 and 320px passed.
- **The order of the lines** against a search of every order: the same number of crossings on
  the lab's 51 papers (6), on every pair of topics and on lists cut short; one random list in
  about 1,300 had one crossing more.
- **Found and fixed on the way:** the list 1 to 50px lower on narrow pages because of the
  switch; the two-column places kept when the window became narrow; papers left faded after a
  click on the topic under the mouse; long words past the edge at a large text size on a
  phone; the cards' top edge missing in Windows contrast themes; Back from a paper landing
  higher up in Firefox (the page was short for a moment while the map was drawn); every line
  grey when themes.css came late (seen once in WebKit; the stylesheet colours them now); two
  script warnings.
- **Speed** (the working copy): the map is drawn again in 30 to 39ms at 1,440px; the first
  switch takes about 0.15s there and 0.85s at 390px with the processor slowed four times, most
  of it the browser's own layout. `pubs-map.js` is 26KB, 9KB compressed, loaded on this page
  only.
- **The older tests:** `functional.js` 22 of 22, after its number of person pages went from 13
  to 14 (a member the PI added); `qa-site.js`, 77 pages, 168 loads, no problems.
- **Live** (main run 51638346455, 07691cb to 1954225, on the maintainer's word): IndexNow sent
  /publications/, Bing's endpoint 200, Naver 200. `livecmp.js`: 122 of 122 text files
  identical, 301 image URLs 200. `text-check.py` against the deployed artifact: 0 lines gone
  or changed, 0 added. The map test on the live site: 73 of 73.
- **After the deploy** Lighthouse found that a link to the map (`?view=map`) showed the list
  first and then jumped: layout shift 0.372 at 1,440px, performance 81. Fixed on `dev` (run
  51641105244, e365517): 0.001 and 99. The map test has a group for it now (80 checks; it
  fails on the live page of 1954225), and the map follows a late font in the same frame. All
  80 passed, WebKit and Firefox 20 of 20, `functional.js` 22 of 22, text against the live
  site 0 lines changed. Waiting for the maintainer's word to go live.
- **Lighthouse on the live site** (one run each): 100 in all four categories for / and
  /publications/ on a desktop; on a phone performance 86 to 95 and 100 in the other three for
  /, /publications/, /publications/37/, /research/ and /news/.
- **Found outside the site:** Kookmin's page on the PI (kookmin.ac.kr/user/professor/30/view.do),
  first on Naver for "국민대 정준영 교수 연구실", and its article of 2025-10-22 still link to the
  old Wix site, which is still up (2026-12-25).
- **The reference** is named in the script's comment and D79 only, as recommended; the
  maintainer approved the deploy without asking for a line on the page.

## 49. The whole JACS Au figure, home figures in frames that fit, photos two to a row on phones (2026-12-25, D80)
Build: dev run 51652256361 (b605763).
- **Text:** `text-check.py` against the live site: 0 lines gone, changed or added on 76 pages.
- **Home figures** (share of the frame the figure fills, before and after): 70, 39, 49 and
  24% to 92, 91, 91 and 85% at 1440px; 54, 30, 37 and 18% to 90, 88, 89 and 82% at 1024px;
  the phone's frames as before (80% to 88%). The rows and the page keep their heights at 768px and up.
- **Photos** at 320, 390, 430, 493, 600 and 719px: two columns, no sideways scroll, the viewer
  opens; four columns from 720px as before. The page at 390px: 13,950px to 5,152px.
- **Chrome:** `qa-site.js` over every page in four parts: NO PROBLEMS. `functional.js` 22 of 22.
- **WebKit 26.6:** `webkit-check.cjs`: 76 pages at three sizes, the menus, the viewers and the people
  grids, no fault in the site. The alumni check still expected only
  undergraduates; it now reads every group's row (one postdoctoral researcher since
  2026-12-13).
- **Map:** the whole test on this build once the processor was free: 80 of 80.
- **Paper pages** (dev run 51730313250, 67b1e6a): on the 11 papers at 390, 999, 1000, 1440 and
  2560px every box is where it was in the draft the maintainer saw; at 1440px nine figures are
  534px wide (373px to 564px before) and the two that have only a thumbnail stay at 360px; at 390
  and 999px every box is where it was before.
- **That build again, whole:** `text-check.py` 0 lines gone, changed or added on 76 pages;
  `qa-site.js` in four parts NO PROBLEMS; `functional.js` 22 of 22; `map-view.js` 80 of 80;
  `webkit-check.cjs` 35 of 35.
- **Live** (main run 51731696854, 2026-12-25): `livecmp.js` 166 files identical and 301 image
  URLs 200; `text-check.py` 0 lines; `functional.js` 22 of 22; `map-view.js` 80 of 80. IndexNow:
  76 pages, Bing and Naver HTTP 200.

## 50. Glass that bends the page, and a loupe on the paper pages (2026-12-25, D81)
First a draft beside the live site; the maintainer took both parts as recommended.
- **Contrast of the menu's text at its worst**, before and after: 7.72 and 12.19 on the home page,
  5.17 and 6.47 over photos, 4.65 and 5.77 on black, 4.75 and 5.77 in the dropdown.
- **Scrolling** at 1440px, 2x, Intel Iris Xe, 239 frames on each of two pages, twice: median 16.7ms
  for both; frames over 25ms, before 0 and after 1.
- **Found on the way and fixed:** on the paper pages the zoom cursor stayed over the loupe
  (f970a28). After the first deploy, the script held up the first screen on desktops: with the
  processor slowed 4 times, blocking time on the home page went from 384ms to 1,862ms.
  Fixed (ac27e46): 197ms, against 222ms before D81 in the same run; /photos/ 165 and 244ms,
  /publications/37/ 316 and 298ms (9 or 10 loads each). The lens maps are the same to the
  pixel at 11 sizes.
- **Checks on ac27e46's build:** `qa-site.js` in four parts NO PROBLEMS; `functional.js` 22 of 22;
  `map-view.js` 80 of 80; `webkit-check.cjs` 35 of 35 (the iPhone 13 crawl in three parts); Firefox 155:
  no lens, the CSS glass, the capsule, the dropdown, the loupe and the viewer work, and its only
  warnings are the font file's. The loupe shows on papers 1, 33 and 37 and not on the home page; on 8
  figures it shows the place under the mouse within 1px.
- **Live** (main run 51746958986): 124 text files identical, 301 image URLs 200; `text-check.py` 0
  lines gone, changed or added; `functional.js` 22 of 22; `map-view.js` 80 of 80.
- **Not tried:** a real iPhone or Android phone. The test builds of WebKit and Firefox do not
  blur what is behind the header; they did not before D81 either.
- **Seen on the way, not new:** where the map takes more than 3 seconds to draw (a processor
  slowed 10 times), the list shows first, as meant, and the page then moves by 0.153.
