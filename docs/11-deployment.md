# 11 — Deployment

CI, self-hosted runners, artifacts, and GitHub Pages.

## Continuous integration

- `ci.yml` runs Python lint/tests and lightweight validation on pushes/PRs.
- `ci-landing.yaml` runs landing lint/typecheck/tests/build and deploys the static export to
  GitHub Pages from `master` when configured.
- Both Python packages use `uv sync --locked`; the landing workspace uses
  `pnpm install --frozen-lockfile`.

## Pipeline workflows

| Workflow                      | Runner                                                     | Outputs                                                        |
| ----------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------- |
| `01-openneuro-catalog.yml`    | `ubuntu-latest`                                            | catalog JSONL, summary, shard-plan artifacts                   |
| `02-openneuro-production.yml` | `[self-hosted,linux,x64,large-storage]`                    | chunked fMRIPrep/tensor outputs and optional object-store sync |
| `03-fmriprep-cifti.yml`       | `[self-hosted,linux,x64,large-storage]`                    | targeted fMRIPrep/tensor outputs                               |
| `04-preprocess-fmri.yml`      | hosted smoke / self-hosted production                      | tensor shard artifacts/object-store sync                       |
| `05-train-foundation.yml`     | hosted smoke / `[self-hosted,linux,x64,gpu,large-storage]` | smoke metrics or production checkpoints                        |
| `06-stroke-finetune.yml`      | hosted smoke / `[self-hosted,linux,x64,gpu,large-storage]` | manifests, metrics, fine-tuned checkpoints, case-study outputs |

Every numbered workflow uses a workflow+ref concurrency group with `cancel-in-progress: true`.

## Runner requirements

Preprocessing runners should provide Docker, large NVMe/mounted storage, enough RAM/CPU for the
chosen fMRIPrep concurrency, and access to object storage if used. Training/validation runners add
PyTorch-compatible GPUs and CUDA drivers.

GitHub-hosted runners are only for metadata, lint/tests, and synthetic smoke paths. They are not a
practical corpus training platform.

## Required configuration

| Name                                                               | Kind     | Purpose                                    |
| ------------------------------------------------------------------ | -------- | ------------------------------------------ |
| `FREESURFER_LICENSE_B64`                                           | secret   | required for fMRIPrep                      |
| `DATA_BUCKET_URI`                                                  | variable | optional object-store destination prefix   |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_DEFAULT_REGION` | secrets  | private S3-compatible storage, when needed |
| GitHub Pages                                                       | setting  | serve `packages/landing` static export     |

## GitHub Pages

Production metadata uses:

- site URL: `https://hieudoanm.github.io/stroke.fm/`
- `basePath` / `assetPrefix`: `/stroke.fm`

The landing build exports only the authored home page plus framework-generated metadata/not-found
routes.
