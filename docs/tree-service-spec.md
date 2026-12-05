# Tree service (trimming & removal) — spec

**Status:** Phase 1 built 2026-12-05 (case study, cards, anchor block, Loveland service-area line). Uncommitted and undeployed. Phase 2 not started — see §5.
**Written:** 2026-12-05 · **Owner:** House · **Site:** `~/Projects/Web-dev/grondworkco` (live: waxwinglandscaping.com)
**Source material:** five photos in `~/Downloads/Photos-1-001/` + a House interview on 2026-12-05.
**Related notes:** `~/Documents/Obsidian/Projects/Waxwing TODO.md`, Agent Memory `Projects/Waxwing Launch`, `Projects/Waxwing LLC and licensing`, `docs/BRAND_AND_LAUNCH.md`, `case-studies/README.md`.

---

## 0. As built — 2026-12-05

- `case-studies/loveland-aspen-removal.html`, 20 webp derivatives in `img/case-studies/loveland-aspen-removal/`, originals copied to `img/case-studies/loveland_aspen_job/` and added to `IMG_STAGING`.
- `/work`: card **#13** at the top (newest first), new `tree` filter chip, count now reads 13 from `PROJECT_COUNT`.
- `/services`: ninth card last in the grid plus the `#tree-work` anchor block; the fact row corrected 8 → 9 services.
- `index.html`: sixth service card in the home grid, last; hero sub and both JSON-LD area names now say Loveland.
- **Footer, one place, not 26:** `build.py` replaces every page's `<header>`/`<footer>` with its `HEADER`/`FOOTER` constants (line ~846), so the source pages' footer variants never ship. The Loveland line was changed once in `FOOTER`; editing the 14 `Serving Longmont &amp; Boulder County` source strings and the 12 case-study `<footer>` blocks would have changed nothing on the built site. `about.html` and the case studies still carry stale local footer text in **source only** — harmless, replaced at build.
- Reciprocal link: the fence case study's Result section now points at the aspen page, and the aspen page points back twice (story + sidebar).
- `CASE_TOPICS` gained `"tree": ("tree", "aspen")`.
- `sitemap.xml` 38 → 39 locs. Build 41 pages, `check_links.py` clean.
- **Answered 2026-12-05:** the rounds were **left on site for the customer** (their firewood), and regrowth is **on request, paid return visit** — the page now says aspen regrows from the roots and that a return visit is quoted when it comes up. No regrowth promise is made up front.
- **Not included:** `img/photos-to-sort/tree-removal/` holds three more frames from the same timestamps (`110645`, `110647`, `125543`) that were not in the folder House pointed at. Left out of the page until he says to add them.

---

## 1. What was asked

> "this is a new project. cutting down some trees and i think a new service.. --- look in here and let me know what u see /home/los/Downloads/Photos-1-001"

Read as two things:

1. A real tree job worth documenting as a case study (the twelfth/thirteenth project).
2. A candidate **new service line** on the site — tree trimming and removal.

Both are in scope here, but at different times. There is a licensing problem that decides the sequencing (§4, §5).

---

## 2. What the five photos actually show

All five are 4080×3060, shot on the same phone (`TMRV085G`), all on **2026-11-17**, all at **GPS ≈ 40.3763, −105.1135** — Loveland, and the same coordinates as the cedar privacy fence job (`40.3762, −105.1133`), which was built Nov 16–17.

| File | Time | Frame | What is visible | What is *not* visible |
|---|---|---|---|---|
| `IMG_20261117_110642.jpg` | 11:06 | landscape | Three tall, pale-barked trees along an old board fence; one has a dead, ragged, multi-stemmed top. Extension ladder against a trunk. Two workers on the ground: one in a blue shirt + cap with an orange Stihl saw and chaps, one in a green hoodie. Grey neighbour house behind, wood deck right. | No ropes, no rigging, no chipper, no bucket truck, no stump grinder, no truck/trailer. |
| `IMG_20261117_110659.jpg` | 11:07 | landscape | Wider: the clump reads as three stems along the fence line, ladder up, worker with harness at the base, chain link at far left, golden-leaved maple over the deck. | Same as above. |
| `IMG_20261117_125555.jpg` | 12:55 | portrait (EXIF orientation 6) | Straight up a trunk: a worker in a helmet, high on the ladder, working the top of the middle stem — well above the house eave. | The rope/harness is **out of frame** (House, interview). |
| `IMG_20261117_125604.jpg` | 12:56 | portrait (orientation 6) | Lower angle: ladder against the tree, worker in green at the base, grey building/shed behind, what looks like a fresh low cut near the fence. | Same. |
| `IMG_20261117_155818.jpg` | 15:58 | landscape | Same yard, flat afternoon light. The stems are gone/shortened; **a stack of fresh rounds lies on the rock strip by the fence**. Deck, lawn, fence intact. | No hauled-away evidence, no grinder, no stump photo. |

**What the photos cannot tell you** (do not derive these from pixels): why the trees came out, how many, whether the stumps were ground, whether the wood left the property, or who was licensed.

---

## 3. Interview — facts only the House has

| Question | Answer | Consequence for the page |
|---|---|---|
| What was done? | **Three trees taken down entirely** (not topping) | Copy says removal of three aspens. The 15:58 frame shows the result, not a reduction. |
| Who did it? | **House and his own helper** | Can be written as Waxwing's own crew. |
| Whose licence? | **The employer's company** — "lets not talk about that too much" | **Never name the employer, their company or their licence anywhere on the site.** No attribution, no "licensed by". |
| Same property as the fence? | **Same property, same customer, same day** (fence day two) | Repeat-customer angle is central, both pages cross-link. |
| Species? | **Aspen / poplar** | Name it. No birch/cottonwood guesses. |
| Why? | **Dying/dead tops + storm or hazard** | The dead ragged top in the 11:06 frame is the evidence; hazard is the customer's reason. |
| Equipment | Climbing gear + ropes, truck/trailer for hauling, chainsaws, ladders, two guys. **No lift, no owned grinder.** | No bucket-truck or crane claims anywhere. |
| Stumps | **Left per the customer's request** on this job; "we also remove stumps" | Do not advertise grinding. Say stumps can come out on request. |
| Ladder frame | "He has a rope and harness, we just can't see it" | Use all five; captions describe what is visible, claim nothing about method. |
| Prominence | **Last, quietly** — last card in both grids, no nav item | Services count 8 → 9, the new card goes last. |
| Publish plan | **Case study now, service page later** | §5. |
| Service area | **Add Loveland sitewide** | Footer + schema pass, §6.6. |
| Photo use | **All five, captioned honestly** | §6.1. |
| Card destination | **Anchor block on `/services`** (`services.html#tree-work`) | §6.4. |
| Future URL | **`/tree-trimming-removal`** (geo-neutral) | §6.9 Phase 2 — with a caveat, §8. |

### Claims the House approved (all four)
1. Free on-site estimate, no numbers in copy.
2. No licence/insurance claims yet — no "licensed", "insured", "bonded", "certified arborist".
3. Explain what changes the price (height, access, what is underneath).
4. Say when we would refer a job out rather than over-promise.

---

## 4. What the law says (this is the blocker)

Researched 2026-12-05 from the cities' own pages, not from memory.

### Longmont — Tree Contractor Licence, Municipal Code Ch. 6.88

- Required for **all businesses that perform work aloft on trees inside city limits — public *and* private**. Covered work: **cutting, trimming, pruning, removing**.
- To be issued, a contractor must show **liability insurance, automobile insurance, and a staff member holding ISA certification**, and pass a practical field test with Forestry staff.
- **No reciprocity** with other cities.
- Exempt (no licence needed): pruning from the ground with hand saws and pole tools only, **stump grinding**, tree planting, crane operations, pesticide application.
- The city publishes the licensed list and tells residents to hire from it.
  Sources: `longmontcolorado.gov/forestry/licensed-tree-contractors`, `.../tree-contractor-license-requirements`, Municipal Code Ch. 6.88.

### Loveland — Municipal Code § 12.32.060

- No person may engage in the business of cutting, pruning or removing trees **that require work above 15 ft**, or removing trees **greater than 15 ft**, on public or private property, without a **licensed supervisor** on the job. Licence $50 / $25 renewal.
  Source: Loveland ordinance 6597 / Muni Code 12.32.

### The consequence

- The Loveland job was **above 15 ft work with no Waxwing licence** — it ran under the employer's company (House, interview). That is a past fact, not a site problem, **as long as the site never claims licensure and never implies Waxwing is the licensed contractor**.
- Waxwing **cannot legally take tree-removal work in Longmont today**: no LLC, no insurance, no ISA-certified staff, no Longmont tree licence. Advertising "tree removal in Longmont" now would be advertising work the business cannot lawfully perform, in the city that polices it hardest.
- Every competing page ranked for "tree removal longmont" leads with *licensed / insured / ISA certified* precisely because it is mandatory. A page without those words loses that fight anyway.

---

## 5. Decision: two phases

### Phase 1 — build now (this spec)
- The **case study** for the job (truthful, no licence claims).
- A **quiet services card** in both grids, pointing at a short anchor block on `/services`.
- The **anchor block** itself: one honest paragraph + link to the case study.
- **Loveland** added to the footer/service-area lines.
- Sitemap, build, verify.

Nothing in Phase 1 says "licensed", "insured", "certified arborist", or targets a city with a tree-service page.

### Phase 2 — the real service page (deferred)
- **Trigger:** LLC formed **+** insurance in place (the Jan–Feb 2027 gate). Not a date — a condition.
- At that point: `/tree-trimming-removal`, geo-neutral, no licence claims, listing the same honest limits.
- When the **Longmont tree contractor licence + ISA-certified staff** exist, add city targeting (and only then may the page say licensed in Longmont).

---

## 6. Phase 1 — build spec

### 6.1 Photos

- **Originals:** copy `~/Downloads/Photos-1-001/*.jpg` to `img/case-studies/loveland_aspen_job/` (underscore folder, matching the `loveland_fence_job/` convention for unshipped originals). Add that path to `IMG_STAGING` in `build.py` (line ~34) so it is never copied into `dist/`. Leave it **untracked in git**, same as the fence originals — 30 MB of phone files do not belong in history.
- **Derivatives:** `img/case-studies/loveland-aspen-removal/` (hyphenated, matches `loveland-privacy-fence/`), 5 images × 4 sizes = **20 webp** at 1200×900, 800, 400, 250, matching the fence set.
- **Orientation:** the two portrait frames carry EXIF orientation 6 — every derivative must be generated with `-auto-orient`, or they land sideways.
- **File names** (order = gallery order):

| Source | Derivative stem | Caption (visible-facts only) |
|---|---|---|
| `110659` | `aspen-clump-before` | "Three aspens on the fence line, before any cutting" |
| `110642` | `ladder-up-the-aspen` | "Ladder set, the dead top on the middle stem already showing" |
| `125555` | `top-of-the-middle-aspen` | "Working the top out, above the eave line" |
| `125604` | `base-of-the-run` | "The base of the run, with the cutting already down to the fence" |
| `155818` | `finished-yard-logs-stacked` | **Hero.** "The yard after: logs cut into rounds and stacked by the fence" |

- No claim about rope, harness, safety method or height in any caption or alt text.
- Hero uses the finished frame (site convention: case-study heroes show the result), `fetchpriority="high"`, width/height set, gallery frames lazy.

### 6.2 Case study page

- **File:** `case-studies/loveland-aspen-removal.html`
- **Title:** `Aspen Removal in Loveland, CO | Waxwing` (≤ 60 chars)
- **Description:** ≤ 160 chars, no licence/insurance words, e.g. "Three dying aspens taken down in a Loveland backyard — one day, one crew, and the logs left stacked where the customer wanted them."
- **Eyebrow:** `Tree work · Loveland, Colorado`
- **H1:** "Three Aspens Out of a Loveland Backyard" (no orphaned city/state token — the fence page's H1 lesson)
- **Structure** — copy `case-studies/loveland-cedar-privacy-fence.html`: `.case-hero` → `.case-meta-grid` → `.story-layout` (3 `.story-section`s: The Site / The Work / The Result) → `.story-sidebar` → `.photo-grid-section` (8-slot `.case-gallery-grid`; 4 frames + hero already used) → `.case-study-cta`.
- **Meta grid:** Location `Loveland, CO` · Scope `Three aspens, one day` · Timeline `Nov 17, 2026` · Access `Back yard, fence line`.
- **Story content available:** dead/ragged tops and storm hazard as the reason; three stems out; same day as the fence (repeat customer, same address); stumps left at the customer's request; logs cut and stacked, not hauled; one day, 11:06–15:58.
- **Cross-link (central, House's call):** a callout in the story and a sidebar link to `/case-studies/loveland-cedar-privacy-fence` — "we were already here for the fence; the trees came out the same day" — and the matching line added to the fence page pointing back. Anchor text names the job, not "click here".
- **CTA:** free on-site estimate → `contact.html` (site pattern), heading shaped like "Have a tree that's past saving?".
- **JSON-LD:** match the fence page's Article/Service + Breadcrumb pattern; no `areaServed` beyond the city already stated; no licence claims.
- **Related-links injection:** `build.py` `CASE_TOPICS` (line ~156) has no tree entry, so this page would pair with three alphabetical siblings. Add `"tree": ("tree", "aspen")` to `CASE_TOPICS` so the token exists for future tree pages (it pairs with itself today; harmless).

### 6.3 `/work` card

- **Card #13** (12 cards live today; `PROJECT_COUNT` derives the number, `build.py` line ~154 — never type the count).
- Copy the cs11 Loveland fence card's anatomy: `.case-study-card` + `data-category` (`tree` — confirm the filter row has or gains a matching chip; if not, reuse the closest existing category rather than shipping an empty filter), `.case-media-panel` with 5 thumbs, `.case-header-tag` "Case Study #13 · Tree Removal", `h3` "Three Aspens Out of a Loveland Backyard", specs `Location: Loveland, CO` / `Species: Aspen` / `Scope: Three Trees, One Day`, the three `.story-step` blocks (Problem / Design & Execution / Result), and the `.case-report-link` to the new page.
- Insert **after** the last existing card, so numbering stays chronological.

### 6.4 `/services` — card + anchor block

- **Grid card**, appended **last** in `.service-page-grid` (line ~63), same markup as its siblings:
  `<article class="service-page-card"><span class="svc-tag">Removal + pruning</span><h3>Tree trimming &amp; removal</h3><p>…</p><a class="svc-link" href="#tree-work">What we take on &rarr;</a></article>`
- **Anchor block** immediately after the grid: `<section class="service-page-section" id="tree-work">` with an `h2`, one paragraph (below), and a link to the case study.
- Paragraph must carry the honest limits: three aspens out of a Loveland yard; smaller trees yes; height, access and what is underneath decide the price; if a tree is too big, too close to a line, or beyond what the crew can do safely, we say so and point elsewhere.
- **No** "licensed", "insured", "certified arborist", "free estimate" is fine, no prices.

### 6.5 Home page card

- `index.html` `#services` grid: same card **last**, same `.service-card` anatomy (SVG icon in `.service-media`, `.service-tag`, `h3`, `p.desc`, `.service-list`), linking to `services.html#tree-work`.

### 6.6 Loveland in the service area

Scoped, not a blanket find-and-replace:

- **14 pages** carry the footer line `Serving Longmont &amp; Boulder County` → `Serving Longmont, Loveland &amp; Boulder County`. (index, about, contact, services, work?, privacy, 404, the service pages, etc. — enumerate with ripgrep, do not trust memory.)
- **Case-study footers** (12 files) carry a *different* line, e.g. `Free on-site estimates · Longmont &amp; Lafayette, CO` — wording varies per page, and it is already stale (Loveland is missing). Audit all 12 and bring them to one consistent line naming Longmont, Loveland and Lafayette.
- **`index.html` JSON-LD:** `serviceArea.name` and `areaServed.name` both read "Longmont and Boulder County, Colorado" → add Loveland.
- **`index.html` hero-sub** ("…for Longmont and Boulder County") → name Loveland too.
- **Leave alone:** the other ~30 body-copy uses of "Longmont and Boulder County" across blog posts and service pages. They are not wrong, and rewriting them is a separate editorial pass with its own risk of drift.

### 6.7 Sitemap

- Add the new case-study `<loc>` with the next `<lastmod>`; sitemap is a **source file** (`sitemap.xml`), not generated — the build only rewrites `.html`→extensionless.

### 6.8 Build/verify

```
python3 build.py            # expect 41 pages, PROJECT_COUNT 13
python3 check_links.py
python3 dev.py              # :8010, resolves extensionless URLs
```

Then look at the case study and both grids in a browser (headless Firefox: `MOZ_HEADLESS=1 firefox --headless --no-remote --new-instance --profile <new dir> --window-size=WxH --screenshot <path> URL`), because the fence page shipped three visual defects that only appeared rendered.

---

## 7. Copy rules — allowed and forbidden

| Do not write | Why |
|---|---|
| "licensed", "insured", "bonded", "certified arborist", "ISA certified" | False today. Longmont's licence requires ISA certification on staff and a policy; neither exists. |
| "we remove any tree, any size" / bucket truck / crane / rigging claims | Equipment is ladders, ropes, two saws, a truck. Tall removals get referred. |
| "stump grinding" | No grinder; this job left the stumps at the customer's request. Stumps "can come out on request" is the truth. |
| "we hauled everything away" | The 15:58 frame shows rounds still stacked on site. Say logs were cut and stacked; hauling is offered, not claimed here. |
| Heights, ages, tonnage, tree counts beyond three | Unmeasured. |
| Prices, "starting at", per-tree rates | Site convention: no numbers. |
| The employer's company, its licence, or "licensed by" | House's instruction, and the licence was theirs, not Waxwing's. |
| "same crew that…" style cross-claims | The fence page already got burned by a stale line like this. |

**Do write:** free on-site estimate; what changes the price; what we will refer out; the repeat-customer story; the honest reason the trees came out.

---

## 8. SEO notes

- **DataForSEO is out of credit (HTTP 402)** on `/v3/dataforseo_labs/google/keyword_overview/live` and `/v3/serp/...`, so there are **no volume or KD numbers** in this spec. Do not invent them; top up and re-run before Phase 2 keyword work.
- What is observable for free (2026-12-05):
  - Google autocomplete: `tree removal longmont`, `tree removal longmont co`, `tree trimming longmont`, `tree service longmont`, `tree service longmont co`, `stump removal longmont` are the head shapes. Loveland suggestions are polluted by **Loveland, Ohio** (`tree removal loveland ohio`, `tree service loveland ohio`), which makes a Loveland-targeted tree page a weaker bet than it looks.
  - The ranking set is all city-in-URL: `bluerivertreecare.com/longmont/tree-removal`, `altitudearborist.com/longmont`, `monstertreeservice.com/.../longmont/tree-removal`, `longmonttreecare.com/tree-removal`. Every one of them leads on licensed/insured/ISA.
- **URL decision:** House chose `/tree-trimming-removal` (geo-neutral, matches the service name, works before licensure). Note the tension: once licensed, city-in-URL would rank better locally. **Revisit before the Phase 2 page ships** — nothing exists yet, so the switch costs nothing now and a redirect later.
- **Phase 1 titles/descriptions:** case study only; no city-tree-service page. Keep title ≤ 60, description ≤ 160.
- **Internal links:** fence page → aspen page, aspen page → fence page, `/work` card → case study, both grid cards → `services.html#tree-work`, anchor block → case study. That is five inbound paths before the sitemap is involved.
- Request indexing in Search Console after deploy (no API; House-only click).

---

## 9. Edge cases and risks

1. **Unlicensed work, published.** The case study documents tree work Waxwing did (House's own hands) in a city that requires a licence for work above 15 ft. Framing it as craft, not as a licensed service, is defensible; putting a "tree removal" service page or city claim up now is not. Keep Phase 1 clean of service claims.
2. **Employer attribution.** Easy to leak in a caption ("our crew from…"), a JSON-LD `provider`, or a `/work` card line. Nothing about them, anywhere.
3. **Aspen regrowth.** Aspens sucker from the roots after a takedown; a customer who expected them gone will see shoots next spring. This is a genuinely useful thing to say in the case study — but only if House confirms he would offer to come back and take the suckers. **Open question (§12).**
4. **Two pages, one address.** The fence case study and this one both depict the same property, and the fence page includes a frame with a house number. Cross-linking makes the pair obviously one address. House chose "central", so it ships — but do not add a second address reference.
5. **The ladder frame.** Anyone who works trees will notice no visible rope on a saw at height. The House says the harness is out of frame. Use it, caption the visible action only, and never imply "safe methods" in copy.
6. **Stumps left vs "we remove stumps".** The page must explain both without contradiction: on this job the customer kept the stumps; removal is available on request.
7. **`data-category` filters on `/work`.** A new `tree` category with one card can leave an empty filter or a chip that shows nothing. Check the filter row and either register the category or reuse an existing one.
8. **Image weight.** 20 webp derivatives, small. Do not add the 30 MB originals to the repo (untracked + `IMG_STAGING`).

---

## 10. Out of scope for Phase 1

- The `/tree-trimming-removal` service page (Phase 2).
- Any Longmont/Loveland tree-service city page.
- Nav changes, home hero changes, new service-page template.
- Keyword/rank/AI-visibility tracking for tree terms (needs DataForSEO credit).
- Fixing the pre-existing dead inline `<style>` block on case-study pages, or the `/fencing-longmont` backlog — separate items, already tracked.

---

## 11. Verification checklist

- [ ] `python3 build.py` → 41 pages, `/work` reads "13 projects" from `PROJECT_COUNT`
- [ ] `python3 check_links.py` clean (no 404s, no orphaned image paths)
- [ ] New page 200 at `/case-studies/loveland-aspen-removal`; `/work` card links to it
- [ ] Both grid cards reach `services.html#tree-work`, and the anchor scrolls to a real block
- [ ] Footer pass: 14 area lines + 12 case-study footers updated; `rg -c "Loveland" --glob "*.html"` sane
- [ ] `index.html` JSON-LD still parses (`python3 -c "import json,re;..."` or a validator) after the `areaServed` edit
- [ ] No forbidden word appears: `rg -in "insured|licensed|ISA|certified arborist|stump grinding|hauled everything" case-studies/loveland-aspen-removal.html services.html work.html`
- [ ] Rendered check at 1440 and 390: hero, gallery (lazy frames may be blank in a screenshot — that is the capture, not the page), H1 no orphan line, captions readable
- [ ] `sitemap.xml` carries the new loc; `robots.txt` unchanged
- [ ] Originals absent from `dist/`: `find dist -name "*aspen_job*"` empty

---

## 12. Open questions for the House

1. **Aspen suckers** — do you tell customers you will come back for the regrowth, or leave that out?
2. **House number** — one of the five frames shows the property at close range; nothing readable was noticed this time. Confirm nothing needs cropping before publishing.
3. **Wood** — were the rounds in the 15:58 frame left for the customer, or hauled later that day? The copy says what the photo shows either way.
4. **Timing** — 11:06 to 15:58 is one day; is "one day" the honest duration, or was there a second visit?
5. **`/work` category** — happy for tree work to sit under its own filter chip, or keep it in the general pool?
6. **Phase 2 URL** — still `/tree-trimming-removal` once licensed, or switch to `/tree-removal-longmont` and accept a redirect on any early links?

---

## 13. Repo facts the implementer needs

- `build.py`: `PROJECT_COUNT` is derived from `case-studies/*.html`; `CASE_TOPICS` maps filename words to topics for sibling links; `IMG_STAGING` (line ~34) lists paths that must never reach `dist/`; `SKIP_FILES` holds `theme-lab.html`.
- `sitemap.xml` is a **source file**; the build only strips `.html` for the injected links.
- Case-study pages carry a large inline dark-theme `<style>` that `/site.css` overrides — pre-existing dead weight, copy it anyway for consistency, do not "fix" it in this build.
- Dev server: `setsid nohup python3 dev.py >/tmp/waxwing-dev.log 2>&1 &` on :8010 (it resolves extensionless URLs; plain `http.server` does not).
- Deploy: `python3 docs/deploy-pages.py --apply` uploads `dist/`; the Cloudflare token still lacks *Pages: Edit*, so it falls back to the wrangler OAuth session. A `git push` does **not** deploy.
- Do not commit or deploy without the House asking. House asked for a spec, not a build.
