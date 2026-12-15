# 05 — Data Model

Artifacts exchanged between pipeline stages. Normative schemas live in
`packages/pipeline/src/stroke_ai/{openneuro, pipeline}/`.

## Catalog record (JSONL)

One compact-JSON object per line, sorted by `dataset_id`, written by
`catalog.write_catalog()` alongside `<name>.summary.json`.

```json
{
  "dataset_id": "ds000001",
  "name": "…",
  "created": "…",
  "public": true,
  "modalities": ["mri"],
  "snapshot_tag": "…",
  "snapshot": {
    "subjects": 25,
    "subject_count": 25,
    "sessions": 1,
    "tasks": ["…"],
    "total_files": 1234,
    "total_bytes": 456789
  },
  "functional_inventory": {
    "cifti_fslr_bold": { "count": 0, "bytes": 0 },
    "cifti_bold": { "count": 0, "bytes": 0 },
    "preproc_bold": { "count": 0, "bytes": 0 },
    "raw_bold": { "count": 3, "bytes": 789 },
    "events": { "count": 3, "bytes": 12 },
    "other": { "count": 0, "bytes": 0 }
  },
  "has_fmri": true,
  "files": [
    {
      "path": "…",
      "size": 0,
      "kind": "raw_bold",
      "subject": "01",
      "session": "…",
      "task": "…",
      "run": "…",
      "space": "…"
    }
  ],
  "error": "optional per-dataset file-tree failure"
}
```

`has_fmri` is true when any functional BOLD kind is present.
`datasets_needing_fmriprep()` selects records with a BOLD source
(`raw_bold`/`preproc_bold`/`cifti_bold`) but no `cifti_fslr_bold`.

## Shard plan (`openneuro_fmri_shards.json`)

```json
{
  "version": 1,
  "shard_bytes": 25000000000,
  "preferred_input": "cifti",
  "include_raw_fallback": true,
  "shard_count": 12,
  "entry_count": 3456,
  "total_bytes": 287000000000,
  "shards": [
    { "index": 0, "bytes": 24900000000,
      "entries": [ { "dataset_id", "snapshot_tag", "dataset_name",
                     "path", "size", "url", "kind",
                     "subject", "session", "task", "run", "space" } ] }
  ]
}
```

## Tensor shard (`.npz` + `.json`)

Written by `preprocess.tensorize_*` under
`<output_dir>/<dataset_id>/<snapshot_tag>/`:

- `windows` — float16 `(W, C, T)`; complete windows only.
- `valid_channels` — bool `(C,)`; channel kept when std > 1e-6.
- Sidecar `.json` — provenance: source path/kind, source shape, TR,
  `window_timepoints` (16), `stride_timepoints`, `window_count`,
  `channel_count`, `normalization: temporal_zscore`,
  `target_frame_seconds: 1.0`, `clip_z: 5.0`.

Windowing defaults: 16 frames @ 1 Hz (16 s), stride = window, linear
time resampling to 1 Hz, per-channel z-score clipped at ±5.

## Production layout

`production-preprocess` uses `storage_root/{bids,fmriprep-output,
fmriprep-work}/<dataset>` and `storage_root/tensors/fmriprep/<dataset>`;
tensor presence doubles as the idempotency marker for `--skip-existing`.

## Training config preset (documentation-only YAML)

`configs/training/openneuro_foundation.yaml` mirrors `StrokeModelConfig`
(714/2/128/8 patches, embed 768, encoder 12/12, decoder 384/4/6,
mask_ratio 0.75) plus optimizer fields consumed by `stroke.model`'s
trainer (`--config` JSON on that side). Catalog/preprocess YAMLs document
scan and windowing parameters; nothing in the CLI loads them.
