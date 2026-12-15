# 06 — API Specification

Normative surface: `stroke-ai` CLI (`packages/pipeline/src/stroke_ai/cli.py`),
workflow dispatch inputs, and `scripts/` wrappers.

## Global flags

`--verbose`, `--endpoint` (default `https://openneuro.org/crn/graphql`),
`--timeout` (60 s). Optional Bearer token via client configuration for
private datasets.

## Subcommands

| Command                    | Key arguments                                                                                                                                                                                                 | Behaviour                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `catalog`                  | `--output`*, `--modality` (`MRI`), `--page-size` (25), `--max-datasets`, `--dataset-ids`, `--workers` (4), `--include-files`                                                                                  | Scan OpenNeuro → JSONL catalogue + `.summary.json`; prints summary |
| `inspect-dataset`          | `dataset_id`                                                                                                                                                                                                  | Print one full record incl. files                                  |
| `summarize`                | `catalog`                                                                                                                                                                                                     | Aggregate counts/bytes/errors                                      |
| `plan`                     | `catalog`, `--output`*, `--shard-gb` (25.0), `--prefer` (`cifti`\|`preproc`\|`raw`), `--include-raw-fallback`, `--max-files-per-dataset`                                                                      | Deterministic shard plan JSON                                      |
| `download`                 | `shards`, `--shard-index`_, `--output-root`_, `--workers`                                                                                                                                                     | Download one shard's entries (CI use)                              |
| `preprocess`               | `shards`, `--shard-index`*, `--input-root`, `--output-dir`, `--window-timepoints` (16), `--stride-timepoints`, `--clip-z` (5.0), `--target-frame-seconds` (1.0)                                               | Tensorize downloaded shard → `.npz`                                |
| `select-fmriprep-datasets` | `catalog`, `--output`, `--max-datasets`, `--include-existing-cifti`                                                                                                                                           | Emit `{"dataset_count","dataset_ids"}` needing fMRIPrep            |
| `download-dataset`         | `dataset_id`, `--snapshot-tag`, `--destination`*, `--workers`                                                                                                                                                 | Full BIDS snapshot download (production runners)                   |
| `tensorize-directory`      | `input_root`, `--output-dir`, windowing flags                                                                                                                                                                 | Tensorize local fMRIPrep `*_bold.dtseries.nii` trees               |
| `production-preprocess`    | `--dataset-ids`_, `--storage-root`_, `--license-file`*, `--image` (`nipreps/fmriprep:25.2.8`), `--nprocs` (16), `--omp-nthreads` (8), `--participant-label`, `--skip-existing`, `--cleanup-work`, `--dry-run` | Download → fMRIPrep → tensorize per dataset; exit 1 on any failure |
| `fmriprep-command`         | `--bids-dir`_, `--output-dir`_, `--work-dir`_, `--license-file`_, `--image`, `--nprocs`, `--omp-nthreads`, `--participant-label`, extra args                                                                  | Print shlex-quoted docker command                                  |
| `train-command`            | `--data-root`_, `--output-root`_, `--config` XOR `--model-config` (`smoke`/`xtiny`/`tiny`/`small`/`base`/`large`), `--nproc-per-node` (1), extra args                                                         | Print `torchrun --standalone … -m stroke_model.train …`            |

`_` = required; `--config`/`--model-config` are a required pair-alternative (exactly one). `python -m stroke_ai` is equivalent to the console script.

## Workflow dispatch surface

| Workflow                      | Trigger                          | Notable inputs                                                                                       |
| ----------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `ci.yml`                      | push/PR/dispatch                 | — (lint + pytest, hosted)                                                                            |
| `01-openneuro-catalog.yml`    | weekly cron + dispatch           | `max_datasets`, `dataset_ids`, `workers`, `shard_gb`                                                 |
| `02-openneuro-production.yml` | dispatch                         | `catalog_run_id`, `dataset_ids`, `max_datasets`, `datasets_per_job`, `cleanup_work`, `skip_existing` |
| `03-fmriprep-cifti.yml`       | dispatch                         | `dataset_ids`*, `image`, `storage_root`, `participant_label`, `nprocs`, `omp_nthreads`               |
| `04-preprocess-fmri.yml`      | dispatch                         | `mode` (`smoke`\|`production`), `dataset_ids`, `catalog_run_id`, `storage_root`                      |
| `05-train-foundation.yml`     | dispatch                         | `mode`, `model_repository`, `model_ref`, `data_root`, `output_root`, `epochs`, `nproc_per_node`      |
| `ci-landing.yaml`             | push (landing paths)/PR/dispatch | lint, typecheck, build, Pages deploy on master                                                       |

## `scripts/` wrappers

```bash
scripts/ci.sh --watch
scripts/pipeline/01-openneuro-catalog.sh max_datasets=20 --watch
scripts/pipeline/02-openneuro-production.sh dataset_ids=ds000001 max_datasets=1 --dry-run
scripts/pipeline/03-fmriprep-cifti.sh dataset_ids=ds000001 --dry-run
scripts/pipeline/04-preprocess-fmri.sh mode=smoke dataset_ids=ds000001 --watch
scripts/pipeline/05-train-foundation.sh mode=smoke epochs=1 --watch
```

All wrappers funnel through `trigger-workflow.sh`, which maps positional
`key=value` pairs to `gh workflow run -f` fields and supports `--repo`,
`--ref`, `--watch` (poll + `gh run watch --exit-status`), and `--dry-run`.
Defaults: repo `hieudoanm/stroke.ai`, ref = current branch.
