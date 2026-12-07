# Social handles — spec

**Status:** proposed, waiting on House sign-off. Nothing here is built or claimed yet.
**Date:** 2026-12-05
**Owner:** House clicks the account forms; the agent produces the asset/copy kit, verifies the live
profiles, and makes the one site change.
**Scope in one line:** get **Facebook Page + Instagram + TikTok** live under one consistent identity,
with one shoot per week adapted into three native posts. Directories that need an LLC stay out.
**Amendment 2 (2026-12-06) below supersedes the Instagram deferral.**

> **Amendment — 2026-12-06 (House):** **Instagram is deferred.** Only the Facebook Page is in scope.
> Everywhere this spec mentions Instagram — §1.2, §1.4, §3, §4 `ig-post-*`, §5 steps 3–4, §6 IG fields,
> §8 footer/`sameAs`, §9 checkboxes — read those items as **parked, not pending**. Reason: no posting
> plan is active (the December caption pack stays unposted), the ownership of the existing IG account
> is unresolved, and the short handle can be re-checked later with `@waxwinglandscaping` as fallback.
> Reopen only when there are real photos picked and captions ready to post. The Facebook run is
> unchanged, including the 24-hour wait for a freed business-portfolio slot.

> **Amendment 2 — 2026-12-06 (House; supersedes the deferral above):** House can post **3 times a week
> total** and is willing to learn short vertical video. Scope is now **Facebook Page + Instagram +
> TikTok**, run in conjunction: **one shoot per week → three native adaptations**, one post per channel.
> This reopens every Instagram item parked above and adds TikTok, which §1.2 had excluded. TikTok
> `@waxwing` is taken, so claim `@waxwinglandscaping`. Blockers before any post: Facebook Page exists
> (24-hour portfolio wait), existing IG account's ownership resolved, TikTok business account created,
> and each handle verified at creation. Nextdoor, Yelp, Bing Places, Apple Business Connect and GBP stay
> gated on LLC + insurance. §8 becomes three footer links and three `sameAs` URLs. Attribution uses
> `?src=facebook|instagram|tiktok` — already supported by `site.js` with no new code.

---

## 1. Decisions from the interview (2026-12-05)

| # | Question | Decision | Why it matters |
|---|---|---|---|
| 1 | What counts as a handle | **Instagram + Facebook Page now.** Nextdoor, Yelp, Bing Places, Apple Business Connect deferred. | All four want a business document, an address, or a licence. They gate on the LLC, not on effort. |
| 2 | TikTok / X / YouTube / Pinterest | **Not claimed.** | House's call: no dead profiles. Accepted risk — see §10.1. |
| 3 | Who clicks | **House creates each account; agent supplies the kit and verifies live.** | Signups need a phone code and 2FA. Agent never handles credentials. |
| 4 | Handle rule | **Shortest free handle.** Instagram gets **`@waxwing`** (free as of 2026-11-21). Fallback if taken: **`@waxwinglandscaping`**. | Short, sayable, and the username change later only costs a broken link, not the account. |
| 5 | Account identity | **`hello@waxwinglandscaping.com`**, created today as free **Cloudflare Email Routing** forwarding into the Gmail. Real mailbox when the LLC happens. | Accounts need an address that can receive codes. Forwarding does that at zero cost — and it needs **no new Gmail and no new phone number**: `hello@` is an alias that lands in the existing Gmail, not a Google account of its own. |
| 6 | Phone for verification codes | **The House's own mobile — the phone already in a pocket. No second line, no new number, no purchase.** The published number stays **(720) 893-0394**. | `(720) 893-0394` is Google Voice — VoIP, which Meta blocks at signup. A carrier number is needed only as the thing that receives a six-digit code; it is not printed anywhere on the profile. See §10.2. |
| 7 | Bio lead | **Positioning line + phone only.** | Matches the site's positioning; no numbers, no claims to defend. |
| 8 | Avatar | **Logo mark on the brand orange `#C87955`.** | Already the site's own mark; readable in a small circle. |
| 9 | Facebook category / hours | **Landscaper**, hours **Mon–Fri 08:00–16:00**. | Real hours, no shop. Re-check the hours at spring. |
| 10 | Logins and 2FA | **House's password manager (Vaultwarden, already running).** Agent never holds a credential. | Standing House rule: no credentials in either Obsidian vault, none in chat. |
| 11 | After the profiles exist | **Footer links + `sameAs` in one build change.** | Ties the profiles and the site together once, with one deploy. |
| 12 | Email on the site | **Unchanged for now.** Profiles show `hello@`; the site keeps the Gmail. | `hello@` can receive but cannot send yet (§3). Don't publish an address that can't reply. |

### Accepted trade-off worth naming out loud

Instagram becomes **`@waxwing`** while the site is **waxwinglandscaping.com**. That is the cost of
"shortest free": the handle is shorter to say, but it does not match the domain, the truck or a future
Google Business Profile. The bio's website link carries the match instead. Reversible later — changing
an Instagram username keeps the account and breaks existing links and any printed QR.

---

## 2. What already exists (don't re-derive)

**Handle availability, logged-out browser, 2026-11-21** (`docs/BRAND_AND_LAUNCH.md` §2c):

| Platform | `@waxwing` | `@waxwinglandscaping` | Who holds the bare handle |
|---|---|---|---|
| Instagram | **free** | free | — |
| Facebook | no public Page | no public Page | username may still be held by a person (logged-out view can't tell) |
| TikTok | taken | free | "🌼", 0 followers, no posts |
| YouTube | taken | free | a birding channel |
| X | taken | free | dormant, joined Apr 2025 |
| Pinterest | taken | free | personal account |

Nothing was reserved. **This table is two weeks old — re-check on claim day (§5, step 0).**

**NAP and identity facts:**
- Name string: **Waxwing Landscaping** (no LLC — the filing is targeted Jan–Feb 2027).
- Phone: **(720) 893-0394** — Google Voice, published sitewide in 40 files.
- Website: **https://waxwinglandscaping.com** (apex is canonical; `www` 301s to it).
- Email: `cmoneyq11@gmail.com` on the site today (privacy, accessibility, footer mailto).
- Service area in project context: Longmont, Boulder, Lafayette, Erie, Louisville, Gunbarrel, plus
  individual projects in Fort Collins and Lakewood. **The footer says "Longmont, Loveland & Boulder
  County"** — see §11.1, it needs reconciling before it goes on a profile.

**Assets that exist:**
- `img/logo.png` — 512×512 RGBA, 67 KB.
- `img/logo-mark.svg` — viewBox `0 0 64 64`; fills `#C87955` (orange field), `#FFF9F0` (bird), `#3B2A22` (eye).
- `img/favicon.svg`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, `og-image.jpg`.
- Case-study photography in `img/case-studies/*` as 1200w and 800w webp — real jobs, no stock.

**Copy that is already written:**
- `docs/marketing/social-post-series.md` — 8-week rotation, rules: one real photo, plain sentence,
  phone, no hashtags on Nextdoor, 2–3 local hashtags on Facebook, post Tue–Thu 8–10am.
- `docs/marketing/fall-december-caption-pack.md` — four ready December captions (gutter-led), written
  for Nextdoor + Facebook.
- `docs/marketing/brand-copy.md` §7 — the footer line, the `hello@` suggestion, and "claim the handles
  in one sitting" (superseded on scope by §1.2).

**Code hooks for the site change:**
- `build.py` `FOOTER` constant (~line 76) is single-sourced and injected into every page.
- `LocalBusiness` JSON-LD lives in `index.html` (~line 24), `contact.html` (~line 26), `work.html`
  (~line 558); service pages carry `Service` + `provider` nodes.
- Attribution already works: `?src=` / `utm_*` is read in `site.js` (~line 28) and written to the
  Formspree hidden `source` field, so profile links can be tagged with no new code.

---

## 3. In scope / out of scope

**In scope** (Instagram items in this list are deferred — see 2026-12-06 amendment above)
1. `hello@waxwinglandscaping.com` forwarding, live and tested.
2. Avatar + Facebook cover assets derived from the existing logo.
3. Paste-ready copy: IG bio, FB intro, FB about, first-post captions, category/hours/contact values.
4. The two profiles, created by the House, verified by the agent.
5. One build change: footer social links + `sameAs`, deployed and verified live.
6. A record of the profile URLs in the vault (§9).

**Out of scope (explicitly)**
- Posting anything. The December caption pack stays unposted (§11.4).
- Nextdoor, Yelp, Bing Places, Apple Business Connect — **gated on LLC + insurance**.
- TikTok, X, YouTube, Pinterest — not claimed.
- A real mailbox until the LLC; no change to the Gmail on the site.
- Any Google Business Profile work; that stays behind the same gate.
- Paid promotion, Meta ads, boosting.

---

## 4. Asset pack to produce

Output to `docs/marketing/social/` (not shipped by the build).

| Asset | Spec | Derivation |
|---|---|---|
| `avatar-1080.png` | 1080×1080, mark centred with ~12% padding, `#C87955` field | `img/logo.png` at 2×, or re-render `logo-mark.svg` at 1080 |
| `avatar-400.png` | 400×400 | downscale of the above |
| `fb-cover-1640x624.png` | 1640×624; keep the mark and any text inside the centre ~640×360 that survives mobile cropping | mark on `#C87955`, optional real job photo band on the right |
| `ig-post-1..4.jpg` | 4:5 or 1:1, straight from originals | `docs/marketing/fall-december-caption-pack.md` amounts |

Rules: no text inside the avatar (illegible at 32px), no stock imagery, no logo on a photo background
that fights the mark. **Verify current Meta dimensions at claim time** — both crop rules change; the
numbers above are the working assumption, not a guarantee.

---

## 5. The claim run — ordered

**Step 0 — re-check (agent, 2 min).** In a logged-out browser: `instagram.com/waxwing`, and whether a
Page/username exists at `facebook.com/waxwinglandscaping`. If `@waxwing` is gone on Instagram, the
fallback is `@waxwinglandscaping`; record what was found either way.

**Step 1 — email forwarding (House, ~10 min).**
Cloudflare → waxwing zone → Email → Email Routing → add destination (`cmoneyq11@gmail.com`) → verify by
link → create custom address `hello@` → routing to that destination. Cloudflare writes its own MX/SPF.
Send one test message from an outside address and confirm it lands in the Gmail.
*Check first:* the zone currently has no MX records (mail was never on this domain), so nothing is
being displaced.

**Step 2 — Facebook Page first (House, ~20 min), created inside Meta Business Suite.** It anchors
Instagram, and the two then share an inbox. Values in §6.

Route: business.facebook.com (signed in as the House's existing personal account) → create the business
portfolio, **named `Waxwing Landscaping`** → Accounts → Pages → Add → **Create a new Page**. The portfolio
name is the business, unlike the personal profile; creating the Page here means the Instagram account
and any future ad account attach to the same portfolio instead of being rearranged later.

Do not add a street address; use service-area mode so no map pin appears.

- **No Meta Account signup.** House already has a personal Facebook account (confirmed 2026-12-05), so
  there is **no form, no code, no phone step** for this part. Go to facebook.com/pages/create (or the
  Pages menu) and create the Page from that account. Everything the signup form would have asked for is
  irrelevant here.
- **The personal account stays personal.** It keeps the House's own name and details; "Waxwing
  Landscaping" goes on the Page only. A business name on a personal profile trips Meta's name policy
  and makes Page ownership look wrong.
- **The Page's contact email is the Gmail for now.** Verified 2026-12-05: the zone has **no MX
  records**, so `hello@` bounces. Once §5 step 1 is live and a test message arrives, add `hello@` to the
  **Page's** contact info (and to the personal account's Contact info if it should be the login email);
  do not put an unverified address on the profile.
- **No phone number is needed for the Page.** Meta may ask later at its own checkpoint, which is the
  only place the mobile is used (§10.2).
- Use the browser and session the House normally signs in with. A VPN or a fresh-incognito login is what
  triggers identity checkpoints on Pages and accounts alike.
- **If an Instagram account already exists, do not create a second one** — convert it (step 3) or, if it
  is someone's unrelated personal account, leave it alone and make a new professional one.

**Step 3 — Instagram (House, ~10 min).**

- **Check first whether one exists** (House answered "not sure", 2026-12-05). Open instagram.com while
  signed in as the same profile, or look at Business Suite → Accounts → Instagram accounts. Three cases:
  - **An account exists that the House uses** → convert it to a professional account and set the username
    to `@waxwing` (§1.4 rules); keep its history.
  - **An unused account exists** → convert that one; it is cheaper than starting clean.
  - **None** → create it from the Facebook account, then convert to professional.
- Attach it to the Page when asked (Business Suite → Accounts → Instagram → Connect account).
- Username `@waxwing`, name "Waxwing Landscaping", category closest to *Landscaper* (record whichever
  Meta offers), bio and link from §6, contact phone, avatar.

**Step 4 — link the two (House, 2 min).** Meta Business Suite → connect the Page and the Instagram
account so DMs and insights sit in one place.

**Step 5 — hand over (House → agent).** Send both profile URLs. The agent verifies each field against
§6 and §7 from outside, then does the site change (§8).

**Step 6 — logins (House, no agent involvement).** Save both to Vaultwarden; enable 2FA on the Facebook
account to the House's mobile; add a recovery email. Agent is not given either credential.

---

## 6. Exact field values (paste-ready)

| Field | Value |
|---|---|
| Display name | `Waxwing Landscaping` |
| Phone | `(720) 893-0394` |
| Website | `https://waxwinglandscaping.com/?src=facebook` (Page) · `https://waxwinglandscaping.com/?src=instagram` (IG) |
| Email | `hello@waxwinglandscaping.com` |
| Hours | Mon–Fri, 08:00–16:00 |
| Address | none — service-area business, no pin |
| Service area | Longmont; add Boulder, Lafayette, Erie, Louisville, Gunbarrel (§11.1) |
| FB category | Landscaper |
| IG username | `@waxwing` (fallback `@waxwinglandscaping`) |
| FB username | `facebook.com/waxwinglandscaping` (fallback `facebook.com/waxwinglandscapingco`) |

**Instagram bio — 73 characters, limit 150:**

> One crew for the whole property. Free on-site estimates — (720) 893-0394.

**Facebook intro (short description, limit 255):**

> One crew for the whole property. Fencing, hardscaping, lawn care, drainage and sprinkler repair in
> Longmont and Boulder County. Free on-site estimates — (720) 893-0394.

**Facebook "About" (longer, optional):** reuse the site's positioning paragraph — one accountable crew
across hardscape, fence, lawn, drainage and irrigation, work specified for Front Range clay, freeze-thaw
and wind. Owner has 10+ years in the trade; **the company does not** (§7).

**Instagram first post (optional, when there's a reason):** strongest before/after from the case
studies, caption from `docs/marketing/social-post-series.md` Week 1, hashtags `#LongmontCO`
`#BoulderCounty` only on Facebook.

---

## 7. Guardrails — claims, NAP, voice

Every field, caption and reply:

- **Never:** "licensed", "insured", "LLC", "bonded", "certified", "award-winning", "family-owned",
  "top-rated", review counts, prices, guarantees, company years in business.
- **Experience is the owner's, not the company's.** If used at all: "10+ years in the trade" — never
  "10+ years serving Longmont".
- **Never name or show the employer company** the House currently works through. No photos of their
  truck, signage, or their jobs' identifiable details.
- **No street address anywhere.** Service area only.
- **One string for each:** `Waxwing Landscaping` · `(720) 893-0394` · `https://waxwinglandscaping.com`.
- **No stock photos, ever.** Real jobs only, which is the one thing a new business has.
- Voice: plain, concrete, unexcited — material, condition, outcome. No "premier", "passionate",
  "transform your outdoor living space", "solutions".

---

## 8. The site change (one commit, after the profiles exist)

1. `build.py` `FOOTER` → add **three** links (Facebook, Instagram, TikTok) with inline SVG icons (the
   build takes no dependencies and ships no icon font), `rel="noopener"`, `aria-label` per platform, in
   the footer links block. Amendment 2 (2026-12-06) reopened Instagram and added TikTok.
2. `sameAs` → add all **three** profile URLs to the `LocalBusiness` blocks in `index.html`,
   `contact.html` and `work.html`. Leave the `Service` provider nodes alone; `sameAs` belongs on the
   business.
3. **Do not** change `cmoneyq11@gmail.com` anywhere.
4. Rebuild (`python3 build.py`), `python3 check_links.py`, `python3 docs/deploy-pages.py --apply`,
   then `--check`. Verify the footer links on `/`, a service page and a case study, live.

No tracking code is added: `?src=` already lands in the Formspree `source` field and in GA4's
`page_location`.

---

## 9. Definition of done

- [ ] `hello@waxwinglandscaping.com` receives a test message in the Gmail.
- [ ] Instagram profile public at `instagram.com/waxwing` (or the recorded fallback), avatar correct,
      bio 73 chars, phone and link present. **Reopened by Amendment 2, 2026-12-06.**
- [ ] TikTok business account live at `tiktok.com/@waxwinglandscaping` (`@waxwing` is taken), avatar
      correct, link in bio `?src=tiktok`, phone present. **Added by Amendment 2, 2026-12-06.**
- [ ] Facebook Page live, category Landscaper, hours Mon–Fri 08:00–16:00, no street address and no map
      pin, service area set, 3–5 real photos, cover and avatar correct.
- [ ] Facebook Page and Instagram linked in Meta Business Suite (TikTok stays a separate account).
- [ ] No claim in §7 appears on any profile — read each once, top to bottom.
- [ ] Footer links and `sameAs` live on waxwinglandscaping.com and passing `--check`.
- [ ] All three URLs recorded in `~/Documents/Obsidian/Projects/Waxwing TODO.md` and in the day's agent log.
- [ ] Vaultwarden holds all three logins; nothing in either vault or in chat.

---

## 10. Risks and gotchas

1. **A free handle can be gone by claim day.** Mitigation: step 0 re-check, then the fallback ladder
   (`@waxwing` → `@waxwinglandscaping`). Because only two platforms are in scope, skipping the dormant
   four leaves TikTok/X/YouTube/Pinterest open for someone else to take — accepted, revisit if the name
   ever matters there.
2. **Meta blocks VoIP numbers at signup**, and the business line is Google Voice. Mitigation: verify
   with the House's mobile — **no extra number has to be bought or found.** The carrier number is only
   where the six-digit code lands; it is not the profile's phone field, which stays `(720) 893-0394`.
   Consequence to accept knowingly: that personal number is attached to the accounts and receives
   recovery codes. If that is not acceptable, the fallback order is:
   **(a)** sign up with `hello@` by email where the platform allows it — Facebook accepts an email-only
   signup, and an Instagram professional account created from an existing Facebook Page often skips its
   own phone step;
   **(b)** try the Google Voice line last and expect a silent refusal;
   **(c)** defer both accounts to the LLC window, when a real business line exists anyway (§11.6).
   Nothing in this spec requires buying a number, and deferring costs only the posting head start.
3. **Facebook usernames.** A logged-out visit can't distinguish an unclaimed username from a private
   profile's. If `waxwinglandscaping` is refused at creation, use the fallback and record it.
4. **`hello@` cannot send yet.** Anyone who replies to a message sent to it will see the Gmail address
   unless the House adds a mailbox. This is why it is not going on the site yet (§1.12).
5. **Two place lists.** Project context says Longmont/Boulder/Lafayette/Erie/Louisville/Gunbarrel; the
   footer says "Longmont, Loveland & Boulder County". Pick one before it goes on a profile (§11.1).
6. **Hours seasonality.** Mon–Fri 08:00–16:00 is a working assumption for winter. Spring hours change,
   and a stale "closed" badge on a Saturday in May costs calls.
7. **Instagram handle ≠ domain.** Accepted in §1; the bio link carries the match.
8. **No address, no LLC, no insurance.** Nothing on either profile may imply otherwise, and neither
   profile can be used to claim a licence or insurance discount later.
9. **Deploy token.** `deploy-pages.py --apply` still falls back to the wrangler OAuth session; domain
   attach stays a dashboard job. Unrelated to this spec, but it is why `--apply` prints "skipped".
10. **Do not open a brand-new Gmail to get separation.** The existing Gmail already being tied to the
    House's phone is an advantage, not an obstacle: recovery codes reach it, and the number is one the
    House actually holds. **A fresh Google account is the one signup in this plan that reliably wants a
    new carrier number** — Google verifies new accounts by phone, refuses VoIP, and limits how many
    accounts one number may carry. `hello@` gives the business its own address without that step.
    Real separation (own mailbox, own owner account, own line) belongs in the LLC window (§11.6).
11. **One personal Meta account can hold both the Page and the business Instagram.** The Page lives
    under the House's own Facebook profile, and a second Instagram account attached to that profile is
    normal — no separate phone, no separate identity. What is *not* free is hiding that the Page is
    owned by a person; that is how Meta is built and it is not a defect in this plan.

---

## 11. Open questions for the House

1. **Loveland or not?** The footer lists Loveland; the project's service area does not. Which is true
   for the profiles — and should the footer change to match?
2. **Who answers DMs?** Profiles promise nothing today, which is fine. If a response-time line goes in
   the bio ("replies within a day"), it has to be true in July.
3. **Spring hours.** Confirm Mon–Fri 08:00–16:00 stands until spring, then revisit.
4. **When does the first post go up?** The December pack is written and dated Tue 9 / Thu 11 / Tue 16 /
   Thu 18. Creating the accounts without posting leaves two empty profiles live — acceptable for a week
   or two, not for two months.
5. **Dormant handles later?** If the name ever needs protecting on TikTok/X/YouTube/Pinterest, it is
   still ten minutes — but it is not in this job.
6. **Is the personal mobile acceptable as the recovery number?** If not, the run becomes email-first
   (§10.2a) or waits for the LLC — say which, and this spec changes rather than the plan quietly
   stalling.
7. **Business/personal separation now or at the LLC?** Email and phone both sit on the House's personal
   identity today. The cheap answer is "later" — a real mailbox, a real line and an owner account at the
   LLC window — and nothing in this job requires resolving it first.
8. **Does an Instagram account already exist?** The Facebook side is settled (account exists, Page
   next). If there is an existing IG under the same profile, step 3 is a conversion, not a signup — and
   the handle rule in §1.4 then applies to a rename rather than a fresh claim.

---

## 12. Evidence and sources

- `docs/BRAND_AND_LAUNCH.md` §2c — handle availability, 2026-11-21, logged out, with live controls.
- `docs/marketing/brand-copy.md` §7 — footer line, `hello@` suggestion, handle advice.
- `docs/marketing/social-post-series.md`, `docs/marketing/fall-december-caption-pack.md` — the copy rules
  and the December captions.
- `build.py` (`HEADER`/`FOOTER`, ~lines 32–100) — single-sourced chrome.
- `site.js` ~line 28, `contact.html` ~line 436 — `?src=` attribution.
- `Projects/Waxwing TODO.md`, `Projects/Waxwing Launch.md`, `Areas/Agent OS.md` — state, NAP, secrets rule.
- Meta's own signup behaviour on VoIP numbers: platform help pages plus 2026 industry write-ups agree
  that VoIP ranges are filtered at signup and that this is undocumented by Meta.
