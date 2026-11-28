# Phase 5C.4-B/C/D development checkpoint

28 November 2026, Asia/Riyadh. **Production remains BLOCKED.**

This development-only checkpoint preserves the approved B dependency diagnosis,
C Debian validation and D parser remediation. Read [B](../PHASE-5C4-B.md),
[C](../PHASE-5C4-C.md), [D](../PHASE-5C4-D.md) and the
[handover](../DEVELOPMENT-HANDOVER.md) for the complete findings and limits.
The checkpoint's parent is `ff6e05783f9f634f8ce612e2f16f81af95f633dd`.
The separately authorized checkpoint commit/push supersedes those phases'
historical no-commit boundary, without authorizing any deployment or further fix.

## Preserved evidence

- `security-comparison.json`: all 18 remaining advisory IDs, nine affected
  package names (four high/five moderate), two removed IDs and no added IDs.
  These are recorded Phase D audits, not a new registry audit or risk acceptance.
- `parser-graph-windows.json` and `parser-graph-linux.json`: normal and forced
  actual-tree snapshots, parser consumers and optional extraneous packages.
- `css-summary.json`: byte-identical original Typography and extended RTL/LTR/
  reduced-motion CSS fixtures before/after the approved correction.
- `asset-comparison.json`: all 188 runtime JS/CSS/font entries per platform
  match C across CSR and repo/root/custom SSG builds.
- `validation-summary.json`: compact historical build/browser results, including
  the failed Linux alias timeout and its complete retry. Pixel differences are
  fractions (multiply by 100 for percentages). Empty failure arrays do not
  constitute new checkpoint-time browser runs.

Ignored reports under `dist-ssr/` and disposable validation directories were
reviewed for these findings. Raw logs, screenshots, generated sites,
`public/optimized/`, dependencies, caches, browser profiles and disposable
containers are excluded. They must be regenerated for new comparisons. The
existing local `tatus` is preserved without staging. No environment files,
credentials or private form data are included; Contact evidence uses mocks.

## Reproduce safely

Use an independent checkout/disposable copy with Node **22.23.5/npm 10.9.9**.
Use actual Debian 12 x64/glibc for the Linux gate; other architectures and musl
execution remain untested. Use a Git checkout or UTF-8-safe source transfer.
Install with `npm ci` in that copy; do not run upgrades or rewrite the lock.
The production workflow must not be dispatched as a test runner.

The preserved helpers are under `scripts/diagnostics/`. Their only packaging
adaptations are runtime/output paths, relative imports and usage comments.
Existing application code, original tests and workflow are unchanged.

```sh
node scripts/diagnostics/inspect-parser-tree.cjs
```

The graph helper uses Arborist bundled with the selected Node's npm. If npm is
installed elsewhere, pass four positional arguments: checkout root, report
directory, report basename, npm package directory. It writes reports only and
loads both normal and `forceActual` graphs. All three parser consumers must use
6.1.5 with zero invalid required edges. The optional extraneous WASM packages
are reported explicitly rather than removed.

For an independent before/after CSS comparison, install the parent and candidate
in separate disposable copies and use a shared absolute output directory:

```sh
node scripts/diagnostics/test-parser-css.cjs /path/to/parent /tmp/parser-css before
node scripts/diagnostics/test-parser-css.cjs /path/to/candidate /tmp/parser-css after
```

Run both commands with the helper from this checkpoint. The original Typography
fixture is read from each target copy; the extended fixture asserts directional
and reduced-motion utility output. Re-running twice against the same installed
candidate checks packaging determinism only, not historical before/after parity.

Run the existing typecheck, typecheck:poc, typecheck:ssg, lint and test scripts,
plus `node --test tests/ssg-*.test.mjs`, CSR and all SSG base builds as described
in C/D. Build repo/root/custom candidates before the alias matrix. Set
`CHROME_PATH` to an installed Chromium executable (or the documented disposable
Linux container wrapper) before browser probes:

```sh
node scripts/diagnostics/test-static-route-aliases-linux.mjs
node scripts/diagnostics/test-current-fonts.mjs
```

The alias derivative retains C/D's separate-page empty-404 negative control;
it is a diagnostic, not a fix or pass of the original alias harness. Preserve
the original test failure separately. Give its orchestration enough time
(D's successful retry allowed 1,200 seconds); record any timeout as a failure.
The font probe checks current custom fonts and hydration only, and requires the
repo SSG build. It does not assert immediate reduced-motion heading visibility.
Reports default to ignored `dist-ssr/phase5c4-checkpoint/`; `ME_FONT_REPORT` can
override the font JSON path. External browser requests are blocked.

Checkpoint packaging syntax-checks the four helpers and smoke-checks graph/CSS
output using the exact runtime. Historical full build/browser suites are not
rerun solely to package this checkpoint.

## Phase 5C.4-E entry points and release blockers

Resume on `fix/seo-language-consistency` after verifying its HEAD equals origin.
Read the handover and C/D findings before implementing any separately authorized
Phase E scope. First distinguish the original Linux alias-harness empty-404
navigation problem from orchestration deadlines; retain all negative controls
and report partial runs honestly. This checkpoint does not implement Phase E.

Open release gates remain: 18 security advisory IDs without acceptance; absolute
target-device LCP; the existing reduced-motion home entrance timing; optional
WASM orphans and missing Linux libc metadata; live-host/SSG cutover and provider
authorization; and separate production approval. No dependency upgrades,
application fixes or release approval are part of this checkpoint.

Pre-push read-only GitHub inspection found only `deploy.yml`, triggered by pushes
to **main** or manual dispatch. Pages uses workflow builds and the `github-pages`
environment permits only **main**. No workflow/environment setting is changed.
Push only the development branch normally; never dispatch production, merge,
force-push or push main. Final post-push verification and the full checkpoint SHA
are recorded in the checkpoint delivery report, avoiding a self-referential SHA.
