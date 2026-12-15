# 07 — UI/UX Design

Operator-facing surfaces only — there is no end-user application UI.

## Landing page (`packages/landing`)

Single-page Next.js 16 static export (`output: "export"`, prod
`basePath`/`assetPrefix` `/stroke.ai` → `https://hieudoanm.github.io/stroke.ai/`).

- **Hero** — pipeline value proposition + Terminal molecule showing the
  catalog command.
- **Pipeline section** — the five numbered stages (catalog → production
  fMRIPrep → targeted fMRIPrep CIFTI → shard preprocessing → training)
  mirroring `scripts/pipeline/01–05`.
- **Features / CTA** — links to the repo and the companion `stroke.model`
  project.
- Shared molecules (`Navbar`, `Hero`, `Terminal`, `Features`, `CTA`,
  `Footer`, `SectionHead`) follow the byte-identical convention used
  across `hieudoanm/*/packages/landing` repos; content arrives via props.
- DaisyUI themes; Inter via `next/font`; static assets (`logo.svg`,
  `favicon.svg`, `og.png`, `favicon.ico`) published from `assets/`.

## Workflow UX

- Dispatch wrappers accept `key=value` inputs and `--watch`/`--dry-run`;
  `--dry-run` prints the exact `gh workflow run` command for review
  before triggering real runs.
- Smoke vs production is an explicit `mode` input — hosted smoke jobs are
  cheap and safe; production jobs require self-hosted runners and secrets.

## CLI UX

- `--verbose` for debug logging; commands print compact JSON summaries to
  stdout for scripting; errors go to stderr with non-zero exit.
- `--dry-run` on `production-preprocess` renders the plan without running
  Docker or downloads.
