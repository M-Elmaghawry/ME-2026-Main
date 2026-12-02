# Phase 5C.5-B0 — React Router security remediation feasibility

2 December 2026, Asia/Riyadh. **PRODUCTION RELEASE REMAINS BLOCKED.**

**Recommend a coherent React Router/core + DOM 7.18.7 migration.** The isolated
application migration passes the required Windows and actual Debian 12 gates,
including the original 1,080-case alias matrix in Chrome, Edge and Chromium.
It removes all four Router advisory IDs. No candidate is applied to development.
The containment experiment demonstrates a useful matching boundary, but retains
the vulnerable dependency and introduces policy, rejected-page and maintenance
obligations. It is not the recommended permanent remediation.

## Repository and execution boundary

- Authorized Git root: `G:\ME-Website\ME-2026-Main\ME-2026-Main`.
- Branch: `fix/seo-language-consistency`.
- Starting checkpoint: `c89e7363acee9983decd5d255b4bbf45520e42a5`.
- Initial tracked/index state is clean. The sole untracked file is `tatus`;
  ignored roots are `dist/`, `dist-ssr/`, `node_modules/`, `public/optimized/`.
- Preservation inventory covers 489 tracked development files, `tatus`,
  30,433 ignored entries and all 325 tracked files of the independent outer
  checkout. No experiment installs or builds in either real checkout.
- Reviewed the development handover, Phase 5C.5-A security audit, and Phase
  5C.4-A through E, including their failed attempts and historical limits.
- Host default Node is 24.14.0. Accepted Windows runs explicitly select the
  existing verified portable **Node 22.23.5 / npm 10.9.9**, including child PATH.
  The PowerShell npm script is execution-policy blocked; npm's CLI is invoked
  through the selected Node executable. No execution policy is changed.
- All sources, installs, builds, mocks and diagnostic output are disposable:
  `%TEMP%\me-phase5c5b0-20261202\{baseline,migration,containment}`.
  Baseline API/browser controls use unchanged 6.30.6 and the preserved Phase E
  builds; baseline dependencies are a read-only-use junction to the existing
  installation. Both actual candidates receive fresh independent installs.
- Debian runs use separate `/phase5c5b0/migration` and `containment` directories
  in retained container `me-phase5c4c-c79b0211`. No repository is mounted there.
  Its only host mount remains the earlier temporary evidence directory.
  Network access is connected for registry installation/audits, then disconnected
  before functional/browser validation. No application ports are published.

## Fresh official advisory and registry verification

Retrieved all four official GitHub advisory API records and complete npm
registry metadata on 2 December. The decisive sources are:

- [Route matching: GHSA-x8j4-g9rr-8j87](https://github.com/advisories/GHSA-x8j4-g9rr-8j87).
- [Backslash navigation: GHSA-wrjc-x8rr-h8h6](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6).
- [Error deserialization: GHSA-337j-9hxr-rhxg](https://github.com/advisories/GHSA-337j-9hxr-rhxg).
- [Tab redirect: GHSA-7m2v-44vx-v55w](https://github.com/advisories/GHSA-7m2v-44vx-v55w).
- [Core registry](https://registry.npmjs.org/react-router),
  [DOM registry](https://registry.npmjs.org/react-router-dom), and
  [reviewed matcher fix](https://github.com/remix-run/react-router/commit/308d206e9afe75f8ac20f1028fe93491302bbf8c).

| Advisory | Installed 6.x affected range | First fixed 7.x | Application relevance |
| --- | --- | --- | --- |
| x8j4-g9rr-8j87 | `>=6.0.0 <7.18.3` | 7.18.3 | `matchPath` / `matchRoutes`; declarative matching and catch-all are reachable |
| wrjc-x8rr-h8h6 | `>=6.0.0 <7.18.0` | 7.18.0 | Link/useNavigate backslash handling; conditional untrusted-destination exposure |
| 337j-9hxr-rhxg | `>=6.4.0 <7.18.0` | 7.18.0 | Data-router error deserialization; current architecture lacks that pipeline |
| 7m2v-44vx-v55w | `>=6.4.0 <7.18.3` | 7.18.3 | Data/framework redirect handling; current architecture lacks that pipeline |

The matching advisory explicitly includes Declarative, Data, Framework and
unstable RSC modes. Browser or server impact depends on where matching runs.
It was updated `2026-12-01T18:28:26Z`; the first fixed release has not changed
since A. Its separate 8.x range is `>=8.0.0 <8.3.1`.

Both installed core/DOM are **6.30.6**, with `@remix-run/router@1.23.4`.
Registry `version-6` remains **6.30.6**, and no stable patched 6.x is advertised.
Both packages' current stable 7.x line is **7.18.7**. Core's unqualified `latest`
is **8.5.3**, while DOM's is 7.18.7: selecting `latest` independently would be
inappropriate. **A's 7.18.7 recommendation remains valid.** Its engines/peers
accept Node 22 and React/React DOM 18.3.1. Clean strict installs confirm the
actual dependency graph, rather than relying only on the metadata declarations.

## Existing routing architecture and protected behavior

`src/App.tsx` uses `BrowserRouter`; `src/app/RouteContent.tsx` renders lazy
pages through flat declarative `Routes` / `Route` entries from the shared
registry, including `*`. The shared-404 initial-path shortcut bypasses Routes
only while that initial path remains selected. It does not protect later client
matching. NavLink also consumes matching outside RouteContent.

`src/lib/navigation.ts`, `useLocalizedNavigation`, LanguageLink/Navigate and
LanguageContext preserve query/hash and locale semantics. This helper is not a
general URL sanitizer. CSR retains its existing query-language behavior;
the SSG URL strategy remains Arabic at the deployment root and English under
`/en/`. Language changes in SSG fetch the counterpart document, retaining
history state where required. `useContactRetryState` has its own raw navigate
call to invalidate stale drafts; a wrapper around only localized navigation
would miss it.

`ssg/entry-server.tsx` wraps CandidateApp in `StaticRouter`, initializes
page-specific i18n and renders finite checked-in routes offline. This is not a
public request-time SSR service. `ssg/entry-client.tsx` performs legacy
restoration, installs literal-index aliases and locale-history reconciliation,
then uses React 18 `hydrateRoot` under BrowserRouter with locale/deployment
basename and the server identifier prefix.

`ssg/route-alias.ts` canonicalizes only recognized directory `index.html`
aliases before initial routing and capture-phase history/pageshow handling.
It preserves query, fragment and state. CSR's inline `__spa` restoration checks
same origin/base before replaceState; SSG's `legacyDestination` also handles
legacy language URLs. Neither previously imposed a pathname-length boundary.

All Router imports were inspected across source, SSG, PoC, diagnostics and
tests. There is no createBrowserRouter migration requirement, loader/action
redirect flow, StaticRouterProvider or deserialized router-error payload. PoC,
comparison and pipeable diagnostic server imports still need export adaptation
even though those outputs remain outside deployment approval.

The experiments preserve the registry, canonical/hreflang/sitemap generation,
Arabic/English content, deployment bases, fonts, CSS, approved UI/motion,
hydration IDs and Contact retry/history/draft behavior on supported routes.

## Option A — coherent 7.18.7 migration

Pin **both** `react-router` and `react-router-dom` to `7.18.7`. Core becomes an
explicit direct dependency because server entry points import its StaticRouter.
Generate the lock using npm 10 without force, legacy-peer resolution, overrides
for one Router half, or a broad dependency update.

Required adaptations are small:

1. Replace four `react-router-dom/server` StaticRouter imports with
   `react-router`. The 7.x package no longer exports the old DOM server subpath.
2. Remove the two `BrowserRouter future={{ v7_startTransition: true,
   v7_relativeSplatPath: true }}` props in SSG and PoC clients. These are v6
   migration flags, not supported BrowserRouter props in this 7.x API.
3. Keep BrowserRouter, StaticRouter, Routes, Route and the existing application
   architecture. No data router or URL/content redesign is needed.

The flat route registry has a standalone `*`, not a nested multi-segment splat
with relative children. Existing parent/link/language tests and browser checks
pass with the new semantics. Transition scheduling, Suspense, SSR exports,
basename matching, catch-all behavior, history and hydration are exercised by
the checks below. React and React DOM stay 18.3.1.

Lock delta: root requirements, core and DOM records; removal of
`@remix-run/router@1.23.4`; addition of required `cookie@1.1.1` and
`set-cookie-parser@2.7.3`. No other existing package version changes; D's parser
override is preserved. The six changed/added/removed lock records include the
root record.

Candidate SHA-256:

```text
package.json      83da0cb984450800021070d0dca8fc011b8abb762d2e195cb22533f3abdeda87
package-lock.json ba7e301a4b4c9a5ee15cac4f54a10d8a95eb95aa7ad488299dac860cd05edd94
```

Fresh audits remove exactly **all four Router IDs**, add zero, and retain
**17 IDs / eight affected package names** overall (npm package aggregate:
1 critical / 4 high / 3 moderate). Omit-dev retains **two IDs / two names**:
i18next's `GHSA-6jcc-5g8w-32mx` and Zod's `GHSA-mrhx-c7xc-m3w5`.
Audit exit **1** remains expected and is not a passing security-release gate.
The independent A1/A2/A3 tooling proposals are not combined into this candidate.

## Option B — Router 6 pathname containment experiment

Manifest/lock remain byte-identical to development. A disposable
RouterPathBoundary sits immediately inside BrowserRouter and outside its
application consumers, including NavLink, SEO and Routes. It reads useLocation
before allowing those children to render. A rejected path renders a plain
non-routing alert, leaving the browser URL, query, fragment and history state
intact. It does not silently shorten a URL or match a fabricated replacement.

The policy checks the encoded pathname length **before decoding**, allows at
most **2,048 UTF-16 code units**, requires a leading slash, rejects malformed
percent encoding and literal/once-decoded backslashes, C0/space and DEL.
It decodes once for validation, without feeding the decoded value back into
Router or collapsing encoded slashes/double encoding. Query/hash are excluded
from the limit. The longest current generated alias pathname across the three
bases is **73 characters**, including `index.html`.

SSG also validates the full initial browser pathname before restoration/alias
work and hydration. Rejected initial URLs replace the root with the plain alert
and skip hydrateRoot, avoiding an intentional mismatch against the shared 404.
Legacy restoration from an accepted root may navigate to an overlong URL;
the destination boot rejects it before matching. CSR restoration runs before
BrowserRouter and the render boundary sees its restored path.

| Entry point | Experiment coverage |
| --- | --- |
| Initial CSR / `__spa` restoration | Boundary precedes all app matching consumers; restoration and long-path browser cases pass |
| Initial SSG/shared 404 | Initial full-path check, then boundary before CandidateApp; rejected paths skip hydration |
| Popstate / Back / Forward | BrowserRouter location update re-enters boundary before descendants; browser tests cover rejection and recovery |
| Programmatic navigation | Actual useNavigate tests cover normalized slash runs and overlong non-slash paths; raw Contact navigation remains inside boundary |
| Recognized aliases / locale history | Existing normalization/reload order retained; original alias matrices pass |
| Invalid routes / catch-all | Accepted bounded paths reach normal catch-all; rejected paths never render Routes or NavLink |
| Finite server generation | Inputs remain checked-in finite routes; no public SSR input is asserted safe |

Important limitations prevent treating this prototype as a permanent fix:

- All **four Router GHSAs remain installed**. Both audits retain the original
  **21 IDs / ten names**, omit-dev **six IDs / four names**. This boundary
  addresses matched-path complexity, not the other three vulnerable APIs.
- The initial SSG limit is on the full pathname, while BrowserRouter exposes
  a basename-relative path to the render boundary. Both are bounded, but a
  permanent policy should unify the full-path threshold across entry points.
- A future direct matchPath/matchRoutes call, matching consumer outside the
  boundary, data-router migration or public SSR endpoint needs separate review.
  The policy does not protect a general caller of the installed package.
- Legacy URL parsing, browser/history allocation and query/hash processing
  occur outside the matching boundary. They are not given a general resource
  exhaustion guarantee. GitHub Pages request limits are not credited.
- Initial rejected SSG URLs deliberately do not hydrate. Rejecting a history
  URL unmounts app descendants; returning remounts them. Supported Contact
  lifecycle flows pass, but arbitrary rejected-path state retention is not
  promised.
- The prototype's rejection text is English-only and has no recovery action.
  In CSR, placing SEO inside the boundary also prevents PageSeo from adopting
  a rejected URL: initial home metadata can remain. A production fallback needs
  deliberate localized recovery and noindex/canonical handling. Normal-route
  SEO passes; rejected-URL SEO is **not certified**.
- Short accepted paths still use the vulnerable algorithm. The cap limits its
  input size rather than changing its complexity. A 2,048-unit policy is an
  application decision, not an upstream security guarantee or a latency SLA.

This is evidence that current application matching can be bounded with a small
boundary, not approval to retain the vulnerable dependency. Since Option A is
feasible, no permanent containment or residual-risk acceptance is recommended.

## Bounded security tests and comparison

All API workloads use child processes with **four-second deadlines**, controlled
1,024/2,048/4,096/8,192 slash runs and finite case lists. No workload exceeds
8,200 pathname characters and no unbounded DoS attempt is run. The final direct
API probe uses `/about/` + an interior slash run + `x`, against a normal route
and catch-all. It invokes both affected exported APIs; containment calls the
actual transpiled policy before allowing either matcher.

Representative final Windows samples, milliseconds:

| Slash run | Original matchRoutes / matchPath | 7.18.7 matchRoutes / matchPath | Containment |
| ---: | ---: | ---: | --- |
| 1,024 | 5.22 / 1.89 | 3.15 / 0.21 | Accepted; 8.86 / 2.74 |
| 4,096 | 38.44 / 34.53 | 43.49 / 1.28 | Rejected before both APIs |
| 8,192 | 177.44 / 147.30 | 14.21 / 0.82 | Rejected before both APIs |

All children exit 0 within the bound. Separate finite matrices include normal
routes, malformed percent encoding, encoded slash patterns, language prefixes,
custom basenames and query/fragment splitting. Thirteen direct tests exercise
the actual containment policy, including 2,048 accepted / 2,049 rejected units,
controls, backslashes and double encoding. Samples varied under concurrent
build/browser load; timings demonstrate the mechanism, not production capacity
or a statistically established complexity slope. The upstream fix, audit
removal and application coverage are the primary remediation evidence.

Additional custom browser checks pass **86 cases each** for unchanged baseline,
migration and containment on Windows Chrome, and **86 each** for both candidates
on Debian Chromium. They cover initial CSR restoration, initial SSG direct
loads/refreshes, accepted/rejected history paths, Back/Forward, malformed and
encoded paths, both language prefixes, three SSG bases, and long query/hash
preservation. CSR is tested at its actual emitted root base.

Actual React/useNavigate/NavLink/Routes tests pass **five cases each** for all
three versions. They distinguish Router's own slash-run normalization from
a genuinely overlong resulting pathname, test malformed/encoded paths and
verify query/hash/history state and recovery after rejection. No production
test assertion is modified to achieve these results.

## Functional and cross-platform validation

Both candidates execute **fresh** `npm ci --engine-strict`, with lifecycle
scripts and optional dependencies enabled, on Windows and Debian 12 x64/glibc
2.36 using Node 22.23.5/npm 10.9.9. No Windows node_modules is used on Linux.
Strict install times: migration **97.720 s Windows / 51.520 s Debian**;
containment **99.723 s / 43.152 s**.

| Technical gate | Migration Windows / Debian | Containment Windows / Debian |
| --- | --- | --- |
| `npm ls --all` | Pass / pass | Pass / pass |
| Normal + forced-filesystem Arborist graph | Zero invalid required edges on both | Same |
| Full / omit-dev audit | Valid responses, exit 1; 17 / 2 IDs | Valid responses, exit 1; 21 / 6 IDs |
| `typecheck`, `typecheck:ssg`, `typecheck:poc` | All pass on both | All pass on both |
| `lint` | 0 errors / 8 existing warnings on both | Same after policy regex correction |
| `npm test` | 27 pass on each | 27 pass on each |
| `npm run test:ssg` after all required builds | 32 pass on each | 32 pass on each |
| `npm run build` | Pass on both | Pass on both |
| Repo/root/custom SSG + mocked SSG/CSR Contact builds | All pass on both | All pass on both |
| HTML UTF-8/NUL/replacement integrity | 278 clean on each | 278 clean on each |
| Native sharp PNG/WebP/AVIF, SWC, esbuild | Pass on both | Pass on both |
| Windows/Linux emitted JS/CSS/WOFF2 | 284/284 byte-identical | 284/284 byte-identical |

Each normal SSG variant produces **52 indexable + four auxiliary documents**
and **52 sitemap URLs**. Existing static-contract/font/asset tests verify
canonical/hreflang, reciprocal alternates, sitemap exclusions, bootstraps and
required assets. The optional `@img/sharp-wasm32` / `@emnapi/runtime` extraneous
diagnostics still recur in clean installs despite npm ls exit 0. The historical
missing Linux libc lock metadata and opposite-libc selection question are not
remediated or accepted by these successful glibc native checks.

| Browser suite, per candidate | Windows Chrome | Windows Edge | Debian Chromium |
| --- | ---: | ---: | ---: |
| Original corrected alias matrix | 1,080 pass | 1,080 pass | 1,080 pass |
| All-document hydration/navigation/input sweep | 222 pass | Covered only by alias suite | 222 pass |
| Wider interactions / language switching | 38 pass | Covered only by alias suite | 38 pass |
| Responsive course layout | 20 pass | Not separately repeated | 20 pass |
| Actual-font/hydration probe | 32 pass | Not separately repeated | 32 pass |
| Motion/no-JavaScript probe | 12 pass | Not separately repeated | 12 pass |
| Mocked Contact canonical / alias / CSR history | 40 / 40 / 40 pass | Not separately repeated | 40 / 40 / 40 pass |
| Paired visual comparisons against approved Phase E | 32 pass | Not separately repeated | 32 pass |

Versions: Chrome **158.0.8127.91**, Edge **158.0.4370.45**, Debian Chromium
**156.0.8078.114**. Alias totals are **6,480 passing cases across two candidates
and three browsers**. Contact totals are **480 mocked cases** across the two
candidates and Windows/Linux. Suites block external requests and use separate
mock builds; no live email submission is authorized or performed.

Alias suites retain all expected empty-404 negative controls, literal/canonical
forms, refresh, language, history/query/hash, metadata, SSR node/ID retention,
asset and reduced-motion assertions. Browser gates report no unexpected
recoverable hydration/bootstrap/local-asset errors. Edge is not represented as
having run the other complete suites. No Safari/Firefox, physical-device,
musl, live Pages or target-device LCP certification is claimed.

## Emitted assets and performance implications

Raw filenames/hashes are expected to change when Router changes a shared
chunk. Comparing only equal filenames would misclassify renamed imports as
independent application changes. Across CSR plus the four SSG variants,
**all 75 CSS/font entries remain byte-identical** for each candidate.
After normalizing generated import filename hashes, **140 migration JavaScript
chunks** and **154 containment chunks** match the baseline exactly.

Migration differences are concentrated in the main bundle and dependent export
bindings. The small NotFound/SEO chunks change imported minified export aliases;
the WhatsAppButton/Framer shared chunk changes React interop/initialization and
minified bindings, with a 14-byte raw increase. Its application source, React
and Framer versions remain unchanged. CSS/font identity, retained source hashes
and the 32-pair visual gates on each platform independently constrain the
approved UI. Cross-platform comparison covers all 284 emitted entries after
mock CSR generation, not merely equal-name subsets.

| Main chunk | Original raw / gzip bytes | Migration raw / gzip | Containment raw / gzip |
| --- | ---: | ---: | ---: |
| CSR | 229,460 / 76,313 | 248,016 / 82,808 | 229,891 / 76,496 |
| Repository SSG | 296,384 / 93,636 | 314,885 / 100,178 | 297,043 / 93,934 |

The migration adds roughly **18.5 KB raw / 6.5 KB gzip** to the entry chunk.
This is a reviewed cost, not byte identity or a cleared LCP budget. Root/custom
SSG builds pass and show the corresponding Router bundle change. Actual
target-device transfer/render/LCP acceptance remains a separate release gate.

## Failed attempts and diagnostic corrections retained

- Restricted registry/GitHub access initially fails; permitted network retries
  retrieve valid responses. Two custom browser runs started in the restricted
  environment stall before useful output and are explicitly interrupted; they
  are not counted as passes.
- Native Windows tar fails with list/Unicode handling (including a crash).
  The final Linux archives are regenerated using npm's Unicode-safe tar library;
  fresh Linux source/asset tests pass. No repository filename is changed.
- The first containment lint run rejects control-character regexes. The policy
  is rewritten using bounded character inspection; no lint rule is disabled.
- Initial Linux browser launches fail because root-owned Playwright temporary
  profile directories are unreadable to Chromium's `node` user. The wrapper
  changes ownership only for the newly supplied `/tmp/playwright_*` profile,
  then runs Chromium unprivileged. `--no-sandbox` is restricted to this isolated
  disconnected container. Complete unchanged suites subsequently pass.
- A custom CSR probe initially serves root-built assets at the repo subpath,
  then times out. The fixture is corrected to the actual CSR base; no app
  routing change is made. Its first report is retained.
- A custom Back test initially treats the previous rejection screen as readiness.
  It is corrected to wait for the committed expected state, retaining all
  query/hash/history assertions. All 86 containment cases then pass.
- An initial programmatic test incorrectly expects a slash run to remain long
  after useNavigate normalization. It is split into normalized-slash and
  genuinely long-text cases, retaining the policy assertions. An initial
  TypeScript-transpiled policy probe also lacked an ES target; the final probe
  uses ES2022, matching supported runtime capabilities. A baseline diagnostic
  reaches its assertions but leaves a Vite handle alive; final diagnostics
  close their resources and explicitly exit after successful assertions.
- Containment's first Windows Contact-alias run times out waiting for restored
  draft fields during the mobile English history case. The full unchanged suite
  subsequently passes 40/40 after the earlier heavy jobs finish. No application
  source, timeout, assertion or threshold changes between those attempts.
  Exact cause of that transient timeout is not established.

These attempts remain failures/setup limitations in local evidence; final passes
do not rewrite them. Original suites are not weakened, skipped or suppressed.

## Exact disposable project changes

**Migration, eight implementation files:**

1. `package.json` — pin DOM 7.18.7; add explicit core 7.18.7.
2. `package-lock.json` — npm-generated coherent dependency graph.
3. `ssg/entry-server.tsx` — StaticRouter import.
4. `ssg/compare-entry.tsx` — StaticRouter import.
5. `ssg/diagnostics/entry-pipeable.tsx` — StaticRouter import.
6. `experiments/bilingual-ssr/entry-server.tsx` — StaticRouter import.
7. `ssg/entry-client.tsx` — remove v6 future prop.
8. `experiments/bilingual-ssr/entry-client.tsx` — remove v6 future prop.

**Containment, five implementation files:**

1. `src/App.tsx` — boundary inside BrowserRouter.
2. `src/components/RouterPathBoundary.tsx` — new render boundary.
3. `src/lib/routerPathPolicy.ts` — new bounded validation policy.
4. `ssg/entry-client.tsx` — initial check and boundary.
5. `experiments/bilingual-ssr/entry-client.tsx` — boundary.

Each disposable baseline/candidate also gains only these diagnostic project
scripts: `scripts/test-router-security-b0.mjs` and
`scripts/test-router-programmatic-b0.mjs`. Existing tests remain unchanged.
In both built candidates, the existing image generator also rewrites
`src/data/imageManifest.json` from CRLF to LF: 44,346 to 42,428 characters,
with identical parsed JSON and identical text after newline normalization.
This generated source-file side effect is not a proposed implementation change
and is not copied back. The exact final candidate delta therefore includes
that file in addition to the implementation lists above.
Central prepare/adapt/validate/browser/benchmark/inspection runners, metadata,
source archives, logs and outputs live under the temporary evidence root.
None of these implementation or diagnostic files is promoted to development.

## Decision matrix

| Criterion | Option A: 7.18.7 | Option B: containment on 6.30.6 |
| --- | --- | --- |
| Security effectiveness | Removes vulnerable Router implementation | Bounds current app matching inputs; vulnerable code remains |
| Router GHSAs resolved | All four | Zero; matching exposure conditionally bounded |
| Remaining full / runtime IDs | 17 / 2 | 21 / 6 |
| Required implementation | Eight files; narrow imports/flags + coherent pair | Five files plus production rejection-policy/SEO/recovery work |
| Architecture compatibility | Existing declarative CSR/SSG and React 18 retained | Existing router retained; extra render/boot boundary required |
| Migration complexity | Small but major-version semantics need regression coverage | Small prototype; broad continuing boundary-coverage obligations |
| Functional results | Required common/browser gates pass | Supported-route gates pass; rejected paths intentionally skip/unmount hydration/app |
| SEO | Existing canonical/hreflang/sitemap gates pass | Normal gates pass; rejected CSR metadata needs further design |
| Performance | Fixes demonstrated matching cost; entry gzip +~6.5 KB | Tiny bundle delta; cap leaves bounded vulnerable algorithm |
| Maintenance risk | Upstream patched line; re-audit future updates | Every new matching entry point/destination requires review |
| Testing completeness | Windows + real Debian, three-browser alias matrix, full Chrome/Linux suites | Same normal gates, boundary/programmatic probes; explicit prototype limits remain |
| Recommendation | **Select for separately authorized implementation** | Retain as fallback research only; do not promote |

## Proposed minimal implementation and remaining release gates

Authorize a separate Router implementation batch containing exactly the eight
Option A implementation files, plus durable bounded regression tests and the
associated documentation. Regenerate/verify the reviewed lock using the same
runtime; require only the listed Router graph changes. Keep translation, form,
tooling, optional-dependency and performance work independently reviewable.
Repeat the same strict install, graph/audit, TS/lint/59-test, build, hydration,
alias, mocked Contact, layout/motion and visual gates against the exact final
implementation checkpoint, including cumulative testing when later security
batches are applied. Pinning a version does not replace rechecking advisories.

The current development checkout still uses **6.30.6** and retains **all 21
current findings**. This decision does not remediate that checkout or approve
release. Remaining blockers include all unapplied security work/owner decisions,
absolute target-device LCP, optional WASM/libc metadata disposition, live Pages
SSG alias/status/history and hosting cutover verification, provider
authorization, historical PoC integrity restrictions and separate production
approval. No residual security risk is automatically accepted.

Only this decision report and `docs/DEVELOPMENT-HANDOVER.md` are intended real
project changes. No application source/dependency/workflow/main change, PR,
commit, push, merge or deployment occurs. Stop at this report before any
permanent implementation. **Production remains BLOCKED.**

## Evidence and reproduction

Local evidence is retained at `%TEMP%\me-phase5c5b0-20261202`; Linux source,
builds and visual reports remain under `/phase5c5b0` in the stopped retained
container. Exported Linux logs, results and native/asset/integrity inspections
are under the temporary root's `linux/`. These are ephemeral local artifacts,
not portable committed evidence. This report preserves the decision, exact
implementation scope, versions, failure accounting and accepted coverage.

Core evidence includes `advisories/`, `metadata/`, `*-source-delta.json`,
`*-lock-delta.json`, `audit-summary.json`, `both-api-benchmark.json`,
`benchmark-actual.json`, `policy-tests.json`, `asset-analysis.json`,
`asset-summary.json`, `small-chunk-diffs.json`, `*-cross-platform-assets.json`,
`*-windows-inspection.json`, platform result JSON and `logs/`. Browser JSON,
screenshots and traces are inside each candidate's `dist-ssr/` tree.

Reproduction starts from the stated checkpoint in a disposable directory,
applies only the chosen file changes above, selects Node/npm explicitly and
runs the following common commands. Preserve all exit codes and audit JSON;
audit exit 1 with remaining findings must not abort evidence collection.

```sh
npm ci --engine-strict
npm ls --all
npm audit --json
npm audit --omit=dev --json
npm run typecheck
npm run typecheck:ssg
npm run typecheck:poc
npm run lint
npm test
npm run build
npm run build:ssg-candidate -- --variant repo --base /ME-2026-Main/
npm run build:ssg-candidate -- --variant root --base / --site-url https://example.com/
npm run build:ssg-candidate -- --variant custom --base /company/site/ --site-url https://custom.example/company/site/
npm run build:ssg-candidate -- --variant contact-fixture --config ssg/diagnostics/vite.contact.config.ts
npm run test:ssg
node scripts/test-static-route-aliases.mjs
node scripts/test-router-g1-browser.mjs
node scripts/test-contact-history.mjs
node scripts/test-contact-history.mjs --alias
node scripts/test-contact-history.mjs --csr
node scripts/test-ssg-interactions.mjs
node scripts/test-course-layout.mjs
node scripts/diagnostics/test-current-fonts.mjs
node scripts/diagnostics/test-home-motion.mjs
node scripts/test-parser-visuals.mjs
```

Supply the actual baseline site at
`dist-ssr/phase5c3-g4-1/baseline/site` for the existing paired visual script;
its historical G3/current label does not identify this run's Phase E inputs.
Select each installed browser with `CHROME_PATH`. Use a separate output copy or
retain each browser's command logs when the original suites share report paths.
The bounded custom probes described above should become durable tests in the
separate implementation batch; no test fixture or built site is deployable.

## Final preservation verification

The final comparison against the starting inventory finds only the handover
changed among all **489 pre-existing tracked development files**; this decision
report is the sole new project file. All **325 outer-main tracked files** and
all **30,433 ignored entry names/sizes/modification times** match their starting
inventory. Branch/HEAD remain exactly the requested checkpoint, nothing is
staged, both documents are UTF-8/NUL clean and `git diff --check` passes.

Protected SHA-256 values are unchanged:

```text
package.json      b787617150d93dbc647ad8a4e5c0dd712322ba7dc3fa4b9f769759a8815e2c7a
package-lock.json 23c59bbc599f97d8263d02c93482dc1ae442396047ee96c4456563f13fd80c64
deploy.yml        847e5d3296389dcfe76bee9b99b118fbf3cb557131bd0c2943647e9dc20e0b97
tatus             702d60f6154b8670b7ed8478c734f9e899ddcb8d27f4aa24bca6f0e30e75ffbe
```

The task container is stopped with evidence retained; Docker Desktop remains
available. No unrelated container is stopped or modified. No production
dependency/source change, PR, commit, push, merge or deployment is performed.
**Production remains BLOCKED.**
