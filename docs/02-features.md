# 02 — Features

User-visible behaviour of `stroke.ai`.

## Cataloguing

- The checked-in registry contains 960 OpenNeuro datasets with qualifying
  BOLD/CIFTI inputs (about 44,002 participants), selected from 1,214 public MRI
  dataset nodes. `scripts/update-openneuro-registry.sh` refreshes it with a
  metadata-only scan.
- Weekly scheduled + manual `OpenNeuro fMRI catalog` workflow inventories the
  fixed OpenNeuro dataset registry, records per-dataset snapshot metadata
  (subjects, sessions, tasks, files, bytes) and a recursive functional
  file inventory, then emits a shard plan preferring fsLR CIFTI inputs.
- `--max-datasets` / `--dataset-ids` cap smoke and targeted runs; file-tree
  fetch failures are recorded per-dataset (`error` key) rather than
  aborting the catalogue.
- Functional file kinds: `cifti_fslr_bold`, `cifti_bold`, `preproc_bold`,
  `raw_bold`, `events`, `other` — classified by path regex with
  subject/session/task/run/space entities extracted.

## Shard planning and download

- `plan` greedily packs selected input files into shards bounded by
  `--shard-gb` (default 25 GB), preferring fsLR CIFTI → generic CIFTI →
  preprocessed → raw fallback.
- Downloads are parallel, resume via HTTP Range, verify expected sizes,
  and refuse path traversal (`..`, absolute paths).

## Tensorization

- BIDS/CIFTI/NIfTI inputs are resampled to 1 Hz, cleaned (`nan_to_num`),
  per-channel temporal z-scored with ±5 clipping, and cut into complete
  16-frame windows (stride = window by default).
- Output per input file: compressed `.npz` with `windows` (float16,
  `(W, C, T)`) and `valid_channels` (bool, `(C,)`, std > 1e-6) plus a
  `.json` provenance sidecar (source, shapes, normalization, windowing
  parameters).

## fMRIPrep orchestration

- `fmriprep-command` renders the exact `docker run` invocation:
  `nipreps/fmriprep:25.2.8`, `--output-spaces fsLR`,
  `--cifti-output 91k`, mounted BIDS/output/work/license volumes.
- `production-preprocess` runs download → fMRIPrep → tensorize per
  dataset on storage-backed runners, skipping datasets whose tensors
  already exist.

## Training dispatch

- `train-command` renders `torchrun --standalone` for
  `stroke_model.train` in the sibling `stroke.model` repository, with
  `--config` or a `--model-config` size preset (`xtiny`/`tiny`/`small`/
  `base`/`large`); `05-train-foundation.yml` executes it in smoke
  (hosted, synthetic) or production (self-hosted GPU, `model_config`
  dispatch input) mode.

## Operator surfaces

- `scripts/trigger-workflow.sh` wraps `gh workflow run` with
  `key=value` inputs, `--repo`/`--ref` overrides, `--watch`, `--dry-run`.
- `scripts/pipeline/01–05-*.sh` are numbered wrappers in execution order:
  catalog → production → fMRIPrep CIFTI → preprocess → train.
- Landing page documents the pipeline stages and links the repo.
