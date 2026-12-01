# Phase 5C.4-E — Functional and reduced-motion regression closure

1 December 2026, Asia/Riyadh. **PRODUCTION RELEASE REMAINS BLOCKED.**

Subsequent checkpoint authorization: the development commit containing this
report, `checkpoint: preserve alias and accessibility fixes`, preserves the
completed E work. Statements below about uncommitted changes, the ending HEAD
and no commit/push describe the validation phase before that separate request.
The checkpoint grants no merge, deployment or production-release approval.

The permanent alias harness now isolates expected browser error documents. A
homepage-only reduced-motion correction keeps essential hero content visible
through SSR and hydration. Both changes are local and uncommitted, for review.

## Baseline and preservation

- Actual development root: `G:\ME-Website\ME-2026-Main\ME-2026-Main`.
- Branch: `fix/seo-language-consistency`.
- Starting and ending HEAD: `cdbb6829b3614c0d6a534b68428300ee2bf0098e`.
- Initial status: only `?? tatus`. Its bytes are preserved, without staging.
- The outer checkout is a separate repository on `main`, HEAD
  `77ba313d8617a082d349f383e876ac34013eb551`; it is not the development root.
- Read the development handover, checkpoint README and Phase 5C.4-B/C/D reports.
  Their historical failures and limits remain recorded.
- Accepted runs use **Node 22.23.5/npm 10.9.9**, not the host defaults of
  Node 24/npm 11. Windows uses the existing verified portable runtime.
- Builds and browser output use disposable Windows and Linux copies. Windows
  reads the existing D dependencies through a directory junction; Linux uses
  a copy of D's already-validated installation. No fresh-install result is
  claimed, and no dependency resolver or upgrade is run in E.
- Actual Linux environment: retained disposable container, **Debian 12 x64,
  glibc 2.36**. Docker Desktop was stopped and was started for this work.
  The container has no connected networks or published application ports;
  its only host mount is C's temporary evidence directory, not a repository.

Manifest and lock SHA-256 remain D's exact values:

```text
package.json      b787617150d93dbc647ad8a4e5c0dd712322ba7dc3fa4b9f769759a8815e2c7a
package-lock.json 23c59bbc599f97d8263d02c93482dc1ae442396047ee96c4456563f13fd80c64
```

## Original Linux alias failure: cause and exact correction

Compared `scripts/test-static-route-aliases.mjs` with the preserved C/D
diagnostic `scripts/diagnostics/test-static-route-aliases-linux.mjs`.
The diagnostic changes its output/import paths and isolates empty-404
navigation in a separate page; it does not change application routing.

Re-ran the **original, uncorrected** suite on Debian before applying the patch.
It completes 162 cases, including the first expected empty-file 404, then fails
at `repo:desktop:ar:invalid:services/missing/:false`:

```text
page.goto: Navigation to ".../ME-2026-Main/services/missing/"
is interrupted by another navigation to "chrome-error://chromewebdata/"
```

The empty HTTP 404 causes Chromium's browser-generated error document. The
original harness already catches and validates its expected
`ERR_HTTP_RESPONSE_CODE_FAILURE` rejection. However, Chromium can continue
committing that error document after the rejected navigation. Reusing the same
page immediately lets that commit interrupt the next ordinary route-shaped 404.
The subsequent `goto` correctly propagates its unexpected rejection.

This is **browser navigation behavior interacting with test-page lifecycle**.
It is not a missing catch around the expected rejection, an incorrect 404
assertion, a demonstrated application routing defect, or the separate D
orchestration deadline. No timeout increase, retry, error suppression or skipped
route is used in the corrected test itself.

The permanent correction is exactly: open `missingPage` in the existing
context, perform the existing expected-error and absent-`#root` checks there,
and close it in `finally`. Keep the API-request **HTTP 404** assertion and the
existing shared-404, route, refresh, metadata, SSR-node/ID retention,
language/history/query/hash, asset and reduced-motion assertions unchanged.
Unexpected navigation errors still fail. The C/D diagnostic is preserved as
historical evidence; acceptance now runs the **corrected original suite**.

| Complete original suite | Browser version | Cases | Failures | Elapsed |
| --- | --- | ---: | ---: | ---: |
| Windows Chrome | 158.0.8127.88 | 1,080 | 0 | 622.966 s |
| Windows Edge | 158.0.4370.45 | 1,080 | 0 | 465.799 s |
| Debian Chromium | 156.0.8078.114 | 1,080 | 0 | 565.768 s |

Each run covers repository, root and custom deployment bases; all 52 indexable
documents in canonical and literal `index.html` forms; Arabic/English;
desktop/mobile; representative refreshes; both missing-file and shared-404
negative controls; language switching; Back/Forward; query/hash and history
state preservation. Each platform includes 48 empty-file negative controls.
Orchestration allows 1,200 seconds per complete alias run. No E alias run times out.

## Reduced-motion investigation and disposition

The new `scripts/diagnostics/test-home-motion.mjs` blocks module requests until
the SSR document has painted, records the actual H1 markup and ancestor styles,
then releases modules and samples every animation frame through hydration and
another 1.8 seconds. It retains browser timeline/screenshot events as Chrome
DevTools performance JSON and Playwright traces, plus SSR screenshots.
External requests are blocked. It tests Arabic/English at 390px and 1440px,
normal/reduced motion, and adds four JavaScript-disabled reduced-motion cases.

Before the correction, the H1 is present in SSR with
`opacity:0;transform:translateY(30px)`. The content container also starts at
opacity zero. SSG's existing reduced-motion override recognizes the compact
string `opacity:0`, so the heading is **visible at SSR paint**, although still
offset 30px. During hydration, Framer writes inline styles with spaces, such as
`opacity: 0; transform: none;`. The old substring selector stops matching.
`MotionConfig reducedMotion="user"` disables positional animation, but retains
opacity animation: the installed motion implementation applies its reduced
motion bypass only to `positionalKeys`. The CSS transition-duration override
does not remove Framer's JavaScript/WAAPI variant orchestration.

The unchanged hero variants have `delayChildren: 0.2`, `staggerChildren: 0.15`
and a 0.6-second child entrance. The name is the second child, giving a nominal
0.35-second delayed start and about 0.95 seconds to full opacity. Thus essential
content can disappear after it has already painted, even with reduced motion.
This is a confirmed visual-accessibility/preference problem. The text remains
semantic H1 content in the DOM; it is not missing SSR text or an `aria-hidden`
or recoverable-hydration failure.

Windows baseline reduced-motion samples contain **55–56 non-fully-opaque
frames per case**; Linux contains **45–56**. These counts include both zero and
partial opacity, not just fully invisible frames. The Windows first affected
samples explicitly record computed opacity zero. Normal-motion controls retain
the existing entrance, as expected.

The correction adds a `hero-content` marker to the existing hero content
container, and one rule inside the existing reduced-motion media query:

```css
.hero-content,
.hero-content [style*="opacity"] {
  opacity: 1 !important;
  transform: none !important;
}
```

This keeps the hero's essential content and reveal wrappers visible, including
its headings, supporting text, actions and stats, independent of compact/spaced
opacity values, variant delays, SSR versus CSR, or hydration state. Decorations
outside the content wrapper are unchanged. No normal-motion variant, duration,
timer, layout, type size, font, translation or business content changes. No
visitor-facing animation controls are introduced.

All three browsers pass **12 SSG motion cases each**, including no-JavaScript
cases: **zero non-fully-opaque H1 frames**, no heading translation under reduced
motion, retained SSR H1/main nodes and IDs, and zero recoverable/bootstrap/page
errors. Additional first-render CSR probes pass **four cases per browser**, with
stable heading visibility and live media-preference switching.

| Reduced-motion SSR probe | FCP range | Hydration marker range | Non-fully-opaque H1 frames |
| --- | ---: | ---: | ---: |
| Windows Chrome | 444–1,076 ms | 1,189.6–1,780.6 ms | 0 |
| Windows Edge | 648–2,148 ms | 1,809.8–3,690.8 ms | 0 |
| Debian Chromium | 416–496 ms | 1,201.3–1,596.4 ms | 0 |

These are **diagnostic timestamps**, not performance budgets: deliberately
holding module requests, capturing screenshots/traces and running other jobs
adds delay. They do not establish an LCP improvement or target-device readiness.
This scoped correction is not a site-wide accessibility certification.

## Cross-platform functional, visual and technical results

| Gate | Windows Chrome | Windows Edge | Debian Chromium |
| --- | ---: | ---: | ---: |
| Corrected original alias matrix | 1,080 pass | 1,080 pass | 1,080 pass |
| Wider interactions/navigation | 38 pass | 38 pass | 38 pass |
| Course layout/font handoff/curriculum | 20 pass | 20 pass | 20 pass |
| Current actual-font/hydration probe | 32 pass | 32 pass | 32 pass |
| Canonical SSG Contact history | 40 pass | 40 pass | 40 pass |
| Literal-alias SSG Contact history | 40 pass | 40 pass | 40 pass |
| Mocked CSR Contact history | 40 pass | 40 pass | 40 pass |
| SSG motion / no-JavaScript | 12 pass | 12 pass | 12 pass |
| Additional CSR motion | 4 pass | 4 pass | 4 pass |
| Existing full hydration/input sweep | 222 pass | Covered by alias/interaction suites | 222 pass |
| Browser-locale formatting | 12 pass | Not separately repeated | 12 pass |

The **360 Contact cases** exercise retry recovery, unsuccessful/successful mock
submissions, language changes, refresh, Back/Forward, invalidated drafts and
blocked/read-only storage. There are **912 SSG hydration/metadata checks** and
**zero email requests**. Only separately built mocked fixtures are used for
submission tests. Course layout checks include widths 320, 360, 375, 390, 414,
428, 768 and 1440px, both directions, font handoff and curriculum toggles.
These are desktop-browser viewport tests, not physical-device certification.

Visual comparison uses the actual pre-E source on each platform as the
baseline, despite the older visual script's historical `G3/current` label.
The Linux baseline is the preserved D build; Windows rebuilds the exact starting
source before applying E. Paired home, Training, Workshop and Contact captures
cover both languages, mobile/desktop and normal/reduced motion, with unchanged
**0.5% changed-pixel / 1px geometry** gates. All computed typography/direction/
color/header/footer checks remain enabled. No image regions are masked.

Both complete original visual suites finish **32/32 passing pairs**, for **64
pairs total**, with **zero geometry difference**. Maximum changed-pixel
fractions are **0.459351% on Windows** and **0.424110% on Linux**, below the
existing 0.5% gate. Windows normal-motion pairs are pixel-identical. Inspected
mobile Arabic and desktop English homepage renders and the largest Windows
diffs: changes occur in the rotating profession line and native form-control
text rendering; the approved page composition is retained.

Two earlier Windows attempts under concurrent browser load fail the English
desktop reduced-motion Training pair's geometry measurement by 8.75px, despite
pixel-identical screenshots. The pair passes alone; a complete diagnostic copy
that only saves already-captured metrics before the original assertions also
passes 32/32. Finally, after the other jobs finish, the **unchanged original
visual script** passes all 32 pairs in **58.645 seconds**. The failed reports
and first-attempt logs are preserved; no source change occurs between attempts,
and no assertion or threshold is relaxed. The precise scheduling cause of the
earlier measurement discrepancy is not established, so this is disclosed as a
timing-sensitive lab result rather than claiming every attempt was green.

All generated candidate stylesheet content is **byte-identical to baseline
after removing precisely the one added hero media-query rule** (three CSS files
before/after). This independently confines the CSS change to reduced-motion
hero content. All **284 JS/CSS/WOFF2 entries** across CSR, the three SSG bases,
the SSG mock fixture and CSR mock fixture match Windows/Linux by name, size and
SHA-256. Actual custom Noto Sans Arabic and Inter glyph use is verified; no font
source or approved typography changes.

| Technical gate | Windows | Debian 12 |
| --- | --- | --- |
| `typecheck`, `typecheck:poc`, `typecheck:ssg` | Pass | Pass |
| ESLint | 0 errors / 8 existing warnings | Same |
| `npm test` | 27 pass | 27 pass |
| `npm run test:ssg`, after builds | 32 pass | 32 pass |
| CSR build | Pass | Pass |
| Repository/root/custom SSG builds | All pass | All pass |
| Mock Contact SSG and CSR builds | Pass | Pass |
| Generated HTML integrity | 278 clean | 278 clean |

Each SSG build produces **52 indexable + four auxiliary documents**, with
**52 sitemap URLs**. The static-contract/font/asset/integrity tests verify
canonical/hreflang, reciprocal alternates, URL strategy, sitemap exclusion of
auxiliaries, generated assets and bootstrap data. Fatal UTF-8 decoding, NUL and
replacement-character scans have zero failures. Browser gates record no
recoverable hydration errors or failed required local assets; expected negative
HTTP 404 responses remain part of the alias assertions.

Attempt accounting: the first Windows SSG test invocation preceded root/custom
generation and correctly failed four missing-build prerequisite checks. The
complete unchanged suite passes after those builds (32/32). Initial additional
locale comparisons on both platforms lacked `formatting-before.json`; those
failures are retained. Generated the driver's four-case `--before` fixture from
the current unchanged course/service implementation, then ran all 12 strict
locale cases successfully. These fixtures are current-source controls, not a
claim to reproduce the historical pre-G1.1 formatter. No failing assertion is
deleted or weakened. Historical POC/renderer experiments and comparisons that
require old archived sites are not newly certified by these current-candidate
gates; the POC's known integrity restriction remains in force.

## Exact changed project files and reproduction

1. `scripts/test-static-route-aliases.mjs` — isolate only empty-404 browser probes.
2. `src/components/sections/HeroSection.tsx` — add one content-container class.
3. `src/index.css` — add the scoped reduced-motion visibility/transform rule.
4. `scripts/diagnostics/test-home-motion.mjs` — reusable paint/hydration/frame,
   trace and no-JavaScript regression diagnostic; `--baseline` records old behavior.
5. `docs/PHASE-5C4-E.md` — this report.
6. `docs/DEVELOPMENT-HANDOVER.md` — current status and remaining gates.

Build all normal variants and the mock fixture before running dependent tests.
Use the runtime versions above and set `CHROME_PATH` to the selected executable.
The Linux wrapper runs Chromium unprivileged as user `node`, with
`--no-sandbox` only inside the disposable, disconnected container.

```sh
npm run typecheck
npm run typecheck:poc
npm run typecheck:ssg
npm run lint
npm test
npm run build
npm run build:ssg-candidate -- --variant repo --base /ME-2026-Main/
npm run build:ssg-candidate -- --variant root --base / --site-url https://example.com/
npm run build:ssg-candidate -- --variant custom --base /company/site/ --site-url https://custom.example/company/site/
npm run build:ssg-candidate -- --variant contact-fixture --config ssg/diagnostics/vite.contact.config.ts
npm run test:ssg
node scripts/test-static-route-aliases.mjs
node scripts/diagnostics/test-home-motion.mjs
node scripts/test-ssg-interactions.mjs
node scripts/test-contact-history.mjs
node scripts/test-contact-history.mjs --alias
node scripts/test-contact-history.mjs --csr
node scripts/test-course-layout.mjs
node scripts/diagnostics/test-current-fonts.mjs
node scripts/test-router-g1-browser.mjs
```

Raw Windows output, source/hash inventories, failed attempts, visual PNGs,
performance traces and Linux exports are retained locally at
`%TEMP%\me-phase5c4e-20261201`. Linux source/output remain in
`/phase5c4e` and `/phase5c4e-evidence` in the retained test container.
These temporary artifacts are not committed or automatically portable.

Final hash comparison of **487 pre-existing development files**, including
`tatus`, finds only the three listed original source/test files and the
handover changed. The E report and new motion diagnostic are the only new
project files. Existing B/C/D reports, manifest/lock and production workflow
match their starting hashes. All **325 tracked outer-main files** match their
starting hashes. Branch/HEAD remain unchanged; nothing is staged, committed,
pushed, merged or deployed. `git diff --check` passes. The test container is
stopped with evidence retained; Docker Desktop remains available. No unrelated
container or existing browser session is stopped.

## Remaining release blockers and recommendation

The scoped alias lifecycle and homepage reduced-motion findings are corrected
and recommended for review. **Production remains BLOCKED.**

- **18 remaining security advisory IDs** across nine package names remain an
  independent unresolved gate. E changes no dependency/override, performs no
  new security remediation, and accepts no residual risk. D's recorded audit
  remains the security baseline; no fresh advisory-count claim is made.
- **Absolute target-device LCP readiness** remains unresolved. These local
  visibility traces and settled screenshots do not clear it.
- Existing optional WASM orphan diagnostics and missing Linux libc metadata,
  live-host alias/SSG cutover policy, provider authorization, historical POC
  integrity restrictions and separate production approval remain as documented.

Next: review the E patch and its retained failure accounting, then perform the
separately scoped final security review and target-environment performance/LCP
review. Verify authorized live hosting/provider readiness before proposing any
cutover. No commit, push, merge, main change, production-workflow change,
deployment or release approval is performed or authorized here.
