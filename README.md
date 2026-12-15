# stroke.ai

Data and orchestration infrastructure for training a stroke-focused brain foundation model from
functional MRI. The repository is intentionally lightweight locally: it discovers every public
OpenNeuro MRI dataset, identifies BOLD and CIFTI/fsLR inputs, produces deterministic shards, and
leaves heavy downloads, preprocessing, and training to GitHub Actions runners.

The companion model implementation lives in
[`stroke.model`](https://github.com/hieudoanm/stroke.model). Its architecture is informed by Meta's
Universal Brain Model: windowed fMRI is tokenized over space and time, encoded by a transformer,
and pretrained with masked reconstruction.

## What is built here

- **OpenNeuro catalogue** — paginates the public GraphQL API with `modality=MRI`, reads recursive
  snapshot file trees, and classifies raw BOLD NIfTI plus derivative CIFTI/dense-timeseries files.
- **Deterministic shard plans** — size-bounded manifests suitable for matrix jobs.
- **Data staging utilities** — resumable HTTP downloads using the snapshot URLs returned by
  OpenNeuro; no DataLad installation is required for read-only public data.
- **fMRIPrep orchestration** — complete-BIDS snapshot staging plus Docker commands that produce
  fsLR 91k CIFTI dense timeseries on production runners.
- **Window preparation** — temporal resampling to 1 Hz, normalization, and fixed-length tensor
  extraction for already-aligned CIFTI data.
- **GitHub Actions automation** — hosted CI/catalogue jobs, smoke preprocessing/training jobs, and
  production-job definitions for self-hosted GPU runners with large attached storage.

## Important operational constraint

GitHub-hosted runners do not provide GPUs or enough durable storage to train a foundation model on
all OpenNeuro fMRI data. The production workflows therefore target self-hosted runners labeled
`linux,x64,gpu,large-storage`. GitHub Actions is the control plane; compute and storage must be
attached by the repository owner or connected cloud/object-storage infrastructure.

A full-academy-scale corpus can also exceed hundreds of terabytes once raw data, derivatives, and
training tensors are counted. Start with the `smoke` mode and a small dataset allowlist.

## Local usage (metadata only)

```bash
python -m venv .venv
. .venv/bin/activate
pip install -e '.[dev]'

# Query a few datasets; no imaging data are downloaded.
stroke-ai catalog --max-datasets 5 --include-files --output artifacts/catalog.jsonl
stroke-ai summarize artifacts/catalog.jsonl
stroke-ai plan artifacts/catalog.jsonl --output artifacts/shards.json --shard-gb 25
```

The direct module form also works:

```bash
python -m stroke_ai catalog --max-datasets 5 --include-files --output artifacts/catalog.jsonl
```

## GitHub Actions

| Workflow | Runner | Purpose |
| --- | --- | --- |
| `CI` | `ubuntu-latest` | lint and unit tests only |
| `OpenNeuro fMRI catalog` | `ubuntu-latest` | weekly/manual metadata catalogue and shard-plan artifacts |
| `Preprocess fMRI shards` | hosted smoke / self-hosted production | download already-available derivative inputs and write windowed tensors |
| `fMRIPrep fsLR CIFTI` | self-hosted production | targeted complete-BIDS fMRIPrep for explicitly listed datasets |
| `OpenNeuro production preprocessing` | self-hosted production | corpus-scale selection/chunking of every catalogued dataset needing fMRIPrep |
| `Train stroke foundation model` | hosted smoke / self-hosted production | train the companion `stroke.model` masked autoencoder |

Set these repository variables/secrets before production runs:

| Name | Kind | Purpose |
| --- | --- | --- |
| `STROKE_MODEL_REPOSITORY` | variable | default `hieudoanm/stroke.model` |
| `STROKE_MODEL_REF` | variable | branch/tag/commit to install |
| `DATA_BUCKET_URI` | variable | optional object-store prefix such as `s3://bucket/stroke-ai` |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_DEFAULT_REGION` | secrets | only when using private S3 storage |
| `FREESURFER_LICENSE_B64` | secret | required if raw BOLD is preprocessed with fMRIPrep |

Artifacts are appropriate for catalogues, plans, small smoke tensors, metrics, and checkpoints.
They are not appropriate as the primary store for the complete imaging corpus.

## Data selection policy

OpenNeuro uses the broad BIDS modality label `mri`; a dataset being labelled MRI does not prove
that it contains fMRI. The catalogue therefore inspects recursive file trees and records:

- raw task/resting BOLD files matching `sub-*/func/*_bold.nii[.gz]`;
- derivative dense timeseries matching `*_bold.dtseries.nii`, especially `space-fsLR`;
- preprocessed volumetric BOLD matching `*_desc-preproc_bold.nii[.gz]`.

The preferred training input is fsLR CIFTI because it provides a consistent grayordinate ordering
across subjects, as in the Universal Brain Model preprocessing design. Raw BOLD is retained as a
provenance-complete fallback for auditing and as input to the fMRIPrep workflow; raw volumetric
files are not treated as model-ready foundation inputs.

The end-to-end production path is:

1. run `OpenNeuro fMRI catalog` to inventory the corpus;
2. run `OpenNeuro production preprocessing` (or targeted `fMRIPrep fsLR CIFTI`) for datasets that
   do not already provide suitable fsLR derivatives;
3. use `Preprocess fMRI shards` only for datasets with suitable existing derivatives;
4. synchronize tensor shards to object storage;
5. run `Train stroke foundation model` on the mounted/synchronized tensor root.

## Scientific cautions

1. **Licenses and embargoes:** every dataset record must be reviewed before redistribution or
   derivative release. Public access does not imply permission to republish model inputs or weights
   trained under every possible license.
2. **Stroke labels:** most OpenNeuro fMRI datasets are not stroke cohorts. This pipeline pretrains
   broadly; stroke adaptation requires a labeled downstream cohort and lesion-aware evaluation.
3. **Preprocessing quality:** mixing raw, volumetric, and surface-projected data without consistent
   motion/censoring/confound policy can dominate any model-size benefit.
4. **Leakage:** split by participant and dataset before downstream evaluation. Near-duplicate scans
   and multi-site cohorts need explicit deduplication.

## Development

```bash
pip install -e '.[dev]'
pytest
ruff check src tests
ruff format --check src tests
```

The tests use mocked GraphQL responses and synthetic manifests. They do not download imaging data.
