# 08 — Tech Stack

Allowed technologies and dependency policy.

## Python (`packages/pipeline`)

- **Python ≥3.12**, managed exclusively by `uv`; `uv.lock` committed;
  `pyproject.toml` is the single project manifest.
- **Zero base dependencies.** The GraphQL client is stdlib `urllib`;
  cataloguing/shard-planning/downloads/docker-command rendering need
  nothing installed.
- **Extras:** `data` = `nibabel==5.5.0`, `numpy==2.5.5` (tensorization);
  `dev` = `pytest==9.2.0`, `ruff==0.15.8`; `all` = union.
- **Setuptools** build backend; console script `stroke-ai` +
  `python -m stroke_ai`.
- **Ruff** `line-length 100`, `target-version py312`, rules
  `E,F,I,W,B,UP,C4,SIM` (E501 ignored); isort first-party `stroke_ai`.
- **pytest** `testpaths=["tests"]`, `addopts=-q`.

## TypeScript (`packages/landing`)

- Next.js 16.5.1 static export, React 19, Tailwind CSS 4
  (`@tailwindcss/turbopack`), daisyUI 5, TypeScript, pnpm 12.29.0,
  Node per `.nvmrc`.
- Prettier 3.10.3 + `prettier-plugin-tailwindcss`; ESLint via
  `eslint-config-next`.

## Repo tooling

- **Husky 9** + **lint-staged 17** + **commitlint 21** (conventional
  commits): pre-commit runs prettier on web/doc files and
  `uv run --project packages/pipeline --no-sync ruff check --fix` +
  `ruff format` on `*.py`; commit-msg enforces conventional subjects.
- **pnpm workspace** (`packages/*`) at repo root for JS tooling only —
  the Python project is not a pnpm package.
- **Renovate** (`renovate.json`) for dependency updates.

## External services

- **OpenNeuro** GraphQL API (`https://openneuro.org/crn/graphql`).
- **Docker** + `nipreps/fmriprep:25.2.8` on self-hosted runners.
- **GitHub Actions** artifacts for inter-job data; **S3-compatible
  object storage** via `DATA_BUCKET_URI` + `AWS_*` secrets for corpus
  tensors.
- **`gh` CLI** for workflow dispatch from `scripts/`.

## Policy

- Pin dependency versions; regenerate `uv.lock`/`pnpm-lock.yaml` via the
  package manager, never hand-edit.
- No dataset-derived data, credentials, or FreeSurfer licences in git.
