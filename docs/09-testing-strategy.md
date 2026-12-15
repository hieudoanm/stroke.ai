# 09 — Testing Strategy

## Layers

| Layer             | Where                                                               | What                                                                                                                                   |
| ----------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Unit (metadata)   | `packages/pipeline/tests/`                                          | File-kind classification, catalog record building, fMRIPrep selection, shard determinism, preprocessing math, docker command rendering |
| Smoke (hosted CI) | `ci.yml` `test` job                                                 | `uv sync --locked --extra dev --extra data` + `pytest` — seconds, no downloads                                                         |
| Pipeline smoke    | `preprocess-fmri.yml mode=smoke`, `train-foundation.yml mode=smoke` | One dataset / synthetic tensors on `ubuntu-latest`                                                                                     |
| E2E production    | `openneuro-production.yml`, `fmriprep-cifti.yml`                    | Self-hosted runners; operator-triggered only                                                                                           |
| Landing           | `landing.yml`                                                       | `pnpm --filter @stroke.ai/landing` lint + typecheck + build                                                                            |

## Fixtures and constraints

- GraphQL responses are faked (`FakeClient` in `test_catalog.py`) —
  tests never hit OpenNeuro.
- `test_preprocess.py` covers `temporal_zscore` zero-variance handling,
  `make_windows` shapes/complete-only semantics,
  `resample_linear_time`, and asserts the fMRIPrep command contains
  `--output-spaces fsLR`, `--cifti-output 91k`, participant label, and
  license mount.
- `test_shards.py` verifies fsLR preference ordering, raw fallback, and
  byte-bound determinism.
- **No tests** for `download.py`, `client.py`, `training.py`, or CLI
  entrypoints — network/process boundaries are exercised by smoke
  workflows instead.

## Acceptance criteria

- `uv run --no-sync pytest -q` green inside `packages/pipeline`.
- `uv run --no-sync ruff check src tests` and
  `ruff format --check src tests` clean.
- `actionlint .github/workflows/*.yml` clean.
- New pipeline behaviour ships with a metadata-level unit test where
  feasible; imaging-dependent paths get a `mode=smoke` workflow check.
