# 12 — Operations

Monitoring, security, data handling, validation review, and rollback.

## Monitoring

- Workflow runs are the primary observability surface: `gh run list`, `gh run view`, and wrapper
  `--watch` mode.
- Catalog artifacts expose dataset/file counts and retrieval errors.
- Production preprocessing prints per-dataset status and exits non-zero if any dataset fails.
- Training/fine-tuning outputs include config, epoch history, participant split IDs, scan counts,
  metrics, predictions, and checkpoints.

## Security and secrets

- Never commit cloud credentials, dataset-derived data, FreeSurfer licenses, or generated
  checkpoints.
- Store secrets only in GitHub Actions secrets.
- Treat `FREESURFER_LICENSE_B64` as sensitive even though it is base64-encoded; base64 is not
  encryption.
- Review dataset licenses before redistributing derivatives or model weights.

## Data handling

- GitHub artifacts are suitable for catalogues, manifests, small smoke outputs, metrics, and small
  checkpoints; they are not the primary store for a terabyte-scale corpus.
- Use `DATA_BUCKET_URI` for production object storage.
- Keep raw BIDS, fMRIPrep work directories, derivatives, tensors, and training runs in clearly
  separated storage prefixes.
- Prefer resumable/idempotent operations; `skip_existing` avoids repeated fMRIPrep work.

## Validation review checklist

Before interpreting or releasing a fine-tuned checkpoint:

1. Confirm real, non-empty cohort manifests and expected participant/scan counts.
2. Inspect missing targets, class balance, session filters, and lesion-mask coverage.
3. Confirm participant IDs are disjoint across train/validation/test.
4. Compare frozen and unfrozen encoder runs where compute permits.
5. Inspect scan-level predictions, not only aggregate metrics.
6. Report cohort size and uncertainty; do not overclaim small-cohort results.
7. Keep `ds004498` labelled as a longitudinal case study.
8. Record exact checkpoint config, commit, data versions, workflow run, and checksums.

## Rollback

- Workflows are manual/operator-controlled; cancel superseded runs through concurrency or the
  Actions UI.
- Object-store prefixes should be timestamped or run-scoped so a failed run does not overwrite a
  prior good run.
- Model releases should be immutable. Publish a superseding release rather than mutating artifacts
  that users may have downloaded.
- If a bad dataset enters the registry, remove it in a commit and document why; do not silently
  rewrite already published validation results.
