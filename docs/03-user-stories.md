# 03 — User Stories

## Researcher / ML engineer

- **US-1** As an ML engineer, I want a catalogue of OpenNeuro fMRI
  datasets with file inventories so that I can judge corpus coverage
  before committing compute.
  _Acceptance:_ `stroke-ai catalog --output cat.jsonl` produces a JSONL
  record per dataset plus `cat.jsonl.summary.json`; `summarize` prints
  aggregate counts.
- **US-2** As an ML engineer, I want only datasets lacking fsLR CIFTI
  derivatives selected for fMRIPrep so that compute is not wasted on
  already-preprocessed data.
  _Acceptance:_ `select-fmriprep-datasets` emits
  `{"dataset_count", "dataset_ids"}` excluding datasets with
  `cifti_fslr_bold` files.
- **US-3** As an ML engineer, I want windowed tensor shards ready for
  `stroke.model` training so that I can point `--data-root` at them.
  _Acceptance:_ `preprocess`/`tensorize-directory` emit `.npz` files
  containing `windows` `(W, C, T)` float16 and `valid_channels` masks.

## Ops / platform owner

- **US-4** As an ops owner, I want corpus-scale fMRIPrep chunked across
  self-hosted runners so that a 72-hour-per-dataset job does not block
  everything else.
  _Acceptance:_ `02-openneuro-production.yml` emits a ≤256-job matrix and
  runs `production-preprocess` with `max-parallel: 8`.
- **US-5** As an ops owner, I want tensors synced to object storage so
  that ephemeral runner disks do not lose corpus data.
  _Acceptance:_ workflows `aws s3 sync` tensor outputs to
  `$DATA_BUCKET_URI` when secrets are configured.
- **US-6** As an ops owner, I want smoke runs on hosted runners so that
  pipeline changes are validated without GPU/storage infrastructure.
  _Acceptance:_ `mode=smoke` paths in `preprocess-fmri` and
  `train-foundation` run on `ubuntu-latest`.

## Visitor

- **US-7** As a visitor, I want a one-page explanation of the pipeline
  stages and links to the repo so that I can evaluate the project.
  _Acceptance:_ `packages/landing` builds to a static page describing
  catalog → preprocess → tensorize → train.
