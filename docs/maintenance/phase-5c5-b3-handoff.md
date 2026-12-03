# Phase 5C.5-B3 maintenance and device handoff

3 December 2026 (Asia/Riyadh). **Development checkpoint only; production release remains blocked.**

Repository: [M-Elmaghawry/ME-2026-Main](https://github.com/M-Elmaghawry/ME-2026-Main). Branch: `fix/seo-language-consistency`. This report supplements the [historical handover](../DEVELOPMENT-HANDOVER.md); the maintenance and audit status below supersedes its older dependency counts.

## Completed

- B1 cross-spawn 7.1.2: [47180e31f6a50d31bea935477d7a205f4bcc13a2](https://github.com/M-Elmaghawry/ME-2026-Main/commit/47180e31f6a50d31bea935477d7a205f4bcc13a2).
- B2 ESLint transitive maintenance / integration baseline: [c01a090a62c928907a5b02b3cf0b7592efd6cb27](https://github.com/M-Elmaghawry/ME-2026-Main/commit/c01a090a62c928907a5b02b3cf0b7592efd6cb27).
- B3: [223acad2acd46d87d307242c9b010d6d5474d50d](https://github.com/M-Elmaghawry/ME-2026-Main/commit/223acad2acd46d87d307242c9b010d6d5474d50d?w=1), containing only `package-lock.json`. The next commit contains only this handoff document.
- `package.json`, React Router / react-router-dom 7.18.7, the PostCSS selector-parser override 6.1.5, B1/B2 records, application source and workflows are preserved.

| Dependency | Before | After |
| --- | --- | --- |
| browserslist | 4.28.1 | 4.28.7 |
| baseline-browser-mapping | 2.10.12 | 2.11.41 |
| caniuse-lite | 1.0.30001781 | 1.0.30001829 |
| electron-to-chromium | 1.5.328 | 1.5.497 |
| node-releases | 2.0.36 | 2.0.67 |

Exact validated B3 lockfile SHA-256:

```text
8347754ad4c60f2099e4d4a54d102561fd80e0e812e1867b284a88fa0614af8e
```

The validated lockfile uses CRLF. It was committed byte-for-byte with command-only Git normalization settings; persistent Git configuration was not changed. The raw diff includes line-ending changes from the LF B2 blob. Ignoring line endings gives 24 insertions / 21 deletions and exactly five changed package records, with no record additions/removals or root metadata change. Ordinary working-tree `git diff --check` passed. The additional default staged whitespace check flagged CRLF (exit 2); `git -c core.whitespace=cr-at-eol diff --cached --check` passed. Preserve the checksum rather than regenerating or normalizing this candidate.

## Validation evidence

All accepted commands used Node **22.23.5** and npm **10.9.9**, selected explicitly in PATH; Windows npm commands used `npm.cmd`.

**Fresh Windows integration verification, Chrome 158.0.8127.88:**

- Strict clean installation (`npm.cmd ci --engine-strict`, including dev/optional dependencies), installed-version checks and dependency tree: passed.
- `typecheck`, `typecheck:ssg`, `typecheck:poc`: passed. The first includes application and Node TypeScript configurations.
- ESLint: 0 errors / 8 existing `react-refresh/only-export-components` warnings.
- Application tests: **27 passed**; SSG tests: **32 passed**; no failed, cancelled, skipped or todo tests.
- CSR and all three SSG builds (repo `/ME-2026-Main/`, root `/`, custom `/company/site/`): passed.
- Existing Windows static alias matrix: **1,080 passed**. Browser interaction checks: **38 passed**, zero font failures.
- Tracked-file checks preserve every pre-existing non-lockfile file. Fresh audit findings are retained below; audit exit 1 is not a clean security result.

**Linux / controlled comparisons:**

- [Initial Ubuntu validation, run 47068320537](https://github.com/M-Elmaghawry/ME-2026-B3-Linux-Validation/actions/runs/47068320537), commit `4fd5b661ec50054440660c5c73cb77c3333e3617`: strict install, five dependency versions, all TypeScript checks, ESLint, 27 application tests, CSR, three SSG builds and 32 SSG tests passed. Alias validation failed; subsequent Linux interaction validation did not run.
- [Controlled B2/B3 diagnostics, run 47105080086](https://github.com/M-Elmaghawry/ME-2026-B3-Linux-Validation/actions/runs/47105080086), private validation commit `ec6ae37642eb3d4d1f60d844d36e67f8e542585f`: Ubuntu 24.04.5 x64, Node 22.23.5, npm 10.9.9; separate strict installations, identical source/settings and six SSG builds passed.
- Both diagnostic arms used `/opt/google/chrome/chrome` **158.0.8127.36**, SHA-256 `08d5a3fba3197010b28113da201bd31a49b4439619dbf558f8040e4015c787bb`. The same executable was verified before launches, after 60 subprocesses and at finalization.
- Controlled Windows output comparison: **506 CSR files byte-identical**; each SSG variant had **552 files** with no unexpected differences after only established timestamp normalization.
- Controlled Ubuntu output comparison: **1,656 SSG files** (552 per variant), zero unexpected differences after only established HTML/bootstrap/report timestamps were normalized. JS/CSS/server bundles, images, fonts and other assets matched.
- This is Ubuntu validation, not a new Debian 12 validation. No new LCP or production/provider readiness measurement is claimed.

## Known issue: PRE-EXISTING reduced-motion visibility defect

The About-page immediate visibility assertion fails intermittently on Linux. This remains an unresolved **test/UX defect**; the Linux alias suite **did not pass**.

| Diagnostic arm | Valid trials | Pass | Fail | Invalid |
| --- | ---: | ---: | ---: | ---: |
| B2 baseline | 24 | 14 | **10** | 0 |
| B3 candidate | 24 | 18 | **6** | 0 |

All 48 targeted trials completed with fresh browsers, sequential execution and alternating A/B pair order. Both full-sequence attempts failed at the preserved assertion: B2 after 169 passing cases (`repo:desktop:ar`), B3 after 359 (`repo:mobile:en`). The original harness stops at its first failure, so later full-sequence cohorts were not reached.

Both variants have identical application source and generated assets apart from allowed build timestamps. In every failure, the H1 itself had opacity 1, but its `div.grid.md:grid-cols-2.gap-8.items-center` ancestor had computed **opacity 0**, `display: grid`, `visibility: visible`, and inline `opacity: 0; transform: none;`. Hydration and reduced-motion preference were true. The existing opacity animation runs from 0 to 1 over **600 ms**.

The SSR selector `[style*="opacity:0"]` does not match the observed spaced `opacity: 0;` inline style. The About container also lacks the `.hero-content` safeguard. Hydration readiness therefore does not guarantee that the opacity animation has advanced. Source locations: `src/pages/About.tsx:178-181`, `ssg/App.tsx:14-21`, `ssg/index.html:10-13`, `src/index.css:7-25`.

All 16 targeted failures later reached nonzero opacity at measured **49.3-100.0 ms** observations; every original failure remained FAIL. These are sampled predicate-recovery times, not exact paint times or the time to full opacity. The same mechanism affects B2 and B3. The small sample does not establish statistically equal failure rates; it supplies no evidence of a B3-specific regression.

Durable diagnostic source and the canonical B2 lockfile fixture remain in the [private validation repository at ec6ae37](https://github.com/M-Elmaghawry/ME-2026-B3-Linux-Validation/tree/ec6ae37642eb3d4d1f60d844d36e67f8e542585f). [Artifact 15720286204](https://github.com/M-Elmaghawry/ME-2026-B3-Linux-Validation/actions/runs/47105080086/artifacts/15720286204) contains summaries, command exits, checksums, DOM snapshots and screenshots; seven-day retention expires 10 December 2026. Save necessary evidence before expiry. Do not dispatch another workflow without separate authorization.

## Remaining audit findings

Fresh `npm.cmd audit --json`: **2 affected runtime packages / 2 advisory IDs**, 1 high and 1 moderate; exit **1**. No automatic fix or dependency change was applied.

| Package | Installed | Severity | Advisory |
| --- | --- | --- | --- |
| i18next | 25.10.10 | moderate | [GHSA-6jcc-5g8w-32mx](https://github.com/advisories/GHSA-6jcc-5g8w-32mx) |
| zod | 3.25.76 | high | [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) |

These findings remain for separately scoped review. This checkpoint is not security risk acceptance or production release approval.

## Remaining work

1. Address the reduced-motion About visibility issue in a separate change; preserve the original immediate assertion.
2. Re-run Linux alias and interaction validation after that correction.
3. Review the zod high and i18next moderate advisories separately; B4 has not begun.
4. Continue target-device LCP and SSG/provider release preparation. See the [historical development handover](../DEVELOPMENT-HANDOVER.md) and [Router implementation report](../PHASE-5C5-B0-1-ROUTER-IMPLEMENTATION.md) for retained gates.
5. **Do not merge to `main` or deploy GitHub Pages/Cloudflare without explicit approval.** Production remains blocked.

## Continue on another Windows computer

Use a verified portable Node 22.23.5 distribution with bundled npm 10.9.9. The example assumes it is already extracted under `C:/tools`; adjust that tools path. Do not change global PATH, execution policy or the system Node installation. Repeat PATH setup in every new terminal.

Start from a new destination directory. Clone source from GitHub; do not transfer installed modules, build outputs, local caches, credentials or `.env` files. The clone-local newline setting preserves the authoritative lockfile bytes.

```powershell
$NodeTools = 'C:/tools/node-v22.23.5-win-x64'
$env:PATH = "$NodeTools;$env:PATH"
if ((node --version) -ne 'v22.23.5') { throw 'Wrong Node version' }
if ((npm.cmd --version) -ne '10.9.9') { throw 'Wrong npm version' }
where.exe node
where.exe npm

git clone --config core.autocrlf=false --single-branch --branch fix/seo-language-consistency https://github.com/M-Elmaghawry/ME-2026-Main.git ME-2026-Main
Set-Location './ME-2026-Main'
git status --short
git log -2 --oneline
$DependencyCommit = '223acad2acd46d87d307242c9b010d6d5474d50d'
if ((git rev-parse HEAD^) -ne $DependencyCommit) { throw 'Unexpected branch checkpoint; compare with the final handoff SHA' }
$LockSHA = (Get-FileHash -LiteralPath './package-lock.json' -Algorithm SHA256).Hash.ToLowerInvariant()
if ($LockSHA -ne '8347754ad4c60f2099e4d4a54d102561fd80e0e812e1867b284a88fa0614af8e') { throw 'Lockfile checksum mismatch' }
git log -1 --format="%H %s" -- docs/maintenance/phase-5c5-b3-handoff.md

function Invoke-Check([string]$Command, [string[]]$Arguments) {
    & $Command @Arguments
    if ($LASTEXITCODE -ne 0) { throw "Failed ($LASTEXITCODE): $Command $Arguments" }
}
Invoke-Check 'npm.cmd' @('ci', '--engine-strict')
Invoke-Check 'npm.cmd' @('run', 'typecheck')
Invoke-Check 'npm.cmd' @('run', 'typecheck:ssg')
Invoke-Check 'npm.cmd' @('run', 'typecheck:poc')
Invoke-Check 'npm.cmd' @('run', 'lint')
Invoke-Check 'npm.cmd' @('test')
Invoke-Check 'npm.cmd' @('run', 'build')
Invoke-Check 'npm.cmd' @('run', 'build:ssg-candidate', '--', '--variant', 'repo', '--base', '/ME-2026-Main/', '--site-url', 'https://m-elmaghawry.github.io/ME-2026-Main/')
Invoke-Check 'npm.cmd' @('run', 'build:ssg-candidate', '--', '--variant', 'root', '--base', '/', '--site-url', 'https://example.com/')
Invoke-Check 'npm.cmd' @('run', 'build:ssg-candidate', '--', '--variant', 'custom', '--base', '/company/site/', '--site-url', 'https://custom.example/company/site/')
Invoke-Check 'npm.cmd' @('run', 'test:ssg')

$env:CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
if (Test-Path -LiteralPath $env:CHROME_PATH) {
    Invoke-Check 'node' @('scripts/test-static-route-aliases.mjs')
    Invoke-Check 'node' @('scripts/test-ssg-interactions.mjs')
} else {
    Write-Warning 'Browser checks PENDING: set CHROME_PATH to an existing Chrome executable.'
}

npm.cmd audit --json
# Audit exit 1 reflects remaining advisories; inspect and record the fresh result.
git diff --check
git status --short
```

Compare the final documentation commit SHA with the integration completion report before resuming work. If an existing checkout has unrelated changes, stop and preserve them; do not reset, clean, stash or overwrite them. Do not claim Linux alias/interaction approval from Windows passes.
