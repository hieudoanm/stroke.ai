# 02 — Features

User-visible behaviour of `stroke.fm`.

## Cataloguing and preprocessing

- The checked-in registry contains 960 OpenNeuro datasets with qualifying BOLD/CIFTI inputs
  (about 44,002 participants), selected from 1,214 public MRI dataset nodes.
- `scripts/update-openneuro-registry.sh` refreshes the registry with a metadata-only scan.
- The catalog workflow inventories raw BOLD, preprocessed volumetric BOLD, and CIFTI/dense-series
  inputs before imaging data move.
- Corpus-scale and targeted fMRIPrep workflows produce fsLR 91k CIFTI outputs on self-hosted
  large-storage runners.
- Tensorization writes fixed-length `.npz` windows plus JSON provenance sidecars.

## Foundation model

- Masked autoencoding over contiguous space-time fMRI patches.
- fsLR-oriented channel ordering, zero-padding to patch boundaries, validity-aware reconstruction,
  and explicit model-size presets (`smoke`, `xtiny`, `tiny`, `small`, `base`, `large`).
- Production training consumes every `.npz` recursively below the configured tensor root.
- Synthetic smoke training validates the optimization path on hosted runners.

## Stroke validation and fine-tuning

Implemented experiment configs:

| Experiment             | Dataset    | Type           | Target                         |
| ---------------------- | ---------- | -------------- | ------------------------------ |
| `ds003999-post-score`  | `ds003999` | regression     | post-treatment Vasserman score |
| `ds003999-improvement` | `ds003999` | regression     | `pre_score - post_score`       |
| `ds004884-wab-aq`      | `ds004884` | regression     | WAB aphasia quotient           |
| `ds004884-wab-type`    | `ds004884` | classification | WAB aphasia type               |

- Participant-disjoint holdout and outer participant-grouped k-fold validation are supported.
- Covariates include available age/sex/clinical fields plus lesion-mask volume, presence, count,
  and affine-space centre summaries.
- Regression metrics: MAE, RMSE, R². Classification metrics: accuracy, balanced accuracy, macro-F1,
  AUROC for binary problems, and confusion matrices.
- Scan-level metrics are aggregated over windows to avoid treating windows as independent subjects.
- `ds004498` is scored longitudinally but excluded from supervised cohort-level validation because
  it currently contains one participant.

## Unified landing page

- One home page explaining the six-stage pipeline.
- Model architecture and honest checkpoint-release status.
- Source/archive download links; no fake pretrained-weight download.
- Flat workflow status badges for pipeline workflows `01`–`06`.
- Monochrome branding: white/black only, with red reserved for errors.
