# Phase 5C.5-B0.1 — Applied React Router 7 security migration

2 December 2026, Asia/Riyadh. **PRODUCTION RELEASE REMAINS BLOCKED.**

Subsequent checkpoint authorization: the development commit containing this
report, `checkpoint: preserve React Router 7 migration`, preserves the validated
eight-file migration, the B0 decision report, this implementation report and
the handover. Statements below about uncommitted changes, the starting/ending
checkpoint and no commit/push describe validation before that separate request.
Resolve the checkpoint's full SHA from Git history and verify it against
`origin/fix/seo-language-consistency`. This checkpoint grants no merge,
deployment, production approval or residual-security-risk acceptance.

The reviewed React Router/core + DOM **7.18.7** migration is applied to the
actual development checkout and remains uncommitted. Fresh before/after audits
remove exactly the four Router advisory IDs, add none, and leave **17 total /
two runtime IDs**. This report records new validation of the applied tree;
B0's experimental passes are not reused as implementation acceptance.

## Checkpoint, candidate verification and preservation

- Git root: `G:\ME-Website\ME-2026-Main\ME-2026-Main`.
- Branch: `fix/seo-language-consistency`.
- Starting checkpoint: `c89e7363acee9983decd5d255b4bbf45520e42a5`.
- Expected pre-existing changes: modified handover, untracked B0 decision report
  and untracked `tatus`. No unexpected source/dependency change was present.
- Read the B0 decision, A security audit and development handover. Preserve
  B0's report byte-for-byte and retain its historical handover summary below
  this phase's current summary. No reset, clean or staging command is used.
- Before changing files, inventory 489 tracked files, the existing B0 report,
  `tatus`, all 30,433 ignored entries and 325 outer-main tracked files.
- The preserved B0 candidate is available. Verify its manifest/lock hashes
  against the published decision; independently derive the six required source
  substitutions from the unchanged starting files and require exact equality
  with the candidate. Require precisely the six reviewed lock-record changes.
  Copy only the eight accepted implementation files; no build-generated source
  file or containment code is promoted.
- Fresh npm metadata for the exact 7.18.7 releases confirms Node >=20 and React
  18 peer compatibility. All accepted execution uses **Node 22.23.5/npm 10.9.9**,
  explicitly selected instead of the machine's Node 24 defaults. React and
  React DOM remain **18.3.1**.
- The independent outer checkout remains on `main` at
  `77ba313d8617a082d349f383e876ac34013eb551`; no work is applied there.

Applied, post-install SHA-256 values match B0 exactly:

```text
package.json      83da0cb984450800021070d0dca8fc011b8abb762d2e195cb22533f3abdeda87
package-lock.json ba7e301a4b4c9a5ee15cac4f54a10d8a95eb95aa7ad488299dac860cd05edd94
```

## Exact implementation

| File | Change |
| --- | --- |
| `package.json` | Pin DOM from 6.30.6 to 7.18.7; add explicit core 7.18.7 for direct server imports |
| `package-lock.json` | Copy the exact reviewed npm-generated coherent graph |
| `ssg/entry-server.tsx` | Import StaticRouter from `react-router` |
| `ssg/compare-entry.tsx` | Same server import adaptation |
| `ssg/diagnostics/entry-pipeable.tsx` | Same server import adaptation |
| `experiments/bilingual-ssr/entry-server.tsx` | Same server import adaptation |
| `ssg/entry-client.tsx` | Remove the v6 `v7_startTransition` / `v7_relativeSplatPath` BrowserRouter future prop |
| `experiments/bilingual-ssr/entry-client.tsx` | Remove the same v6 future prop |

The old `react-router-dom/server` subpath is not exported by 7.x. Server entry
points now use the supported core export. BrowserRouter, StaticRouter, Routes,
Route, the flat registry and existing lazy/Suspense architecture remain in use.
No data router, pathname containment or new URL policy is introduced.

Lock changes are limited to the root requirements, the core/DOM package records,
removal of `@remix-run/router@1.23.4`, and addition of required `cookie@1.1.1`
and `set-cookie-parser@2.7.3`. The lock has 482 package records including root,
previously 481. All other existing package versions and D's explicit parser
6.x override remain unchanged. There is no broad update or audit-fix command.

Arabic default SSG URLs, English `/en/`, all three deployment bases, legacy
CSR restoration, literal-index aliases, locale/history reconciliation, Contact
retry/draft state, SEO, typography, CSS and application animation source are
preserved. The PoC's separate historical publication restriction remains.

## Fresh security audits and remaining exposure

Both full and omit-dev audits run immediately before applying the migration
and after the actual development strict install. Debian audits run after its
own new strict install. Valid audit responses exit **1** because findings remain.
They are not mislabeled as zero-vulnerability passes.

| Snapshot | Unique GHSA IDs | Affected package names / npm package severities |
| --- | ---: | --- |
| Before, full | 21 | 10: 1 critical / 5 high / 4 moderate |
| Before, omit-dev | 6 | 4: 2 high / 2 moderate |
| After, full | 17 | 8: 1 critical / 4 high / 3 moderate |
| After, omit-dev | 2 | 2: 1 high / 1 moderate |

Exactly these IDs are removed from both relevant scopes:

- [GHSA-x8j4-g9rr-8j87](https://github.com/advisories/GHSA-x8j4-g9rr-8j87): polynomial route matching in matchPath/matchRoutes.
- [GHSA-wrjc-x8rr-h8h6](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6): backslash Link/useNavigate redirect handling.
- [GHSA-337j-9hxr-rhxg](https://github.com/advisories/GHSA-337j-9hxr-rhxg): data-router error deserialization.
- [GHSA-7m2v-44vx-v55w](https://github.com/advisories/GHSA-7m2v-44vx-v55w): data/framework tab-redirect handling.

**New IDs: zero.** No after-audit row flags core or DOM. The matching-security
floor is 7.18.3; the approved pinned 7.18.7 satisfies it and the older 7.18.0
floors. Declarative matching was reachable before this change; the absent
loader/action/error-deserialization pipelines did not exempt the matcher.

All 17 remaining IDs, grouped by installed package:

| Package | Remaining IDs | Current execution boundary |
| --- | --- | --- |
| `i18next@25.10.10` | GHSA-6jcc-5g8w-32mx | Browser/SSG translation; untrusted deep resource merge prerequisites remain a separate owner decision |
| `zod@3.25.76` | GHSA-mrhx-c7xc-m3w5 | Browser Contact schema; unbounded collection parsing is not used by that schema, but package remains vulnerable |
| `cross-spawn@7.0.6` | GHSA-ghv9-86vm-4v8m | ESLint tooling; Windows batch argument injection, still published critical |
| `@humanfs/node@0.16.7` | GHSA-p498-v437-472g | ESLint filesystem tooling |
| `brace-expansion@1.1.13` | GHSA-3jxr-9vmj-r5cp; GHSA-mh99-v99m-4gvg; GHSA-rgw5-rvv9-x895; GHSA-q2hr-2g5m-vwhr; GHSA-qhr7-859c-m2p7; GHSA-6j4f-fj2g-mc7p | Build/lint glob expansion |
| `js-yaml@4.1.1` | GHSA-h67p-54hq-rp68; GHSA-52cp-r559-cp3m; GHSA-5p4m-2wfm-xmqj; GHSA-2883-xcg3-v3hh | ESLint legacy configuration support |
| `browserslist@4.28.1` | GHSA-c83g-rgw3-j3cx; GHSA-73wf-gq98-2v4g | Autoprefixer build-time queries/statistics |
| `baseline-browser-mapping@2.10.12` | GHSA-w5vr-8v7q-w6rv | Browserslist build-time Baseline support |

Only the i18next and Zod IDs remain in omit-dev. The other 15 are tooling
findings, not delivered visitor input handlers. Their conditional boundaries
from A are retained, not accepted or suppressed. B0.1 does not apply A1/A2/A3,
upgrade translation/form libraries, or authorize a security waiver.

## Fresh Windows and Debian technical verification

The actual development checkout passes `npm ci --engine-strict` with lifecycle
scripts and optional packages enabled, in **78.597 seconds**, then `npm ls --all`.
Normal and forced-filesystem Arborist reads agree: zero invalid required edges,
core/DOM 7.18.7, React/DOM 18.3.1, and no old remix router. The two existing
optional WASM extraneous diagnostics remain despite npm ls exit 0.

New source copies are made from the applied development files, not B0's
experiment directory. All **490 copied files** (tracked source plus the existing
B0 report) match their starting byte hashes in Windows, Edge and Debian. Linux
receives a new Unicode-safe source archive and fresh native dependencies.
Windows copies use the actual checkout's newly clean-installed dependencies.
No old B0 build is used as the tested implementation output.

Builds run in isolated copies to preserve existing development dist/optimized
outputs. The image generator rewrites imageManifest JSON line endings there;
parsed JSON is unchanged. Its original source bytes are restored only in those
copies, and the 490-file proof is repeated before browser tests. The real
`src/data/imageManifest.json` remains unchanged.

Debian is actual **Debian GNU/Linux 12 x86_64, glibc 2.36**, with Node
22.23.5/npm 10.9.9 in the retained isolated container. Its new strict install
passes in **24.318 seconds**. Registry networking is disconnected before
functional/browser validation. No repository mount or published app port is
used. The Chromium wrapper sets ownership on its new temporary profile and runs
as `node`, with `--no-sandbox` confined to this disconnected test container.

| Gate | Windows | Debian 12 |
| --- | --- | --- |
| Strict install / full tree | Pass in development | Pass in new isolated copy |
| Normal + forced graph | Zero invalid required edges | Zero invalid required edges |
| Three TypeScript scripts | All pass | All pass |
| Lint | 0 errors / 8 existing warnings | Same |
| npm test / test:ssg | 27 / 32 pass | 27 / 32 pass |
| CSR; repo/root/custom SSG; mocked SSG/CSR builds | All pass | All pass |
| HTML UTF-8/NUL/replacement guards | 278 clean in each browser copy | 278 clean |
| Native sharp PNG/WebP/AVIF, SWC and esbuild | Pass | Pass |

Each normal SSG build has **52 indexable + four auxiliary HTML documents** and
**52 sitemap URLs**. Mock fixtures are separate from publishable output.
Successful native tests do not clear the historical optional-WASM orphan or
missing Linux libc metadata/selection findings. Other libc/architectures remain
outside this validation.

## Fresh browser, hydration and UI results

| Fresh suite | Chrome 158.0.8127.91 | Edge 158.0.4370.45 | Debian Chromium 156.0.8078.114 |
| --- | ---: | ---: | ---: |
| Complete corrected alias matrix | 1,080 pass | 1,080 pass | 1,080 pass |
| All-page hydration/navigation/input sweep | 222 pass | 222 pass | 222 pass |
| Wider interactions / locale switching | 38 pass | 38 pass | 38 pass |
| Responsive course layout | 20 pass | 20 pass | 20 pass |
| Actual-font/hydration probe | 32 pass | 32 pass | 32 pass |
| SSG motion / no-JavaScript | 12 pass | 12 pass | 12 pass |
| Contact canonical / alias / CSR | 40 / 40 / 40 pass | 40 / 40 / 40 pass | 40 / 40 / 40 pass |
| Paired visuals against Phase E | 32 pass | 32 pass | 32 pass |
| Additional bounded path/history probes | 86 pass | 86 pass | 86 pass |

Totals: **3,240 alias cases**, **666 hydration/navigation cases**, **360 mocked
Contact cases with zero email requests**, **96 visual pairs**, and **258 custom
path cases**. Full alias runs take 482.174 / 514.966 / 570.407 seconds,
respectively, with zero failures. No unexpected recoverable hydration/bootstrap
or required-local-asset failure is reported by the passing suites. All 96 visual
pairs have zero geometry difference; maximum changed-pixel fractions are
**0.312006% / 0.312006% / 0.262183%**, below the original 0.5% gate.
Inspected the largest Windows home before/after/diff pair: the change is in
the rotating profession text. Also inspected the Edge Contact diff: changes
are confined to form-control text. These differences are disclosed; no layout,
style, typography threshold or animation source is changed to obtain a pass.

These are new B0.1 runs against the same patched source and lock. Every
original suite/threshold remains intact. Alias checks retain empty-file 404
negative controls, canonical/literal forms, direct loads, refresh, Back/Forward,
query/hash/state, locale switching, SSR node/ID preservation, metadata and assets.
Contact tests use mocked fixtures for retry, draft invalidation, storage-denied
behavior, locale changes and history; no live submission is performed.

The existing 32-pair visual suite uses the actual approved Phase E site as its
baseline in each browser, despite the script's historical G3/current label.
It retains the 0.5% changed-pixel and 1px geometry thresholds, computed typography,
direction, color and header/footer checks, without masking image regions.

An additional finite security browser probe is newly executed on all three
browsers. It covers malformed/encoded/long paths, repeated slashes, initial CSR
restoration, SSG direct load/refresh, languages, bases, query/fragment retention
and history navigation. Its script is present only in validation copies.

Fresh API tests invoke both matchRoutes and matchPath in child processes with
four-second deadlines and slash runs bounded at 1,024/4,096/8,192 characters.
All finish within the bound. The 8,192-run control on installed 6.30.6 takes
150.36/131.73 ms; the applied 7.18.7 takes **8.37/0.21 ms**. The original library
control is read from the independently preserved 6.x installation; no B0 timing
result is reused. These are laboratory samples, not a production load or SLA.

## SEO, emitted assets and performance limits

Compared with the approved previous development baseline, all **168 normal
SSG documents** across repo/root/custom bases retain their route/document
contract, title, H1, canonical and alternate links. Extracted metadata and each
sitemap XML are identical. Existing static/asset/integrity tests and browser
checks validate generated assets and successful hydration separately.

All **75 CSS/font entries** across CSR and four SSG variants are byte-identical
to Phase E. JavaScript filename changes are traced through their shared import
hashes. The substantial change is the Router-containing main chunk; small
NotFound/SEO import-export aliases and React interop/minified bindings in the
WhatsAppButton/Framer shared chunk also change. The latter increases 14 raw
bytes. Those application components and React/Framer versions are unchanged.

| Main JavaScript entry | Before raw / gzip bytes | Applied raw / gzip bytes |
| --- | ---: | ---: |
| CSR | 229,460 / 76,313 | 248,016 / 82,808 |
| Repository SSG | 296,384 / 93,636 | 314,885 / 100,178 |

The reviewed migration costs about **18.5 KB raw / 6.5 KB gzip** in the entry
chunk. This is investigated bundle growth, not byte identity with Router 6.
All **284 emitted JS/CSS/WOFF2 entries** match by filename, size and SHA-256
across the fresh Chrome, Edge and Debian outputs, including the mocked CSR
fixture. This comparison is between newly generated B0.1 outputs.
No application typography, layout, CSS or animation source change is included.
No separate target-device LCP measurement is performed or claimed.

## Attempt accounting and remaining release blockers

All original technical/browser acceptance suites finish successfully in their
recorded B0.1 runs; valid residual-security audits deliberately exit 1. No
original application test or threshold is weakened.

The first combined Windows native/asset inspector exits 1 because it asks
Arborist to treat the temporary dependency junction as an independent installed
project root. That graph includes external package development edges and
misreports missing/extraneous packages. Its full JSON is retained as
`windows-first-junction-inspection.json`. The corrected inspector uses the
actual clean-installed development root for graph analysis, while reading
assets/native modules from the validation copy. Normal and forced graphs
then agree with the independently executed development tree check: zero invalid
required edges and only the two known optional WASM diagnostics. No dependency
or lock change is made in response to that diagnostic-root error.

Auxiliary summary helpers also require PowerShell quoting and JavaScript syntax
corrections before collecting results. Those diagnostic attempts are not counted
as application passes; file-based helpers and the final browser/audit summary
gates validate the exported records. These corrections affect temporary
evidence tooling only.

The four Router findings are remediated in development. Production remains
**BLOCKED** by the 17 remaining security IDs and their unresolved implementation/
owner decisions, absolute target-device LCP, optional WASM/libc disposition,
live GitHub Pages alias/status/history and SSG cutover verification, hosting/
provider authorization, historical PoC integrity restrictions and separate
production approval. Linux glibc validation does not certify musl or physical
mobile devices. No residual risk is automatically accepted.

Next: review this uncommitted implementation, then continue the separately
scoped tooling and translation/form remediation decisions. Later batches need
cumulative validation against this Router-upgraded baseline. No production
workflow, PR, commit, push, merge or deployment is performed.

## Changed files, evidence and reproduction

This phase changes the eight implementation files listed above,
`docs/DEVELOPMENT-HANDOVER.md`, and this new report. The existing uncommitted B0
report remains byte-identical. No original regression test is modified, and no
containment prototype or generated source/build output is promoted.

Evidence is retained under `%TEMP%\me-phase5c5b01-20261202`, including candidate
verification/source hashes, original eight files, before/after full/production
audits, metadata, exact lock delta, development graphs, strict-install and
technical logs, fresh browser reports/screenshots/traces, bounded matcher
results, SEO/asset comparisons and preservation inventories. Linux files are
under `/phase5c5b01` in the retained container, with summaries/logs exported to
the host evidence root. These are temporary local artifacts, not portable Git
content. This report retains the durable results and reproduction scope.

Use Node 22.23.5/npm 10.9.9. Rebuild all SSG variants and mocks before dependent
SSG/browser tests. Commands are the B0 report's common regression commands,
including `npm ci --engine-strict`, `npm ls --all`, both audit scopes, all three
TS scripts, lint, npm test, CSR build, repo/root/custom/contact-fixture SSG
builds, test:ssg, and the existing motion/interactions/course/fonts/navigation/
Contact/visual/alias scripts. Supply the approved Phase E baseline at
`dist-ssr/phase5c3-g4-1/baseline/site`, and select each actual browser with
`CHROME_PATH`. Separate Windows browser copies avoid shared report overwrites.
Audit exit 1 must be retained as a security result while other validation
continues. Re-audit when implementing future batches or proposing release.

## Final preservation boundary

The unchanged checkpoint/branch, empty index, exact eight reviewed source/lock
hashes, all 325 outer-main tracked hashes, and all **8,209 pre-existing ignored
entries outside node_modules** are checked against the starting inventory.
Development node_modules changes only through the authorized strict install
and normal dependency tooling; existing dist/dist-ssr/public-optimized outputs
are preserved. The existing B0 handover body is retained below the new summary.

Preserved SHA-256 values:

```text
B0 report   6fb4cb7293b85c6bee7392c3af567655bbc035a5359f9710fc2d239f8c9adf54
tatus       702d60f6154b8670b7ed8478c734f9e899ddcb8d27f4aa24bca6f0e30e75ffbe
deploy.yml  847e5d3296389dcfe76bee9b99b118fbf3cb557131bd0c2943647e9dc20e0b97
```

The retained test container is stopped with evidence preserved; no unrelated
container is stopped or modified. Both documents pass UTF-8/NUL checks and
`git diff --check` passes. No PR, commit, push, merge, main/workflow change,
deployment or automatic security-risk acceptance occurs.
**Production remains BLOCKED.**
