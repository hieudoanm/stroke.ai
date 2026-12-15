# 10 — Implementation Plan

Phased delivery, mapped to what exists today.

## Phase 1 — Catalogue and plan (done)

- `openneuro/` client, file-kind classification, JSONL catalogue,
  summary, shard planner.
- `catalog` + `plan` CLI commands; weekly `openneuro-catalog.yml`.

## Phase 2 — Download and tensorize (done)

- Resumable downloader, shard download/preprocess commands, `.npz` +
  provenance writer, `preprocess-fmri.yml` smoke/production modes.

## Phase 3 — fMRIPrep orchestration (done)

- `fmriprep-command` generator, `download-dataset`,
  `tensorize-directory`, `production-preprocess`,
  `select-fmriprep-datasets`; `fmriprep-cifti.yml` and
  `openneuro-production.yml` self-hosted workflows.

## Phase 4 — Training dispatch and landing (done)

- `train-command`, `train-foundation.yml` (smoke on hosted, production
  on self-hosted GPU), `scripts/pipeline/01–05` wrappers, landing site,
  branding pipeline, community-health `.github` files.

## Phase 5 — Corpus run (operator-gated)

- Register self-hosted runners (`self-hosted,linux,x64,gpu,
large-storage`), configure `FREESURFER_LICENSE_B64`, `AWS_*` secrets,
  `DATA_BUCKET_URI`; run catalog → production → preprocess → train at
  corpus scale. See `packages/pipeline/docs/github-actions.md`.

## Known gaps / next candidates

- Tests for `download.py`, `client.py`, `training.py`, CLI entrypoints.
- `openneuro-production.yml` preprocess job lacks the `gpu` runner label
  used by sibling jobs — confirm intentional (fMRIPrep is CPU-bound).
- README mentions `STROKE_MODEL_REPOSITORY`/`STROKE_MODEL_REF` repo
  variables; the workflow actually consumes dispatch inputs
  `model_repository`/`model_ref` — align docs or workflow.
- Per-window (not per-file) `valid_channels` if lesion/missingness
  varies within a dataset.
