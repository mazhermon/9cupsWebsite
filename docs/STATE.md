# 9cups · project state

**Authoritative context-restoration doc.** Read this first in a fresh session.
Last updated: 2026-12-18.

Supersedes `docs/progress/2026-05-07-state.md` (deleted; recoverable from git
history and the `backup/2026-09-30-pre-cleanup` branch).

## Status, 2026-12-18

**`content-pages` is merged into `main` and live.** The site now has nav,
`/about` (the artist's real bio, from `docs/epk/bio.md`), `/mixes` (first
entry: Mix 4, ONI, Hanoi Community Radio), `/originals` (still empty),
`/stems` (was `/mixer`, which 308-redirects) and the local-only `/todo`.

The `docs/SEO.md` pre-merge checklist is done: sitemap lists the five public
routes, every route has its own title, description and canonical, and the
entity graph now names Maz Hermon, Newtown, and the earlier singles.

Verified before pushing: typecheck clean, 85 unit tests, 122 e2e tests,
`next build` clean.

**Search status:** as of 2026-11-12 the site was not indexed anywhere.
Crawlers are not blocked (checked Googlebot, Bingbot, GPTBot, ClaudeBot,
PerplexityBot and OAI-SearchBot: all 200). The blocker is that Google has not
been told the site exists. Search Console and Bing Webmaster Tools are on the
artist's task list.

**`npm run lint` fails with 3 errors**, all in `hooks/useTrackPlayer.ts`
(two `react-hooks/set-state-in-effect`, one `prefer-const`). CI runs lint, so
**CI is red**. This pre-dates all recent work; the file is unchanged since
well before. It does **not** block deploying: Vercel builds from the repo and
`next build` passes. Fixing it means changing a hook's effect logic, so it
wants its own pass with the audio tested, not a drive-by.

### Launch

Target URL is **`9cups.mazhermon.com`**, a subdomain of an already-owned apex,
chosen over a dedicated domain to avoid a second registration fee. The
trade-off is written up in `docs/SEO.md`. `PRODUCTION_ORIGIN` in
`lib/site-url.ts` is the single source of truth; no environment variable is
needed for production.

Still outstanding, none of it code:

1. Point the subdomain at Vercel (CNAME `9cups` to `cname.vercel-dns.com`).
   Check first that the `mazhermon.com` apex project does not claim a
   wildcard that would collide.
2. Confirm whether a Vercel project is connected at all — still unverified.
3. Google Search Console: verify, submit `/sitemap.xml`, request indexing.
4. Put the URL in every profile bio. This is the highest-impact item
   available and the one the whole entity graph depends on.

### SEO

`docs/SEO.md` is the reference: what is implemented, the conventions, and a
per-route checklist of what `content-pages` needs before it merges. The short
version of that checklist is sitemap entries, per-page `title` /
`description`, and `alternates.canonical` on every route (without it, every
inner page canonicalises to the homepage).

### Known broken

Two things are wrong and **both pre-date the merge — they are equally broken on
`main`.** Neither was introduced by merging.

0. **`components/Nav/Nav.tsx:36`** also fails `react-hooks/set-state-in-effect`
   (arrived with `content-pages`). Same fix pattern as below.

1. **`npm run lint` fails with 3 errors**, all in `hooks/useTrackPlayer.ts`:
   two `react-hooks/set-state-in-effect` (lines 36 and 62) and one
   `prefer-const` (line 128). CI runs `npm run lint`, so CI is red. The file is
   byte-identical on the merge base, `main` and here, and `eslint.config.mjs`
   is identical too, so this is not a branch difference. Earlier entries in
   this doc called `main` "green"; that was true of typecheck, tests and build,
   but not of lint.

2. **The mobile `.landing-scrim` gradient is dead code.** `app/globals.css`
   defines `.landing-scrim` inside `@media (max-width: 720px)` (~line 1412) and
   then again as a plain rule (~line 1444). Equal specificity, and the plain
   rule comes later in the file, so it wins at every viewport and the media
   query never applies. The terrain-presence commit tuned that mobile gradient;
   the tuning has never had any effect. Confirmed in a browser at 390px: the
   computed `background-image` is the desktop two-axis gradient. The visible
   consequence is that the right-hand ends of the link rows, and their arrows,
   sit over bright wireframe on a phone. Fixing it means moving the plain rule
   above the media query, or raising the media query's specificity.

   Note `.terrain--landing { height: 78vh }` from the same commit **does**
   apply (measured 658px at 844px tall) — only the scrim rule is dead.

### What the project is waiting on (all from the artist)

1. A mastered full-length mp3 at `public/audio/9cupsCatchingAFeelingWeb_mix.mp3`
   — the current file is a 28-second loop summed from the stems
2. Embed URLs for `MIXES` and `ORIGINALS` in `lib/releases.ts`; both lists are
   empty and ship an empty state
3. A press-pack share link for `PRESS_PACK_URL` in `lib/site-config.ts`
4. A press/hero image and real biography copy for `/about`
5. A decision on what `mov/9cupsVid.MOV` is for — untracked, unused

### Branch topology

| Branch | State |
|---|---|
| `content-pages` | **Active work, and the furthest ahead.** Contains all of `main`. Pushed. |
| `main` | Behind `content-pages`. Has not had this branch merged back yet. |
| `backup/2026-09-30-pre-cleanup` | Snapshot before the 2026-09-30 cleanup. Keep. |
| `design-tweeks-sept`, `new-design-video-bg` | Merged, pushed. Safe to delete. |
| `cleanup-and-loader`, `hero-cta-responsive`, `terrain-presence`, `terrain-line-geometry` | Merged into main, never pushed. Safe to delete. |

## What this is

A brand site for DJ 9cups. Two surfaces:

| Route | What it is |
|---|---|
| `/` | Knockout video hero (the loop plays through giant "IX CUPS" type) above the landing: wordmark, play button, grouped links, stems doorway, bookings. Both sections share ONE audio transport. Side by side instead of stacked above 1600x800. |
| `/stems` | The four-stem player (was `/mixer`; renamed because "Mixer" read too close to "Mixes". `/mixer` permanently redirects). Editorial split: duotone'd portrait with the album cover blended over it on the left, wordmark + stem toggles + terrain + listen row on the right. |
| `/mixes` | DJ mixes. List of facade players driven by `MIXES` in `lib/releases.ts`. Empty until entries are added. |
| `/originals` | Original tracks, same component and shape, driven by `ORIGINALS`. |
| `/about` | Text-heavy. Hero image, drafted copy, press links, bookings mailto, optional press-pack download. |
| `/todo` | **Local only.** Checklist backed by `TODO.md`. 404s unless `NINECUPS_PRIVATE=1`, which lives in gitignored `.env.local` and so never reaches the deployed build. |
| `/review` | Dev-only route index. Carries the DevDock nav overlay. Not linked from the public site. |
| `/explore/*` | Unfinished ASCII-visualiser experiments. Kept deliberately, not linked. |

Register is **brand**, declared in `PRODUCT.md`. Design canon lives in
`DESIGN.md` and `.claude/skills/9cups-brand/`. When they conflict, the skill wins.

## Architecture

```
app/
  page.tsx              → <PlayerProvider>: <KnockoutHero cta={<HeroEnter/>}/> + <Landing variant="section"/>
  stems/page.tsx        → <EditorialHero videoName="haze" /> (was /mixer)
  mixes/ originals/ about/  content pages; /mixer 308-redirects to /stems
  todo/page.tsx         → local-only checklist, gated on NINECUPS_PRIVATE
  review/page.tsx       → route index + <DevDock />
  layout.tsx            → next/font: Bungee (display) + DM Sans (body)
  globals.css           → all CSS, token-led (~1400 lines)
  robots.ts / sitemap.ts → generated from SITE_URL

components/
  hero-video/              KnockoutHero, HazeHero, BackgroundVideo, fonts (Anton + Space Grotesk)
  Landing/PlayerProvider   owns useTrackPlayer, publishes it over context
  Landing/HeroEnter.tsx    hero CTA: starts audio, scrolls to the landing
  Landing/Landing.tsx      landing composition ('standalone' | 'section')
  Landing/LinkGroups.tsx   rule-separated link rows
  Terrain/Terrain.tsx      the WebGL wireframe ground (both routes)
  Wordmark/Wordmark.tsx    kick-driven ghost glitch
  ImageDemo/EditorialHero.tsx   the mixer composition
  StemToggles, TrackTitle, ListenOn, PlayControl, GrainOverlay, Duotone,
  HoverOverlay, InlineCover
  StructuredData/          JSON-LD entity graph (see docs/SEO.md)
  PreferredSource/         Google preferred-source opt-in link
  Nav/Nav.tsx              site nav, mounted once in the root layout
  ReleaseList/             /mixes and /originals, facade embeds
  Player/EmbedPlayer.tsx   the facade itself: our markup, iframe on click
  DevDock/                 dev nav, mounted only on /review
  Explore/                 ASCII experiments
  Hero/HeroPage.tsx        NOT rendered anywhere; kept only because
                           Terrain imports the VisualiserProps type from it

hooks/
  useAudioEngine.ts     4-stem buffer mixer (/stems)
  useTrackPlayer.ts     single streaming track (landing page)

lib/
  track-config.ts       RELEASE, stems, all outbound links, contact email
  site-url.ts           SITE_URL / SITE_DOMAIN — the one source of the origin
  audio-reactive.ts     bandEnergy, lerpToward, useReducedMotion
  transient-detect.ts   TransientDetector
  releases.ts           MIXES and ORIGINALS (both empty, awaiting URLs)
  site-config.ts        NAV_LINKS, PRESS_PACK_URL
  private-gate.ts       the NINECUPS_PRIVATE check
  todo-file.ts          TODO.md read/write
```

## The two audio hooks, and why there are two

Not an oversight. They have opposing requirements:

- **`useAudioEngine`** (mixer) needs four stems sample-locked to each other, so
  it uses `AudioBufferSourceNode`. That means downloading and decoding all
  4.4MB before the first sound.
- **`useTrackPlayer`** (landing) needs fast time-to-first-sound, so it uses a
  streaming `<audio>` element plus `createMediaElementSource`. Playback starts
  on a few buffered seconds.

Merging them would compromise both. Leave them separate.

Consequence: audio does **not** continue across `/` → `/stems` navigation. Each
page owns its own context. Making it continuous needs a shared provider and was
scoped out of the MVP.

## Terrain

Colour responds to audio as well as shape. The vertex shader passes a `vGlow`
varying to the fragment stage and the fragment mixes the base purple toward
Marigold. It is driven mostly by the high band, secondarily by vertex height,
and raised to a power — a linear mapping pushed the *entire* mesh to the accent
because a full mix carries high content almost constantly. The curve keeps the
body of the mesh in brand colour and lets only genuine peaks reach the accent.

Displacement amplitudes were raised ~1.3x on 2026-10-01. Past roughly 1.5x the
peaks break the horizon line and poke into the content above.

One `PlaneGeometry(180×90)` (~16k verts), vertex displacement only, trivial
fragment shader emitting a solid colour. `antialias: false`, `dpr = 1`, no
transparent overdraw.

Props worth knowing:

- `singleAnalyser` — drives all four displacement layers from one analyser
  instead of four per-stem ones. The landing page uses this.
- `planeScale` — the default plane is sized for the mixer's half-width column.
  A full-bleed host needs it wider or the plane's own edges show as diagonal
  seams. The landing passes `2.2`.
- `activeKeys`, `segments`, `dpr`, `className` — escape hatches for perf/layout.

## Private surfaces

`/todo` renders `TODO.md` as tickable checkboxes and writes the file back. It
exists only where `NINECUPS_PRIVATE=1` is set, which happens in `.env.local`
— gitignored, so Vercel never sees it. Absence is the default, meaning
forgetting to configure production is the *safe* outcome.

Both the page and the server action check the flag. Gating only the page would
leave the write reachable, since a server action is a POST endpoint.

Verified by moving `.env.local` aside and rebuilding: `/todo` returns 404, the
other routes are unaffected, and `TODO.md`'s checksum is unchanged after a
POST. That check can't live in the e2e suite — Playwright's server loads
`.env.local` like any local run — so the suite instead asserts `/todo` is
never linked from a public page, and unit tests cover the gate and the file
logic.

`toggleTodo` takes the expected item text as well as the line number and
refuses to write if they disagree, so hand-editing the file between render and
submit can't tick the wrong box. Every other line is left byte-identical,
which there is a test for: the file has to stay as usable in an editor as it
is through the page.

To enable locally: `echo 'NINECUPS_PRIVATE=1' >> .env.local`

## Navigation

`components/Nav/Nav.tsx`, mounted once in `app/layout.tsx`. Links come from
`NAV_LINKS` in `lib/site-config.ts`.

It has two jobs that pull against each other: stay legible over the home
page's full-bleed video, and not dim that video. So it is transparent on `/`
and fades in a scrim past 24px of scroll (`data-solid`); every other route
carries the scrim from the start. Type over the transparent state carries its
own text-shadow rather than relying on whichever video frame is behind it.

Narrow screens collapse to a toggle. The panel animates on
`grid-template-rows` rather than height, so it needs no measured pixel value,
and it closes on route change, Escape, and outside click.

The mixer's bespoke back link was removed when this landed — the nav does
that job on every page now.

## Embedded players

`/mixes` and `/originals` share `ReleaseList` and differ only by data.

**Players are facades.** Each card is our own markup — artwork, title, date,
source — and the real third-party iframe is only mounted on click. A page of
ten live embeds pulls in three platforms' JavaScript, sets their cookies and
hands every visitor's IP to them before anyone has pressed anything. One
iframe at a time, no third-party contact until it is asked for. There is an
e2e test asserting exactly that: no soundcloud/bandcamp/mixcloud request fires
on page load.

`embedUrl` stores the `src` from the platform's own embed snippet verbatim, so
adding a new platform needs no code — Mixcloud will work the moment an entry
appears.

## The shared audio transport

The hero CTA and the landing's play button must be the same transport —
pressing either has to leave the other showing the same state. `useTrackPlayer`
therefore lives in `components/Landing/PlayerProvider.tsx` and is published over
context; calling the hook in both places would create two `<audio>` elements
playing over each other. `usePlayer()` throws outside the provider on purpose:
a silent no-op play button is much harder to diagnose than a boot error.

Covered by `tests/e2e/home.spec.ts` in both directions.

## Video heroes

`components/hero-video/` came from a self-contained package (its brief is in
`9cups-hero-video/CLAUDE_INTEGRATION.md`). Do not change `BackgroundVideo`'s
loading strategy or the AV1 -> HEVC -> H.264 source order; both are deliberate.

Adapted deliberately:
- `KnockoutHero` gained a `cta` slot.
- `.word` font-size reads `--knockout-size` so a host layout can shrink it
  (the side-by-side home does; 27vw of a half-width column overflows).
- The pause button got `min-height: 44px` — it shipped at ~33px, under the
  minimum target size. Box only; behaviour untouched.

## Performance: measured, not assumed

Measured on Intel UHD 630 integrated graphics (the mid-tier class `PRODUCT.md`
targets), production build.

**60fps during playback and at idle.** Median frame gap 16.7ms, zero long
tasks, sampled over 40 seconds on a cool machine.

### A long detour, and what it was actually worth

Earlier entries here recorded "~25fps during playback" and then a fix claiming
"21fps -> 42fps". **Both numbers were artefacts of a thermally saturated
machine**, produced by running dozens of consecutive production builds and
measurement passes. On a cool machine the page was always 60fps. Recorded
rather than quietly deleted, because the mistake is more instructive than the
result.

Two measurement rules this cost us:

1. **Report the median, not just the mean.** A handful of 300ms outliers drags
   a page whose median frame is 16.7ms to a reported "25fps".
2. **Watch the thermal state.** Back-to-back builds and WebGL benchmarks heat
   the machine; readings drift downward across a session and recover after an
   idle period. Interleave A/B passes rather than measuring one config then the
   other, and be suspicious of any result where *less* work measures slower.

### What shipped from it

- **`frameloop={playing ? 'always' : 'demand'}`.** Genuinely measured: at idle
  the mesh was redrawing an identical static frame 60 times a second, 22fps ->
  60fps. Kept.
- **Edge-derived line geometry** instead of `wireframe: true`. Wireframe draws
  three lines per triangle, so every interior edge — shared by two triangles —
  is rasterised twice: 97,200 primitives for a picture made of 48,870 distinct
  edges. The replacement derives its edges from a real PlaneGeometry index
  buffer, so the output is provably the same triangulation, diagonals included,
  and verified identical by screenshot. **Exactly half the per-frame GPU work
  for the same picture.** It measures no faster here (both 60fps), so it is
  kept as headroom for phones and battery, not as a fix.
- **A 30fps draw-rate cap: tried and removed.** On a cool machine it changed
  nothing, and it halves the temporal resolution of the kick pulse. If a real
  phone throttles under sustained playback this is the first lever to reach
  for — the mechanism is simple, it just is not justified today.

On `wireframe: true` itself: it is a normal documented Three.js material
property, not a debug-only mode, and it is legitimate to ship. It is simply
wasteful here, and the waste is avoidable at no visual cost.

## Audio assets

`public/audio/` holds the four stems (1.1MB each, 320kbps) and
`9cupsCatchingAFeelingWeb_mix.mp3` (660KB, 192kbps), which is the four stems
summed for the landing page.

Regenerate the mixdown with:

```bash
ffmpeg -y \
  -i public/audio/9cupsCatchingAFeelingWeb_bass.mp3 \
  -i public/audio/9cupsCatchingAFeelingWeb_drums.mp3 \
  -i public/audio/9cupsCatchingAFeelingWeb_main.mp3 \
  -i public/audio/9cupsCatchingAFeelingWeb_vox.mp3 \
  -filter_complex "amix=inputs=4:normalize=0:duration=longest[m]" \
  -map "[m]" -af "volume=-1.5dB" -codec:a libmp3lame -b:a 192k \
  public/audio/9cupsCatchingAFeelingWeb_mix.mp3
```

`normalize=0` stops `amix` dividing by the input count. The raw sum true-peaks
at +0.7 dBFS, hence the 1.5dB trim. Result: −10.9 LUFS, −0.6 dBFS true peak.

**Known limitation: the stems are a 28-second loop, not the full record.** The
landing page loops 28 seconds. Dropping a mastered full-length mp3 at
`public/audio/9cupsCatchingAFeelingWeb_mix.mp3` (same filename, overwrite)
requires no code change. This is still outstanding.

## Settled decisions

Don't re-litigate these without a reason:

- **Bungee + DM Sans** (display + body), replacing Caprasimo on 2026-10-01
  after a specimen comparison of eight faces. Bungee is a signage cut: it
  carries the wordmark, the section headings and CTA labels, but anything
  longer than a label goes in the body face — a whole phrase set in it shouts.
  The rule the codebase follows: **headings and the wordmark are voice
  (display face); destinations and status are information (body face)**.
  Anton remains hero-only, for the knockout letters.
  DM Sans is on impeccable's reflex-reject list; `DESIGN.md` overrides that,
  and the skill's own rule is that identity-preservation beats the greenfield
  list.
- **`--hero-bg: #4A2270`** ("lifted violet"), replacing the near-black
  `#12041f` on 2026-10-01. This is not a neutral backdrop value: the knockout
  is a field of this colour multiplied over the video, so a lighter ground
  darkens less and the footage bleeds into the space around the letters. The
  softer knockout was chosen deliberately in exchange for a warmer, less black
  hero. Going much lighter than this breaks the effect; a genuinely pale hero
  needs a different technique (inverted letters on `screen`, or no knockout).
- **The mixer composition** is variant "C4-hover": cover at 90% opacity by
  default, pulling back to 35% on hover to reveal the portrait underneath.
  Reversed from the original spec on purpose.
- **Artist-profile links, not per-release URLs.** More durable.
- **Apple Music is omitted** — no URL exists. Better than a dead link.
- **`bit.ly/m/9cups` is omitted** — the old link-in-bio hub, which this site
  replaces. Linking it would send visitors in a circle.
- **Spotify URL is stripped of its `?si=` param** (share-tracking from one old
  share).
- **Link hover is one tint, not per-platform brand colours.** Borrowing each
  destination's own colour put eight unrelated palettes on one screen and read
  as a logo parade. One Electric Amethyst fill instead; the swap to a
  contrasting yellow is two values, noted in `globals.css`.
- **Listen order is deliberate**: Bandcamp, SoundCloud, YouTube, Tidal,
  Spotify. The platforms 9cups would rather you used come first.
- **Bookings is a `mailto:`**, not an embedded form. No backend anywhere in
  this project; keep it that way unless there's a reason.
- **Landing links sit above the mixer CTA.** User's call. `PRODUCT.md` argues
  the reverse ("the mixer is the hook; the platform CTAs are the conversion"),
  so this is a known, deliberate divergence.

## Accessibility invariants

Verified 2026-09-30; keep them true:

- All eight landing text roles pass WCAG AA (lowest is 5.31:1).
- 13 tab stops in logical order, every control with a visible focus ring.
- No horizontal overflow at 390px; every link row clears the 44px touch target.
- `prefers-reduced-motion` freezes the terrain; audio still plays.
- `:visited` styling must sit on the anchor itself and use an allowlisted
  property (colour, background-colour, border-colour, outline-colour).
  Browsers silently ignore `:visited` on descendants — that bug has been
  written here once already.

## Tests

`npm test` (Vitest, 85) and `npm run test:e2e` (Playwright, 122 across desktop
and mobile projects).

- Unit: `tests/unit/` — lib logic, `useTrackPlayer`, and the components with
  contracts worth pinning (`LinkGroups`, `PlayControl`, `Wordmark`).
- E2E: `tests/e2e/` — runs against a PRODUCTION build (`playwright.config.ts`
  builds and starts it). Covers the shared-transport contract, link safety,
  reduced motion, heading structure, contrast, focus order, touch targets and
  horizontal overflow.

Known gaps, stated rather than implied:
- **No real Safari coverage.** The `mobile` project is Chromium at an iPhone
  viewport, so the HEVC video path and Safari audio quirks are untested.
- **WebGL terrain rendering** is not asserted (needs a GPU; flaky in CI).
- **Audio output** is not asserted (no audio device in headless).
- The contrast check cannot read elements sitting on gradient/image
  backgrounds; it reports them as unverifiable rather than silently passing.

CI is `.github/workflows/ci.yml`: typecheck, lint, unit, build, then e2e
against the artifact from the build job.

## How to work on this

Conventions that are not obvious from the code, and that cost real time to
rediscover:

- **Judge nothing on `next dev`.** Turbopack and React dev-mode cost roughly
  20fps and produce stutter that does not exist in production. Build and
  `next start` before forming any opinion about smoothness.
- **Measure perf with the median, not the mean**, over tens of seconds, and
  interleave A/B passes. See the Performance section — getting this wrong cost
  a full day and produced two confidently-stated wrong conclusions.
- **Verify in a browser rather than asserting.** Every visual and behavioural
  claim in this file was checked by loading the page; several "obvious" fixes
  turned out to be wrong, and several passing-looking tests turned out to be
  measuring the wrong thing.
- **Accent colour is rationed.** Marigold is primary calls to action only, at
  most once or twice per section. See DESIGN.md.
- **Type roles:** display face (Bungee) for the wordmark, section headings and
  CTA labels. Body face (DM Sans) for anything longer, and for destinations and
  status. A whole phrase set in Bungee shouts.
- **Third-party embeds are facades** on the content pages: our markup first,
  their iframe only on click. There is a test asserting no third-party request
  fires on page load. Do not "simplify" that away.
- **The artist supplies content, not the assistant.** The About page
  deliberately asserts no venue, label, year or collaborator, because none of
  it is verifiable from this repo.

## Deploying

Target is Vercel (zero-config for Next 16). Remote is
`git@github.com:mazhermon/9cupsWebsite.git`, which exists and is current.

**Whether a Vercel project is connected is unconfirmed.** It was recommended
and the artist was going to do it; there has been no confirmation either way.
Check the Vercel dashboard before telling anyone the site is or is not live.

The app needs no environment variables in production. `NINECUPS_PRIVATE` (on
`content-pages`) must stay unset there — it gates the local-only `/todo`.

```bash
npx tsc --noEmit
rm -rf .next && npx next build
PORT=3001 npx next start   # verify production before shipping
```

## Scratch

Debug screenshots and Playwright logs from the build sessions live **outside
the repo** at `~/9cups-scratch/2026-09-30/` (~65MB). They were always
gitignored. Kept out of git deliberately: committing them would add 65MB to
every clone and every build.

`backup/2026-09-30-pre-cleanup` is a branch snapshot of the tracked state
before the 2026-09-30 cleanup, including the `design-options/` HTML mockups.
