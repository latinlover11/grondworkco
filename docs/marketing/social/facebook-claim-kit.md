# Facebook Page — claim kit

**Date:** 2026-12-06
**Status:** ready for House to click. Companion to `docs/social-handles-spec.md` (§5 step 2, §6, §7).
**Rule:** House clicks; the agent verifies live from outside afterwards. No credential goes in chat or a vault.

## 0. Availability re-check (done 2026-12-06)

- Logged-out HTTP is inconclusive: `facebook.com/waxwinglandscaping` and a bogus control both return the
  same "Facebook" wall, while `facebook.com/nasa` returns its real title — so the wall cannot mean "free".
- Web search finds **no public "Waxwing Landscaping" Page** in Longmont. This agrees with the
  2026-11-21 check ("no public Page").
- Conclusion: availability can only be settled at creation time, signed in. Try `waxwinglandscaping`
  first; if refused, try `waxwinglandscapingco`; record whichever is granted.

## 1. Before you click

- Use the browser and Facebook session you normally use. **No VPN, no incognito** — both trigger Meta
  identity checkpoints.
- You already have a personal Facebook account. **There is no signup, no code and no phone step.**
  The Page is created from that account.
- The personal profile keeps your own name. "Waxwing Landscaping" goes on the **Page only**.
- If `hello@waxwinglandscaping.com` forwarding is not live and tested yet, use `cmoneyq11@gmail.com` as
  the Page's contact email. Do not publish an address that cannot receive mail.

## 2. Click-path

1. `business.facebook.com` → create the business portfolio, name it **`Waxwing Landscaping`**.
2. Accounts → Pages → Add → **Create a new Page**.
3. Fill the values in §3. Set **service-area mode** — **no street address, no map pin**.
4. Set the username to `waxwinglandscaping` (fallback `waxwinglandscapingco`). If the username field is
   not offered during creation, set it right after in Page settings → Username.
5. Add 3–5 real photos from §5.
6. Upload `avatar-320.png` as the profile picture and `fb-cover-851x315.jpg` as the cover — see
   `docs/marketing/social/README.md` for current Meta sizes (Meta's official 2026 guidance is 320×320
   and 851×315, not the spec's older 1080 / 1640×624 assumption; both sets of files exist).
7. Later: connect the Instagram account to the Page in Business Suite (step 3 of the spec).

## 3. Exact values

| Field | Value |
|---|---|
| Page name | `Waxwing Landscaping` |
| Username | `facebook.com/waxwinglandscaping` (fallback `.../waxwinglandscapingco`) |
| Category | Landscaper (record the closest option Meta actually offers) |
| Phone | `(720) 893-0394` |
| Website | `https://waxwinglandscaping.com/?src=facebook` |
| Email | `hello@waxwinglandscaping.com` only once forwarding is tested; otherwise `cmoneyq11@gmail.com` |
| Hours | Mon–Fri 08:00–16:00 |
| Address | none — service-area business |
| Service area | Longmont, Boulder, Lafayette, Erie, Louisville, Gunbarrel (Loveland is an open question — §11.1; excluded by default) |

## 4. Paste-ready copy

All paste-ready fields — name, username, short description, About, Our Story, Instagram bio and the
first post — now live in **`profile-copy.md`**, with measured character counts. Kept here for reference:

**Short description (255 limit):**

> One crew for the whole property. Fencing, hardscaping, lawn care, drainage and sprinkler repair in
> Longmont and Boulder County. Free on-site estimates — (720) 893-0394.

**About (longer, optional):** reuse the site's positioning paragraph — one accountable crew across
hardscape, fence, lawn, drainage and irrigation; work specified for Front Range clay, freeze-thaw and
wind. The **owner** has 10+ years in the trade; the **company** does not.

## 5. Photo picks (real jobs, 800w webp)

- `img/case-studies/lafayette-cedar-fence/5-completed-front-cedar-fence-800.webp` — fence
- `img/case-studies/fort-collins-retaining-wall-patio/6-completed-curved-retaining-wall-800.webp` — hardscape
- `img/case-studies/cleanup-after-overview-800.webp` — cleanup
- `img/case-studies/lafayette-downspout-drainage/3-two-grade-river-rock-channel-800.webp` — drainage
- `img/case-studies/longmont-drip-and-bed-rebuild/finished-bed-along-the-house-800.webp` — irrigation

**Do not use:** `cedar-run-finished`, `picket-gate-in-run`, `fire-pit-patio` (crossed out by House),
any stock photo, or any image showing the employer company's truck/signage/jobs.

## 6. Never on the profile

"licensed", "insured", "LLC", "bonded", "certified", "award-winning", "family-owned", "top-rated",
review counts, prices, guarantees, company years in business. No street address. Keep the three strings
exact: `Waxwing Landscaping` · `(720) 893-0394` · `https://waxwinglandscaping.com`.

## 7. After claiming — send the agent

- The live Page URL (the username that was actually granted).
- A go-ahead to verify every field from outside and then do the footer + `sameAs` build change.
- Save both logins to Vaultwarden and enable 2FA on the personal account to your mobile; the agent is
  not given either credential.
