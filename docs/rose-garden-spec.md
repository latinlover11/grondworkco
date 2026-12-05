# Longmont bed rebuild, stone edging & drip — spec

**Status:** **Built 2026-12-05** — see §0. Uncommitted, undeployed.
**Written:** 2026-12-05 · **Owner:** House · **Site:** `~/Projects/Web-dev/grondworkco` (live: waxwinglandscaping.com)
**Source material:** 24 phone photos + 1 exported 16:9 frame in `img/case-studies/Photos-1-001(1)/`, plus a House interview on 2026-12-05 (six rounds).
**Related notes:** `docs/tree-service-spec.md` (the format this follows), `case-studies/README.md`, `~/Documents/Obsidian/Projects/Waxwing TODO.md`, Agent Memory `Projects/Waxwing Launch`.

---

## 0. As built — 2026-12-05

- `case-studies/longmont-drip-and-bed-rebuild.html`: title `Reclaimed Stone Edging, Longmont | Waxwing` (44), H1 "Their Old Wall, Re-laid as the New Edge", meta grid Location / Scope / Dates / Crew, three story sections, two sidebar boxes (estimate + sprinkler repair), 7-card gallery, JSON-LD Article.
- **32 webp** in `img/case-studies/longmont-drip-and-bed-rebuild/` (8 frames × 1200/800/400/250). Two of the eight are portrait after `-auto-orient` (`drip-tee-at-the-planter`, `emitters-in-the-bed`, 675×900), so their srcset tops out at 675w rather than 1200w.
- **Hero crop:** `152206` had the photographer's sleeve and hand in the bottom-left corner, visible at 1440. Cropped `-gravity northeast -crop 90%x82%` and regenerated all four sizes, so the hero file is **1200×820**, not 1200×900; the page's `width`/`height` match. Looked at both before and after.
- **Originals:** the drop-off folder `img/case-studies/Photos-1-001(1)/` was renamed `img/case-studies/longmont_rose_garden_job/` (parentheses gone), added to `IMG_STAGING`, left untracked — 130 MB.
- `/work`: card **#14** first, `data-category="planting"`, new chip **"Planting & beds"**, count reads 14 from `PROJECT_COUNT`.
- **`CASE_TOPICS` needed no change** — §6.4 was wrong. A `planting` topic already existed (`xeriscape`, `planting`, `cleanup`, `bed`), and the filename contains `bed`, so the page pairs with **Stone-Edged Gravel Bed**, **Front Yard River Rock** and **Seasonal Clean-Up** without touching build.py. The only build.py edit was `IMG_STAGING`.
- `sitemap.xml` 39 → **40** locs. `case-studies/README.md`: Fourteen pages, file added, topic note corrected (it also gained `tree` by omission before).
- Build: **42 pages**, `check_links.py` clean. Asserted in `dist`: 14 case studies, `cs14` wired, chip present, 32 images shipped, `find dist -name "*rose_garden_job*"` empty, no forbidden claim except the deliberate "backflow" limit sentence.
- Rendered at 1440 and 390 (hero, meta, story, `/work` card and chip). Not committed, not pushed, not deployed.

---

## 1. What was asked

> "new project - look in here" — pointing at a folder of 25 images in the repo's own image tree.

Read as: a finished job worth documenting as the **fourteenth case study**, and nothing more than that. House has already chosen **no new service card** (§4), so this is a portfolio page plus a `/work` card — not a service line.

---

## 2. The job, as it actually happened

Facts established by interview, not inferred from pixels:

| | |
|---|---|
| **Where** | **Longmont, CO** (GPS in the EXIF is only good to a few km, so this is House's answer, not mine) |
| **Who** | **Paying customer** |
| **Crew** | **House + his own helper** (same helper as the tree job) |
| **When** | **Two visits: Wed Nov 18 and Mon Nov 23, 2026** |
| **Why the gap** | **Snow stopped the job on the 18th** — House wants this named plainly on the page |
| **Effort** | **Two full days, two people** (≈12–14 crew-hours) |
| **What was done** | Old rose beds torn out; the customer's **own old retaining-wall block re-laid as edging around the back yard**; the customer's three planters **moved** into place (not built — see §7); irrigation **repaired, rerouted, and extended with new drip lines**, plus sprinkler heads rerouted |
| **Why** | **The customer wanted a clean slate / a fresh start for next season.** There is no claim of failed or rotten beds to make — the reason is intent, not decay |
| **Roses** | **Removed with the beds — except one the customer kept**, still standing in the renewed bed. New planting is the customer's to do next year |
| **The three planters** | **The customer already owned them; Waxwing moved them.** They are **empty and prepped** in every frame |
| **The block** | **All of it reused — nothing new was bought.** Every block in the new edge came off the customer's own old retaining wall |
| **Larger plan** | Part of a longer yard plan; **irrigation upgrades continue** |
| **Quote from customer** | **None.** House: no testimonial |
| **Photo use** | House: "up to u" — curation is mine, with the picks below |
| **Privacy** | Nothing to crop or withhold: no address, no readable plates, helper's face away in most frames |

---

## 3. The photos — inventory

All 4080×3060, one phone, all `-auto-orient` candidates where EXIF says `RightTop` (orientation 6): `074900`, `074904`, `134149`, `134154`, `144633`, `144636`, `144642`. **Generate every derivative with `-auto-orient`** or those seven land sideways.

Plus `Backyard Rose Garden Workday.png` (1672×941) — a 16:9 export of the same workday scene as `105239`, not a new frame. Do not count it as a separate photograph.

### Day 1 — Wed 2026-11-18 (10:52 → 15:58)

| Frame | Time | What is visible |
|---|---|---|
| `105230` | 10:52 | The fence-line bed opened up; customer's tan wall blocks staged along its front edge; a gloved hand/tool at frame left |
| `105239` | 10:52 | **Two workers in the bed**: one kneeling in a green hoodie with hand tools and a white bucket, one standing in a grey sweatshirt and orange beanie with a mattock. Roses still in the bed with blooms. The customer's wall blocks stacked on the paver patio in the foreground, black metal fence at left |
| `121727` | 12:17 | The bed stripped to bare soil in a long run; the **first course of block laid dry in a curve** along the new bed line; loose blocks on the lawn; black landscape fabric at right; shovel standing in the bed |
| `121736` | 12:17 | Wide: helper at the fence end, blocks staged along the patio, the excavation and the new curve in one frame |
| `121740` | 12:17 | Same scene, second angle; blocks, fabric, tools |
| `155812` | 15:58 | **End of day one**: the customer's three tan fabric-sided planters with white frames, wire and hanging white pots, lined up along the fence; fresh dark mulch and pale edging in front |
| `155814` | 15:58 | Closer on the planters — white frames, wire panels, hanging pots, mulch, edge |
| `155821` | 15:58 | Wider on the planters + new bed + lawn, house behind |

### Day 2 — Mon 2026-11-23 (07:49 → 15:25)

| Frame | Time | What is visible |
|---|---|---|
| `074900` | 07:49 | A white bucket of drip fittings and a tube cutter on a leaf-covered gravel path; a boot |
| `074904` | 07:49 | Hand holding a retail pack of half-circle adjustable spray nozzles over the same bucket |
| `082901` | 08:29 | The fence bed in morning light: roses blooming, a pile of tan block on the lawn, fresh mulch, blue tarp at right |
| `114419` | 11:44 | Helper kneeling on a blue tarp beside a red machine, blocks staged, two A/C units behind, work in progress |
| `114424` | 11:44 | Close: black poly line with a blue-handled fitting at a bed corner |
| `134149` | 13:41 | **A barbed tee in the black poly line** beside a planter |
| `134154` | 13:41 | Tighter on that tee against bare soil |
| `144633` | 14:46 | Inside a planter: white wire hoops over the rim, black wire rings in the soil, drip line, wicker basket at the edge, flagstone patio beyond |
| `144636` | 14:46 | Inside a planter: **two black stake emitters** (red and green tops) in bare soil, white wire rim, red bird ornament |
| `144642` | 14:46 | **A finished bed**: curved pale block edge, cedar mulch, A/C and its enclosure, black bin, stone veneer, lawn |
| `152151` | 15:21 | **Fence-line bed finished**: shrub still standing, black bin and deck box, Carrier A/C, the curved edge, lawn |
| `152206` | 15:22 | **House-side bed finished**: hanging planter on a shepherd's hook, round pots, downspout, drip heads visible, wide curved edge against lawn — cleanest frame of the day (**hero candidate**) |
| `152214` | 15:22 | House side: A/C in a galvanised mesh enclosure, black bin behind, cedar mulch, curved edge, bowl planter, a white bucket on a hook |
| `152247` | 15:22 | House side, wider: window, two A/C units, deck box, bin, edge |
| `152250` | 15:22 | House side: two Carrier A/C units against stone veneer, deck box, bin, rose at the fence, the continuing edge; a drip tube and white bag sit on the lawn in the foreground |
| `152555` | 15:25 | **Final wide**: the fence bed with the remaining shrub, fresh mulch, the edge, spruce, low sun |

**What the photos cannot tell you** (do not derive these from pixels): why the roses came out, where the block came from, whether the wiring and valves behind the drip were touched, or who chose the layout. All of those came from the interview (§2) — the first two are now settled, the last two stay out of the copy.

---

## 4. Decisions locked

1. **Case study only — no new service card.** It illustrates services that already exist (`landscape design`, `sprinkler repair`, `fall cleanup`). No tenth grid card, no home-page card, no anchor block.
2. **`/work`: top card** (newest first, same as the tree card got) **with its own `planting` filter chip.**
3. **Name the snow plainly.** Two visits, and why: "snow stopped the job on the 18th, back on the 23rd."
4. **Lead on the reclaimed stone.** Every block in the new edge came off the customer's own old wall and **nothing new was bought** — House wants that as the page's headline angle, not a footnote.
5. **Hero = the finished house-side bed** (`152206`): curved edge, cedar mulch, hanging planter, lawn.
6. **6–8 photos**, curated by me (§6.2).
7. **URL: `case-studies/longmont-drip-and-bed-rebuild.html`** (House's pick).
8. **No customer quote.**
9. **One rose stayed.** The customer kept a single rose and the beds came out around it. No rose-rescue story, and never a claim that every rose went.
10. **No "we built the planters"** — they were the customer's, moved.
11. **Irrigation limit stated on the page: no backflow testing, no plumbing.** Those go elsewhere.
12. **No claim about the valves or wiring** behind the drip — the page covers what was repaired, rerouted and extended, nothing deeper.

---

## 5. Why this page matters (and what it must not become)

The honest selling point is the combination nobody else bothers to document: **an edge built entirely from the customer's own old wall — not one block bought — water brought to it, and a yard left ready for next season.** That is a story about cost and care, not about plant knowledge. House wants the reclaimed stone up front (§4.4), and it survives scrutiny: the day-one piles and the finished edge are the same block.

Two temptations to refuse:

- **Do not turn it into a rose-expertise page.** House explicitly chose "rebuild, edging, and irrigation" over a rose-niche pitch (§4). We did not diagnose, treat, or plant roses here, and the page must not imply otherwise.
- **Do not invent decay.** The beds were not described as failing. "The customer wanted a clean start for next spring" is the reason, and it is enough.

---

## 6. Build spec

### 6.1 Photos and derivatives

- **Originals:** move `img/case-studies/Photos-1-001(1)/` (note the parentheses in the path — quote it in every command) to `img/case-studies/longmont_rose_garden_job/`, matching the `loveland_aspen_job/` convention for unshipped originals. Add that path to `IMG_STAGING` in `build.py` (~line 34). Leave it **untracked** in git: 130 MB of phone files must never enter history.
- **Derivatives:** `img/case-studies/longmont-drip-and-bed-rebuild/` (hyphenated, matches `loveland-aspen-removal/`), **8 images × 4 sizes = 32 webp** at 1200×900, 800, 400, 250.
- **Orientation:** `-auto-orient` on every conversion (seven frames are EXIF-rotated).

Proposed set (hero + 7 gallery frames), in page order:

| Source | Derivative stem | Caption (visible facts only) |
|---|---|---|
| `152206` | `finished-bed-along-the-house` | **Hero.** "The house-side bed after: the customer's own wall block, laid as a curve, fresh mulch, water at the roots" |
| `105239` | `old-beds-stripped` | "Day one: the old rose beds stripped back to soil along the fence" |
| `121727` | `block-edge-laid-in-a-curve` | "Their old wall block, laid dry in a curve along the new bed line" |
| `155812` | `planters-moved-into-place` | "The customer's planters, moved into the new bed along the fence" |
| `134149` | `drip-tee-at-the-planter` | "A tee in the line, feeding drip to each planter" |
| `144636` | `emitters-in-the-bed` | "Stake emitters set in bare soil, ready for planting" |
| `152250` | `bed-edge-past-the-condensers` | "The edge carried past the condensers and the deck box" |
| `152555` | `finished-yard-at-the-fence` | "The fence bed and the one rose they kept, at the end of the second day" |

- Alt text describes the same visible thing. The reused-block claim is House's fact (§9.2) and belongs in the captions and body — do not try to prove it frame by frame.
- If `152206` is cropped for hero duty, check the left edge — the frame includes a fence and patio; no face or address in it.

### 6.2 Case study page

Copy `case-studies/loveland-aspen-removal.html` for anatomy: `.case-hero` → `.case-meta-grid` → `.story-layout` (3 `.story-section`s) → `.story-sidebar` → `.photo-grid-section` → `.case-study-cta`, plus the lightbox script and JSON-LD Article.

- **Title (≤60):** `Reclaimed Stone Edging, Longmont | Waxwing` (44)
- **Description (≤160):** `Every block of the new edge came off the customer's own old wall. Old rose beds out, drip run to the new beds — two snow-split days in Longmont.` (147 chars)
- **Eyebrow:** `Beds, edging & irrigation · Longmont, Colorado`
- **H1:** "Their Old Wall, Re-laid as the New Edge" — the reclaimed stone is the headline House asked for. Plainer alternative if that reads too clever: "The Rose Beds Came Out, the Wall Went Back In". One H1, no orphaned city token.
- **Meta grid:** Location `Longmont, CO` · Scope `Beds, edging & drip` · Timeline `Nov 18 & 23, 2026` · Crew `Two people, two days`
- **Story — The Problem:** the customer wanted a clean start for next season. The rose beds along the fence had reached the end of their run, the bed line was soft, and the beds were dry — water had to be brought to them properly before anything new went in. Name the exception: one rose was worth keeping, and it stayed. Add that this is part of a longer yard plan, with irrigation upgrades continuing.
- **Story — The Work:** two visits. **Day one** stripped the beds (working around the one rose), set the customer's own retaining-wall block as a curved dry-laid edge — **every block from their old wall, nothing bought** — and moved their three planters into the new line along the fence. Then **snow** — the job sat for five days. **Day two** was water: repaired, rerouted and extended the drip, rerouted sprinkler heads, set emitters, and finished the beds with mulch. Say the crew was two people and it took two full days.
- **Story — The Result:** one continuous edge around the back yard instead of a series of ragged ones; beds clear and mulched; water at the root zone where next year's plants will go; and not a single block bought, because the customer's old wall became the new edge. Close on the clean slate and the reclaimed stone, not on "beautiful roses".
- **Sidebar CTA:** free on-site estimate → `contact.html`; copy shaped like "Beds that need rebuilding before spring?"
- **JSON-LD:** Article, matching the fence page, image = hero, url = the new page, no `areaServed` beyond Longmont already in the page.
- **Cross-links:** link once to `front-bed-gravel-edging` (the other stone-edged bed job) in the Result section; do not link the fence or tree studies — different property, no story connection.

### 6.3 `/work` card

- **Card #14**, inserted **first** in `.case-studies-wrap` (newest first).
- `data-category="planting"`; add a `planting` chip to `.case-filters` after `tree` (it will have one card, exactly like `tree` did).
- `.case-header-tag`: `Case Study #14 · Beds, Edging & Drip`
- `h3`: same as the page H1.
- Specs: `Location: Longmont, CO` / `Scope: Beds + Edging + Drip` / `Timeline: Two Days, Two Visits`
- Three `.story-step` blocks (Problem / Design & Execution / Result) — compressed from §6.2, keeping the snow, the one kept rose and the all-reused block.
- `.case-report-link` → `case-studies/longmont-drip-and-bed-rebuild.html`.
- 4–5 thumbs wired to the new `casePhoto` id (check how cs13 was wired and match it).
- `PROJECT_COUNT` is derived — **never type the number**; `/work` should read "14 projects" and the card tag `#14`.

### 6.4 Related-project pairing

`build.py` `CASE_TOPICS` (line ~159) has no token in `longmont-drip-and-bed-rebuild`, so the page would pair alphabetically with three unrelated siblings. Add:

```python
"planting": ("bed", "garden", "planting", "rose", "mulch", "drip"),
```

Consequence to accept deliberately: `front-bed-gravel-edging.html` already carries `bed`/`edging`, so it **gains this page in its related set** — desirable, but it is a change to an existing page's footer cards and must be eyeballed in the build.

### 6.5 Sitemap and README

- `sitemap.xml`: add the loc, 39 → **40** entries.
- `case-studies/README.md`: "Thirteen finished-project pages" → **Fourteen**, add the new filename, and note the `planting` topic.

### 6.6 Build and verify

```
python3 build.py            # expect 42 pages, /work reads 14 projects
python3 check_links.py
```

Then: new page 200 at `/case-studies/longmont-drip-and-bed-rebuild`, `/work` card links to it, `planting` chip filters to exactly one card, 32 webp files exist, `find dist -name "*rose_garden_job*"` is empty, and no forbidden word (§7) appears on the page. Rendered check at 1440 and 390 (hero, gallery, card) — the tree page shipped three defects that only appeared rendered.

---

## 7. Copy rules

| Do not write | Why |
|---|---|
| "we built the planters" / "custom-built planters" | They are the **customer's**, moved into place. This is the single easiest lie to tell from these photos |
| "we designed the layout" / "our design" | The layout came out of the customer's longer plan; Waxwing executed it |
| "saved the roses" / "rescued" / "replanted" | Roses were removed with the beds. One was kept by the customer; that is not a rescue by Waxwing |
| "we removed every rose" / "cleared the whole bed" | One rose stayed, by the customer's choice, in the frames `152151`, `152250`, `152555` — see §9.1 |
| "installed a new irrigation system" | Repair, reroute and extension of what was there, plus new drip |
| "backflow certified" / "licensed irrigator" / plumbing claims | Out of scope by House's own instruction; say those go to a specialist |
| "rotted beds" / "failed timbers" / "diseased roses" | The reason was a clean slate, not decay. House's words, not a diagnosis |
| Prices, per-bed rates, "starting at" | Site convention: no numbers |
| "zero cost" / "no materials" | The **block** was free — it was already on site. Mulch, fittings, emitters and the rest were not |

**Do write:** every block of the new edge reused from the customer's own old wall; two visits split by snow; two people, two full days; drip repaired, rerouted and extended; sprinkler heads rerouted; planters moved, not built; beds left ready for next season; the honest irrigation boundary.

---

## 8. SEO notes

- **DataForSEO was out of credit (HTTP 402) on 2026-12-05** — no volumes, no KD. Do not invent numbers. What is observable for free: the head terms are `landscaping longmont`, `sprinkler repair longmont`, `landscape design longmont`, and the site already owns pages for all three. This page is not a keyword play; it is proof for the service pages.
- Title ≤60, description ≤160 (§6.2), one H1, canonical to the extensionless URL (the build rewrites it; the live site 308s `.html` → extensionless, as every page does).
- Internal links into this page: the `/work` card (top), the sitemap, plus one contextual link from `front-bed-gravel-edging` if it reads naturally. That is thin — worth adding a link from `sprinkler-repair-longmont.html` and `landscape-design-longmont.html` under their existing project sections if those sections exist; check before assuming.
- Search Console indexing request is a House-only click after deploy.

---

## 9. Edge cases and open questions

1. **Resolved 2026-12-05 — the shrub is a rose the customer kept.** The beds were torn out around it. The page can say so plainly ("one rose was worth keeping, so it stayed"), which is warmer than a blanket clear-out and costs nothing. Still never write "every rose went".
2. **Resolved 2026-12-05 — all of the block was reused; nothing was bought.** The tan-versus-pale difference between the day-one piles and the finished edge is light and angle, not material. House made the reclaimed stone the headline (§4.4), so the page can state the claim flatly: every block came off their old wall.
3. **The 16:9 PNG** duplicates `105239`. If it is already used in marketing (flyer, social), say so and skip it on the page to avoid a duplicate asset.
4. **Two days apart, one page.** Dates are in the meta grid; a reader who does the arithmetic sees five days. Naming the snow resolves it — do not leave the gap unexplained.
5. **A/C condensers and bins in the hero-adjacent frames.** They are part of the property and cannot be cropped out of the wide shots. Captions name them honestly rather than pretending the yard is a showpiece.
6. **The stray white bag and drip offcut** on the lawn in `152250` — if that frame is used, crop the bottom edge or accept it; do not caption the finished yard as tidy while a bag sits in shot.
7. **`planting` chip with one card** leaves a filter that shows a single result. That is already true of `tree`; acceptable, but check the empty state does not appear.
8. **`CASE_TOPICS` change touches an existing page's related links** (§6.4).
9. **Pre-existing defect found while reading `services.html`:** the services grid shows **9** cards but the `ItemList` JSON-LD lists only **8** (tree work is missing). Not part of this job — flag to House, fix separately if wanted.

---

## 10. Out of scope

- Any service card, home-page card, or anchor block (§4).
- A "rose care" or "garden maintenance" pitch.
- Irrigation / backflow / plumbing claims of any kind.
- Keyword or rank tracking for bed/irrigation terms (needs DataForSEO credit).
- Fixing the `ItemList` JSON-LD (9.9) or the case-study inline `<style>` dead weight.
- Commit, push, or deploy. House asked for a spec.

---

## 11. Verification checklist (for whoever builds it)

- [ ] `python3 build.py` → 42 pages; `/work` reads "14 projects"; card tag `#14`
- [ ] `python3 check_links.py` clean
- [ ] New page 200; `/work` card → new page; `planting` chip filters to it
- [ ] 32 webp derivatives, all correctly oriented (check the seven EXIF-rotated sources)
- [ ] `find dist -name "*rose_garden_job*"` empty; originals untracked
- [ ] No forbidden claim: `rg -in "built the planters|rescued|replanted|backflow|licensed irrigator|installed a new irrigation|rotted|diseased|every rose|zero cost|no materials" case-studies/longmont-drip-and-bed-rebuild.html work.html` — and the opposite: `rg -in "old wall|reused|reclaimed"` finds the claim that should be there
- [ ] Sitemap 40 locs; README says fourteen
- [ ] Related-link change on `front-bed-gravel-edging` renders sensibly
- [ ] Rendered at 1440 and 390: hero, gallery, `/work` card, chip
