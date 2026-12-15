# 11 — Deployment

CI, self-hosted runners, artifacts, and GitHub Pages.

## CI (`ci.yml`)

- Triggers: push to `main`/`master`, PRs, manual dispatch; concurrency
  group cancels superseded runs.
- `lint` job (`ubuntu-latest`): `uvx ruff@0.15.8 check` +
  `format --check` over `packages/pipeline/{src,tests}`.
- `test` job: `uv sync --locked --project packages/pipeline --extra dev --extra data`
  then `pytest packages/pipeline/tests`.
- Pre-commit hooks (husky + lint-staged + commitlint) enforce prettier
  and ruff locally before commits reach CI.

## Pipeline workflows

| Workflow                   | Runner                                                                | Output                                                                                                                |
| -------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `openneuro-catalog.yml`    | `ubuntu-latest`, 360 min                                              | artifact `openneuro-fmri-catalog` (catalog JSONL + summary + shard plan, 30 d)                                        |
| `preprocess-fmri.yml`      | hosted smoke / `[self-hosted,linux,x64,gpu,large-storage]` production | artifact `preprocess-shard-plan`, `smoke-fmri-tensors`; tensors → `storage_root` + optional S3                        |
| `fmriprep-cifti.yml`       | `[self-hosted,linux,x64,large-storage]`, 2880 min/dataset             | tensors under `storage_root/tensors/fmriprep/<ds>` + optional S3                                                      |
| `openneuro-production.yml` | `[self-hosted,linux,x64,large-storage]`, max-parallel 8               | chunked dataset matrix; tensors → S3                                                                                  |
| `train-foundation.yml`     | hosted smoke / `[self-hosted,linux,x64,gpu,large-storage]`            | artifact `stroke-model-smoke-run`; production takes `model_config` (xtiny–large); runs → `$DATA_BUCKET_URI/runs/<ts>` |
| `landing.yml`              | `ubuntu-latest` build → GitHub Pages deploy                           | `packages/landing/out` → `https://hieudoanm.github.io/stroke.ai/`                                                     |

## Runner requirements

From `packages/pipeline/docs/github-actions.md`:

- Preprocess shards: 32–64 cores, 128–256 GB RAM, 8–20 TB NVMe or mounted
  object storage per concurrent fMRIPrep dataset; Docker +
  `nipreps/fmriprep` pull access.
- Training: 8 modern data-center GPUs per node, fast parallel filesystem
  or object-store cache, PyTorch-compatible CUDA drivers.
- Labels: `self-hosted,linux,x64,large-storage` (+ `gpu` for training).

## Secrets and variables

- Secrets: `FREESURFER_LICENSE_B64` (base64 license, decoded to
  `storage_root/licenses/freesurfer-license.txt`, chmod 600),
  `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_DEFAULT_REGION`.
- Variable: `DATA_BUCKET_URI` (e.g. `s3://bucket/stroke-ai`).
- Workflow dispatch inputs carry run parameters (`dataset_ids`,
  `catalog_run_id`, `mode`, `epochs`, …) — prefer inputs over repo
  variables for one-off runs.

## Releases

No packaged releases yet; installation is `uv sync` from source or the
landing-documented checkout flow. Asset naming, if added, must stay
consistent across `scripts/`, workflows, and CI per repo convention.
