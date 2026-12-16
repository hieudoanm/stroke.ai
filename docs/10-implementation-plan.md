# 10 — Implementation Plan

Phased delivery, mapped to what exists today.

## Phase 1 — Catalogue and registry (done)

- OpenNeuro GraphQL client, file-kind classification, JSONL catalogue, summary, shard planner.
- Fixed 960-dataset fMRI registry plus metadata-only refresh command.

## Phase 2 — Download and tensorize (done)

- Resumable public-snapshot downloader.
- fsLR tensorization, `.npz` writer, provenance sidecars, preprocessing workflow.

## Phase 3 — fMRIPrep orchestration (done)

- fMRIPrep Docker command generation.
- Complete-BIDS staging and production preprocessing orchestrator.
- Corpus-scale and targeted workflows with matrix chunking.

## Phase 4 — Foundation model (done as code; not yet trained at scale)

- Masked spatiotemporal transformer.
- Model presets, checkpointing, synthetic smoke training, distributed `torchrun` path.
- Workflow 05 trains directly from the monorepo checkout.

## Phase 5 — Stroke validation/fine-tuning (done as code; not yet validated on real data)

- `ds003999`/`ds004884` experiment configs.
- Participant-disjoint holdout and outer k-fold validation, with participant-level class
  stratification for classification targets.
- Regression/classification heads, covariates, lesion-mask summaries, scan-level metrics.
- `ds004498` longitudinal case-study CLI.
- Workflow 06 smoke and production modes.

## Phase 6 — Unified distribution (done as code)

- Monorepo landing page combining pipeline, model, download status, and workflow badges.
- Monochrome branding and SEO/social metadata.
- No public checkpoint is claimed.

## Remaining operator-gated work

1. Attach self-hosted large-storage/GPU runners and required secrets.
2. Run a small production pilot for one dataset and inspect artifacts.
3. Scale preprocessing deliberately; synchronize tensors to object storage.
4. Train the broad foundation model.
5. Build real cohort manifests and inspect participant/scan/target/lesion coverage.
6. Run participant-disjoint fine-tuning and compare frozen versus unfrozen encoders.
7. Perform license/provenance review and artifact inspection.
8. Publish a checkpoint release only with validation metrics, config, limitations, and checksums.

## Explicit non-goals for the next phase

- Treating synthetic smoke metrics as scientific evidence.
- Treating `ds004498` as participant-independent validation.
- Spatially precise lesion-conditioned modeling (current lesions are summary covariates).
- Clinical deployment or diagnostic claims.
