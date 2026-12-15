# 01 — Requirements

## Functional requirements

- **FR-1** `stroke-ai catalog` — paginate the OpenNeuro GraphQL API
  (`modality=MRI`), fetch recursive file trees concurrently, classify
  functional files, and emit a JSONL catalogue + `.summary.json`.
- **FR-2** `stroke-ai inspect-dataset` / `summarize` — inspect one record
  or aggregate a catalogue (dataset/file/byte counts, error list).
- **FR-3** `stroke-ai plan` — build a deterministic, size-bounded shard
  plan (`--shard-gb`, `--prefer cifti|preproc|raw`, raw-fallback flag).
- **FR-4** `stroke-ai download` / `download-dataset` — resumable,
  size-verified parallel downloads with path-traversal-safe destinations.
- **FR-5** `stroke-ai preprocess` / `tensorize-directory` — resample to
  1 Hz, temporal z-score (clip ±5), window into `(windows, channels,
time)` and write compressed `.npz` + provenance sidecar.
- **FR-6** `stroke-ai fmriprep-command` / `production-preprocess` —
  generate/run the fMRIPrep docker command (`fsLR`, `--cifti-output 91k`)
  and orchestrate download → fMRIPrep → tensorize per dataset.
- **FR-7** `stroke-ai select-fmriprep-datasets` — pick catalogued datasets
  that have raw/preproc/CIFTI BOLD but no fsLR CIFTI derivative.
- **FR-8** `stroke-ai train-command` — render the `torchrun` invocation
  for the companion `stroke.model` trainer.
- **FR-9** GitHub Actions workflows for CI, weekly cataloguing,
  smoke/production preprocessing, targeted fMRIPrep, and training —
  dispatchable via `scripts/pipeline/*.sh`.
- **FR-10** Landing page describing the pipeline; canonical branding
  assets with SVG→PNG→public sync pipeline.

## Non-functional requirements

- **NFR-1** Base install has zero runtime dependencies; heavy deps
  (`nibabel`, `numpy`) live behind the `data` extra; dev tools behind
  `dev`.
- **NFR-2** Python ≥3.12; `uv` for all environments; `uv.lock` committed;
  `uv sync --locked` must reproduce CI exactly.
- **NFR-3** Ruff clean (`line-length 100`, rules `E,F,I,W,B,UP,C4,SIM`);
  pytest suite metadata-only — no imaging downloads in tests.
- **NFR-4** Deterministic outputs where feasible: shard plans and
  catalogues are reproducible for identical inputs.
- **NFR-5** Resumable downloads (HTTP Range, `.part` files, size
  verification) and idempotent production preprocessing
  (`--skip-existing`).
- **NFR-6** Corpus-scale work runs only on labelled self-hosted runners
  (`self-hosted,linux,x64,large-storage`, plus `gpu` for training);
  hosted runners are limited to CI, cataloguing, and smoke runs.
- **NFR-7** Secrets only via GitHub Actions secrets
  (`FREESURFER_LICENSE_B64`, `AWS_*`); `DATA_BUCKET_URI` as a repo
  variable; no credentials or dataset derivatives in git.
