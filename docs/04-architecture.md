# 04 — Architecture

Monorepo layout, pipeline stages, and GitHub Actions orchestration.

## Package map

```text
stroke.fm/
├── packages/
│   ├── pipeline/                  # uv distribution "stroke-fm-pipeline"
│   │   ├── src/stroke_ai/
│   │   │   ├── openneuro/         # GraphQL client, registry, catalog, file classification
│   │   │   ├── pipeline/          # downloads, tensorization, fMRIPrep, shard planning
│   │   │   └── cli.py             # stroke-fm-pipeline command surface
│   │   └── configs/catalog/openneuro_fmri.yaml
│   ├── model/                     # uv distribution "stroke-fm-model"
│   │   ├── src/stroke_model/
│   │   │   ├── model.py           # masked spatiotemporal transformer
│   │   │   ├── train.py           # self-supervised pretraining
│   │   │   ├── cohorts.py         # BIDS/tensor/lesion manifest construction
│   │   │   ├── finetune.py        # supervised validation/fine-tuning CLI
│   │   │   ├── finetune_data.py   # participant-disjoint datasets/splits
│   │   │   ├── evaluation.py      # regression/classification scan metrics
│   │   │   ├── heads.py           # covariate-aware outcome heads
│   │   │   └── case_study.py      # longitudinal ds004498 scoring
│   │   └── configs/               # model presets + stroke experiment configs
│   └── landing/                   # unified one-page Next.js static site
├── .github/workflows/             # CI, landing, pipeline 01–06
├── scripts/pipeline/              # numbered GitHub CLI dispatch wrappers
├── docs/                          # product and engineering specification
└── assets/                        # canonical monochrome branding
```

## Data/control flow

```text
OpenNeuro metadata
  → fixed registry + catalog JSONL
  → shard plan / fMRIPrep dataset selection
  → raw BIDS download (production runner)
  → fMRIPrep fsLR 91k CIFTI
  → tensorization to .npz windows + sidecars
  → broad masked-reconstruction pretraining
  → stroke cohort manifests (participants + tensors + lesions)
  → participant-disjoint supervised validation/fine-tuning
  → reviewed checkpoint/metrics release
```

## Workflow stages

| No. | Workflow                      | Purpose                                                         |
| --- | ----------------------------- | --------------------------------------------------------------- |
| 01  | `01-openneuro-catalog.yml`    | Inventory registry, produce catalog and shard-plan artifacts    |
| 02  | `02-openneuro-production.yml` | Corpus-scale raw-BIDS download, fMRIPrep, tensorization         |
| 03  | `03-fmriprep-cifti.yml`       | Targeted fMRIPrep reruns/pilots                                 |
| 04  | `04-preprocess-fmri.yml`      | Tensorize datasets with suitable existing derivatives           |
| 05  | `05-train-foundation.yml`     | Synthetic smoke or production foundation pretraining            |
| 06  | `06-stroke-finetune.yml`      | Cohort manifests, supervised validation/fine-tuning, case study |

Stages `02`–`04` are alternatives/complements rather than mandatory sequential steps for the same
data. A dataset should not be preprocessed redundantly through both corpus-scale and derivative-only
paths without operator intent.

## Model architecture

Inputs are windows `(B,C,T)`, normally 91,282 fsLR grayordinates by 16 one-second frames. Channels
and time are zero-padded to patch boundaries. Contiguous channel groups and two-frame temporal
patches become tokens. The encoder processes a random visible subset; a learned mask token and
smaller decoder reconstruct masked signal patches.

Supervised adaptation mean-pools the encoder over space-time tokens and passes the embedding plus
normalized covariates to a small outcome head. Regression uses MSE; classification uses
cross-entropy.

## Validation architecture

1. `stroke-fm-cohort` joins `participants.tsv`, tensor sidecars, and lesion masks.
2. Rows represent scans; windows remain grouped under their scan and participant.
3. Holdout or outer k-fold splitting occurs on participant IDs before scan/window expansion.
4. Covariate normalization is fit on training participants only, then reused for validation/test.
5. Scan-level predictions are window averages; scan-level metrics are the primary output.

## Boundaries

- Hosted runners: lint/tests, metadata scans, tiny synthetic smoke training.
- Self-hosted large-storage runners: imaging downloads and fMRIPrep.
- Self-hosted GPU + large-storage runners: production training and validation.
- GitHub artifacts: catalogs, manifests, small metrics/checkpoints; not the complete imaging corpus.
