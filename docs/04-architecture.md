# 04 — Architecture

Package layout, pipeline stages, and GitHub Actions orchestration.
Normative source: `packages/pipeline/src/stroke_ai/`.

## Package map

```
stroke.ai/
├── packages/
│   ├── pipeline/                  # uv project "stroke-ai"
│   │   ├── src/stroke_ai/
│   │   │   ├── cli.py             # argparse surface (13 subcommands)
│   │   │   ├── openneuro/
│   │   │   │   ├── client.py      # GraphQL client (stdlib only)
│   │   │   │   ├── catalog.py     # records, inventory, selection
│   │   │   │   └── files.py       # file-kind classification
│   │   │   └── pipeline/
│   │   │       ├── download.py    # resumable parallel downloader
│   │   │       ├── shards.py      # shard plan build/read/write
│   │   │       ├── preprocess.py  # BIDS/CIFTI → windowed npz
│   │   │       ├── fmriprep.py    # docker command construction
│   │   │       ├── production.py  # per-dataset orchestration
│   │   │       └── training.py    # torchrun command rendering
│   │   ├── tests/                 # metadata-only pytest suite
│   │   ├── configs/               # documentation-only YAML presets
│   │   └── docs/github-actions.md # runner/storage runbook
│   └── landing/                   # Next.js static export → Pages
├── scripts/
│   ├── trigger-workflow.sh        # gh workflow-run wrapper
│   ├── ci.sh                      # → ci.yml
│   └── pipeline/01–05-*.sh        # stage wrappers in execution order
├── assets/                        # branding SVG→PNG→public
└── .github/workflows/             # ci + 5 pipeline workflows + landing
```

## Data flow

```
OpenNeuro GraphQL                self-hosted runners                    object storage
        │                              │                                    │
        ▼                              ▼                                    ▼
catalog.jsonl ──► shards.json ──► download ──► fMRIPrep (fsLR CIFTI) ──► tensorize ──► .npz shards ──► aws s3 sync
        │              │                    │                                                  │
        │              └── select-fmriprep-datasets (needs-fmriprep set)                        ▼
        └── summarize / inspect-dataset                                              stroke.model train
```

## Key decisions

- **Stdlib GraphQL client:** `openneuro/client.py` uses `urllib` only —
  cataloguing works with zero installed deps; `data` extra is needed only
  for nibabel/numpy tensorization.
- **File-kind classification is regex-based:** `files.py` maps BIDS/CIFTI
  paths to `cifti_fslr_bold | cifti_bold | preproc_bold | raw_bold |
events | other` and extracts subject/session/task/run/space entities —
  this drives shard preference and fMRIPrep selection.
- **Deterministic shard plans:** `build_shards` sorts entries and greedily
  packs by byte budget; identical catalogues produce identical plans.
- **Atomic, resumable downloads:** `.part` files + HTTP Range + size
  verification; path traversal rejected in `safe_destination`.
- **Tensor contract:** `.npz` with `windows` float16 `(W, C, T)` and
  `valid_channels` bool `(C,)` (std > 1e-6) + JSON provenance sidecar —
  this is the interface `stroke.model`'s `NPZWindowDataset` consumes.
- **Workflows are the orchestration layer:** the CLI is deliberately
  single-machine; matrixing, artifacts, secrets, and storage sync live in
  GitHub Actions YAML, not Python.
- **fMRIPrep is invoked, not reimplemented:** `fmriprep.py` only renders
  the docker command (`--output-spaces fsLR --cifti-output 91k`); FreeSurfer
  recon stays enabled because fsLR CIFTI requires it.

## Interfaces

- `stroke-ai` console script / `python -m stroke_ai`.
- OpenNeuro GraphQL endpoint `https://openneuro.org/crn/graphql`
  (overridable via `--endpoint`; optional Bearer `token` for private sets).
- GitHub Actions artifacts: `openneuro-fmri-catalog`,
  `preprocess-shard-plan`, `production-preprocess-plan`,
  `smoke-fmri-tensors`, `stroke-model-smoke-run`.
- Object storage: `DATA_BUCKET_URI` (e.g. `s3://bucket/stroke-ai`),
  `AWS_*` secrets.
