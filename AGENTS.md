# Agent notes

- Do not download imaging data or run fMRIPrep/training locally. Metadata-only catalogue smoke tests are acceptable.
- Validate Python changes with `PYTHONPATH=src uv run --with pytest --with numpy python -m pytest -q`.
- Validate style with `ruff check src tests` and `ruff format --check src tests`.
- Validate workflows with `actionlint .github/workflows/*.yml`.
- Production data paths belong on self-hosted GitHub Actions runners labeled `self-hosted,linux,x64,large-storage` (plus `gpu` for training).
