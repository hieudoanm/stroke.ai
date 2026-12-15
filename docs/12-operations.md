# 12 — Operations

Operations: monitoring, security, data handling, rollback.

## Monitoring

- Workflow runs are the observability surface: `gh run list`/`gh run
watch` via `scripts/trigger-workflow.sh --watch`.
- `production-preprocess` prints per-dataset status
  (`planned`/`skipped-existing`/`completed`/`failed`) and exits non-zero
  if any dataset fails — chunk matrices (`datasets_per_job`) bound blast
  radius.
- Catalog `.summary.json` records per-dataset `error` entries for
  file-tree failures without aborting the scan.

## Artifacts and retention

| Artifact                                               | Retention | Contents                             |
| ------------------------------------------------------ | --------- | ------------------------------------ |
| `openneuro-fmri-catalog`                               | 30 d      | catalog JSONL + summary + shard plan |
| `preprocess-shard-plan` / `production-preprocess-plan` | 7 d       | shard indices / dataset chunks       |
| `smoke-fmri-tensors`, `stroke-model-smoke-run`         | default   | smoke outputs                        |

GitHub artifacts expire and are unsuitable for terabyte corpora — tensor
outputs sync to `DATA_BUCKET_URI` object storage instead.

## Security

- **Secrets:** only GitHub Actions secrets; `FREESURFER_LICENSE_B64` is
  base64-encoded (`base64 -i license.txt`) and decoded inside the job —
  never printed or committed.
- **Path safety:** `safe_destination` rejects absolute paths and `..`
  traversal in download targets.
- **Licences:** public OpenNeuro access does not imply redistribution
  rights — review dataset licences before copying derivatives into shared
  storage (per `packages/pipeline/docs/github-actions.md`).
- **Provenance:** every `.npz` carries a JSON sidecar with source path,
  normalization, and windowing parameters.

## Data handling

- Raw BIDS stays on runner scratch storage; only tensorized `.npz`
  shards are retained/synced.
- `--cleanup-work` removes fMRIPrep work directories after successful
  tensorization; `--skip-existing` makes reruns idempotent.
- `valid_channels` masks exclude dead channels from training loss.

## Failure modes and recovery

- **Catalog partial failure:** per-dataset `error` keys; rerun is cheap
  (metadata only).
- **Download interruption:** `.part` files resume via HTTP Range.
- **fMRIPrep failure:** dataset marked `failed`; rerun skips
  `completed`/`skipped-existing` datasets.
- **Shard plan drift:** plans are deterministic — regenerate from the
  same catalogue to reproduce; bump `version` if the schema changes.
