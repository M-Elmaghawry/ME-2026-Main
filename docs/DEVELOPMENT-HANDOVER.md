# Development handover — bilingual SSR checkpoint

**PRODUCTION RELEASE STATUS: BLOCKED. Development checkpoint only.**

Updated: 2 December 2026, Asia/Riyadh. Phase 5C.5-B0.1 Router 7 migration applied and freshly validated; production remains blocked.

Subsequent checkpoint authorization: the development commit containing this
handover has message `checkpoint: preserve React Router 7 migration`. It
preserves the validated eight implementation files and both B0/B0.1 reports.
Record its full SHA from Git history and verify it against
`origin/fix/seo-language-consistency`. The uncommitted/no-commit/no-push
statements below describe the earlier validation phase. Only this separate
development checkpoint commit/push is authorized; no merge, deployment,
production approval or security-risk acceptance is granted.

Phase **5C.5-B0.1** applies the reviewed **react-router/react-router-dom
7.18.7** migration to development. See [the implementation, fresh audits,
platform/browser results and remaining gates](PHASE-5C5-B0-1-ROUTER-IMPLEMENTATION.md).
Branch/HEAD remain `fix/seo-language-consistency` /
`c89e7363acee9983decd5d255b4bbf45520e42a5`; all changes are uncommitted.
The exact eight-file B0 candidate is verified by hash before promotion and
again after the actual development strict clean install. Declarative routing,
React 18.3.1, URL/locale/base strategy, SSR/SSG, Contact lifecycle and approved
UI/motion are retained. No containment policy or data router is introduced.

Fresh before/after audits remove exactly **GHSA-x8j4-g9rr-8j87**,
**GHSA-wrjc-x8rr-h8h6**, **GHSA-337j-9hxr-rhxg** and
**GHSA-7m2v-44vx-v55w**, with zero added IDs. The current baseline is now
**17 IDs / eight package names**, npm aggregate **1 critical / 4 high /
3 moderate**. Omit-dev retains **two IDs** in i18next and Zod. Those and all
15 tooling IDs remain unresolved; audit exit 1 is not a release-security pass.

Fresh B0.1 validation uses **Node 22.23.5/npm 10.9.9** on Windows and actual
Debian 12 x64/glibc. Strict installs, normal/forced graphs, all three TS
checks, lint (0 errors/8 existing warnings), **59 Node tests per platform**,
CSR and repo/root/custom/mock builds pass. The copied code/lock bytes match
the final applied source; B0 experiment passes are not reused as acceptance.
All three browsers — Chrome, Edge and Debian Chromium — pass their complete
**1,080-case alias matrix**, **222-case hydration/navigation sweep**, all
Contact/motion/font/layout/interactions checks, and **32 visual pairs** each.
Total: **3,240 aliases, 360 mocked Contact cases with zero email requests,
96 visual pairs and 258 additional bounded path cases**. All 278 HTML documents
per copy are integrity-clean; **284/284 JS/CSS/font entries** match across
Windows and Debian. The 168 normal SSG metadata blocks/document contracts and
all three sitemap XML files match the approved pre-migration baseline.
The implementation report records diagnostic-root/summary-helper corrections;
no original test assertion or threshold changes.

The main JS entry grows about **18.5 KB raw / 6.5 KB gzip** versus the
approved pre-migration baseline; CSS and fonts remain unchanged. No separate
LCP measurement is claimed. Existing optional WASM extraneous diagnostics and
Linux libc metadata/selection findings remain open.

Next: review this uncommitted Router implementation, then continue separately
scoped tooling and translation/form remediation with cumulative validation.
Remaining security decisions, target-device LCP, live Pages/SSG/provider
readiness, historical PoC integrity restrictions and separate production
approval remain blockers. The B0 report and `tatus` are preserved; main and
the production workflow are unchanged. No PR, commit, push, merge, deployment
or security-risk acceptance occurs. **Production remains BLOCKED.**

The B0 and earlier summaries below are historical; their statements that
Router 6 remains installed describe their own checkpoints, before B0.1.

Phase **5C.5-B0** recommends a coherent **react-router/react-router-dom
7.18.7** migration. See [the decision, exact disposable changes, security
comparison, platform coverage and retained failures](PHASE-5C5-B0-ROUTER-DECISION.md).
The verified development baseline is `fix/seo-language-consistency`, HEAD
`c89e7363acee9983decd5d255b4bbf45520e42a5`. Only this handover and the new B0
decision report change in the real checkout; neither experiment is promoted.

Fresh official advisory/registry verification still identifies **7.18.3** as
the matching-security floor and **7.18.7** as the current compatible 7.x line;
there is no advertised fixed 6.x release. The migration changes the coherent
dependency pair, four StaticRouter server imports and two v6 future props,
retaining declarative routing, React 18, approved URLs/content and SSR/SSG.
Its fresh audits remove all **four Router IDs**, leaving **17 total / two
runtime IDs**, with no new IDs. Audit exit 1 remains a residual-security result.

Both independent candidates pass strict fresh Windows and actual Debian 12
installs with **Node 22.23.5/npm 10.9.9**, normal/forced graph checks, all three
TS checks, lint (0 errors/8 existing warnings), **59 Node tests per platform**,
CSR and repo/root/custom/mock SSG builds. Each has **278 integrity-clean HTML
files** per platform and **284/284 byte-identical Windows/Linux JS/CSS/font
entries**. Both pass **1,080 alias cases each** in Windows Chrome, Edge and
Debian Chromium (6,480 total), full Chrome/Linux hydration/navigation, motion,
layout, fonts, **480 total mocked Contact cases**, and **128 total visual
pairs**. Edge's other complete suites are not separately repeated. The report
retains the containment Contact timeout, Linux profile-ownership failures and
custom diagnostic corrections; no existing assertions are weakened.

Bounded matchPath/matchRoutes probes and browser/programmatic tests support
the migration's matching fix. A separate 6.30.6 boundary experiment rejects
overlong/malformed pathnames before app matching while retaining query/hash.
It leaves all 21 IDs installed and has explicit full-versus-relative policy,
rejected-page SEO/recovery, hydration and future-entry-point limitations.
Containment is fallback research, not the selected permanent remedy. The
migration's main chunk grows about **18.5 KB raw / 6.5 KB gzip**; CSS/fonts are
unchanged. This is not target-device LCP approval.

Next: separately authorize the narrow eight-file Router implementation and
durable regression tests, then revalidate the exact applied checkpoint and
cumulative later batches. The actual development dependencies remain
**6.30.6 with all 21 findings**. Tooling/i18next/Zod decisions, optional
WASM/libc disposition, target-device LCP, live Pages/SSG/provider readiness,
historical PoC restrictions and separate production approval remain open.
No risk acceptance, main/workflow change, PR, commit, push, merge or deployment
is performed. **Production remains BLOCKED.**

The Phase A and earlier summaries below retain their historical scope and
validation results. B0 now supplies the requested Router decision.

Phase **5C.5-A** records the fresh security baseline and proposed remediation
matrix in [the security audit](PHASE-5C5-A-SECURITY-AUDIT.md). Its assessment
baseline is `fix/seo-language-consistency`, HEAD
`1f88f0f55db6432a56c4e39ab361364bd3da228f`. Only the new audit report and this
handover change in A. The separately authorized documentation checkpoint
containing these two files has message
`checkpoint: preserve Phase 5C.5-A security audit`; record its full SHA from
Git history and verify it against `origin/fix/seo-language-consistency`.
Historical no-commit/no-push statements describe the read-only assessment
before this checkpoint request. No source/dependency remediation, merge,
deployment or risk acceptance is authorized. Raw disposable experiments remain
local temporary evidence and must be regenerated on another computer.

The recorded **18-ID baseline is superseded by 21 current IDs** across ten
package names: npm aggregate **1 critical / 5 high / 4 moderate**. The initial
fresh response had 19; two Router advisory database entries published during
the review appear in later candidate responses and are confirmed by refreshing
the unchanged development checkout. The additions are **GHSA-ghv9-86vm-4v8m**
(Windows cross-spawn batch argument injection), **GHSA-7m2v-44vx-v55w**
(data-mode tab redirect) and **GHSA-x8j4-g9rr-8j87** (route-matching ReDoS).
None of the original 18 disappears. Omit-dev now reports **six IDs / four
runtime package names**. Prior G1/G2/G3/D removals remain absent.

The new matching finding affects **declarative routing too**. Bounded installed
API tests show the problematic catch-all matching behavior; a same-origin
4 KB CSR restoration path reaches actual routing. The offline SSG build uses
finite routes, and the shared-404 initial render has a shortcut, but normal
client/history matching still requires treatment. Live-host URL limits are
unverified. The audit classifies this as a **release blocker pending a reviewed
fix or validated containment**, without claiming a demonstrated production
outage. No patched 6.x release is advertised. The current security floor is
**Router 7.18.3**, not 7.18.0; a coherent 7.18.7 migration requires explicit
server-import/future-flag review and full application regression. Unused
data-router error/redirect paths remain distinct low-relevance findings;
translation/form residuals have specific conditional boundaries, not acceptance.

Three independent **disposable Windows** candidates pass strict clean installs,
normal/forced graph checks, all three TS checks, lint with identical 212-file
coverage/diagnostics (0 errors/8 existing warnings), **59 Node tests each**,
CSR and repo/root/custom/mock SSG builds, integrity, and relevant browser gates.
They propose: (A1) **cross-spawn 7.1.0**, one lock record; (A2) **humanfs 0.16.8,
brace 1.1.21, JS-YAML 4.3.2** plus required core/types helpers, five records;
(A3) **Browserslist 4.28.7 / mapping 2.11.0** plus three required target-data
floors, five records. Final manifests and D's parser override are unchanged.
Fresh candidate audits retain **20 / 10 / 18 IDs**, with only intended removals
and no new IDs against the refreshed baseline. **234 / 234 / 284 emitted assets**
match E exactly; A3 has 32 pixel/geometry-identical visual pairs and 120 mocked
Contact cases with zero email requests. These locks are not promoted, not
tested cumulatively, and not newly Linux-certified. Their union would leave
six runtime IDs; the actual development checkout still has all 21 findings.

Next: review the matrix and B0 Router containment/migration decision, then
authorize narrow B1/B2/B3 implementation batches with cumulative and Debian
validation. No automatic risk acceptance is granted. Target-device LCP,
optional WASM/libc findings, live Pages SSG behavior, hosting/provider
authorization, historical PoC restrictions and separate production approval
remain unresolved. Main, the workflow, prior reports and local `tatus` are
preserved. **Production remains BLOCKED.**

The E and earlier summaries below retain their historical validation results;
their 18-ID audit counts are not the current security baseline.

Phase **5C.4-E** closes the original alias-page lifecycle finding and the
homepage reduced-motion visibility gap. See [the investigation, exact changes,
cross-platform results and retained failed attempts](PHASE-5C4-E.md).
Phase E's validation baseline is `fix/seo-language-consistency`, HEAD
`cdbb6829b3614c0d6a534b68428300ee2bf0098e`. The separately authorized
development checkpoint containing this handover preserves the six intended E
files with message `checkpoint: preserve alias and accessibility fixes`.
Record its full SHA from Git history and verify it against
`origin/fix/seo-language-consistency`. Historical uncommitted/no-commit
statements in E describe validation before this checkpoint authorization.
The checkpoint authorizes no merge, deployment or production release.

The permanent alias test now isolates each expected empty-404 browser error
document in a separate page and closes it before continuing. All original
assertions remain. The **corrected original suite passes 1,080 cases each** in
Windows Chrome, Windows Edge and actual Debian 12 Chromium. This supersedes
the historical C/D diagnostic-only pass, without rewriting those reports.

The home hero's SSR opacity override previously stopped matching Framer's
spaced inline styles during hydration. Reduced-motion configuration retained
the delayed opacity entrance, temporarily concealing essential content after
SSR paint. One hero class and one reduced-motion CSS rule keep that content
visible and untranslated throughout SSR/hydration and CSR first render.
Normal-motion variants/timing, approved layout, fonts and content are unchanged.
All three browsers pass **12 SSG motion/no-JavaScript cases and four additional
CSR motion cases each**, with zero non-fully-opaque reduced-motion H1 frames.

All three TypeScript checks, lint (0 errors/8 existing warnings), **59 Node
tests per platform**, CSR and repository/root/custom/mock SSG builds pass on
Windows and Debian. Each platform's **278 generated HTML files** is UTF-8/NUL
clean; canonical/hreflang/sitemap/static-asset guards pass. All **284 emitted
JS/CSS/font entries** match across platforms. **64 visual pairs** pass with
zero geometry differences; two earlier Windows geometry-only failures and
missing-fixture prerequisite failures are retained and explained in E.
**360 mocked Contact cases** across the three browsers pass, including retry,
draft invalidation and history, with zero email requests. Existing wider
interactions, responsive course layout and actual-font probes pass on all
three browsers; extra Windows/Linux 222-case hydration sweeps and 12-case
browser-locale checks pass.

Dependency versions and overrides remain exactly D's. The **18 remaining
security advisory IDs**, absolute **target-device LCP readiness**, optional
WASM/libc metadata findings, live-host/SSG/provider readiness and separate
production approval remain unresolved gates. Next: review E, then perform
the separately scoped final security and performance reviews. Main, the
production workflow, prior reports and untracked `tatus` are preserved.
Only the separately requested development checkpoint commit/push is authorized;
no merge or deployment is authorized. **Production remains BLOCKED.**

The following phase summaries preserve the historical D/C/B results and limits.

Phase **5C.4-D** applies the narrowly scoped parser correction. See
[the alternatives, exact lock diff, security comparison and validation](PHASE-5C4-D.md).
The old Typography-parent override is replaced by the explicit version-qualified
rule `postcss-selector-parser@^6.0.0: 6.1.5`. All three known consumers now share
the existing patched root **6.1.5**; both vulnerable 6.1.2 copies are gone.
Typography **0.5.19**, Tailwind **3.4.19**, postcss-nested **6.2.0** and all
other package versions remain unchanged. The npm-generated lock removes two
parser records and updates the root parser's shared dependency classification.
No application, content, CSS, font, workflow or original test source changes.

Node **22.23.5/npm 10.9.9** clean installs and all three TS checks, lint
(0 errors/8 existing warnings), **59 Node tests per platform**, CSR/SSG builds
and HTML guards pass on Windows and Debian 12 x64/glibc. All **188 JS/CSS/WOFF2
entries per platform** match C exactly. Typography and RTL/LTR/motion utility
fixtures are byte-identical. **64 visual pairs**, 64 current-font probes, 40
course-layout cases, 76 wider interactions and **200 mocked Contact cases across
both platforms** pass. Linux's complete C diagnostic alias matrix passes
**1,080 cases** on the completed run; its first D attempt reached the runner
deadline and is retained as a failed/timeout attempt. This does not fix or
reclassify the original alias harness. The C reduced-motion timing observation
and absolute LCP readiness remain separate.

Full/targeted trees and `npm explain` pass in the candidate and final development
installation. Normal and forced-filesystem graph loads now agree on the
explicit parser requirements and have **zero invalid required edges**. The two
optional WASM extraneous diagnostics and Linux libc metadata findings remain
unresolved. Fresh audits remove **GHSA-rj75-hqrm-r3gf** and
**GHSA-w9m9-85wc-3x92 globally**, leaving **18 IDs across nine affected package
names (4 high / 5 moderate)** with no added IDs. This is scoped parser
remediation, not acceptance of residual security risks.

D changed only `package.json`, `package-lock.json`, this handover and the new
D report. The separately authorized B/C/D GitHub checkpoint preserves those
changes, the B/C reports, compact evidence and portable diagnostic helpers.
See [checkpoint contents, reproduction and Phase E entry points](phase5c4-checkpoint/README.md).
Its parent is `ff6e05783f9f634f8ce612e2f16f81af95f633dd`, the Phase A checkpoint.
The checkpoint commit containing this handover identifies the new SHA without
a self-referential hash; verify it against `origin/fix/seo-language-consistency`.
Historical no-commit statements in B/C/D describe those phases, before the
separate checkpoint authorization. `tatus` remains local and unstaged.
Main and the production workflow are untouched. No merge or deployment is authorized.
**Production remains BLOCKED.**

The following phase summaries preserve their historical results; D's current
dependency and security position is the one stated above.

Phase **5C.4-C** executes the unchanged checkpoint on **actual Debian 12 Linux
x64 / glibc 2.36**, in a disposable Docker container, with **Node 22.23.5 /
npm 10.9.9**. Docker Desktop was initially stopped and was successfully started;
Linux availability is no longer an untested assumption on this computer.
See [the environment, results, evidence and limits](PHASE-5C4-C.md).
Two independent strict clean installs pass, with unchanged manifest/lock hashes.
All three TypeScript scripts, lint (0 errors/8 existing warnings), **59 Node
tests**, CSR and repo/root/custom SSG builds, and the mocked Contact fixture
build pass. All **251 CSR/candidate/fixture HTML files** are UTF-8/NUL clean;
each SSG base has 52 indexable plus four auxiliary documents and 52 sitemap
URLs. The **188 JS/CSS/WOFF2 output entries** across CSR and three SSG builds
are byte-identical to fresh Windows builds of the same source/runtime versions.

This clears the executed Linux glibc install/build/native checks, **not the
dependency-consistency/security or release gates**. The forced-filesystem
Arborist graph reproduces B's invalid Tailwind parser edge on Linux, while the
fresh hidden-lock path passes. Both extraneous WASM descendants recur. Both
glibc and musl sharp/libvips variants install on glibc because their locked
libc metadata is missing; actual loaded objects are the correct glibc binaries
and PNG/WebP/AVIF, SWC and esbuild smoke checks pass. Musl execution and other
architectures remain untested. Fresh installed/lock audits retain exactly
**20 advisory IDs across ten package names (4 high / 6 moderate)**, with no
new IDs or risk acceptance. No dependencies, overrides, production workflow
or main files change. Linux Chromium passes **200 mocked Contact cases**, 38
wider interactions and 20 course-layout cases. The original alias harness
aborts on an asynchronous empty-404 navigation; a disposable derivative using
a separate page for that negative control passes all **1,080 cases**. This is
not an unmodified-harness pass. An extra 32-case font probe verifies the actual
custom fonts but fails four immediate reduced-motion home visibility checks;
timed Linux and Windows controls show the same existing delayed entrance,
followed by visible headings. Neither observation is silently repaired or
accepted. See C for the original failures, timings and coverage limits.
The mocked CSR control adds 27 integrity-clean documents, for **278 clean
generated HTML files** across all normal and mock outputs scanned in C.
The test container is stopped with evidence retained; Docker Desktop remains
available. The Phase 5C.4-B report, `tatus`, ignored-file inventory and tracked
main files are preserved. Only this handover and the new C report change in C.
**Production remains BLOCKED.**

Phase **5C.4-B** is a completed dependency investigation, **not an applied
dependency correction**. See [the findings, disposable experiments and Linux
validation plan](PHASE-5C4-B.md). The correct local development root is
`G:\ME-Website\ME-2026-Main\ME-2026-Main`, branch
`fix/seo-language-consistency`, HEAD
`ff6e05783f9f634f8ce612e2f16f81af95f633dd`. The independent outer checkout
remains on main. Existing untracked `tatus` was preserved: tracked files were
clean before this phase, but the complete working tree was not clean.

The machine defaults to Node 24.14.0/npm 11.9.0. The existing portable Node
**22.23.5/npm 10.9.9** was used for two independent successful strict clean
installs in disposable copies, with unchanged manifest/lock hashes. Fresh
normal npm 10 tree commands exit 0 but still list the two extraneous WASM
packages. Forcing Arborist to read the filesystem reproduces the invalid
Tailwind parser edge even in both clean installations: Typography's scoped
override context propagates through its Tailwind peer edge. The older local
installation has an unusable hidden lock and therefore exposes this path in
ordinary `npm ls`. **A fresh install does not close the graph-consistency gate.**
Both optional WASM descendants also recur after clean installs, so they are
not established as accidental manual additions. Neither package is added as
a direct dependency or removed from the development installation.

At the end of B, both vulnerable 6.1.2 paths and all 16 missing Linux `libc`
fields remained unchanged. Its disposable resolver experiments yield
only a partial parser correction; no complete minimal patch is accepted.
Windows native sharp/SWC/esbuild smoke checks pass. At the end of B, real Linux
execution remained unverified: Docker's Linux daemon was unavailable and WSL's
inventory listed only docker-desktop. C subsequently starts Docker and executes
the Linux checks described above. No production workflow was used as a test
runner. This phase creates only documentation as project-file changes; its
report also discloses one accidental rewrite of an ignored diagnostic CSS
fixture matching the published G4.1 baseline. No dependency repair, commit,
push, release approval or deployment is authorized by these findings.

Phase **5C.4-A** adds SSG-only literal `index.html` alias normalization before
hydration and history traversal. See [the implementation, validation and hosting
limitations](PHASE-5C4-A.md). Canonical URLs, SSR, SEO, fonts/design and the
G1–G4.1 dependency manifest/lockfile/overrides remain unchanged. Production is
still **BLOCKED**. After requesting the local correction, the user separately
authorized committing/pushing the completed updates to the development branch;
this does not authorize merging into main, deployment or production release.

Local 5C.4-A evidence: **59 Node tests, 1,080 alias matrix checks, 240 Contact
history cases, 38 wider interactions, 20 course-layout cases, 12 browser-locale
checks and 32 visual pairs pass**. All three TS checks/lint/CSR and documented
SSG build commands pass. The candidate/fixture's **224 HTML files are UTF-8/NUL
clean**; CSS/fonts, metadata and sitemap remain unchanged. The independent
`npm ls --all` check at that checkpoint reported two extraneous optional packages
and a Tailwind parser override diagnostic. The unchanged historical POC has ten NUL
bytes in two HTML files despite its build exit 0; it is not the candidate and
must not be published. Both findings are detailed in the current phase report.

- Repository: https://github.com/M-Elmaghawry/ME-2026-Main
- Development branch: `fix/seo-language-consistency`
- Current checkpoint: the development commit containing this handover, with message
  `checkpoint: preserve Linux validation and parser remediation`.
  After cloning, record its full SHA with `git rev-parse HEAD` and verify it matches
  `origin/fix/seo-language-consistency`. The final checkpoint report supplies the SHA.
- Phase 5C.4-A starting/device-transfer checkpoint:
  parser-remediation parent **`ff6e05783f9f634f8ce612e2f16f81af95f633dd`**;
  the earlier transfer checkpoint is
  **`fd068038648373ac720883ab7084f90b09f9b8af`**, with message
  `checkpoint: preserve G1-G4.1 remediation for device transfer`.
- Previous checkpoint SHA: **`c2599aedf203a51f29382ae17370e5f23cc902c3`**. That implementation snapshot uses
  `checkpoint: preserve bilingual SSR development and release blockers`.
  A following documentation-only commit records this SHA without changing runtime code.
- Pre-transfer branch tip: `de485daffaf72be29a1a2118dcc01e1aa7823755`.
  The current checkpoint includes the subsequent approved B/C/D source changes
  and E/F audit reports; it is a development backup, not a production release.
- This G1/G1.1/G2/G3/G4.1 checkpoint is based on **`eafb491eb754dee9ba5bb4ea0d42a0e174248455`**.
  Router DOM/core remain 6.30.6 and remix router is 1.23.4. G1.1 fixes the ambient
  number-locale mismatch with explicit Western course-count formatting and
  completes the interrupted browser gate. **Local functional checks PASS;
  recommended for review, not production release.** See the historical
  [G1 report](PHASE-5C3-G1.md) and current [G1.1 report](PHASE-5C3-G1-1.md).
  G2 adds Vite 7.3.8/PostCSS 8.5.33, esbuild 0.28.2, Nano ID 3.3.20 and reviewed
  source-map-js 1.2.4. Its local gates pass; see [G2 results and LCP limits](PHASE-5C3-G2.md).
  G3 aligns the TypeScript ESLint family at 8.73.0, with supported minimatch
  11.0.9/brace-expansion 5.1.0 and one glob helper. Local checks pass with the same
  lint file coverage/diagnostics and byte-identical runtime assets; see
  [the G3 report](PHASE-5C3-G3.md). ESLint/TypeScript and rules remain unchanged.
  G4's version-qualified key failed historically; [G4.1](PHASE-5C3-G4-1.md)
  removes it and validates a parent-name-scoped child override. The manifest is
  consistent and Typography's parser is now 6.1.5. Typography stays 0.5.19 with
  direct requirement ^0.5.16; Tailwind/postcss-nested parser copies stay 6.1.2.
  Scoped local checks pass, but the global parser advisory IDs remain open.
  This source checkpoint is prepared for transfer on the development branch;
  it is not a production release. Statements about uncommitted files/no commits
  in individual phase reports describe their validation runs before this backup.
- Previous development baseline: `616197ee00442cf90a38436a52f6f994b9b84e0a`.
- Verified production/main baseline during audit:
  `77ba313d8617a082d349f383e876ac34013eb551`, successful Pages workflow
  [45142045741](https://github.com/M-Elmaghawry/ME-2026-Main/actions/runs/45142045741).

## Current implementation and completed work

Phase 5B bilingual SEO/navigation work and the Phase 5C.1 isolated experiment are
preserved. Phase 5C.2 implements a separate production SSG **candidate** using
React/React DOM 18.3.1, TypeScript and Vite. Arabic retains existing paths; English
uses `/en/`. It generates 52 indexable documents plus four noindex auxiliaries.
Repository, root and arbitrary subpath builds total 168 HTML documents.

The React 18 NUL-byte renderer issue is resolved in the candidate with
`react-dom/server.browser`, `renderToReadableStream`, `allReady`, strict streaming
UTF-8 decoding and permanent integrity guards. No React internals were patched.
Phase 5C.2-F fixes initial retry-draft hydration recovery, reduced-motion visibility
and font delivery. Typography remains **Noto Sans Arabic and Inter**.

Phase 5C.3-A is a completed audit with a **BLOCKED** release conclusion.
Phase 5C.3-B locally fixes its two Contact history/draft regressions; see
[implementation and validation](PHASE-5C3-B.md). Its approved source and tests are
included in this development checkpoint. Release remains BLOCKED by the gates below.
Phase 5C.3-C adds locale-aware preload/decode hints and removes unnecessary Noto
downloads measured on English mobile pages. Its initial failed CLS/LCP findings
are preserved in the [historical font report](PHASE-5C3-C.md).
Phase 5C.3-D clears the targeted local performance gate with a scoped Workshop
badge fallback correction. Nine cold runs give maximum CLS 0.001565; English
Training LCP is 1,924 ms median and 2,064 ms maximum. The earlier consistent
516 ms slowdown is not reproduced in the larger balanced comparison. See the
[current performance report](PHASE-5C3-D.md). All approved Phase 5C.3-B/5C.3-C/5C.3-D
source, tests and compact evidence are included in this development checkpoint.
Phase 5C.3-E completed a clean Windows Node 22.23.5/npm 10.9.9 verification and
dependency/hosting audit; [its report](PHASE-5C3-E.md) is now preserved under docs.
Phase 5C.3-F completed read-only security triage and a staged remediation plan;
see [the assessment](PHASE-5C3-F.md), [all 24 package classifications](phase5c3-f/FULL-CLASSIFICATION.md)
and [exact proposed strategy](phase5c3-f/REMEDIATION-PLAN.md). F itself upgraded no
dependency and resolved no advisory. The subsequent explicitly authorized G1
updates only Router DOM/core to 6.30.6 and remix router to 1.23.4. Fresh audits
remove GHSA-jjmj-jmhj-qwj2 and GHSA-2j2x-hqr9-3h42, leaving 38 unique advisories
across 23 affected package names. G1's initial browser stop was caused by
unqualified course-count formatting (`٣٠٠` in SSR versus `300` in the browser),
already present in the checkpoint. The separately authorized G1.1 replaces six
CourseDetail call sites with a shared en-US/latn count formatter, preserving
Western course counts in both languages and leaving Arabic currency/dates alone.
All **53 Node tests, three TS checks, lint (0 errors/8 existing warnings), CSR
and four candidate/fixture builds pass**. The **352 passing browser cases** cover
all-page hydration/refresh and bounded query probes (222), existing interactions
(38), SSG/CSR contact history (40 each), and three browser locales (12). Four local
before/after course/service screenshot pairs have zero exact pixel and geometry
differences. The default-locale hydration gate is now clear; no browser-locale
matching workaround or SSR suppression was used. G1's local functional acceptance
is locally accepted per the G2 authorization. G2 then updates Vite/PostCSS and
their reviewed compatible leaves, removing 16 further advisory IDs. There are
now **22 IDs across 18 affected package names (4 high, 14 moderate)**. All 53 Node
tests, TypeScript, lint, CSR and four candidate/fixture builds still pass; all
224 HTML files pass integrity checks. The 352 functional browser cases and 20
course-layout cases pass, plus 12 font-aware visual pairs, six language/Back font
checks and six mixed-script checks. JS/CSS/font output assets are byte-identical
to preserved G1.1. Geometry and font usage are unchanged; the largest visual
difference is eight animated-indicator pixels (0.000556%). The local performance
sample has identical font requests/preloads/transfers and maximum CLS 0.001352.
English Training median LCP is 2,752ms baseline / 2,844ms G2 on this device; neither
clears the old 2,500ms target. See [the G2 report](PHASE-5C3-G2.md) for all timings,
sample limits and the scoped local acceptance recommendation. That G2 stage did
not implement G3/G4 or major migrations, or grant security-residual/production approval.
Subsequent authorized G3 completes the **TypeScript ESLint family only** at
8.73.0, retaining ESLint 9.39.4 and TypeScript 5.9.3. The new supported glob
subtree resolves minimatch 11.0.9, brace-expansion 5.1.0 and glob-match helper
1.1.0; unrelated ignore/glob/tooling refreshes were excluded. Fresh audit removes
GHSA-g3hv-75wg-m249 and GHSA-jxxr-4gwj-5jf2, leaving **20 unique IDs across
11 package names (4 high / 7 moderate package totals)**, with no new IDs and all
G1/G2 resolved IDs still absent. All 53 Node tests, three TS checks, lint,
CSR/SSG builds and 224 HTML integrity checks pass. Lint's **201 files, zero
errors and eight warnings** match the baseline exactly. **90 targeted browser
cases** pass; CSR/SSG JS/CSS/fonts are byte-identical to G2. G4 and unrelated
residual tooling cleanup remain unimplemented. The independent LCP concern was
not re-measured or resolved. G3's scoped local acceptance is recommended for
review, not production or residual-risk signoff.
G4 was subsequently attempted and stopped on the requested dependency-conflict
condition. Latest registry Typography 0.5.20 still pins parser 6.0.10; parser
6.1.5 is available, but the proposed parent key @tailwindcss/typography@0.5.19
conflicts with the direct ^0.5.16 requirement under npm 10.9.9. No G4 parser was
installed, no advisory was resolved, and no G4 acceptance suite was completed.
The existing Typography package is not registered in application Tailwind;
an isolated prose CSS baseline was captured for a future compatibility check.
That stopped attempt is preserved in [G4](PHASE-5C3-G4.md) as historical evidence.
The subsequent authorized [G4.1 retry](PHASE-5C3-G4-1.md) successfully applies the
parent-name-scoped child override, without changing the direct Typography spec
or parent version and without hand-editing the lock to force resolution.
Typography's parser changes from 6.0.10 to 6.1.5; the two other copies remain
6.1.2 to preserve this task's narrow scope. npm ci and both dependency-tree checks
pass. The exact advisory-ID set stays at **20**, while affected-package names
fall from 11 to **10 (4 high / 6 moderate)** as Typography's row clears. Global
parser remediation is not complete. No previously fixed ID returns.
All 53 Node tests, three TS checks, lint, CSR/SSG builds and 224 HTML integrity
checks pass. The isolated activated Typography fixture is byte-identical at
57,371 CSS bytes; application JS/CSS/fonts are byte-identical to G3. **320
functional/layout browser cases and 32 visual pairs pass**, with zero geometry
change and maximum pixel difference 0.296512% confined to existing dynamic home
content. No application styling/timing was changed. npm 10 automatically omitted
libc metadata from 16 optional Linux lock records; versions are unchanged, but
Linux selection implications remain unverified. G4.1 is recommended only for
scoped local review. LCP and all other release gates remain open.
The existing `build`/`build:gh-pages` commands and active Pages workflow still
produce the existing CSR site. No SSG deployment switch has been activated.
The later D phase supersedes G4.1's remaining-parser status: all three consumers
now share 6.1.5 under the explicit 6.x policy and both global parser advisory
IDs clear. The G4/G4.1 reports remain historical; no earlier result is rewritten.

## Known blockers — unresolved

1. **Optional platform-selection decisions and target coverage remain open.**
   Phase 5C.4-C verifies actual Debian 12 x64/glibc execution with Node
   **22.23.5 / npm 10.9.9**, two clean installs, native smoke checks and the
   technical gates above. This supersedes the earlier lack of Linux execution
   evidence; Windows-only success is not being reused as a Linux result.
   Locked jsdom needs at least Node **22.22.2** within Node 22. Both libc variants
   of sharp/libvips install on glibc, while the glibc runtime loads correctly.
   D clears B/C's parser override/graph inconsistency on Windows and Linux.
   G4.1's 16 omitted libc fields and unnecessary opposite-libc installation
   still require review or explicit disposition. No optional-platform risk is
   automatically accepted; musl and other architectures remain untested.
2. **Live hosting alias policy still needs verification.** Phase 5C.4-A fixes
   literal `index.html` routing/hydration locally for generated Arabic/English
   pages on repository, root and custom bases. It uses `history.replaceState`,
   not an HTTP 301 redirect. Live Pages responses and any separately desired
   host/edge redirect remain unverified; see [the current alias report](PHASE-5C4-A.md).
3. **Dependency security findings remain unresolved after D:** nine affected package
   names and **18 unique advisories**; package severity totals are 4 high and
   5 moderate. Four affected names ship browser code; five are tooling.
   G1 removed two targeted IDs, G2 removed 16, G3 removed two, and D removes the
   two global parser IDs. No new IDs appear in D. G4.1's earlier Typography-only
   path fix is preserved; D also clears Tailwind/postcss-nested's vulnerable
   6.1.2 paths. The remaining nine package findings are not remediated by D.
   No exploit was demonstrated in E/F, but
   material conditional exposures and unaccepted residual risks remain. No finding
   is resolved merely by its classification.
4. **Residual tooling cleanup and browser-library security decisions are outstanding.**
   D completes the parser scope with one shared 6.1.5, consistent requirements
   in both graph loaders, and matching application/fixture CSS. Review the 6.x
   override when adding consumers or changing parents/npm; this is an explicit
   pin, not an automatically accepted future-upgrade policy.
   G1.1 clears the local number-formatting hydration gate, with full interrupted
   browser coverage now passing; this does not remove remaining router
   navigation/error-deserialization advisory ranges. Separate browser-library
   migrations and other proposed tooling versions remain unapplied plans.
   G3's family/glob subtree is updated, but the separate ESLint -> minimatch 3 ->
   brace-expansion 1.1.13 path and humanfs/YAML/Browserslist/target-data findings
   remain. These were outside the TS-family-only scope and need separate review.
   Keep both-loader and JSON-diagnostic checks for later changes. D supersedes
   B's partial experimental lock; do not promote that historical partial file.
   The two extraneous optional-package diagnostics remain even with exit 0.
5. **Final GitHub Pages hosting verification and SSG cutover are outstanding.**
   The production workflow still builds CSR. Actual SSG hosting, provider setup,
   actual hosted browser behavior and separate release approval remain unverified.
6. **Absolute target-environment performance readiness needs verification.**
   G2's paired local sample confirms unchanged bytes/fonts and no material
   regression, but English Training baseline/G2 median LCPs on this computer
   exceed the prior 2,500ms target. Do not carry forward the older device's
   absolute budget result as a new-machine or production certification.
7. **Browser harness portability and reduced-motion home timing need review.**
   C's original Linux alias matrix aborts in an expected-empty-404 sequence;
   the complete disposable page-isolation variant passes, but the permanent
   harness is unchanged. A separate immediate-visibility probe finds a brief
   initially transparent home H1 under reduced motion on both Linux and
   Windows, followed by visible content. This is not a permanent-hidden-content
   finding or a demonstrated Linux asset regression; desired timing semantics
   and a permanent harness correction require separate scope and review.

The earlier English font overfetch is addressed by the local Phase 5C.3-C
changes: paired English Training mobile transfers fell from 569,380 to 371,560
bytes (34.74%), with font bytes 246,173 to 48,436. English pages preload Inter
only; actual mixed-script text can still request Noto through unchanged CSS.
Arabic font transfers are unchanged. With Phase 5C.3-D the final Training
transfer is 371,591 bytes with the same 48,436 font bytes. Local targeted
performance gates now pass, but this remains separate from production signoff.
Original strategy / optimized strategy / fixed candidate median Training LCPs
are 2,064 / 2,016 / 1,924 ms in nine balanced cold runs each. The small sample
does not prove statistical equivalence or field CWV; complete distributions and
uncertainty are in the current report.

The stateful language switch still transfers history state before reload. Phase
5C.3-B reconciles the document locale before the candidate router handles history
traversal. A session-scoped revision invalidates older draft copies after success;
form fields remain in history only, with no PII/CAPTCHA in storage or static HTML.
When sessionStorage is blocked/read-only, same-document retry works but fresh
documents conservatively clear drafts. Review this documented degradation rather
than introducing persistent private draft storage.

## Durable documentation and evidence

- [Phase 5C.4-D parser policy, remediation and cross-platform regression](PHASE-5C4-D.md)
- [Phase 5C.4-C actual Linux/Node 22 validation](PHASE-5C4-C.md)
- [Phase 5C.4-B dependency tree consistency and cross-platform readiness](PHASE-5C4-B.md)
- [Phase 5C.4-A static route aliases, history and hydration](PHASE-5C4-A.md)
- [Phase 5C.3-F security triage](PHASE-5C3-F.md),
  [full classification](phase5c3-f/FULL-CLASSIFICATION.md),
  [remediation plan](phase5c3-f/REMEDIATION-PLAN.md),
  [40-advisory disposition](phase5c3-f/advisory-disposition.json) and
  [fresh Node 22 audit](phase5c3-f/audit-full.json)
- [Phase 5C.3-E Windows Node 22 and dependency audit](PHASE-5C3-E.md),
  [validation summary](phase5c3-e/validation-summary.json) and
  [workflow compatibility assessment](phase5c3-e/WORKFLOW-ASSESSMENT.md)
- [Phase 5C.3-D targeted correction and current validation](PHASE-5C3-D.md)
- [Current benchmark and regression results](phase5c3-d/validation-summary.json)
- [Matched Chrome trace evidence](phase5c3-d/trace-summary.json)
- [Phase 5C.3-C font optimization and failed acceptance gate](PHASE-5C3-C.md)
- [Font measurements](phase5c3-c/validation-summary.json) and
  [course CLS diagnosis](phase5c3-c/course-cls-diagnostic.json)
- [Phase 5C.3-B local fixes and current validation](PHASE-5C3-B.md)
- [Contact before/after and compact evidence](phase5c3-b/validation-summary.json)
- [Phase 5C.3-A checkpoint summary](PHASE-5C3-A.md)
- [Full archived release audit](phase5c3-a/REPORT.md)
- [Historical audit Git inventory](phase5c3-a/GIT-INVENTORY.md)
- [Dependency inventory](phase5c3-a/DEPENDENCIES.md) and
  [advisory/classification details](phase5c3-a/dependency-classification.json)
- [Stateful-history observations](phase5c3-a/stateful-history-report.json)
- [Compact performance results](phase5c3-a/performance-summary.json)
- [Audit validation summary](phase5c3-a/validation-summary.json)
- [Proposed workflow](phase5c3-a/proposed-deploy.yml): **review only**, outside
  `.github`, not activated or verified in Actions.
- [Phase 5C.2 implementation](PHASE-5C2.md),
  [renderer resolution](PHASE-5C2-RENDERER-RESOLUTION.md),
  [Phase 5C.2-F](PHASE-5C2-F.md),
  [Phase 5C.1](../experiments/bilingual-ssr/README.md).

Old absolute paths and `dist-ssr/...` evidence links in historical documents refer
to the original computer. Large builds, screenshots, traces, caches and disposable
audit checkouts are intentionally not committed. The compact findings above and
standalone reproduction below do not require those archives. Historical visual
harnesses still require their archived CSR baseline for identical comparisons;
do not claim those screenshots are recoverable from Git alone.

## Safe setup on another computer

All three remote branches are retained: `main`, `feat/bim-training-pilot`, and
`fix/seo-language-consistency`. Continue remediation on the latter. Do not merge
it into main as part of setup: main pushes trigger the production Pages workflow.
Run `git fetch origin --prune` and `git branch -a` to inspect all remote branches.

Clone into a new directory to avoid overwriting another checkout:

```text
git clone --branch fix/seo-language-consistency https://github.com/M-Elmaghawry/ME-2026-Main.git
cd ME-2026-Main
git status
git branch --show-current
git rev-parse HEAD
git rev-parse origin/fix/seo-language-consistency
git log -3 --oneline
node --version
npm --version
npm ci --engine-strict
```

Use **Node 22.23.5/npm 10.9.9** for the Phase E/F baseline. The Node 24.19.0/npm
11.17.0 environment describes earlier phases only. Validate a clean Linux run
separately before asserting CI compatibility. Do not upgrade dependencies or
rewrite the lockfile during setup. Native sharp/SWC/esbuild optional binaries
must be available for the host platform. An installed Chrome/Edge/Chromium is
required for browser checks; `playwright-core` does not download a browser.
The standalone reproduction accepts `CHROME_PATH` or `--browser <executable>`.
Several older browser harnesses still hardcode Windows paths and historical
baseline directories; their portability has not been fixed in this checkpoint.

The transfer checkpoint also preserves `scripts/test-typography-parser.mjs` and
`scripts/test-parser-visuals.mjs`, promoted from the ignored G4.1 diagnostics.
The parser fixture creates its evidence directory automatically. Before a future
parser change, run `node scripts/test-typography-parser.mjs before`; after the
change run it with `after`. For the visual runner, first preserve a built repo
site under `dist-ssr/phase5c3-g4-1/baseline/site`, then rebuild the candidate and
run `node scripts/test-parser-visuals.mjs`. Set `CHROME_PATH` as needed. The large
historical baseline images/builds and local shell-output file `tatus` are not
project source and are not included in the transfer commit. Fresh baselines
must be built on the new device before the next comparison.

No local `.env` or private configuration is included in this checkpoint. If needed, configure an
ignored `.env.local` using authorized values obtained separately. Variable names:

```text
VITE_BASE_PATH
VITE_SITE_URL
VITE_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY
VITE_RECAPTCHA_SITE_KEY
```

For repository hosting, the intended base is `/ME-2026-Main/` and site URL is
`https://m-elmaghawry.github.io/ME-2026-Main/`. Candidate generator arguments must
explicitly pass base/site URL when changing deployment variants; it does not
infer those CLI arguments solely from VITE variables. The build sets internal
`SSG_BASE_PATH` from its arguments. The older experiment optionally uses
`SSR_POC_BASE_PATH`. None of these names authorizes production changes.

EmailJS browser identifiers and a CAPTCHA site key are public client configuration;
do not put provider private keys/passwords in VITE variables. Real provider
authorization and hostname allowlists remain unverified. Never commit environment
files, real submissions or sensitive drafts. Tests below use synthetic data.

## Standard validation commands

Run from the repository root. `npm` may be written `npm.cmd` in PowerShell.

```text
npm run lint
npm run typecheck
npm run typecheck:ssg
npm run typecheck:poc
npm test
npm run build
npm run build:ssg-candidate -- --variant repo --base /ME-2026-Main/ --site-url https://m-elmaghawry.github.io/ME-2026-Main/
npm run build:ssg-candidate -- --variant root --base / --site-url https://example.com/
npm run build:ssg-candidate -- --variant custom --base /company/site/ --site-url https://custom.example/company/site/
npm run test:ssg
npm run test:course-layout
node scripts/audit-ssg-performance.mjs --site fixed=dist-ssr/candidate/repo/site --runs 9 --assert-budget --budget-cohort fixed --output dist-ssr/recheck-performance
node scripts/test-ssg-browser.mjs --extra
npm audit --json --package-lock-only
npm audit --json --package-lock-only --omit=dev
```

`test:ssg` expects repo/root/custom outputs to exist first. Builds regenerate
ignored `public/optimized` assets from tracked originals; original images and the
tracked manifest are preserved. Candidate output is under `dist-ssr/candidate/`.
Never publish the parent directory, SSR server bundles, or diagnostic fixtures.

Phase 5C.3-B: 46 automated tests passed (27 existing + 19 candidate); lint had no
errors and 8 existing warnings. Production/candidate builds and TypeScript
passed. All 168 normal candidate HTML files plus 56 mock-fixture files passed
strict UTF-8/NUL checks. Contact history suites passed 40 cases each in Chrome,
Edge and a mocked CSR control; wider SSG interactions passed 38 cases. These are
local functional checks, not a release signoff. Historical audit/visual results
remain in their original reports.

Phase 5C.3-C: 50 automated tests pass (27 existing + 23 candidate). Builds,
TypeScript and the same lint status pass. All 224 normal/fixture HTML documents
pass integrity checks. Forty Contact history and 38 wider SSG interaction cases
pass. Twelve matched screenshot pairs have zero geometry differences and at
most 0.000556% pixel differences. Six language-switch and six mixed-script checks
pass. Its historical performance suite failed CLS ≤ 0.1 on English Workshop 03.
Phase 5C.3-D supersedes that local gate: all 18 corrected-cohort critical cases
pass, with 54 total benchmark runs across three strategies and two pages.
Twenty new course cases pass in Chrome and twenty in Edge, including an old
negative control that correctly detects the 2-to-3-row wrap. Twelve updated
normal screenshot pairs have zero changed pixels and zero geometry differences.
Eight separate reduced-motion checks pass (maximum CLS 0.020825). The 50 Node
tests, TypeScript, builds, 40 Contact and 38 wider SSG cases remain passing; all
224 generated documents pass integrity checks. This is local validation, not a
production release approval.

Phase 5C.3-E repeated the clean install, all TS checks, lint (0 errors/8 warnings),
50 Node tests, CSR build, three normal SSG variants, POC and contact-fixture builds
on Windows Node 22.23.5/npm 10.9.9. All 224 candidate/fixture HTML files had zero
NUL bytes, invalid UTF-8 or replacement characters. The 52 indexable repo URLs
plus four auxiliaries passed hydration checks; 38 interactions, 20 course-layout,
40 SSG contact-history and 40 CSR contact-history cases passed. This is Windows
evidence only. E did not repeat the historical full screenshot/CLS/LCP benchmark.
Phase F repeated the lockfile audits, verified exact emitted chunks, assessed
all 24 packages/40 advisories, and performed three bounded schema probes. It did
not install or test any proposed upgrade or repeat all E test suites.

## Portable alias regression and historical reproduction

The mismatch below describes the **starting checkpoint** `fd06803`. Phase 5C.4-A
now normalizes valid file aliases before hydration and on history traversal.
Current direct/refresh tests, including desktop/mobile and three hosting bases:

```text
node scripts/test-static-route-aliases.mjs
node scripts/test-contact-history.mjs --alias
node scripts/test-contact-history.mjs --alias --edge
```

The first command requires normal repo/root/custom candidate builds; Contact
commands require the separately built repo-base mocked fixture. `--base /` and
`--base /company/site/` select other separately rebuilt mocked fixture bases.
The history test's `--alias` mode opens Contact/result aliases and refreshes
their literal forms while retaining retry/result state. It sends no real email.
For current-machine visual comparisons, preserve the starting checkpoint's fresh
repo build at `dist-ssr/phase5c4-a/baseline/site`, then run
`node scripts/test-static-route-alias-visuals.mjs` after rebuilding the fix.
Large raw reports/screenshots are ignored; the durable findings are in the report.

To repeat the negative control on an isolated **checkpoint source**, run
`node scripts/test-static-route-aliases.mjs --before` with that source's build.
Its expected assertion is that valid aliases produce hydration errors; it is
not a passing-mode command for the fixed source. Do not reset the working tree
or main to reproduce it.

After building the repo variant, start the existing local static helper:

```text
node --input-type=module -e "import { serve } from './scripts/ssg-browser-utils.mjs'; const site = await serve('dist-ssr/candidate/repo/site', '/ME-2026-Main/', true); console.log(site.origin);"
```

It binds an ephemeral port on 127.0.0.1; stop with Ctrl+C. At the printed origin,
compare `/ME-2026-Main/about/` with `/ME-2026-Main/about/index.html`, and the
equivalent English paths under `/ME-2026-Main/en/`. Inspect browser console and
`window.__SSG_EVIDENCE__.recoverableErrors`. Phase E observed React #418/#422
mismatches on literal file aliases while canonical URLs passed. Phase 5C.4-A
supersedes that local defect; this helper still serves file aliases with HTTP 200
and emulates Pages locally. It does not verify live hosting or issue alias 301s.

## Portable Contact regression checks

```text
npm run build:ssg-candidate -- --variant contact-fixture --config ssg/diagnostics/vite.contact.config.ts
node scripts/reproduce-ssg-stateful-history.mjs
npm run test:contact-history
npm run test:contact-history -- --edge
npm run test:contact-history -- --csr
```

Optionally supply `--browser <path>` or set `CHROME_PATH`. This diagnostic uses
actual mocked failed submission→retry→language switch→Back in both languages,
then successful mocked submission→Back→refresh. It blocks every external request
and stores only synthetic test data. It writes reports/screenshots beneath ignored
`dist-ssr/stateful-history-reproduction-*`. Expected exit code after Phase 5C.3-B:
**0**. Exit **1** means a regression/finding; **2** means a harness/setup error.
The new history suite additionally tests desktop/mobile, error-result history,
legacy drafts, query/hash preservation, success invalidation and storage denial.
Its `--csr` mode builds a separate mocked CSR fixture; no real email is sent.

Optional CSR control: build a root-base CSR reference into a disposable directory,
then pass its path via `--baseline <directory>`. Baseline assets must be built for
`/`; do not point it at a repository-base bundle mounted as root. The candidate-only
reproduction requires no old screenshots or archived production build.

For manual reproduction, use the local **contact-fixture** site only. Enter
synthetic valid fields, trigger its mocked failure, use Try again, switch language
and press Back. The correct locale and retry draft should remain available.
After success, Back and refresh must show empty fields. Set the fixture's local
`window.__EMAILJS_TEST__.outcome = 'success'` for its mocked success path; no such
test object exists in the normal candidate. Never publish the fixture.

## Performance interpretation

Historical Phase 5C.3-A measurements used fresh contexts, 100ms latency, 4Mbps
download, 4× CPU and normal within-load cache (`max-age=600`), with maximum
candidate CLS about **0.00135** on its sampled cases. The
cache-disabled/no-store stress profile reached **0.135876** in Workshop 03 and
demonstrates cache-policy sensitivity. Keep both findings; do not claim universal
font-swap elimination. Later phases identified and fixed the additional English
Workshop badge-wrap case and unnecessary English font hints. Keep historical
profiles distinct from the newer balanced benchmark rather than treating their
sample sets or cache policies as interchangeable.

These are local lab results, not real-user CWV or INP. Preserve Noto Sans Arabic,
Inter, approved content/design and automatic motion when evaluating font hints.

## Next development tasks and safety

1. Verify the downloaded checkpoint SHA/branch and read E/F. Do not treat this
   checkpoint or its push as security-remediation or release approval.
2. Review the checkpoint's [G1 security containment](PHASE-5C3-G1.md) and
   [G1.1 deterministic formatting/completed browser gates](PHASE-5C3-G1-1.md).
   The locale defect is fixed and interrupted local suites pass; retain these
   count-formatting tests and do not infer production or residual-risk approval.
   Review [G2's completed local compatibility/security checks and LCP limits](PHASE-5C3-G2.md).
   Review [G3's completed TS-family checks and remaining paths](PHASE-5C3-G3.md).
   Review [G4's historical stop](PHASE-5C3-G4.md) and
   [G4.1's successful scoped correction and remaining paths](PHASE-5C3-G4-1.md).
   Review [D's completed parser remediation and explicit 6.x policy](PHASE-5C4-D.md).
   The old 6.1.2 copies are gone; review the remaining optional Linux metadata.
   Unrelated remaining tooling leaves still require their own authorization.
   The [staged plan](phase5c3-f/REMEDIATION-PLAN.md)
   preserves separate i18next/Zod/resolver/router-major decisions.
3. Review [D's applied correction and cross-platform results](PHASE-5C4-D.md),
   retaining [C's platform/coverage limits](PHASE-5C4-C.md) and
   [B's diagnostic history](PHASE-5C4-B.md). Separately scope the remaining
   tooling/browser security decisions and libc/installer disposition; do not
   copy B's partial lock or broaden D's parser policy without review.
   Repeat applicable Windows/Linux gates for future corrections. Do not
   dispatch the production workflow as a disposable test runner.
4. Review Phase 5C.4-A's completed local alias correction; separately verify the
   actual host response policy during the authorized hosting/readiness gate.
   Separately authorize the original alias-harness portability correction and
   the reduced-motion home timing assessment preserved in C/D.
5. Complete security remediation or explicit condition-based residual acceptance;
   then final Pages hosting/readiness verification and separate release approval.

Do not merge/push to `main`, force-push, upgrade React/dependencies, change the
active workflow, create a release PR, deploy, or fix further blockers without
approval for that scope. Current main pushes automatically trigger production deployment.
The verified rollback source is `77ba313d8617a082d349f383e876ac34013eb551`; rollback
instructions in the audit are plans only and require separate approval.

## Checkpoint deployment boundary

On 28 November 2026, a read-only GitHub API check found one active workflow,
`.github/workflows/deploy.yml`. Its push trigger selects **main only**. Although
manual dispatch is present, the `github-pages` environment has one selected branch
policy: **main**, with custom branch policies enabled. The development branch is
not permitted to deploy through this environment. No workflow or environment
policy was changed for this checkpoint. Recheck these settings before any future
release; this observation does not certify independent future changes.
