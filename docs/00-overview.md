# 00 — Overview

Product vision and scope for `stroke.ai`.

- **What it is:** data and orchestration infrastructure for training a
  stroke-focused brain foundation model from public fMRI — it turns the
  OpenNeuro corpus into windowed fsLR CIFTI tensor shards on self-hosted
  GitHub Actions runners.
- **Why it exists:** foundation-model pretraining needs a large,
  consistently preprocessed fMRI corpus; OpenNeuro is public but
  heterogeneous — raw BIDS, preprocessed volumes, and CIFTI derivatives
  are mixed, licences vary, and corpus-scale fMRIPrep is infeasible on
  hosted runners.
- **Surfaces:** `stroke-ai` CLI (`packages/pipeline`), five GitHub Actions
  pipeline workflows, `scripts/pipeline/01–05` dispatch wrappers, a
  one-page Next.js landing site, and canonical branding assets.
- **Companion repo:** `stroke.model` owns the model and training loop;
  `stroke.ai` produces the tensors it consumes and dispatches training
  runs against it.
- **Scope boundary:** `stroke.ai` never trains models itself and never
  redistributes dataset derivatives — it orchestrates downloads,
  preprocessing, tensorization, and artifact/object-storage movement.
