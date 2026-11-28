# Phase 5C.4-C — Linux / Node 22 compatibility validation

28 November 2026, Asia/Riyadh. **PRODUCTION REMAINS BLOCKED.**

Actual Linux execution, not Windows platform-flag simulation. The existing
candidate is tested without changing its dependency versions, overrides or
production workflow. Successful platform checks do not accept remaining
security findings, the parser graph inconsistency or production release.

## Repository and preservation

- Authorized development checkout:
  `G:\ME-Website\ME-2026-Main\ME-2026-Main`.
- Branch: `fix/seo-language-consistency`.
- Starting HEAD: `ff6e05783f9f634f8ce612e2f16f81af95f633dd`.
- Initial changes: modified `docs/DEVELOPMENT-HANDOVER.md`, untracked
  `docs/PHASE-5C4-B.md` and `tatus`. Nothing was staged. These were preserved;
  the existing handover receives an additional current-phase update.
- Ignored paths: `dist-ssr/`, `dist/`, `node_modules/`, `public/optimized/`.
  Captured an inventory of all **30,505 ignored files**, 1,158,336,647 bytes,
  with names, sizes and modification times before investigation. Captured
  SHA-256 hashes for **474 pre-existing development files** and **325 tracked
  outer-main files**. No diagnostics, builds or installs run in development.
- Read the Phase 5C.4-B, G4.1 and Phase 5C.4-A reports. The earlier accidental
  ignored-CSS write disclosed in B was not repeated in this phase.
- Outer main stays at `77ba313d8617a082d349f383e876ac34013eb551`, with no tracked
  changes and the same untracked `ME-2026-Main/` and `artifacts/` entries.

The tested source is `git archive HEAD` from the exact development SHA. The
only outstanding project changes were documentation; they are preserved on
the host rather than substituted into the committed runtime snapshot. No
Windows node_modules, local environment files, credentials or `tatus` were
copied into Linux. The source tar is **77,762,560 bytes**.

Local evidence root:

```text
C:\Users\pc\AppData\Local\Temp\me-phase5c4c-c79b0211911e4aed8c329af3e8e42493
```

## Actual Linux environment

Docker and WSL inspection initially found the Docker engine unavailable, the
`com.docker.service` stopped, and only a stopped WSL2 `docker-desktop`
distribution. Podman, Multipass, Lima and QEMU were not on PATH. A restricted
inspection hit Windows access restrictions; permitted inspection confirmed
the engine was stopped rather than proving that Linux was absent.

Started the existing Docker Desktop with
[`docker desktop start --timeout 45`](https://docs.docker.com/reference/cli/docker/desktop/start/).
It succeeded. No host Node replacement, Linux-distribution installation or
GitHub Actions fallback was needed. Existing unrelated containers were not
used for testing.

| Component | Actual tested value |
| --- | --- |
| Docker Desktop / Engine | 4.98.0 / 29.9.2 |
| Container | `me-phase5c4c-c79b0211` |
| Image | Official `node:22.23.5-bookworm` |
| Pulled digest | `sha256:7c400d78797d8cbe3f6bb21d2227b86af4cd24b0014cc9f62ff989cc16de988e` |
| Linux userspace | Debian GNU/Linux 12, bookworm |
| Kernel | `6.18.58.1-microsoft-standard-WSL2` |
| Architecture / libc | x86_64 / glibc 2.36 |
| Node / npm | **22.23.5 / 10.9.9**, exactly matching the Windows baseline |
| Project process user | Unprivileged image user `node` |
| Working copies | `/work`, `/work-repeat`, independently extracted inside Linux |

The container has no published ports, production credentials or repository
mount. Its only host bind mount is the temporary evidence directory at
`/evidence`. Builds use the container's own Linux filesystem. Chromium is
installed inside this disposable container, not on Windows. Host Node remains
unchanged. Docker startup is an environment action, not a production action.

## Clean installation and lock consistency

Two independent source extractions run `npm ci --engine-strict --no-fund`,
with lifecycle scripts, optional dependencies and auditing enabled. No force,
legacy peer mode, audit repair, platform flags or ignored install scripts.

| Linux install | Cache | Exit | Packages added / audited | Duration |
| --- | --- | ---: | --- | ---: |
| `/work` | Initially empty task cache | 0 | 402 / 403 | 23.409 s |
| `/work-repeat` | Warm cache, fresh source/node_modules | 0 | 402 / 403 | 14.180 s |

Both installs and subsequent technical checks retain the manifest/lock hashes:

```text
package.json      7306cbcd46c98d1312f7666dae342189a80ca0aa1d3a06d82949f06f511a9859
package-lock.json aad95e96602bd2715c77ad2eab48d9617089c7325106955df4557bc98e5c4013
```

The Linux package count is four higher than Windows B's 398 added / 399
audited. Platform package selection differs; a count difference alone is not
a resolution error. No development lock regeneration was performed.

## Dependency tree and parser findings

On the clean Linux installation all these commands return **0**:

```text
npm ls --all
npm ls --all --json
npm ls postcss-selector-parser --all
npm ls postcss-selector-parser --all --json
npm explain postcss-selector-parser
```

The full tree still lists `@img/sharp-wasm32@0.35.5` and
`@emnapi/runtime@1.11.3` as **extraneous**. npm 10 allows an exclusively
extraneous problem set to exit 0. Its JSON `problems` array is not empty.

| Linux consumer | Requirement | Actual parser |
| --- | --- | --- |
| `@tailwindcss/typography@0.5.19` | `6.0.10`, existing scoped override to `6.1.5` | Root `6.1.5` |
| `tailwindcss@3.4.19` | `^6.1.2` | Tailwind-local `6.1.2` |
| `postcss-nested@6.2.0`, reached through Tailwind | `^6.1.1` | postcss-nested-local `6.1.2` |

Read-only inspection with npm's bundled Arborist confirms the Windows B
finding on **actual Linux**:

- Ordinary `loadActual()` uses the fresh hidden lock and has no invalid
  required edges.
- `loadActual({forceActual:true})` reads package files directly and marks
  Tailwind's parser edge invalid: raw spec `^6.1.2`, effective override spec
  `6.1.5`, installed local parser `6.1.2`.
- Both loaders retain the two extraneous WASM descendants.

Typography's override context propagates through its peer relationship with
the shared Tailwind node in the filesystem-loader graph. This is a broader
diagnostic effect than the intended child-only Typography exception; it does
not physically upgrade the two other copies. A normal clean-install tree pass
does not resolve the discrepancy. No override or parser version was changed.

**Proposed separate remediation:** resolve both existing in-range parser
consumers to 6.1.5 using a reproducible npm-generated lock update, retaining
Typography 0.5.19, Tailwind 3.4.19, postcss-nested 6.2.0 and the existing
Typography exception. Prefer a final lock-only change; reject unrelated
subtree refreshes. Verify both physical paths and both Arborist loaders, audit
IDs, activated Typography/application CSS and existing functional/visual gates.
B's partial experimental lock is not a complete solution and is not applied
here. No new correction experiment or dependency upgrade is performed in C.

## Native and optional dependencies

Native execution succeeds on Linux:

- **sharp 0.35.5 / libvips 8.18.7:** synthetic 2×2 RGBA input converts to PNG,
  WebP and AVIF; generated buffers decode successfully for metadata inspection.
- **SWC:** the locked native core transforms a TypeScript declaration.
- **esbuild:** the locked native binary transforms TypeScript. Vite/Rollup's
  native loading is additionally exercised by the successful application builds.

Installed Linux binary packages include `@swc/core-linux-x64-gnu` and
`@swc/core-linux-x64-musl` **1.15.21**, `@esbuild/linux-x64` **0.28.2**, and
Rollup's GNU/musl x64 variants **4.60.1**. Successful transforms/builds exercise
the selected host path; presence of another variant is not a test of that libc.

Recorded actual loaded objects, rather than inferring from package presence:

```text
/work/node_modules/@img/sharp-linux-x64/lib/sharp-linux-x64-0.35.5.node
/work/node_modules/@img/sharp-libvips-linux-x64/lib/libvips-cpp.so.8.18.7
```

**The missing-libc selection risk now has a real Linux observation:** both
`@img/sharp-linux-x64@0.35.5` and `@img/sharp-linuxmusl-x64@0.35.5`, and both
corresponding `sharp-libvips` 1.3.4 variants, are installed on glibc. Their
physical package manifests carry the expected glibc/musl restrictions, while
the lock/hidden-lock metadata omits them. The actual runtime selects glibc and
loads successfully; musl's presence does not prove it loaded or worked.

This demonstrates unnecessary opposite-libc installation in this environment,
not a demonstrated sharp runtime failure. Linux musl, ARM and other platforms
remain untested. The 16 missing `libc` lock fields are not restored or accepted
as risk-free; review installer serialization/selection separately.

The optional FreeBSD and WebContainers WASM wrappers are not active Linux x64
paths. Their platform-neutral descendants, `sharp-wasm32` and `@emnapi/runtime`,
survive clean installation as orphans, just as on Windows. They are legitimate
all-platform lock records and reproducible installation artifacts on this
platform, not newly required direct application dependencies. They do not
explain a native sharp load failure here. No packages were deleted to silence
`ls`, added directly, or omitted through `--omit=optional`.

## TypeScript, lint, tests and generated documents

| Existing check on Linux | Result |
| --- | --- |
| `npm run typecheck` | Pass, app and node configs |
| `npm run typecheck:ssg` | Pass |
| `npm run typecheck:poc` | Pass; does not certify historical POC output |
| `npm run lint` | Pass, 0 errors / 8 existing warnings |
| `npm test` | 27 pass |
| `npm run build` | CSR production build passes; no deployment |
| Candidate repository/root/custom builds | All pass |
| `npm run test:ssg` | 32 pass |
| Mock Contact fixture build | Pass; synthetic integration aliases only |

There are **59 passing Node tests**. Each normal SSG base emits **56 documents:
52 indexable and four auxiliaries**, with **52 sitemap URLs**. The three normal
variants total 168 documents. Adding the mocked fixture gives **224 candidate
and fixture documents**. The existing generator validates canonical, hreflang,
sitemap, document contract, assets and UTF-8 while building; the existing SSG
contract/integrity tests pass as well.

An additional fatal UTF-8 decode, NUL-byte and replacement-character scan covers
**all 251 HTML files**: 224 candidate/fixture files plus 27 CSR files. It finds
**zero invalid UTF-8, NUL bytes or replacement characters**. No timestamps were
stripped to produce an assertion of whole-HTML identity. The historical POC
renderer is not built/published as a candidate or silently declared repaired.

## Linux versus Windows runtime assets

Built a fresh Windows control from the original, unmodified B disposable
`baseline-a`, which contains the same committed source and exact manifest/lock,
using the verified Node 22.23.5/npm 10.9.9. The initial restricted Windows build
hit esbuild directory-read EACCES; the permitted retry passed all four builds.
This was an environment restriction, not a Linux source correction.

| Output | Linux files | Windows files | JS/CSS/WOFF2 differences |
| --- | ---: | ---: | ---: |
| CSR `dist` | 50 | 50 | 0 |
| Repository-base SSG site | 46 | 46 | 0 |
| Root-base SSG site | 46 | 46 | 0 |
| Custom-base SSG site | 46 | 46 | 0 |

All **188 emitted runtime-asset entries**, counted across the four builds,
match by relative filename, byte length and SHA-256. Thus no JavaScript, CSS
or Noto Sans Arabic/Inter font difference was observed between these two
platforms. This is a same-checkpoint cross-platform comparison, not a claim
that Phase 5C.4-A's JavaScript is identical to its pre-alias-fix checkpoint.
Whole timestamp-containing HTML and native package binaries are not expected
to match byte-for-byte. Images are outside this JS/CSS/font hash comparison.

Comparison against the independent, untouched archive extraction in
`/work-repeat` finds one build-generated change to an original source path:
`src/data/imageManifest.json` is reserialized with different line endings only;
normalized text is identical. Other original source/test files match that
archive. This comparison avoids confusing Windows checkout newline conversion
with Linux build changes. Extra diagnostic harness files exist only in the
disposable copies. No development image manifest is rewritten.

## Browser validation

Actual Linux **Chromium 156.0.8078.114** was installed in the container. All
browser runs use unprivileged `node`, an executable wrapper adding
`--no-sandbox`, and the container's **disconnected network**. No privileged
container, published port, production credential or real Contact request is
needed. The wrapper adapts browser launch only; original application and
existing test files remain unchanged. Functional results do not certify a
production browser sandbox configuration.

| Linux browser suite | Result |
| --- | --- |
| Existing wider SSG interactions | **38 pass** |
| Existing canonical SSG Contact history, repo base | **40 pass**, 152 hydration/metadata checks |
| Existing alias SSG Contact history, repo/root/custom | **120 pass**, 456 hydration/metadata checks |
| Existing mocked CSR Contact control | **40 pass** |
| Existing course layout/font handoff/curriculum suite | **20 pass** |
| Original static-alias matrix | **Aborts after 162 completed cases**, one navigation error; not a pass |
| Disposable Linux adaptation of the complete alias matrix | **1,080 pass**, zero failures |
| Additional current-font/hydration/immediate-visibility probe | **28/32 combined cases pass**, four reduced-motion home visibility failures described below |

All **200 Contact cases** pass, with **608 SSG hydration/metadata checks**,
zero email requests and no failed local assets. Contact services are mocked;
the cases cover synthetic failed submission, retry draft, language traversal,
Back/Forward/refresh, success invalidation and denied/read-only storage. The
root/custom mocked fixtures were built and tested independently, then the
fixture was restored to repository base. The browser runs never publish it.
The mocked CSR control's additional **27 HTML files** also pass the final
fatal-UTF-8/NUL/replacement-character scan: **278 generated HTML files** across
the normal CSR, candidate/SSG fixture and mocked CSR outputs are clean in total.

### Original alias harness failure and bounded diagnostic adaptation

The original matrix's valid-route cases succeed up to its first negative
missing-file sequence. After navigating to an intentionally empty 404 for a
missing `index.html` file, Linux Chromium can continue its error-document
navigation asynchronously. The following ordinary route-shaped 404 navigation
is interrupted by `chrome-error://chromewebdata/` at the existing harness's
line 88. Its original report, failure and stderr are preserved. This is a
browser-harness portability finding, not a demonstrated valid-alias hydration
failure, and the original full matrix is **not** reported green.

A separate **disposable derivative** of that harness opens each expected
empty-file 404 in a fresh page, retains the HTTP 404 and absent-root assertions,
and closes that page before the next navigation on the main test page. Only
that isolation, normalized derivative line endings and its evidence output
path differ. No checks, routes, errors or assertions are suppressed, and no
application/source test file is patched in development or in the original
Linux source. The resulting full **1,080-case** matrix passes, covering all
52 indexable documents in both URL forms, Arabic/English, desktop/mobile,
repo/root/custom bases, representative refreshes, state/query/hash/history,
invalid routes and reduced-motion About aliases. It records zero recoverable
hydration errors or broken local assets on valid documents. This adaptation
requires separate review before any permanent harness correction.

### Font evidence and reduced-motion timing finding

The additional 32-case probe covers home, BIM Training, Workshop 03 and Contact,
both languages, 390/1440px and normal/reduced motion. All 32 reach successful
hydration, retained SSR roots and locale checks, and pass CDP platform-font
assertions before the final visibility assertion: actual custom **Noto Sans
Arabic** glyphs on Arabic headings and **Inter** on English headings, with no
failed WOFF2 response. It is current rendering evidence, not a historical
before/after screenshot or LCP comparison.

Four reduced-motion **home** cases fail an additional immediate-after-hydration
visibility assertion: the H1 is initially at inline `opacity: 0`. The original
28/32 combined result is retained, not rewritten as a passing suite. A separate
timed probe of all four cases observes the heading become visible without
changing style or application state: first visible nominal samples are 100 ms
for three cases and 500 ms for English mobile; measured elapsed intervals from
the initial sample are approximately **163–592 ms** on this loaded container.
All remain visible at subsequent samples. These are observations, not a new
performance budget or proof of immediate reduced-motion visibility.

A same-source Windows control using **Chrome 158.0.8127.88** reproduces initial
opacity zero in all four cases, with first visible nominal samples at 100–500
ms. Thus this is an existing cross-platform entrance-timing behavior, not
evidence of a Linux-generated asset regression. Its desired reduced-motion
semantics still need explicit review. No motion/style fix or risk acceptance
is included. The existing About reduced-motion checks pass; they do not erase
this distinct home observation.

Historical font-optimization/visual suites requiring archived pre-change
baselines were not represented by fabricated controls. No claim is made of
complete Linux screenshot parity, Firefox/WebKit/Edge coverage, musl browser
execution, live Pages behavior or production CWV/LCP acceptance.

## Security assessment

Fresh Linux full installed and package-lock-only audits both exit **1** for
the existing findings, not installation failure. Both report **20 unique
advisory IDs across ten affected package names**, with package-severity totals
**4 high / 6 moderate**, and no critical findings. The ID set matches the
G4.1 baseline: no IDs newly observed, removed or reintroduced. No advisory is
accepted or dismissed by that comparison.

| Classification | Affected package names |
| --- | --- |
| Browser code | `i18next`, `react-router`, `react-router-dom`, `zod` |
| Build/lint/tooling | `@humanfs/node`, `baseline-browser-mapping`, `brace-expansion`, `browserslist`, `js-yaml`, `postcss-selector-parser` |

The two parser 6.1.2 locations remain vulnerable to
`GHSA-rj75-hqrm-r3gf` and `GHSA-w9m9-85wc-3x92`; Typography's root 6.1.5 is
outside those affected 6.x ranges. Browser exposure and exploit conditions
remain subject to the existing F classification and separate risk decisions.

The omit-dev audit reports five names, **1 high / 4 moderate**, representing
six unique advisory IDs. Its additional name beyond the four browser packages
is `postcss-selector-parser`, which remains build-time code despite npm's
production dependency classification. Omit-dev output is not evidence that
the selector parser ships in a browser bundle. No fresh advisory row names
sharp, libvips, either WASM orphan, SWC or esbuild; absence from this audit is
not a universal security guarantee. No `npm audit fix` was run.

## Evidence, limits and next step

Evidence in the temporary root includes the source archive, preservation
inventory, `environment.json`, npm install/check/audit stdout/stderr and exact
exit statuses, `linux-graphs.json`, `native.json`, `native-loading.json`,
`html-integrity.json`, `technical-summary.json`, Linux/Windows asset maps and
`asset-comparison.json`, `security-comparison.json`, exported browser reports,
the original/adapted alias evidence and the Linux/Windows home timing probes.
These local artifacts are not promised to survive
temporary-file cleanup or device transfer; this report preserves the findings.

Final host verification finds only the handover changed among the **474
pre-existing development files**; this C report is the sole newly added project
file in this phase. The B report and `tatus` retain their starting hashes.
All **325 tracked main files** retain their hashes and main's HEAD/status are
unchanged. All **30,505 ignored development inventory entries** retain their
names, sizes and modification times. The index is unchanged;
`git diff --check` passes. Development manifest/lock hashes remain those
recorded above, and the production workflow's bytes are unchanged.

The task container is **stopped, not deleted**, with its Linux filesystem
available for inspection/resume. Temporary host evidence is retained. Docker
Desktop remains running; unrelated containers are not stopped or removed.
No long-running test process or exposed test server is left running.

Actual Linux execution makes a proposed GitHub Actions fallback unnecessary.
No workflow was created, changed, pushed or dispatched, including a validation
workflow. No main write, commit, push, merge, deployment or production
environment access is performed.

Recommended next implementation is a **separately approved, narrow dependency
correction phase** addressing both vulnerable parser leaves and the
cache-dependent graph discrepancy, followed by the same Linux gates and exact
advisory/CSS/runtime comparisons. Keep opposite-libc metadata/installer
correction separately reviewable. Do not promote B's partial lock or
automatically broaden the override merely because Linux builds pass.
Separately review the alias negative-navigation harness isolation and the
reduced-motion home entrance timing; the original browser findings remain
visible in this phase's assessment.

Remaining release blockers include those parser/security findings, optional
selection/metadata decisions, untested musl/other architectures as applicable
to a future target, live Pages alias/HTTP and SSG hosting/cutover checks,
provider authorization, the browser-harness/motion review above,
target-environment LCP/performance, and explicit
production release approval. The separate historical POC remains unsuitable
for publication. **Production remains BLOCKED.**
