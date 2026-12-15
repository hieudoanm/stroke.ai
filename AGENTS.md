# Agent notes

- The Python project (`stroke-ai` uv package: `src/stroke_ai`, `tests/`, `configs/`, `pyproject.toml`, `uv.lock`) lives in `packages/pipeline`; the marketing site lives in `packages/landing`. Run all uv commands from `packages/pipeline` (or pass `--project packages/pipeline`).
- Do not download imaging data or run fMRIPrep/training locally. Metadata-only catalogue smoke tests are acceptable.
- Always use uv for Python environments and commands: install with `uv sync --locked --extra dev --extra data`.
- Validate Python changes with `uv run --no-sync pytest -q`.
- Validate style with `uv run --no-sync ruff check src tests` and `uv run --no-sync ruff format --check src tests`.
- Validate workflows with `actionlint .github/workflows/*.yml`.
- The primary branch is `master`.
- Validate the landing page in `packages/landing` with `pnpm run lint`, `pnpm run typecheck`, and `pnpm run build`.
- Production data paths belong on self-hosted GitHub Actions runners labeled `self-hosted,linux,x64,large-storage` (plus `gpu` for training).
- The root `Makefile` dispatches numbered pipeline workflows with `make run 1` through `make run 5`; use `DRY_RUN=1` when validating changes to avoid triggering GitHub Actions.
