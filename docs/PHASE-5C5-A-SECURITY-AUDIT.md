# Phase 5C.5-A — Final security audit and remediation decision matrix

2 December 2026, Asia/Riyadh. Evidence collected 1–2 December 2026.
**PRODUCTION RELEASE REMAINS BLOCKED. Assessment and disposable experiments only.**

Subsequent documentation-checkpoint authorization: the commit containing this
report and the handover has message
`checkpoint: preserve Phase 5C.5-A security audit`. References below to the
assessment's ending HEAD, no commit/push and local temporary evidence describe
the read-only assessment before that separate request. Only these two documents
are preserved in this checkpoint; disposable locks, installs and raw artifacts
are not promoted or transferred. Verify the checkpoint SHA against
`origin/fix/seo-language-consistency`. No security remediation, merge,
deployment or risk acceptance is authorized by this checkpoint.

The current baseline is **21 advisory IDs across ten package names**, rather
than the recorded 18. Three compatible tooling candidates pass isolated
validation, but none is applied. A newly published Router matching advisory
changes the runtime decision: the application uses the affected declarative
matcher with visitor-controlled paths. Its treatment is a release blocker;
the previous conclusion about unused data-router functionality does not cover it.
No risk acceptance, permanent dependency/source change, commit, push or deployment
is authorized or performed by this assessment.

## Repository, runtime and evidence boundary

- Development Git root: `G:\ME-Website\ME-2026-Main\ME-2026-Main`.
- Branch: `fix/seo-language-consistency`.
- Starting and ending HEAD: `1f88f0f55db6432a56c4e39ab361364bd3da228f`.
- Initial tracked/index state is clean; untracked `tatus` is preserved unstaged.
- Inspected 30,433 ignored files under `dist-ssr`, `dist`, `node_modules` and
  `public/optimized`. No generated assets or installed packages are added to Git.
- Outer `main` remains `77ba313d8617a082d349f383e876ac34013eb551`.
- Read the handover, E report, recorded security comparison, G1/G1.1/G2/G3/G4/
  G4.1 and D decisions. F's earlier classification/plan is historical input,
  not a replacement for the fresh audit or current reachability investigation.
- All accepted npm/test/build results use **Node 22.23.5/npm 10.9.9**.
  The existing portable verified runtime is selected explicitly, including
  child-process PATH. The host's default Node 24/npm 11 is not used for them.
- Registry requests explicitly use `https://registry.npmjs.org/`; their cache,
  logs, metadata, lockfiles, probes and builds stay under
  `%TEMP%\me-phase5c5a-20261201`. No actual-development install/build is run.
  Read-only development lint/tree/audit commands write their output to that
  temporary directory. Browser probes block external requests; Contact uses mocks.

Protected SHA-256 values remain:

```text
package.json      b787617150d93dbc647ad8a4e5c0dd712322ba7dc3fa4b9f769759a8815e2c7a
package-lock.json 23c59bbc599f97d8263d02c93482dc1ae442396047ee96c4456563f13fd80c64
deploy.yml        847e5d3296389dcfe76bee9b99b118fbf3cb557131bd0c2943647e9dc20e0b97
tatus             702d60f6154b8670b7ed8478c734f9e899ddcb8d27f4aa24bca6f0e30e75ffbe
```

## Fresh security baseline and comparison

Executed `npm audit --json`, `npm audit --omit=dev --json`, `npm ls --all`,
the JSON tree, and `npm explain <name> --json` for all ten affected names,
including the newly detected `cross-spawn`. All explanations and tree commands
exit 0. Audit commands exit 1 **because vulnerabilities remain**, with valid
registry responses; they are not passing-security results or network failures.

| Snapshot | Unique IDs | Affected package names / npm aggregate severities |
| --- | ---: | --- |
| Recorded D/E baseline | 18 | 9: 4 high / 5 moderate |
| Initial fresh A full response | 19 | 10: 1 critical / 4 high / 5 moderate |
| Refreshed unchanged-checkout full response | **21** | **10: 1 critical / 5 high / 4 moderate** |
| Refreshed unchanged-checkout omit-dev response | **6** | **4: 2 high / 2 moderate** |

The initial response adds `GHSA-ghv9-86vm-4v8m` for cross-spawn. Subsequent
candidate responses add two Router IDs; repeating both audits against the
**unchanged development checkout** confirms them. GitHub's advisory API records
database publication on 1 December at **18:25:22 UTC** for
`GHSA-7m2v-44vx-v55w` and **18:28:24 UTC** for `GHSA-x8j4-g9rr-8j87`
(21:25/21:28 Asia/Riyadh). Both initial and refreshed responses are retained.
The new IDs are advisory-feed changes, not consequences of a candidate lockfile.

Compared with the recorded 18: **three added, zero removed**. All original 18
remain. All 22 IDs removed since the F baseline by G1/G2/G3/D remain absent,
including both parser IDs removed in D. No earlier remediation is rolled back.
Package totals are not advisory totals; Router DOM inherits core findings
without adding another GHSA ID. Severity below uses each advisory's published
label, with GitHub's `medium` represented as npm's `moderate`.

| Current installed package | Physical location under `node_modules/` | npm package severity | Exposure |
| --- | --- | --- | --- |
| `react-router@6.30.6` | `react-router` | High | Browser CSR/SSG client; finite offline SSG rendering |
| `react-router-dom@6.30.6` | `react-router-dom` | Moderate, inherited row | Same; no additional own ID in this response |
| `i18next@25.10.10` | `i18next` | Moderate | Browser and offline SSG initialization |
| `zod@3.25.76` | `zod` | High | Browser Contact validation; schema construction in SSG |
| `cross-spawn@7.0.6` | `cross-spawn` | Critical | ESLint tooling, Windows-specific vulnerability |
| `@humanfs/node@0.16.7` | `@humanfs/node` | Moderate | ESLint filesystem tooling |
| `brace-expansion@1.1.13` | `brace-expansion` | High | ESLint/minimatch patterns |
| `js-yaml@4.1.1` | `js-yaml` | High | ESLint legacy configuration support |
| `browserslist@4.28.1` | `browserslist` | High | Autoprefixer target queries/statistics |
| `baseline-browser-mapping@2.10.12` | `baseline-browser-mapping` | Moderate | Browserslist Baseline-query support |

The exact dependency paths used in the matrix are:

- **R:** root production `react-router-dom@6.30.6` → `react-router@6.30.6`;
  DOM also directly requires `@remix-run/router@1.23.4`. Core/DOM are not
  independently upgraded by overriding one half of that pair.
- **I:** root production `i18next@25.10.10`, also satisfying the peer of
  `react-i18next@16.6.6` (`i18next >=25.10.9`).
- **Z:** root production `zod@3.25.76`, consumed by the Contact schema and
  `@hookform/resolvers@3.10.0`'s Zod resolver.
- **C/H:** root dev `eslint@9.39.4` → `cross-spawn@7.0.6` (`^7.0.6`), or
  `@humanfs/node@0.16.7` (`^0.16.6`).
- **B:** root dev `eslint@9.39.4` → shared `minimatch@3.1.5` →
  `brace-expansion@1.1.13` (`^1.1.7`). ESLint-related config packages also
  reach the same minimatch copy. G3's separate nested **5.1.0** brace copy
  is not flagged and is not changed in the candidate.
- **Y:** root dev `eslint@9.39.4` → `@eslint/eslintrc@3.3.5` →
  `js-yaml@4.1.1` (`^4.1.1`).
- **T:** root dev `autoprefixer@10.4.27` → `browserslist@4.28.1`
  (`^4.28.1`) → `baseline-browser-mapping@2.10.12` (`^2.9.0`).

Normal and forced-filesystem graph reads have zero invalid required edges.
D's three parser consumers still share 6.1.5 under the existing explicit 6.x
rule. The two optional WASM extraneous diagnostics remain; tree exit 0 does
not mean those diagnostics disappeared or that security findings are accepted.

## Runtime investigation: actual inputs and compatibility

### Router: distinguish matching, navigation and data APIs

[`src/App.tsx`](../src/App.tsx) uses `BrowserRouter` and
[`RouteContent.tsx`](../src/app/RouteContent.tsx) uses declarative `Routes`,
including a catch-all. SSG uses `StaticRouter` in
[`entry-server.tsx`](../ssg/entry-server.tsx), and `BrowserRouter` plus React's
`hydrateRoot` in [`entry-client.tsx`](../ssg/entry-client.tsx). There is no
`createBrowserRouter`, `StaticRouterProvider`, loader/action redirect pipeline
or deserialized router-error hydration payload. React hydration alone does
not activate the advisory's data-router error constructor path.

Navigation destinations are literals, checked-in route IDs, or current locale/
location state. [`navigation.ts`](../src/lib/navigation.ts) is a localization
helper, **not a general untrusted-URL sanitizer**; it intentionally permits
external destinations. No `next`, `returnTo` or `redirect` query sink into
`Link`/`useNavigate` was found. The legacy `__spa` channel is used: CSR's
[`index.html`](../index.html) validates same-origin/base before history
restoration, while [`legacy.ts`](../src/lib/legacy.ts) adds the SSG boundary.
That restores some encoded internal paths to a same-origin 404; it must not
be described as ignoring every `__spa` input.

The existing **222-case** sweep passes against unchanged runtime code, including
bounded redirect-query controls across three bases. An additional **32-case
CSR/SSG** probe covers two languages, eight suspicious destinations, language
switching and explicit 404 recovery. It records **zero external main-frame
navigations**; 88 map iframe requests are separately recorded and blocked.
These are bounded negative findings, not proof for every URL or future caller.
The [backslash advisory](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6)
therefore remains conditional. The
[constructor advisory](https://github.com/advisories/GHSA-337j-9hxr-rhxg) and
[tab-redirect advisory](https://github.com/advisories/GHSA-7m2v-44vx-v55w)
have absent data/framework prerequisites in this architecture.

**The new matching advisory is different.** Declarative routing is expressly
affected by [GHSA-x8j4-g9rr-8j87](https://github.com/advisories/GHSA-x8j4-g9rr-8j87).
The actual CSR restoration channel accepts a bounded **4,104-character**
same-origin path and the application reaches its 404 route. That path reaches
the catch-all matcher, even though no external redirect occurs. No application
pathname-length bound was found. Static generation only matches finite
checked-in routes; it is not a public request-time SSR server. SSG's shared-404
initial-path shortcut bypasses `Routes` on that initial render, but normal
SSG client/history routing still uses the library. Live Pages URL handling and
length limits were not tested and cannot be credited as a security control.

A bounded API experiment uses the same catch-all shape, an interior slash run
followed by a non-slash, and a four-second child deadline. Installed 6.30.6
`matchRoutes` samples at 1,024/2,048/4,096/8,192 slashes take approximately
**3.8/6.2/27.5/70.7 ms**; an explicitly pinned standalone 7.18.3 API control
takes **1.8/2.2/3.5/3.2 ms**. The
[reviewed fix](https://github.com/remix-run/react-router/commit/308d206e9afe75f8ac20f1028fe93491302bbf8c)
replaces repeated regex work with a trailing-slash scan. These small lab
samples establish a reachable vulnerable operation and support the mechanism;
they do **not** establish a production outage threshold. An initial 8 KB CSR
path expanded to an approximately 24 KB encoded query and was rejected by the
local HTTP fixture before application execution; that rejection is retained,
and is not counted as application-level proof. The 4 KB browser case is the
accepted reachability control. Exploit practicality on live hosting remains
uncertain, so treating this as a **release blocker pending remediation or
reviewed containment** is a conservative release decision, not a claim of
confirmed production-scale denial of service.

There is **no patched compatible 6.x release** in fresh metadata: the version-6
tag remains 6.30.6. The current set requires at least **7.18.3**, not the older
7.18.0 floor. Review **DOM/core 7.18.7** together as a dedicated migration;
core's unqualified `latest` is 8.5.3 and is not selected. The
[7.18.0 package exports](https://raw.githubusercontent.com/remix-run/react-router/react-router%407.18.0/packages/react-router-dom/package.json)
and current 7.x metadata lack `react-router-dom/server`, which this repository
imports in SSG, PoC and diagnostics. Node >=20 and React >=18 are satisfied,
but server imports/future flags and routing/history behavior require reviewed
adaptation. The standalone 7.18.3 control is an API benchmark, **not** a
successful application upgrade or architecture migration.

### i18next: non-default deep merge, checked-in resources

[`src/i18n/index.ts`](../src/i18n/index.ts) and
[`createPageI18n.ts`](../src/i18n/createPageI18n.ts) initialize bundled
[`resources.ts`](../src/i18n/resources.ts); SSG awaits a page-specific instance.
Languages are restricted to Arabic/English. No translation backend, visitor
resource upload, or application `addResourceBundle(..., true, true)` call exists.
The [advisory](https://github.com/advisories/GHSA-6jcc-5g8w-32mx) needs untrusted
resource data entering that deep/overwrite operation. An isolated child proves
the installed API can corrupt the shared built-in and throw; it restores the
property before exiting. That proves installed vulnerable behavior, not an
application exploit. CSR impact would be in the browser; current SSG has only
trusted build inputs and no public resource-merge service.

The first fixed release is **26.3.4**; no 25.x backport is advertised. Its
TypeScript peer `^5 || ^6` and react-i18next 16.6.6's peers accept the current
toolchain. This is still a major migration with translation, `Trans`, key/type,
locale and hydration gates. Do not blindly adopt npm's suggested **27.2.10**:
the [upstream migration guide](https://www.i18next.com/misc/migration-guide)
documents additional changed defaults in 27. No runtime major is installed
into an application candidate in A. Proposed deferral requires owner approval
and a prohibition on untrusted resource merging, not an audit suppression.

### Zod: collection parser exists, Contact does not instantiate it

The sole application schema import is
[`src/lib/contact.ts`](../src/lib/contact.ts), an object of bounded strings,
an enum, scalar phone transformation/refinements and checked-in service IDs.
[`ContactForm.tsx`](../src/components/ContactForm.tsx) supplies it to the resolver.
There is no array/map/set/record validation endpoint or request-time SSG server.
Do not infer exemption just because the advisory describes a v4 class: the
installed v3 collection parser remains callable. A bounded 64-element invalid
array, even with `.max(1)`, produces 65 issues; supplying a collection to the
actual Contact name field produces one `invalid_type` issue. No OOM workload
is executed. This supports the unused-collection boundary, not a patched claim.

The [fixed floor](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) is **4.6.6**,
with no fixed 3.x version advertised. Resolver 3.10.0 checks `.errors` and is
not a safe drop-in Zod 4 pairing. Review **Zod 4.6.6 or later plus
@hookform/resolvers 5.2.2 or later** together. The
[tagged resolver](https://raw.githubusercontent.com/react-hook-form/resolvers/v5.2.2/zod/src/zod.ts)
has separate v3/v4 handling; its RHF `^7.55.0` peer accepts installed 7.72.0.
The [Zod migration guide](https://zod.dev/v4/changelog) documents issue/error and
type changes. Invalid-field messages, phone input/output types and all mocked
retry/history flows must be revalidated. Client input bounds are not server
authorization, and no general untrusted-collection safety is claimed.

## Tooling trust boundaries and CI exposure

The production workflow is unchanged: push to **main** or manual dispatch,
Ubuntu runner, locked `npm ci`, lint/tests/build. It does not automatically run
fork-PR content. Reviewed repository JS/config is already executable input;
these findings should not be described as visitor-to-server vulnerabilities.
They still matter if tooling is used to process untrusted projects/files or
if a future CI workflow crosses that boundary. No provider credential is used
in the experiments. Existing workflow/provider readiness is not approved here.

- **Cross-spawn:** only ESLint depends on this installed copy. Source callers
  are environment/version reporting and optional config-inspector launching;
  normal `eslint .` does not pass visitor strings to them. The
  [Windows advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) requires
  untrusted arguments reaching a command interpreted by `cmd.exe`; Ubuntu is
  outside that vulnerability. A harmless local forwarding `.cmd` plus echo
  sentinel reproduces breakout in 7.0.6. Candidate **7.1.0** preserves the same
  argument literally, preserves an ordinary argument, and rejects line breaks
  with `TypeError`. The behavior change is intentional; review Windows tooling
  that forwards batch arguments. This is conditional project exposure despite
  the critical published severity; it is not a demonstrated browser RCE.
- **Humanfs:** ESLint uses `hfs.isDirectory`/`hfs.walk`. No application/tooling
  call to vulnerable `copy`/`copyAll` was found. Exploitation needs an attacker
  symlink in a tree passed to those copying APIs and readable outside data.
  Current relevance is low; the same-line patch is nevertheless practical.
- **Brace expansion:** ESLint-related minimatch consumes CLI/config glob
  patterns. Current command `eslint .`, static `**/*.{ts,tsx}` and explicit
  output ignores are developer-controlled. An untrusted pattern-service or
  unreviewed configuration would change the CPU/memory boundary. Do not assume
  one earlier brace patch fixes all six independent expansion paths.
- **Browserslist:** Autoprefixer runs it at build time, not in the delivered UI.
  Current configuration is its default queries; no `BROWSERSLIST*` environment
  overrides or ancestor Browserslist/statistics files were found locally.
  The unbounded-cache issue needs many distinct queries in a long-lived process.
  The statistics issue also accepts auto-discovered `browserslist-stats.json`,
  even without an explicit custom-stats query; parent-directory trust therefore
  matters. The local inspection does not certify a future CI/home environment.
- **Baseline mapping:** imported by Browserslist, but its invalid/conflicting
  Baseline-parameter API is not selected by current default queries. An import
  alone does not execute the terminating branch. Treat a future Baseline-query
  or CLI service as a new review boundary.
- **JS-YAML:** present through ESLint's legacy configuration loader. This repo
  uses flat **JavaScript** configuration; no untrusted YAML ingestion is found.
  `.github/workflows/deploy.yml` is parsed by GitHub, not this js-yaml copy.
  Legacy config or untrusted-document processing would expose merge/omap costs.

## Complete advisory decision matrix

**BLOCKER** means a release decision requires a fix or explicitly reviewed,
validated containment. **CONDITIONAL** means prerequisites need a documented
owner decision; it is not acceptance. **LOW RELEVANCE** records an absent
current API/input boundary while retaining the vulnerable version in the audit.
H/M denote high/medium confidence; remaining uncertainty is stated in each row.
Path letters expand to the exact versioned chains above. These 21 rows include
all recorded 18 plus the three new IDs, with no inherited-ID double counting.

| GHSA | Installed package / path | Severity; first fixed version | Actual exposure / prerequisite | Compatibility and recommended action | Release class; confidence / uncertainty |
| --- | --- | --- | --- | --- | --- |
| [GHSA-wrjc-x8rr-h8h6](https://github.com/advisories/GHSA-wrjc-x8rr-h8h6) | Router 6.30.6; DOM 6.30.6 inherits; **R** | Moderate; 7.18.0 | Browser navigation API used; needs attacker destination reaching Link/useNavigate. No such query sink found; 222+32 bounded controls pass. | No fixed 6.x; include in dedicated coherent 7.x migration, target >=7.18.3 for full current set. | **CONDITIONAL**; M, negative tests are bounded; future destination callers need review. |
| [GHSA-337j-9hxr-rhxg](https://github.com/advisories/GHSA-337j-9hxr-rhxg) | Router 6.30.6; DOM inherits; **R** | Moderate; 7.18.0 | Data/framework SSR error deserialization and attacker-controlled error fields required; absent in CSR and static/declarative SSG. | Do not call React hydrateRoot equivalent to data-router hydration; clear by reviewed 7.x migration. | **LOW RELEVANCE**; H for current mode; re-review if loaders/data SSR/error serialization added. |
| [GHSA-7m2v-44vx-v55w](https://github.com/advisories/GHSA-7m2v-44vx-v55w) **new** | Router 6.30.6; DOM inherits; **R** | Moderate; 7.18.3 (8.x: 8.3.1) | Untrusted redirect() destination in data/framework modes; no redirect loader/action pipeline in this app. | Raises full-set floor; no 6.x patch. Include in 7.x migration, not a standalone core override. | **LOW RELEVANCE**; H for absent API, future data-mode integration uncertain. |
| [GHSA-x8j4-g9rr-8j87](https://github.com/advisories/GHSA-x8j4-g9rr-8j87) **new** | Router 6.30.6; DOM inherits; **R** | High; 7.18.3 (8.x: 8.3.1) | Declarative catch-all matching used; visitor CSR path reaches it. Bounded API growth reproduced. Offline SSG finite; client/history matching remains. | **Prioritize** coherent Router 7.18.7 migration, or a separately reviewed bound/normalization design before every affected client input path. No safe drop-in 6.x upgrade. | **BLOCKER**; H for reachable operation, M for live-host exploit practicality/URL limits; no production outage claim. |
| [GHSA-6jcc-5g8w-32mx](https://github.com/advisories/GHSA-6jcc-5g8w-32mx) | i18next 25.10.10; **I** | Moderate; 26.3.4 | Deep+overwrite untrusted resource merge corrupts built-ins; isolated API proof positive, app uses bundled resources without this call. CSR/browser and offline-build boundaries differ from public SSR. | Independent 26.3.4+ migration; peers fit, translation/type/hydration behavior unvalidated. Do not jump to 27 automatically. | **CONDITIONAL**; H for current resource boundary, future CMS/backend changes uncertain. |
| [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) | Zod 3.25.76; **Z** | High; 4.6.6 | Oversized failing collection validation; v3 collection behavior exists, actual scalar Contact rejects array as one type error. No server validation endpoint. | Zod 4 + compatible resolver 5.2.2+ as separate migration; validate error formats and input/output types. | **CONDITIONAL**; H for actual schema, M for general collection exposure beyond current app; no v3 false-positive declaration. |
| [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) **new** | cross-spawn 7.0.6; **C** | Critical; 7.1.0 (6.x: 6.0.7) | Windows cmd/batch argument injection proven in harmless API fixture; app visitor input not connected, Ubuntu workflow unaffected. | **A1** compatible 7.1.0 leaf; Windows escaping/newline behavior changes; isolated full gates pass. | **CONDITIONAL**, high priority; H platform/API, M for future Windows tooling argument trust. |
| [GHSA-p498-v437-472g](https://github.com/advisories/GHSA-p498-v437-472g) | @humanfs/node 0.16.7; **H** | Moderate; 0.16.8 | Symlink dereference during copy/copyAll can copy readable outside data. ESLint uses walking, not those copying APIs. | **A2** 0.16.8 plus required core/types helpers; isolated full gates pass. | **LOW RELEVANCE**; H current call inventory, future copier use/OS symlink policy uncertain. |
| [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp) | brace-expansion 1.1.13; **B** | High; 1.1.16 | Non-expanding brace groups cause exponential work; needs untrusted pattern. Current lint patterns controlled. | **A2**, choose 1.1.21 to cover all six; keep independent 5.1.0 chain unchanged. | **CONDITIONAL**; H pattern source, future CLI/config service uncertain. |
| [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) | brace-expansion 1.1.13; **B** | High; 1.1.17 | Unbounded expanded length causes memory exhaustion; catching errors is insufficient. No visitor-to-pattern sink. | **A2** 1.1.21, not only this first fix; preserve lint discovery coverage. | **CONDITIONAL**; H current trust boundary, unreviewed config remains a concern. |
| [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895) | brace-expansion 1.1.13; **B** | High; 1.1.18 | Intermediate arrays/sequences bypass earlier output limits; needs crafted pattern. | **A2** 1.1.21; no global brace major override or broad dedupe. | **CONDITIONAL**; H controlled patterns, future external globs uncertain. |
| [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) | brace-expansion 1.1.13; **B** | High; 1.1.19 | Comma parsing recursion/argument spreading exhausts stack; trusted current config does not supply crafted patterns. | **A2** 1.1.21; existing minimatch 3 API retained. | **CONDITIONAL**; H source review, environment/CLI changes require review. |
| [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7) | brace-expansion 1.1.13; **B** | High; 1.1.20 | Nested-group expansion recursion exhausts stack independently of comma/tail fixes. | **A2** 1.1.21; include all published floors in gate. | **CONDITIONAL**; H current patterns, no guarantee for future attacker patterns. |
| [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr) | brace-expansion 1.1.13; **B** | Moderate; 1.1.21 | Brace-rewrite rescanning causes quadratic CPU use; same trusted lint input boundary. | **A2** exact tested 1.1.21; 1.1.20 alone is insufficient. | **CONDITIONAL**; H current commands, future services uncertain. |
| [GHSA-c83g-rgw3-j3cx](https://github.com/advisories/GHSA-c83g-rgw3-j3cx) | browserslist 4.28.1; **T** | High; 4.28.7 | Unbounded result/parse caches need many distinct queries in long-lived process; current build uses finite defaults. | **A3** 4.28.7 + supported target-data requirements; validate emitted CSS. | **LOW RELEVANCE**; H finite local build, future persistent query service uncertain. |
| [GHSA-73wf-gq98-2v4g](https://github.com/advisories/GHSA-73wf-gq98-2v4g) | browserslist 4.28.1; **T** | High; 4.28.7 | Untrusted custom/auto-discovered stats keys cause crash/prototype writes; not found locally, including ancestor directories. | **A3** 4.28.7; inspect CI stats/env trust, not just query strings. | **CONDITIONAL**; H local absence, M for future CI/home/environment discovery. |
| [GHSA-w5vr-8v7q-w6rv](https://github.com/advisories/GHSA-w5vr-8v7q-w6rv) | baseline-browser-mapping 2.10.12; **T** | Moderate; 2.11.0 | Invalid/conflicting Baseline inputs terminate process; current default Browserslist queries do not select that API. | **A3** 2.11.0 compatible minor; check caller error behavior and CSS. | **LOW RELEVANCE**; H default-query use, future Baseline service/config uncertain. |
| [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68) | js-yaml 4.1.1; **Y** | Moderate; 4.2.0 | Repeated merge aliases cause quadratic work when untrusted YAML parsed; flat JS ESLint config does not call this loader. | **A2**, select 4.3.2 for all four; no YAML 5 major. | **LOW RELEVANCE**; H current config, future legacy/YAML inputs uncertain. |
| [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m) | js-yaml 4.1.1; **Y** | High; 4.3.0 | Chained merge keys repeatedly enumerate inherited mappings; no current visitor YAML boundary. | **A2** 4.3.2, with existing eslintrc range retained. | **LOW RELEVANCE**; H flat-config use, future untrusted documents uncertain. |
| [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj) | js-yaml 4.1.1; **Y** | High; 4.3.1 | Default-schema ordered-map uniqueness checking has quadratic cost; requires document ingestion. | **A2** 4.3.2; earlier merge-only fixes do not cover this path. | **LOW RELEVANCE**; H absence of YAML ingestion, future loader use uncertain. |
| [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) | js-yaml 4.1.1; **Y** | High; 4.3.2 | Empty merge sources bypass earlier merge-key work budgets; same absent current YAML boundary. | **A2** 4.3.2; retain audit until actual lock update is approved/applied. | **LOW RELEVANCE**; H current config, future source/parent-directory trust uncertain. |

## Disposable remediation experiments

Three **independent** source copies start from the exact checkpoint. None is
layered on another candidate. Temporary version-qualified pins are used only
to make npm select reviewed floors, followed by restoration of the original
manifest and a second ordinary npm lock-only resolution. Lockfiles are
npm-generated, never hand-edited. The final candidate manifests are byte-identical
to development and retain **only D's existing parser override**. Both ordinary
and forced-filesystem graphs validate the resulting requirements. No `audit fix`,
force, legacy peer resolution, broad update, or runtime-major app upgrade is used.

Not every necessary compatible security change is a patch release: cross-spawn,
JS-YAML and Baseline mapping require targeted **same-major minor** changes.
Their exact targets and behavior are reviewed rather than disguised as patches.

| Candidate / proposed batch | Exact final lock impact | Full audit IDs remaining; removed vs final 21 | Scope decision |
| --- | --- | --- | --- |
| **A1 / cross** | Only `cross-spawn` 7.0.6 → **7.1.0**; 481 records retained | **20**; remove new cross-spawn ID, add zero | Validated compatible leaf; ordinary Windows argument handling checked; no permanent promotion |
| **A2 / lint** | `@humanfs/node` 0.16.7 → **0.16.8**, required core 0.19.1 → **0.19.2**, new required `@humanfs/types@0.15.0`; root brace 1.1.13 → **1.1.21**; JS-YAML 4.1.1 → **4.3.2**. Five changed/new records, 481 → 482 | **10**; remove humanfs + six brace + four YAML IDs = **11**, add zero | Validated compatible ESLint-leaf group; no ESLint/TS ESLint/minimatch upgrade |
| **A3 / targets** | Browserslist 4.28.1 → **4.28.7**, mapping 2.10.12 → **2.11.0**; required data floors: caniuse-lite 1.0.30001781 → **1.0.30001806**, electron-to-chromium 1.5.328 → **1.5.393**, node-releases 2.0.36 → **2.0.51**. Five changed records, 481 retained | **18**; remove two Browserslist + mapping IDs = **3**, add zero | Validated target-tooling group; required data refresh is explicit, not unrelated blanket updating |

These counts normalize to the **refreshed 21-ID baseline**, so the two Router
IDs that appeared after the first audit are not misreported as candidate-added
vulnerabilities. Every candidate's omit-dev audit retains the same **six runtime
IDs / four package names**. Full/production audit exits remain 1. The new
critical cross-spawn ID remains in independent A2/A3; A1 leaves the other
20 findings. None is a clean security bill of health.

Candidate lock SHA-256 values, for review only:

```text
A1 cc23316a663f279e6ee7165e7c6beba915eb0dbe92c327ec475fb262f309959b
A2 3dddcaad5d0b0022cc6035d4872067b0d865d466f4b5e2cacfe882d3f58ba860
A3 69aad690752d78197239c666d8b06f9f323f3c881d571e8f554d900170f98ea1
```

### Executed gates

| Gate | A1 | A2 | A3 |
| --- | --- | --- | --- |
| Fresh `npm ci --engine-strict` with scripts enabled | Pass, 68.072 s | Pass, 53.449 s | Pass, 52.232 s |
| Full tree / normal + forced actual graphs | Pass, zero invalid required edges | Same | Same |
| Three TypeScript scripts | Pass | Pass | Pass |
| ESLint text + JSON coverage | 212 files, 0 errors / 8 existing warnings | Identical | Identical |
| Automated Node tests | **59 pass** (27 normal + 32 SSG) | **59 pass** | **59 pass** |
| CSR + repo/root/custom SSG + mock SSG build | All pass | All pass | All pass |
| Generated HTML UTF-8/NUL/replacement guards | **251 clean** | **251 clean** | **278 clean**, including mock CSR |
| Motion / wider interactions / course layout / actual fonts | **12 / 38 / 20 / 32 pass** | Same | Same |
| Existing all-document navigation/input sweep | **222 pass** | Not repeated | Not repeated |
| Paired Phase E/current visual comparisons | Asset identity gate | Asset identity gate | **32 pass**, zero pixel and geometry differences |
| Canonical / alias / CSR mocked Contact history | Wider interaction controls | Wider interaction controls | **40 / 40 / 40 pass**, zero email requests |
| Phase E emitted JS/CSS/font comparison | **234/234 identical** | **234/234 identical** | **284/284 identical** |

Lint path sets and every diagnostic match a fresh read-only development lint
control exactly, including the eight existing warnings. Each SSG variant has
52 indexable + four auxiliary documents and 52 sitemap URLs. Existing tests
check canonical/hreflang, static contract, fonts, required assets and integrity.
No recoverable hydration/bootstrap error is recorded by the passing browser
suites. All compared runtime filenames, sizes and hashes match approved E;
even A3's explicit target-data refresh produces byte-identical CSS here.

Main candidate browser suites use Windows Chrome **158.0.8127.88**. Later
bounded navigation/path probes report **158.0.8127.91**; exact versions remain
in their reports. No browser update is performed by the assessment. **These
new dependency candidates are Windows-validated only**: do not relabel E's
earlier Linux/Edge runs as runs of these locks. Actual Debian 12 clean-install,
native/build and browser verification remains an implementation acceptance
gate before promoting a candidate or making a portability claim.

Registry metadata, parent ranges, engines, peers and locked tarball integrity
are checked. Registry signatures/provenance metadata are retained where
advertised; their presence is not independent cryptographic provenance
verification or a comprehensive upstream code audit.

Probe-attempt accounting: early custom navigation instrumentation initially
counted blocked map subframes as top-level navigations, and assumed supported
internal `__spa` restoration could not land on 404. Those assumptions were
corrected with explicit frame and 404 assertions; intermediate reports remain.
A temporary Windows text rewrite also corrupted a hardcoded Arabic test label;
the final ASCII/Unicode-escape diagnostic passes all 32 cases. The 8 KB encoded
request-limit rejection described above is retained. **No existing project test,
acceptance threshold, production file or input route is weakened or skipped.**

## Proposed implementation batches and explicit decision gates

1. **B0 — Router release-blocker treatment, highest runtime priority.** Review
   a coherent DOM/core **7.18.7** migration (security floor **7.18.3**) with
   explicit server-import/future-flag adjustments, while preserving the approved
   static/declarative architecture and URL strategy. Alternatively scope a
   temporary pathname-bound/normalization mitigation that covers initial CSR
   restoration, SSG bootstrap and client/history inputs *before matching*.
   Do not silently truncate queries, collapse approved URL semantics, or assume
   host limits. Require bounded adversarial complexity tests, a documented
   maximum path policy and proof of coverage of every relevant entry point.
   Either route requires separately authorized source work and review; neither
   has been implemented or fully application-tested here. Require the corrected
   **1,080-case alias matrix**, all-page hydration/canonical/hreflang checks,
   language/query/hash/history/Back-Forward flows, all mocked Contact lifecycle
   cases and unchanged layout/fonts/motion, on Windows Chrome/Edge and actual
   Debian Chromium, in addition to the common TS/lint/59-test/build gates.
2. **B1 — Apply reviewed A1 cross-spawn lock-only correction.** Keep the manifest
   and existing overrides unchanged. Require exactly the one reviewed record,
   strict Windows install/tree, safe batch-argument/newline regression, lint,
   all TS/59 tests, CSR/SSG/integrity and Phase E asset comparison. Repeat Debian
   install/build checks even though this advisory itself is Windows-specific.
   Re-audit both scopes and require only the intended ID removal, no new IDs.
3. **B2 — Apply reviewed A2 ESLint leaves.** Five reviewed records including
   humanfs's required helpers; preserve both brace major lines correctly.
   Repeat full gates, identical lint file/diagnostic coverage, and browser
   motion/interactions/layout/font checks. Reject graph inconsistencies or
   unrelated resolver changes. A2 remains independent of a Router migration.
4. **B3 — Apply reviewed A3 target tooling/data.** Require precisely the five
   reviewed changes, generated CSS and complete JS/font comparison, 32 visual
   pairs, responsive layouts, hydration and mocked Contact checks. Review any
   future prefix/data output difference rather than accepting it automatically.
5. **B4/B5 — Separate translation and form decisions.** If residual risk is not
   explicitly approved, migrate i18next to a reviewed **26.3.4+** target and Zod
   to **4.6.6+ with its compatible resolver**, in separate changes. Require
   bilingual translation/key/Trans/SSR snapshots and all-page hydration for the
   former; localized invalid-field errors, phone transforms, schema input/output
   types and all mocked Contact retry/draft/history/storage cases for the latter.
   Run common TS/lint/59 tests and CSR/SSG/integrity/visual gates for both.

The union of A1–A3 would remove **15 of 21 IDs**, leaving **six runtime IDs**.
That is set arithmetic, **not a tested combined lock**: each candidate is
independent. Re-resolve and revalidate the cumulative installation after each
approved batch, including fresh registry audits and Linux portability. The
unchanged development checkout still has **all 21 current findings** today.

Any proposed conditional deferral needs a named application/security owner,
specific absent-input evidence, enforceable constraints and an expiry/review
event. Proposed constraints include no untrusted deep resource merge, no
unbounded collection-validation endpoint, no attacker-supplied navigation or
data-router redirect destination, and controlled tooling configs/stats/Windows
batch arguments. Re-review on dependency, resource/backend, schema, navigation,
CI/environment or hosting changes and **before production cutover**. These are
proposals; no owner approval, suppression, waiver or automatic acceptance exists.
The matching blocker needs remediation/validated containment, not reuse of the
old data-router exemption.

## Remaining release gates and disposition

- Router matching risk and all unremediated security/conditional decisions
  remain open; the three validated tooling locks are proposals only.
- Absolute **target-device LCP validation** is not performed or cleared by
  these security tests or byte-identical assets.
- Optional WASM orphan diagnostics and missing Linux libc metadata remain
  separate, unresolved structural/portability findings.
- Live GitHub Pages SSG alias/status/history behavior is not certified by a
  local static server; hosting and provider authorization remain pending.
- Historical PoC integrity restrictions remain; PoC typechecking is not
  permission to publish it.
- Separate production approval is required. Main and the production workflow
  remain unchanged; no merge, deployment, commit or push occurs in A.

Recommended next phase: **5C.5-B — Reviewed security remediation**, beginning
with an explicit decision for B0 and the narrowly validated B1 lock correction,
then independent B2/B3 reviews. Keep runtime migrations separate and do not
proceed to release based solely on tooling advisory reductions.

Full local evidence includes initial/refreshed full/omit-dev audit JSON, all
explanations/trees, 21 primary GitHub advisory records, registry release metadata,
unmodified manifests and exact npm lock deltas, install/check logs, graphs,
asset/integrity comparisons, browser reports, visual PNGs, bounded probes and
preservation inventories at `%TEMP%\me-phase5c5a-20261201`. These are retained
temporary artifacts, not automatically portable Git content. This report
retains every current GHSA and the decision/validation results without committing
dependencies, generated sites, raw private data or credentials.

Only `docs/PHASE-5C5-A-SECURITY-AUDIT.md` and
`docs/DEVELOPMENT-HANDOVER.md` are intended project-file changes.
Final verification hashes all **488 pre-existing tracked development files**:
only the handover differs, and the audit report is the sole new project file.
All **325 tracked outer-main files** and all **30,433 ignored entries** retain
their starting hashes or recorded size/modification-time inventory, respectively.
`tatus` and the manifest/lock/workflow hashes match the starting snapshot.
The index is empty, branch/HEAD are unchanged, document UTF-8/NUL checks and
`git diff --check` pass. No source, dependency or production-workflow file changes.
**Production remains BLOCKED.**
