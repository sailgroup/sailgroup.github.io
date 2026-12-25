# PROGRESS.md

Status: live. Phase 8 (mobile / SEO / security polish) complete; site deployed to
`https://sail.kookmin.ac.kr`.

- [x] **Phase 0** — Content extraction & audit (parallel scrape of Wix pages + members + images;
  `_data/*.yml`; `CONTENT_INVENTORY.md`)
- [x] **Phase 1** — Scaffold (Jekyll structure, design system, includes/layouts, CI build + deploy)
- [x] **Phase 2** — Content (home, research, PI, members, alumni, publications, photos, group guide)
- [x] **Phase 3** — Custom features (per-paper figures evaluated & omitted [D12]; member
  personal-page collection [D13])
- [x] **Phase 4** — Polish / identity (Kookmin logo in footer [D14], favicon, OG/meta, Scholar/ORCID,
  responsive, image optimization)
- [x] **Phase 5** — QA & deploy (content cross-check, link/image audit, build/deploy verify,
  accessibility, `REVIEW.md`, push)
- [x] **Phase 6** — Refinement (per-paper graphical-abstract thumbnails for all 41 [D15];
  25-photo lightbox gallery with captions [D16]; header Kookmin emblem + circular favicon,
  three-per-row people grid, alumni image cards, home FlowER architecture figure [D17];
  live-site visual QA, deploy)
- [x] **Phase 7** — Second refinement (people grid fills from the left like coley.mit.edu/people;
  6 real alumni portraits harvested from Wix /alumni-1; alumni personal pages via `_alumni`
  collection + `alumnus` layout; a real research-area figure per area from the lab's own papers
  [D18]; full-codebase review pass: em-dash-free output, footer KMU link consistency, nav
  section-highlighting, defensive member card, orphaned root logo removed; live-site QA, deploy)
- [x] **Phase 11** — Refactor + optimization pass (D22): one-edit contributing
  (`generate_pages.rb` builds every member/alumni/publication page from `_data`,
  52 stubs + 3 collections removed), build-time data validation
  (`validate_data.rb`), CI html-proofer internal link/image guard, DRY includes
  (`person-profile`/`person-card`/`member-pubs`/`pi-authors`/`preprint-badge`/
  `journal-covers`), dead-SCSS removal, JSON-LD (Organization/Person/
  ScholarlyArticle) + `lang="ko"`, and `CONTRIBUTING.md`. Zero visual change,
  proven by before/after CI-artifact body diff + CDP functional test.
- [x] **Phase 8** — Mobile / SEO / security polish (publication thumbnails restored on mobile;
  auto-updating footer year via client JS with the build year as fallback; transparent header
  wordmark to remove the white box over the dark footer; `og:image` social card + SVG favicon +
  PWA manifest + referrer policy; intrinsic image dimensions for CLS; static-site security review;
  multi-width live QA [D19])

### Log
- **Phase 0 start** — git connected to `origin/main` (splash-page history preserved); Wix scraping
  confirmed (WebFetch returns clean text). Launched parallel extraction agents: research, PI,
  alumni, journal covers, Kookmin logo, and 5 member subpages. Background scoop/Ruby install
  attempted for optional local builds.
- **Phase 0 done** — all content extracted. `_data/{publications,pi,members,alumni,research,covers,home}.yml`
  written; `CONTENT_INVENTORY.md` records migrated items, normalizations, and open flags. Ruby
  install did not persist (not on PATH) so CI is confirmed as the build of record. Kookmin logo
  deferred to Phase 4 (Wikimedia file-URL resolve failed); affiliation shown as text meanwhile.
  Research-area bodies recovered verbatim (EN + KO). Next: Phase 1 scaffold.
- **Phase 1 done** — Jekyll scaffold complete: `_includes/{head,header,footer,icon,pub-item}.html`,
  `_layouts/{default,page,member}.html`, `assets/css/main.scss` (full design system),
  `assets/js/{nav,pubs}.js`, `assets/images/favicon.svg`. CI workflow builds on push to
  `main`/`dev`; deploy job gated to `main` so `dev` verifies the build without publishing.
- **Phase 2 done** — content pages built: `index.html` (hero, research preview, covers, recent
  pubs, contact), `research.html` (4 areas, full text), `pi.html` (profile + CV + Scholar/ORCID),
  `members.html` (grid), `alumni.html` (list), `publications.html` (year groups + topic filter +
  PI highlight + DOI/preprint buttons), `photos.html`, `404.html`. Real images copied into
  `assets/images/`. **Photos:** the live Wix gallery had 15 genuine group photos — migrated all 15
  (bounded to <=1200px via Wix `fit` transform: 27 MB -> 4.5 MB), no captions invented. Pushing to
  `dev` to verify CI build is green before any merge to `main`. Next: confirm build, then Phase 3.
- **Phase 3 done** — Per-paper figures evaluated empirically across publishers and omitted as
  non-uniform / non-factual filler (D12); the publication list renders as a clean single-column row.
  Fixed a Liquid truthiness bug where empty `image: ""` is truthy, which had drawn an empty figure
  box on all 41 rows — now guarded with computed `hasimg`/`hasdoi`/`haspre` booleans in
  `pub-item.html`. Member personal pages added: `_members/<slug>.md` stubs + `member` layout that
  looks each person up in `members.yml` by slug and renders a centered card (D13).
- **Phase 4 done** — Official Kookmin University English logo placed in the footer brand column,
  linked to the English university site, 30px / 85% opacity, correct on the dark background (D14).
  Favicon (SVG), OpenGraph/Twitter meta, JSON-LD, and Scholar/ORCID links were already in place from
  Phase 1-2; responsive layout and bounded image sizes verified. Pushing the combined Phase 3-4 work
  to `dev` to confirm the CI build stays green. Next: Phase 5 QA, then merge `dev` -> `main` to deploy.
- **Phase 5 done** — Full QA pass. Content cross-checked against the live Wix site: members 5/5,
  alumni 6 real (the 2 joke "PhDog/PostDOGtoral" entries confirmed and excluded), PI office
  "Rm 229, College of Law" confirmed; added the "Research Professor, Research Institute for Natural
  Science" appointment the live PI page lists. Link/image/alt audit clean (13 pages, 0 broken, 0
  missing alt). Accessibility audit clean after fixing a pi-page heading skip (h1->h3 to h1->h2->h3).
  External links (DOIs, ORCID, Scholar, Group Guide, related labs) spot-checked 200. `REVIEW.md`
  written with items flagged for the lab. Pages "Source" switched to GitHub Actions (`build_type`
  workflow) with the `sail.kookmin.ac.kr` CNAME preserved. Merging `dev` -> `main` (fast-forward) and
  pushing to run the gated deploy job, which publishes to https://sail.kookmin.ac.kr.
- **Phase 6 done** — Refinement round on explicit instruction. (1) Every one of the 41 papers now
  carries its real graphical abstract / TOC figure, harvested from the publisher of record by DOI
  (headed Chrome clears the ACS/Wiley bot-walls headless cannot; Elsevier via PII-from-redirect; RSC
  and Nature via plain `og:image`) and normalized to a uniform 360x270 white thumbnail
  (`assets/images/pubs/pub-<id>.jpg`), reversing D12 (see D15). (2) The photos gallery was corrected
  from 15 to the full 25 Wix photos, each with its verbatim bilingual caption, behind an accessible
  lightbox (D16). (3) Production polish: the SAIL header wordmark is enlarged and the Kookmin emblem
  added beside it, the favicon/PWA icons became the circular Kookmin mark, the members and alumni
  grids are three-per-row (alumni use the same photo-or-initials card; no photos invented), and the
  home hero gained the FlowER model-architecture figure from the lab's Nature 2025 paper (D17).
  Verified on `dev` (build green, run 27469987391), fast-forwarded to `main`, deployed (run
  27470002969, build + deploy green). Live-site QA with headless Chrome across all pages at desktop
  and mobile widths: 14/14 page-views HTTP 200, 0 JS errors, 0 broken images (41/41 thumbnails and
  25/25 photos decode), 0 em dashes, members 3-per-row, lightbox open/caption/arrow/Esc all working,
  header logo 56px, member back-link arrow removed. Results in `REVIEW.md` section 7. A root
  `/favicon.ico` was added so the browser's implicit probe no longer 404s.
- **Phase 7 done** — Second refinement on explicit instruction. (1) The members and alumni grid now
  fills from the left: a centered three-track CSS grid (`repeat(3, minmax(0,210px))`,
  `justify-content:center`) whose items flow left-to-right, so an incomplete final row stays
  left-aligned (5 members render as rows of 3 + 2, both starting at the same left edge) rather than
  centering the leftover pair, matching the coley.mit.edu/people layout the brief referenced; spacing
  was opened up and the responsive 2-up steps kept (D18). (2) The earlier "no alumni photos" premise
  was wrong: the live /alumni-1 page carries an ID photo for each of the 6 undergraduate researchers,
  all harvested, square-cropped, and wired into the cards (no faces invented). (3) Alumni now have
  personal pages like members via a new `_alumni` collection + `alumnus` layout. (4) Each of the four
  research areas carries a real figure from one of the lab's own papers (JACS Au 2021, FlowER Nature
  2025, ACS Cent. Sci. 2025, Sci. Data 2020), the page laid out as a single-column zigzag (D18).
  (5) A full-codebase review pass fixed the two aria-label em dashes (shipped HTML is now em-dash-free),
  the footer Kookmin link (now english.kookmin.ac.kr), nav section-highlighting (the Members parent and
  the active PI/Alumni child now get `aria-current`), the defensive members.html photo/slug guards, an
  orphaned root sail-logo.png, and the photos lightbox placeholder `<img src="">` (now a transparent
  data-URI, valid HTML). Verified on `dev` (build green, run 27478611069), fast-forwarded to `main`,
  deployed (run 27478631803, build + deploy green). Live-site QA with headless Chrome across 9 pages at
  desktop and mobile (18 page-views): all 200, 0 JS errors, 0 broken images, 0 em dashes; members grid
  [3,2] left-aligned (rows share a left edge), alumni grid [3,3] with 6 real photos, all 4 research
  figures load, alumni/member personal pages render with photo, nav highlights the right section on
  every page, every Kookmin link resolves to english.kookmin.ac.kr. Results in `REVIEW.md` section 7.
- **Phase 8 done** — Mobile, SEO, and security polish on explicit instruction. (1) The publication
  thumbnails, hidden on phones since D15, now show on mobile: the `<=720px` rule went from a single
  column to `grid-template-columns: 64px 1fr` with a 64×48 figure (papers with no figure stay
  single-column via `.pub--nofig`); all 41 render at 360px. (2) The footer year is now wrapped in
  `#footer-year` and refreshed client-side with `new Date().getFullYear()` (a second IIFE in
  `nav.js`), so it stays current across a year boundary without a rebuild; the build-time year is the
  no-JS fallback. (3) The header SAIL wordmark showed a white box where the translucent sticky header
  met the dark footer on mobile, because `sail-logo.png` had an opaque white background — the PNG was
  made transparent by an unpremultiply-from-white pass (corner alpha now 0 on the live site), original
  archived in `_source/`. (4) SEO/social: no `og:image` was being emitted (jekyll-seo-tag reads
  `page.image`, not `site.logo`), so a branded 1200×630 card was generated and wired via a `_config.yml`
  `image` default, with `twitter.card: summary_large_image`, an SVG favicon, a `site.webmanifest`, and
  a referrer policy added. (5) CLS: explicit `width`/`height` on the hero (plus `fetchpriority="high"`),
  covers, PI portrait, and research figures, dimensions stored in `_data`. (6) Static-site security
  review: no secrets, no `eval`/inline handlers/`innerHTML`, `rel="noopener"` throughout, no mixed
  content; referrer meta added as hardening. Verified on `dev` (build green), fast-forwarded to `main`,
  deployed (run 27482222116, build + deploy green). Live multi-width QA across 9 pages at 360/768/1280px
  (27 page-views): all 200, 0 JS errors, 0 broken images, 0 horizontal overflow at 360px, 0 em dashes;
  41/41 mobile thumbnails, footer year 2026 from JS, logo corner alpha 0, og:image 1200×630 (HTTP 200)
  with the full meta/manifest/favicon set present. Results in `REVIEW.md` section 7 (Phase 8 update).
- **Phase 9 done** — PI-feedback redesign round (D20). Implemented the batch of changes the PI sent
  after reviewing the live site: (1) the serif display face was swapped for Pretendard (variable,
  dynamic-subset CDN) for full Hangul support, with `--font-serif` repointed to the sans so the whole
  site is one friendly sans; (2) the hero description now spans full width and the hero buttons + home
  "recent work" section were removed; (3) the publications list lost its "41 peer-reviewed papers"
  lead and its per-year counts; (4) the topic filter chips became colored (per-topic dot) and
  multi-select (match any selected topic; "All" resets); (5) each paper title now opens a detail page
  at `/publications/:id/`, built from a thin `_publications/<id>.md` stub resolved against the single
  `publications.yml`, showing the journal logo, DOI/preprint logos, graphical abstract, the Korean
  초록, and the English abstract in a collapsible block; (6) all 41 papers were given real
  cleaned-English `abstract` and Korean `abstract_ko` fields (publisher/aggregator full text,
  Unicode-normalized; Korean is a faithful translation, none invented); (7) 47 journal logos +
  arXiv/ChemRxiv/DOI marks were imported and mapped in `_data/journal_logos.yml`; (8) member pages got
  eyebrow spacing, email/LinkedIn/Scholar icon links (only when a real URL exists), and a live list of
  any paper carrying that member's name from the one `publications.yml`. Verified on `dev` (build
  green, run 27484553277), fast-forwarded to `main`, deployed (run 27484568379, build + deploy green).
  Live QA across the home, publications index, all 41 detail pages, and all 5 member pages: all 200;
  41/41 Korean abstracts + English blocks; 41/41 journal+DOI logos, 4/41 preprint logos, 41/41
  PI-bold; colored multi-select chips, no lead line, no per-year counts; no current member is yet an
  author on the 41 papers, so each member's publications section is correctly empty. Results in
  `REVIEW.md` section 7 (Phase 9 update).
- **Phase 9.1 (2026-06-14):** Corrected the hero width. The R1 full-span pass had set
  `.hero__inner { max-width: none }`, which let the hero bleed to the viewport edge while every
  other section stayed at `--container` (1140px); the PI reported it looked "too full." Removed the
  override so the hero uses the standard container and lines up with the nav and every section below;
  the description still spans the content width. Re-verified all PI feedback R0–R12 live with a
  13-point check (DECISIONS.md item 9, REVIEW.md Phase 9.1) — all pass. Deployed via main run
  27485080347 (build + deploy green).
- **Phase 10 (2026-06-14):** Second PI-feedback round (D21), plus the rigorous functional
  re-verification the PI demanded. (1) Added a `/news/` tab and top-nav entry driven by
  `_data/news.yml`, editable by non-coders, with a home "Recent news" teaser; seeded eight real
  datable events (5 member arrivals, the 3 2026 papers, the lab opening). (2) Put DOI/arXiv/
  ChemRxiv badges and the Google Scholar logo on the publications list (and Scholar wherever a
  link exists), not just the detail pages. (3) Added `_plugins/publication_pages.rb` so a paper's
  `/publications/<id>/` page is generated from `publications.yml` with no per-paper stub
  (additive; the 41 stubs still win). (4) Proved member auto-add on a real build with a temporary
  id-999 test paper (positive: jihwan-kim listed it; negative: seonbin-kim did not), then removed
  it. (5) Pinned Node 24 in CI. (6) Left-aligned all seven subpage titles to match the home hero
  (dropped `container-narrow`). Verified the filter functionally with a headless-Chrome CDP click
  test (42 → 15 → 42) against the CI artifact, confirmed site JS ships, and reviewed the design at
  1440px and 390px. Results in `REVIEW.md` section 9 (Phase 10).
- **Phase 14 (2026-09-28):** De-templated visual pass and fixes (D38). Synced local with the
  PI's 24 direct commits on main first (none touched by the visual pass; zero diff under
  `_data/`; the data corrections that followed on the maintainer's instruction are D39).
  Removed eyebrow labels, the accent bar, hero glow, header blur, figure shadows, the PI-name
  highlighter, and ALL-CAPS tracking; warm neutrals became untinted greys; h1/h2 weight 500.
  Home research section now shows each area in full beside its figure, linked to
  `/research/#<slug>`. Topic tags keep their colours with AA-contrast text. Fixed the italic
  footer address, stacked PI contact icons, Korean mid-word breaks, Positions card spacing,
  hidden English-only abstracts (42-45), and the Positions page language. CI actions bumped
  (checkout v7, upload-pages-artifact v5 with hidden files kept, deploy-pages v5) and an
  optional build-copy image shrink step added. Results in `REVIEW.md` section 15.
- **Phase 15 (2026-09-29):** Review follow-up (D40), content-neutral. A full review of
  d098025 (performance, security, SEO, GEO) was cross-checked and every fix that changes
  no content was made: the site author and JSON-LD publisher are the lab, not the PI;
  JSON-LD `@id`s join the lab, the PI and the PI's 45 papers; alumni are `alumniOf`;
  submitted manuscripts (46, 47) get no ScholarlyArticle or `citation_*` tags;
  `og:locale` fixed; the empty feed removed; news links print canonical person URLs;
  `llms.txt` and `llms-full.txt` completed and made deterministic; `security.txt`
  renews its `Expires` on every deploy. A new CI image step (before the build) removes
  camera metadata, warns about GPS positions and unreadable formats, and makes srcset
  renditions; paper figures get their size and load first; a Hangul fallback font ends
  the Positions page's font-swap shift (CLS 0.26 to 0.0002). Lockfiles committed,
  setup-ruby pinned, per-branch concurrency, grouped monthly Dependabot. Four separate
  reviews found nothing above low severity; their fixes are in. The README's editing
  steps, run end to end on a scratch copy, are unchanged. `_data/` unchanged, visible
  text identical on all 70 pages. Deployed on 2026-09-29 (main run 36474498473) and
  verified live: the site is byte-identical to the verified build. Results in
  `REVIEW.md` section 16 (2026-09-29).
- **Phase 16 (2026-09-29):** Review of the 2026-09-28/29 work (D38 to D40) and its fixes.
  Publication data (D41): 14 papers corrected against their publisher pages (titles of 7,
  15, 16, 20, 22, 31 and 36; six author names, one author order, four author marks; the
  issue of 27, 38 and 39); style differences left as entered. Review fixes (D42): the
  header switches to the menu at 68.75em (1100 px) and its logos no longer squeeze; the
  footer mark is drawn at its size; an empty topic filter says so and offers a reset;
  paper pages put the figure below the title under 1000 px; the PI page puts the contact
  list beside the photo from 561 to 860 px; phone research figures sit above their text;
  printing opens folded abstracts; English parts of the Korean page are marked; forced
  dark mode is opted out; 404 is noindex; structured data gets a square logo, the PI's
  image, paper figures and the preprint DOI; `llms.txt` has the research texts in full;
  the ChemRxiv mark is readable; the CI image step is strict on `dev` and pull requests.
  Docs follow; REVIEW's duplicate section numbers are fixed. Deployed on 2026-09-29
  (main run 36558704178) and verified live: the site is byte-identical to the verified
  build. Results in `REVIEW.md` section 17 (2026-09-29).
- **Phase 17 (2026-09-29):** Footer and home page ending (D43), on the maintainer's request
  and after a survey of 16 lab and university sites and NN/g's guidance. The footer lists
  every page of the menu (generated from `navigation.yml`, so it follows the menu) and
  Kookmin University in two columns, with Contact as its last column; the home page's
  Contact section, which repeated the footer right above it, is removed; a page that ends
  with a grey band meets the footer without a white strip. Deployed on 2026-09-29 (main
  run 36578027829) and verified live: the site is byte-identical to the verified build.
  Results in `REVIEW.md` section 18 (2026-09-29).
- **Phase 18 (2026-09-30):** Code link on papers (D44), on the PI's request. An optional
  `code:` on a paper shows the GitHub mark (for another host, a plain code icon) after the
  DOI and preprint logos on the Publications list, member pages and the paper page, and a
  `Code:` line in `llms-full.txt`; the build checks that it is a full address. README
  explains it. Paper 47 links its code (sailgroup/MEMo) on the maintainer's instruction;
  other links are the PI's to enter. Deployed on 2026-09-30 (main runs 36708030157 and
  36710435741) and verified live. Results in `REVIEW.md` section 19 (2026-09-30).
- **Phase 19 (2026-09-30):** Code link made easy to add (D45), on the maintainer's request.
  Every paper has an empty `code: ""` slot. README walks through the edit on github.com (a
  direct link to the file's editor, find the paper, paste the address between the quotes,
  commit) and says where the icon shows: the right end of the DOI and arXiv logos, just
  before the topic tags. CONTRIBUTING has the same in English. The build now also stops on
  the example's `...` left in a link, a field written twice in one paper, and a link line
  indented into the abstract, and on GitHub a failed build lists its problems under
  Annotations on the run's page. The site itself is unchanged. Deployed on 2026-09-30
  (main runs 36713165048 and 36716690891) and verified live. The PI entered four links through the new slots
  the same evening (a7ccd56). Results in `REVIEW.md` section 20 (2026-09-30).
- **Phase 20 (2026-09-30):** Dataset link on papers (D46), on the PI's request. Every paper
  has an empty `dataset: ""` slot after `code:`. A Figshare address shows Figshare's mark
  right after the GitHub icon (another host: a grey dataset icon), and papers 21, 34 and 37
  link their Figshare datasets. The build checks the field like `code`. README and
  CONTRIBUTING cover both links in one section. Deployed on 2026-09-30 (main run
  36718673535) and verified live. Results in `REVIEW.md` section 21 (2026-09-30).
- **Phase 21 (2026-10-13):** Search and page-translation pass (D47), on the maintainer's
  request. Names, journals and Korean text keep their form under Chrome's page translation
  (`translate="no"`), and the PI page's education and career lines translate line by
  line; titles carry Korean names and a published paper's venue; descriptions
  stay within 160 characters; the structured data and llms.txt add the lab's other names
  (among them 인공지능화학연구실), Kookmin's Korean name, the GitHub organization and the
  lab's Korean overview; Chanjoong Kim links chanjoongx.com; after each `main` deploy,
  IndexNow tells Bing and Naver which pages changed. Deployed on 2026-10-13 (main run
  38359746272) and verified live; IndexNow sent 67 pages (Bing 202, Naver 200). Results in
  `REVIEW.md` section 22 (2026-10-13).
- **Phase 22 (2026-10-13):** Repository settings and pinned actions (D48), on the
  maintainer's request. The repository has its description, website and topics, secret
  scanning with push protection, Dependabot security updates and private vulnerability
  reporting; the unused Wiki and Projects tabs are off. The workflow pins GitHub's own
  actions to commits and checkout keeps no token; `.github/SECURITY.md` says how to
  report a problem. Settings applied and read back on 2026-10-13; the workflow change was
  deployed with Phase 21 (main run 38359746272). Results in `REVIEW.md` section 22.
- **Phase 23 (2026-10-13):** Design review fixes (D49) and citations, larger figures and
  automatic checks (D50), on the maintainer's request after a design review of the live site
  (the PI is fine with the home figure that appears twice, so it stays). The open phone menu
  scrolls and closes on a tap outside; the Members dropdown opens from its own button; author
  names no longer break inside a name; the publication filter shows its count and keeps the
  topics in the address; text colours follow their role and prose lines stay within about 75
  characters; one viewer serves the covers, the photos and the figures; 40 paper pages show a
  larger published figure, and each paper with a DOI its BibTeX (`/publications.bib` has
  all); the header logo is an SVG redrawn to match the PNG. D51 (the menu grouped under
  People, the Korean overview on Research) was taken back before the deploy and the footer's
  base line put back, so what the PI wrote and the site's own wording stay as they are (D52).
  D50's accessibility check in CI and its two scheduled workflows (broken outside links,
  papers on the PI's ORCID that the site does not list) were taken out too, so nothing
  outside the site is added (D53). Built on `dev` (run 38457279655 green; axe: no violation
  on 70 pages and the phone menu; after D53, run 38463633407 green). Deployed on 2026-10-14
  (main run 38465994849) and verified live; IndexNow sent 69 pages (Bing 200, Naver 200).
  After the deploy the members went back to three to a row, on the maintainer's request
  (main run 38483628415). A run in Safari's engine (WebKit) found papers 12, 14 and 16
  scrolling sideways on phones, a side effect of D38's `keep-all`; fixed on `dev` (D54, run
  38492536108). Results in `REVIEW.md` section 23 (2026-10-13 and 2026-10-14).
- **Phase 24 (2026-10-14):** The lab's GitHub organization in the footer (D55), on the
  maintainer's request: the GitHub mark beside the Kookmin emblem links
  https://github.com/sailgroup on every page. With it, the phone footer stops squeezing the
  emblem sideways at 390px and below. No shown text changed. Built on `dev` (run 38523187785);
  deployed with D54 on 2026-10-14 (main run 38524053641; IndexNow 69 pages, Bing 200, Naver 200)
  and verified live. Results in `REVIEW.md` section 24.
- **Phase 25 (2026-10-22):** The people grids fill from the left again (D49 as changed, D18), on
  the maintainer's choice: the fourth member sits under the first, and on phones the ninth
  alumni card under the first column. CSS only, no shown text changed. Built on `dev` (run
  39779997999), deployed on 2026-10-22 (main run 39786023302) and verified live. Results in
  `REVIEW.md` section 25.
- **Phase 26 (2026-10-23):** A quieter design, a finder on Publications and a News timeline
  (D56), on the maintainer's request, approved from before-and-after pictures of a second
  draft: a compact type scale, glass on the header and the controls that float over the page,
  topic tags and news categories as a coloured dot in a neutral capsule, a search with topic
  counts and a year index beside the paper list, News as a timeline, and the home page, the
  people pages and the footer restyled in their existing layouts. No shown text changed; new
  on /publications/: the search, the counts and the year links. Built on `dev` (runs
  39913516031 and 39914495024), deployed on 2026-10-23 (main run 39918618477; IndexNow 51
  pages, Bing 200, Naver 200) and verified live. Results in `REVIEW.md` section 26.
- **Phase 27 (2026-10-23):** /pi/, /members/ and /alumni/ as one document (D57), on the
  maintainer's request, approved from before-and-after pictures: each address shows the PI,
  the members and the alumni and opens at its own part, the three-part menu stays under the
  header, and the address, title and menus follow the part in view. A review before the
  commit fixed the keyboard order, the PI's h3 headings and the menu on small phones. No
  shown text changed. Built on `dev` (run 39929215435), deployed on 2026-10-23 (main run
  39930843253; IndexNow 69 pages, Bing 200, Naver 200) and verified live. Results in
  `REVIEW.md` section 27.
- **Phase 28 (2026-10-23):** a review of D56 and D57 from every side (3c74f86: the year links,
  aria-current, the Hangul search, Windows contrast themes, large text, short screens, print,
  the members' first photos), a fix for search engines that render in a window as tall as the
  page (73e77c6), then D58 on the maintainer's request (9f67ed7): large monitors, the footer's
  email, phone and GitHub as icons, nine points of design polish, the maker's credit in the
  code and /humans.txt, cleaner structured data, and Korean for Naver in the head only. A
  separate review before the D58 commit found two faults, both fixed. Built on `dev` (runs
  39942855159, 39945201170, 39953553880), deployed (main runs 39944118402, 39945323629,
  39955241670) and verified live. Results in `REVIEW.md` section 28.
- **Phase 29 (2026-10-23):** the favicon (D59). The maintainer found Kookmin's emblem hard to
  make out in a tab and, after two rounds of mock-ups, chose the header wordmark's SAIL on the
  ink tile, with the 16px icon drawn on the pixel grid. Only the icon files changed. Built on
  `dev` (run 39964410347), deployed (main run 39964709684) and verified live. Results in
  `REVIEW.md` section 29.
- **Phase 30 (2026-10-24):** the PI's review (D60), passed on by the maintainer. /pi/,
  /members/ and /alumni/ are three pages again (D57 taken back); Alumni shows a row per
  degree with smaller undergraduate photos; running text is justified from 600px, headings
  fill their first line, and the footer puts the department on its own line; titles carry
  formula subscripts and superscripts (45, 43, 13 and two of Heejeong Kim's), plain in meta
  and BibTeX's \textsubscript; the PI's interview plays on Home beside the research overview;
  news items take extra links (Kookmin University's story, three press articles). A code
  review before the deploy found seven faults, all fixed (16f5428), and the README now
  explains adding members and moving them to the alumni. Built on `dev` (runs 40083618665,
  40087554358), deployed (main run 40087604973) and verified live. Results in `REVIEW.md`
  section 30.
- **Phase 31 (2026-10-24):** searches in Korean and English (D61), on the maintainer's
  request. An English Positions page beside the Korean one was made and checked, then put
  on hold before the deploy at the maintainer's word (it stays in the history, d35c65f).
  The heads of Home, Research and Positions carry the lab's Korean name and its own Korean
  sentence, and the structured data adds the lab's fields and its department. A code review
  before the commit found ten points, eight taken. The Positions cards are flush left again:
  justified, their narrow lines opened wide gaps between words. Built on `dev` (runs
  40090907264, 40091640450, 40093191574), deployed (main run 40093449809) and verified live.
  Results in `REVIEW.md` section 31.
- **Phase 32 (2026-10-24):** every Alumni row and a larger interview (D62), on the
  maintainer's request. The postdoc, Ph.D. and M.S. rows show while nobody is in them, as
  short rows that say "None yet."; Home's interview takes the research rows' text column
  from 1100px (524x295 at 1440px, from 304x171) and its poster is the video's own YouTube
  thumbnail. Built on `dev` (run 40095404007), deployed (main run 40096521714) and verified
  live. Results in `REVIEW.md` section 32.
- **Phase 33 (2026-10-24):** two calls the maintainer left to us (D63): the empty Alumni rows
  keep "None yet.", and a person's website link shows a house in place of a chain. Built on
  `dev` (run 40097521650), deployed (main run 40097608919), then a full review of the live
  site: no problem found. Results in `REVIEW.md` section 33.
- **Phase 34 (2026-10-25):** BibTeX for a paper with only a preprint (D64), on the PI's
  request through the maintainer: 46 (arXiv) and 43 (ChemRxiv) have entries on their pages
  and in `/publications.bib`, in the forms eight LaTeX styles print the preprint by. Built
  on `dev` (run 40188916651), deployed (main run 40189870706) and verified live. Results in
  `REVIEW.md` section 34.
- **Phase 35 (2026-10-25):** the Research page in Korean at /research/ko/ (D65), on the PI's
  request through the maintainer after the PI rewrote `research.yml` (ec91eed): an English
  and 한국어 switch under the heading, hreflang links, the home and Positions descriptions
  brought up to the new Korean overview, and the area texts flush left beside their figures
  from 721px to 1023px. Deployed with D66 (main run 40205679840). Results in `REVIEW.md`
  sections 35 and 37.
- **Phase 36 (2026-10-25):** the home page in Korean at /ko/ (D66), on the maintainer's
  request, for Korean searches: linked from no page, joined to / by hreflang, with the PI's
  Korean overview and areas. Deployed with D65 (main run 40205679840). Results in
  `REVIEW.md` sections 36 and 37.
- **Phase 37 (2026-10-26):** before the deploy, the maintainer kept the Korean pages' figures
  (description, caption, the home figure's viewer) in the site's English, where the PI wrote
  no Korean; `research.yml` is again the PI's file. D65 and D66 deployed together (main run
  40205679840) and verified live. Results in `REVIEW.md` section 37.
- **Phase 38 (2026-10-30):** the lab's people linked from author lists (D67), on the
  maintainer's request: the PI's name to /pi/ and a member's or alumnus's to their page, in
  the lab's papers on the Publications list, the paper pages and the person pages. At rest
  the lists look as before. Deployed (main run 40989773093) and verified live. Results in
  `REVIEW.md` section 38.
- **Phase 39 (2026-10-31):** the PI's seven awards on /pi/ under Career Summary (D68), the
  PI's request through the maintainer. The 80th anniversary photo, emptied by a rename on
  GitHub, was uploaded again by the PI (e2e70f7). Deployed (main run 41166000941) and
  verified live. Results in `REVIEW.md` section 39.
- **Phase 40 (2026-10-31):** guards and guides for editing on GitHub (D69), the maintainer's
  request: the build stops on an image file that is not an image and on an unquoted date on
  /pi/, a YAML slip is named with its file and line, and README and CONTRIBUTING say how to
  check a change, write YAML and add a photo. The lab's room under the office on /pi/, with
  a flask (D70), the PI's request. Deployed (main run 41167941250) and verified live.
  Results in `REVIEW.md` section 40.
- **Phase 41 (2026-11-01):** two Chemworld articles on News (D71), the PI's request through
  the maintainer: the lab profile in the May 2026 issue and the lab's article on AI-based
  organic reaction prediction in the August 2026 issue, under a new news category, Media
  (the maintainer's choice). Deployed (main run 41213213903) and verified live. Results in
  `REVIEW.md` section 41.
- **Phase 42 (2026-11-05):** press articles on the MEMo paper under its News item (D72), the
  maintainer's request: Seoul Shinmun, Edaily and Financial News, "In the press", as on
  FlowER's item. Deployed (main run 42012761561) and verified live. Results in `REVIEW.md`
  section 42.
- **Phase 43 (2026-11-05):** the "and" before paper 48's last author stays out of the name in
  BibTeX, the Scholar tags and the JSON-LD (D73), found in the review of D72; the page keeps
  the authors as the PI wrote them. Deployed (main run 42027795344) and verified live.
  Results in `REVIEW.md` section 43.
- **Phase 44 (2026-11-09):** Kookmin University's own story on MEMo under its News item
  (D74), the PI's request through the maintainer, first under "In the press". The same day
  the row went back to one line on desktops (D75), the maintainer's choice: Edaily left it
  and the university's link reads "Kookmin University". Both deployed (main runs
  42580591655 and 42581593758) and verified live. Results in `REVIEW.md` section 44.
- **Phase 45 (2026-11-09):** the old person addresses redirect without noindex (D76), the
  maintainer's request after Search Console's mails of the day: the 26 pages keep their
  canonical and instant meta refresh, now to the absolute address, and no sitemap page
  changes. Deployed (main run 42605983448) and verified live. Results in `REVIEW.md`
  section 45.
- **Phase 46 (2026-11-09):** the header floats as a capsule of glass once the page scrolls
  (D77), the maintainer's request after D56's glass did not read as glass: plain at the top
  of a page as before, a light grey capsule with a white rim from the first scroll, the
  dropdown and the phone menu floating under it, the page dimmed behind the phone menu, and
  the small glass pieces clearer. Deployed (main run 42626910371) and verified live. Results
  in `REVIEW.md` section 46.
- **Phase 47 (2026-11-15):** where each alumnus is now, the PI's request through the
  maintainer (D78): on the Alumni card the role in grey and the place now in black under it,
  and on an alumnus's page the same with no "Former member, ..." line. Every undergraduate's
  role now reads "UROP" (Yunhee Choi's "Visiting UROP"). Deployed (main runs 43720121238
  and 43721698292, the second for Siyeol In's department name) and verified live. Results in `REVIEW.md` section 47.
- **Phase 48 (2026-12-25):** a Map view of the publications beside the list, the PI's request
  through the maintainer (D79): a switch at the end of the title's row, a line per topic and
  a station per paper, drawn from the list itself, with titles at their size on phones. The
  list is unchanged and stays the default. Deployed (main run 51638346455) and verified live.
  Results in `REVIEW.md` section 48.
- **Phase 49 (2026-12-25):** from a review of the site as it is, at the maintainer's request
  (D80): the whole JACS Au figure on Home and Research (its right edge was cut off), the
  home page's research figures in frames that fit them, and two photos to a row on phones.
  Then, approved from a draft, the figure beside the abstract on the 11 paper pages whose
  figure is narrow. Deployed (main run 51731696854) with the fix for the map opened from a
  link (Phase 48) and verified live. Results in `REVIEW.md` section 49.
- **Phase 50 (2026-12-25):** the glass bends the page at its edge (Chromium with a mouse), a
  capsule glides behind the menu's labels, the menu's text is darker, and a loupe follows the
  mouse over the figure on a paper's page (D81), approved from a draft. Deployed (main runs
  51744688596 and 51746958986, the second so that the script never holds up the first screen)
  and verified live. Results in `REVIEW.md` section 50.
