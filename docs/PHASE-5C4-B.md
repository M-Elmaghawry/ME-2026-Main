# Phase 5C.4-B — Dependency tree consistency and cross-platform readiness

28 November 2026, Asia/Riyadh. **PRODUCTION REMAINS BLOCKED.**

Investigation and disposable experiments only. No dependency correction is
applied to the development checkout. This report is for review, not release
acceptance. A successful install and a successful tree command are different
gates; neither establishes Linux compatibility or security acceptance.

## Checkout, checkpoint and preservation

- Development Git root: `G:\ME-Website\ME-2026-Main\ME-2026-Main`.
- Branch: `fix/seo-language-consistency`.
- Verified HEAD: `ff6e05783f9f634f8ce612e2f16f81af95f633dd`.
- The independent outer checkout remains on `main` at
  `77ba313d8617a082d349f383e876ac34013eb551`. Its initial untracked entries were
  `ME-2026-Main/` and `artifacts/`; neither was moved, removed or replaced.
- The inner checkout initially had HEAD `fd068038648373ac720883ab7084f90b09f9b8af`.
  Fetched the already-downloaded target object from the outer repository over
  the local filesystem, then fast-forwarded this existing development branch.
  No merge commit or integration with main was created. The update's eight
  tracked paths did not collide with the existing untracked file `tatus`.
- **The complete working tree was not clean:** `?? tatus` existed before and
  after the fast-forward. The index and tracked files were clean before this
  investigation. The file was preserved, not staged, ignored, renamed or deleted.
  A clean full-tree assertion would be false. Disposable source archives exclude it.
- Reviewed `DEVELOPMENT-HANDOVER.md`, `PHASE-5C4-A.md` and `PHASE-5C3-G4-1.md`.
  G4.1's historical tree success and 5C.4-A's later failure are both retained.
- Machine defaults: **Node 24.14.0 / npm 11.9.0**, different from the baseline.
  `npm.ps1` is blocked by the local PowerShell execution policy; no policy was
  changed. Used the existing portable **Node 22.23.5 / npm 10.9.9** at
  `%TEMP%\me-phase5c3g-runtime\verified\node-v22.23.5-win-x64` for accepted
  diagnostic/install results, invoking `node.exe` and npm's `bin/npm-cli.js`.
  Child-process PATH selected that Node version as well.

All installs and manifest/lock experiments used disposable directories under:

```text
C:\Users\pc\AppData\Local\Temp\me-phase5c4b-4f831440f25a4e58abf950c65376f393
```

`baseline-a` and `baseline-b` were independently extracted from `git archive HEAD`.
`candidate-parser` was a separate extraction. The development checkout's
`package.json`, `package-lock.json`, installed dependencies and workflow were
not repaired or reinstalled. Only this report and the handover are intended
project-file changes.

**Diagnostic-write deviation:** one invocation of the existing Typography
fixture selected a disposable script but accidentally retained the development
checkout as its current directory. It rewrote the ignored
`dist-ssr/phase5c3-g4-1/typography-before.css`. Its resulting 57,371 bytes and
SHA-256 `9116c2403581b1185627ab7f850be6496a84f93214002d2c09e7c35d6fabfd60`
match the published G4.1 baseline. No pre-run hash of that ignored file was
captured, so this is a match to the documented baseline, not proof of its
immediate pre-run bytes. This exception prevents a claim of zero diagnostic
writes in the development checkout. It changed no tracked source or dependency
file. Further fixture work uses disposable working directories.

## Why the previous full-tree command exited 1

Reproduced the 5C.4-A finding on the existing installation with the exact baseline
runtime. `npm ls --all --json` returns **1 / ELSPROBLEMS** and lists:

| Physical installed package | Finding with npm 10.9.9 |
| --- | --- |
| `node_modules/@emnapi/runtime@1.11.3` | Extraneous |
| `node_modules/@img/sharp-wasm32@0.35.5` | Extraneous |
| `node_modules/tailwindcss/node_modules/postcss-selector-parser@6.1.2` | Invalid against effective override `6.1.5` |

`npm ls postcss-selector-parser --all --json` also returns 1. npm 11.9.0 on
Node 24.14.0 reports the two extraneous packages and marks **both** nested 6.1.2
parsers invalid. It is corroborating evidence, not the baseline environment.

The decisive npm 10 exit trigger is the **invalid parser edge**. Its installed
`ls.js` throws ELSPROBLEMS for non-extraneous problems but explicitly tolerates
a problem set consisting entirely of `extraneous:` entries. Consequently an
exit-0 JSON tree can still contain a nonempty `problems` array. Do not equate
exit 0 with a graph free of diagnostics.

### Hidden-lock fast path explains the apparent contradiction

The existing `node_modules/.package-lock.json` is dated
`2026-11-25T21:58:11Z`; its containing `node_modules` directory is newer,
`2026-11-25T22:00:08Z`. npm Arborist rejects an older hidden lock when package
directories are newer. Its normal `loadActual()` falls back to reading the
filesystem, where the peer/override interaction below appears.

After clean installs the hidden lock is usable. Read-only Arborist comparisons
using the bundled npm 10 implementation establish:

| Installation and loader | Hidden lock used | Invalid required edges |
| --- | --- | --- |
| Existing development, `loadActual()` | No | Tailwind -> parser |
| Existing development, `loadActual({forceActual:true})` | No | Tailwind -> parser |
| Fresh baseline A, ordinary load | Yes | None |
| Fresh baseline A, forced filesystem load | No | Tailwind -> parser |
| Fresh baseline B, ordinary load | Yes | None |
| Fresh baseline B, forced filesystem load | No | Tailwind -> parser |

Thus the defect is reproducible on a clean install without changing its package
versions. It is not adequately explained as simply stale package versions or
an invalid manifest syntax. Normal fresh-install tree checks alone mask the
filesystem-loader discrepancy. No hidden lock was deleted, touched or repaired
in the development checkout to obtain these results.

## Scoped Typography override and remaining parser instances

The manifest retains the valid child-only configuration:

```json
{
  "overrides": {
    "@tailwindcss/typography": {
      "postcss-selector-parser": "6.1.5"
    }
  }
}
```

The direct Typography spec remains `^0.5.16`; installed Typography remains
0.5.19. The old G4 version-qualified key and its EOVERRIDE are absent.
[npm's override documentation](https://docs.npmjs.com/cli/v10/configuring-npm/package-json/#overrides)
supports parent-scoped child rules and separately restricts direct-spec replacement.

| Consumer | Declared parser requirement | Physical installed parser |
| --- | --- | --- |
| `@tailwindcss/typography@0.5.19` | `6.0.10`, overridden to `6.1.5` | Root `6.1.5` |
| `tailwindcss@3.4.19` | `^6.1.2` | Tailwind-local `6.1.2` |
| `tailwindcss -> postcss-nested@6.2.0` | `^6.1.1` | postcss-nested-local `6.1.2` |

Arborist's filesystem graph shows Typography's **peer** edge to the shared
Tailwind node carrying the Typography override context. Tailwind then has
raw parser spec `^6.1.2` but effective spec `6.1.5`, making its installed 6.1.2
invalid. Its virtual/hidden-lock graph keeps the Tailwind edge at `^6.1.2`.
This directly observed peer-context propagation is the root cause of the
override diagnostic. It is an npm graph-loader behavior; it does not mean
Tailwind's published manifest pins 6.1.5 or that Typography's patch failed.

Both remaining 6.1.2 copies are affected by
[GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf)
and [GHSA-w9m9-85wc-3x92](https://github.com/advisories/GHSA-w9m9-85wc-3x92).
Version 6.1.5 is outside their affected 6.x ranges and satisfies both existing
consumer ranges. These are build/tooling parser paths, not browser runtime
modules. No current global security audit or remediation acceptance is claimed.

## Optional WASM packages

The lock contains legitimate optional paths:

```text
sharp@0.35.5
  -> @img/sharp-freebsd-wasm32@0.35.5 [os: freebsd]
     -> @img/sharp-wasm32@0.35.5
        -> @emnapi/runtime@1.11.3 -> tslib
  -> @img/sharp-webcontainers-wasm32@0.35.5 [cpu: wasm32]
     -> the same sharp-wasm32/runtime subtree
```

On Windows x64 the two parent wrappers are omitted. The platform-neutral
descendants nevertheless remain installed after **both** independent clean
installs. The actual graph has no incoming edge for `@img/sharp-wasm32` and
only that now-orphaned package as an incoming parent for `@emnapi/runtime`.
The virtual all-platform graph correctly connects both wrappers.

This is reproducible optional-subtree installation/pruning behavior, not evidence
that someone manually added these packages, a missing direct dependency, or a
reason to remove valid cross-platform records from the lock. Do not add them as
direct dependencies merely to silence `ls`, delete packages from development,
or use `--omit=optional`: sharp, SWC, esbuild and Rollup need appropriate native
optional packages. Windows native sharp successfully generated a 95-byte PNG;
SWC and esbuild TypeScript transforms also succeeded in a disposable baseline.
That does not exercise the orphaned WASM packages or certify Linux binaries.

## Lockfile consistency and Linux metadata

The committed lock is v3 with **483 package records including the root**.
Its root dependency/devDependency maps equal the manifest. All referenced
`@img`, `@swc`, `@esbuild` and `@rollup` optional package names have root lock
records; this is not the known missing-platform-record pattern described in
[npm issue 4828](https://github.com/npm/cli/issues/4828). That issue is relevant
background, not proof that it caused this checkout's findings.

Comparison with the preserved pre-G4.1 lock confirms exactly **17 changed
records**: the root parser's version/URL/integrity and `libc` removal in 16
optional Linux sharp/libvips records. Other fields on those 16 records match;
no platform package names were removed. The affected records are:

- `@img/sharp-linux-{arm,arm64,ppc64,riscv64,s390x,x64}@0.35.5`.
- `@img/sharp-linuxmusl-{arm64,x64}@0.35.5`.
- `@img/sharp-libvips-linux-{arm,arm64,ppc64,riscv64,s390x,x64}@1.3.4`.
- `@img/sharp-libvips-linuxmusl-{arm64,x64}@1.3.4`.

The baseline npm 10 Arborist serializer's `pkgMetaKeys` includes `os` and `cpu`
but not `libc`, explaining the historical normalization. Its platform checker
does support `libc`. Applying that checker to the **locked metadata only** with
simulated Linux x64/glibc and Linux x64/musl accepts all four x64 sharp/libvips
variants under either libc: without the field, there is no libc exclusion.

This establishes a metadata-selection risk, not an observed Linux load failure.
Possible consequences include extra incompatible optional binaries, unnecessary
downloads and installer-dependent selection. Correct native loading must be
tested on the real target. Package tarball metadata, runtime libc detection and
loader behavior may still select the appropriate binary; the simulation does
not replace that execution. [Sharp's installation guide](https://sharp.pixelplumbing.com/install/)
documents platform/libc selection and cross-platform lockfile cautions.

Do not hand-restore 16 fields in development and assume npm 10 will preserve
them. Evaluate supported lock-generation tooling and Linux behavior separately,
with exact version and metadata diffs, before approving any correction.

## Clean-install reproducibility

Both untouched source copies used Node **22.23.5 / npm 10.9.9**, strict engine
checking, lifecycle scripts enabled and optional dependencies enabled.

| Disposable run | Result | Time | Installed packages |
| --- | --- | --- | --- |
| Baseline A, isolated initially empty npm cache, permitted registry access | Exit 0 | 63.050 s | 398 |
| Baseline B, independently extracted source, existing complete cache, offline | Exit 0 | 59.651 s | 398 |

Commands were `npm ci --engine-strict --no-audit --no-fund --fetch-retries=0`
and `npm ci --engine-strict --no-audit --no-fund --offline --cache <existing-cache>`.
`--no-audit` separates installation from network advisory queries; it is not
an audit pass. No force, legacy peer mode or ignored lifecycle scripts were
used for the clean installs.

The first restricted-network attempt failed with registry **EACCES**, followed
by npm's misleading `Exit handler never called!`. The npm debug log identifies
the denied tarball requests. Retrying with permitted access succeeded. This
environment failure is not recorded as a dependency-resolution failure.

Both installations leave the archive's manifest and lock byte-identical:

```text
package.json      7306cbcd46c98d1312f7666dae342189a80ca0aa1d3a06d82949f06f511a9859
package-lock.json aad95e96602bd2715c77ad2eab48d9617089c7325106955df4557bc98e5c4013
```

Normal npm 10 full-tree checks after both installs return 0, retain the two
extraneous warnings, and preserve parser versions 6.1.5/6.1.2/6.1.2. The
targeted baseline-A parser command returns 0. The forced-filesystem checks
still expose the invalid Tailwind edge. Windows locked installation is
reproducible in these two runs; a warning-free/cache-independent graph and
Linux compatibility are **not** established.

## Disposable correction experiments and proposed minimal work

No experiment below changed the development manifest or lock.

1. `npm update postcss-selector-parser --package-lock-only --ignore-scripts`
   in offline mode succeeds but is a **no-op**: the two locked nested copies
   do not refresh. Do not recommend that command as a demonstrated correction.
2. A broad offline `npm dedupe --package-lock-only` stops at **ENOTCACHED** for
   registry metadata for `globals`. Neither file changes. It is not a tested
   fix and could touch unrelated subtrees if run online; no broad online
   deduplication or lock regeneration was performed.
3. Temporary extra parent-scoped rules in the disposable manifest produce an
   npm-generated partial lock change: Tailwind's local parser record disappears
   and Tailwind can resolve the existing root 6.1.5. An attempted separate
   postcss-nested rule does not refresh its local 6.1.2 in this experiment.
   The root parser also loses its `dev: true` flag in the generated lock.
   Restored the disposable manifest's original bytes before strict clean
   installation, which succeeds. This is **partial**, not an acceptable final
   parser remediation.
4. A temporary global 6.1.5 rule in that same disposable copy does not produce
   a further lock change. The original manifest is restored again. A global
   override is not installed in development or proposed as an automatically
   accepted workaround.

The final partial candidate's strict clean install succeeds (397 packages,
59.384 s) with the original manifest. Normal full/targeted tree commands exit
0, and a forced-filesystem graph has no invalid required edges. Nevertheless
its physical parsers are root 6.1.5 **and postcss-nested-local 6.1.2**: tree
validity does not imply vulnerability remediation. The final lock differs from
the original only by removal of the Tailwind-local parser record and removal
of the root parser's `dev: true`; its SHA-256 is
`e1fd94ee2b3a2e5f2e0c81532cedd0a061fc803146287b439240a389332be1ca`.
The two WASM extraneous diagnostics remain. In disposable working directories,
the existing activated Typography fixture produces byte-identical before/after
CSS: 57,371 bytes, 265 top-level nodes, SHA-256
`9116c2403581b1185627ab7f850be6496a84f93214002d2c09e7c35d6fabfd60`.
No full application build/browser acceptance suite or fresh audit is claimed
for this rejected partial candidate.

**Proposed next correction scope, requiring separate approval:** resolve the
two existing in-range parser leaves to 6.1.5 with npm-generated lock changes,
retain Typography 0.5.19 and its existing exception, retain Tailwind 3.4.19 and
postcss-nested 6.2.0, and avoid unrelated dependency refreshes. Prefer a final
lock-only correction if a reproducible supported resolver procedure yields
both patched consumers with the original manifest. That exact complete minimal
patch has **not** been demonstrated here; the partial candidate must not be
copied into development.

Acceptance for a later correction needs normal and forced-filesystem tree
checks, both parser paths verified patched, clean installs, exact audit-ID
comparison, the activated Typography fixture, application Tailwind CSS/build
comparison and existing functional/visual gates. Keep optional-orphan diagnostics
and Linux metadata work separate. Do not claim that repairing one `ls` exit code
remediates both parser advisories.

## Safe Linux/Node 22 validation approach

Read-only host inspection finds Docker CLI **29.9.2** but **no running Docker
daemon**. An elevated retry confirms the missing Docker Desktop Linux engine
pipe. WSL lists only `docker-desktop`; no ordinary development Linux distribution
is available from that inventory. No daemon was started, distribution installed,
container run or production workflow dispatched.

Suitable follow-up options, without deployment:

1. A disposable Linux VM or functioning local Docker Linux container. Copy a
   source archive into a fresh Linux filesystem; never reuse Windows
   `node_modules` or mount the development checkout writable. Pin the image/OS
   digest and verify **Node 22.23.5 / npm 10.9.9** explicitly; use a verified
   official runtime if the chosen image bundles another npm version.
2. A separately reviewed **validation-only** GitHub Actions workflow or external
   CI job. It must use the exact development SHA, read-only contents permissions,
   no Pages environment/actions, deployment steps, production secrets, id-token
   permission or production workflow dispatch. No workflow is created in this phase.

Prioritize Linux x64/glibc, matching the Ubuntu production build family, and
add a separate musl container to characterize the missing-libc metadata risk.
Windows `npm --os=linux --cpu=x64` is a metadata experiment, not Linux execution.

For each real Linux environment:

- Record OS, architecture, libc version, Node/npm versions and lock hash.
- Perform two fresh `npm ci --engine-strict` installs with optional dependencies,
  one cold-cache and one warm-cache; preserve file hashes and command statuses.
- Capture normal `npm ls --all --json` and targeted parser output; inspect JSON
  problems even when exit is 0. Also inspect Arborist's filesystem graph with
  `loadActual({forceActual:true})` to avoid the hidden-lock blind spot.
- Record the installed sharp/libvips glibc and musl packages. Exercise native
  sharp PNG/WebP/AVIF conversion, SWC and esbuild transforms and Rollup/Vite
  loading. A missing optional binary can surface only at build/runtime.
- Run existing TypeScript/lint/Node tests, CSR and candidate repo/root/custom
  builds, strict HTML/asset checks and relevant browser gates in that disposable
  filesystem. Provision a Linux browser explicitly: playwright-core alone does
  not install one. Adapt Windows-only browser paths in the disposable test
  setup, without claiming that unexecuted suites pass.
- Preserve reports as diagnostic artifacts only. Do not publish fixtures, POC,
  server bundles or candidate builds to Pages. No deployment or secrets are
  needed for this gate.

## Evidence and remaining release blockers

Raw command output, npm debug logs, before hashes, Arborist graph snapshots,
`hidden-lock-comparison.json`, `lock-analysis.json`, `platform-static.json`,
`native-smoke.json`, the experimental lock diff and disposable source/install
directories are under the temporary root recorded above. These are local,
ephemeral artifacts; the durable findings and commands are in this report.
They are not promised to survive transfer or temporary-directory cleanup.

Final preservation check compares hashes of **473 pre-existing development
files** (472 tracked files plus `tatus`) against the post-fast-forward,
pre-investigation snapshot. Only `docs/DEVELOPMENT-HANDOVER.md` differs;
`docs/PHASE-5C4-B.md` is the sole new project file. The development manifest and
lock retain the original hashes recorded above, including the production
workflow's original bytes in the inventory. `tatus` retains SHA-256
`702d60f6154b8670b7ed8478c734f9e899ddcb8d27f4aa24bca6f0e30e75ffbe`.
The index is unchanged and `git diff --check` passes. Outer main's HEAD,
tracked diff and two untracked status entries match their initial state.
The ignored-CSS deviation disclosed above is outside that tracked-file inventory.

Production remains **BLOCKED** by:

- The cache-sensitive parser override/tree inconsistency, both vulnerable 6.1.2
  consumers and unresolved optional-package diagnostics.
- Unexecuted real Linux/Node 22/native/libc validation and the 16 missing-libc
  metadata fields. Windows smoke checks do not close this gate.
- Remaining dependency security/remediation or explicit residual-risk decisions.
  The historical G4.1/5C.4-A position is 20 advisory IDs across ten package names;
  this phase did not run a new full advisory audit or reduce that baseline.
- Live Pages alias/HTTP behavior, SSG hosting/cutover and provider authorization.
  Phase 5C.4-A's local alias correction remains intact.
- Target-environment performance/LCP and separate production release approval.
- The historical separate POC's NUL-byte integrity failure: it must not be
  published. It is not the corrected candidate renderer.

No commit, push, merge commit, main switch, production workflow edit, workflow
dispatch, release PR or deployment is performed. Stop at report review; neither
the partial disposable candidate nor any dependency file is approved for promotion.
