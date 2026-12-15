# stroke.ai — Product Specification

Product strategy · Functional requirements · Architecture · Data model ·
Delivery roadmap

> This document is the product-strategy source. The normative implementation
> set is [`00`–`12`](#normative-documents). Where this document and the
> numbered documents disagree on implementation detail, the numbered
> documents govern. Per-topic engineering docs live in
> `packages/pipeline/docs/`.

## Normative documents

| #   | Document                                                 | Governs                                                         |
| --- | -------------------------------------------------------- | --------------------------------------------------------------- |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                                        |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements                          |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                                          |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                             |
| 04  | [`04-architecture.md`](04-architecture.md)               | Package layout, pipeline stages, GitHub Actions orchestration   |
| 05  | [`05-data-model.md`](05-data-model.md)                   | Catalog JSONL, shard plan JSON, tensor `.npz`, sidecar metadata |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | `stroke-ai` CLI, workflow dispatch inputs, `scripts/` wrappers  |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Landing page and operator-facing surfaces                       |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy                      |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria                      |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                            |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, self-hosted runners, GitHub Pages                           |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: artifacts, object storage, secrets, security        |

---

## 1. Product vision

`stroke.ai` is the data and orchestration infrastructure for training a
stroke-focused brain foundation model from public fMRI. It inventories the
OpenNeuro corpus, selects datasets that need fMRIPrep fsLR CIFTI
preprocessing, runs that preprocessing on self-hosted GitHub Actions
runners, tensorizes the results into windowed `.npz` shards, and hands the
tensor root to the companion `stroke.model` training repository.

## 2. Target users

| Persona     | Primary need                             | Desired outcome                           |
| ----------- | ---------------------------------------- | ----------------------------------------- |
| ML engineer | Preprocessed fsLR CIFTI tensor corpus    | `production-preprocess` / shard workflows |
| Researcher  | Know which OpenNeuro datasets are usable | `catalog` + `summarize` JSONL/summary     |
| Ops         | Run corpus-scale preprocessing reliably  | self-hosted runner matrix + S3 sync       |
| Visitor     | Understand the pipeline                  | `packages/landing` one-page site          |

## 3. Scope and priorities

- **P0** — OpenNeuro cataloguing, file-kind classification, shard planning,
  deterministic downloads, windowed tensorization, fMRIPrep docker command
  generation, CI.
- **P1** — corpus-scale production preprocessing workflow, tensor shards →
  object storage, foundation-model training dispatch to `stroke.model`.
- **Out of scope** — model code (lives in `stroke.model`), clinical
  validation, derivative redistribution.

## 4. Functional requirements

See [`01-requirements.md`](01-requirements.md).

## 5. User journeys

### Journey A — Smoke-test the pipeline

1. `scripts/pipeline/01-openneuro-catalog.sh max_datasets=20 --watch`
2. `scripts/pipeline/04-preprocess-fmri.sh mode=smoke dataset_ids=ds000001 --watch`
3. `scripts/pipeline/05-train-foundation.sh mode=smoke epochs=1 --watch`

### Journey B — Corpus-scale production run

1. `01-openneuro-catalog` (weekly schedule or manual) → catalog artifact.
2. `02-openneuro-production` or `03-fmriprep-cifti` for datasets lacking
   fsLR derivatives.
3. `04-preprocess-fmri` for datasets with suitable existing derivatives.
4. Tensor shards synchronize to `DATA_BUCKET_URI` object storage.
5. `05-train-foundation` production mode on the mounted tensor root.

## 6. Application surface

| Surface                   | Purpose                                                                   |
| ------------------------- | ------------------------------------------------------------------------- |
| `packages/pipeline`       | `stroke-ai` uv package: `openneuro/` client + `pipeline/` stages + CLI    |
| `packages/pipeline/docs/` | Per-topic engineering docs (e.g. `github-actions.md`)                     |
| `packages/landing`        | Next.js static-export site → GitHub Pages                                 |
| `scripts/`                | `trigger-workflow.sh` helper, `pipeline/01–05` dispatch wrappers, `ci.sh` |
| `assets/`                 | Canonical branding SVG→PNG pipeline                                       |
| `.github/workflows/`      | CI + five pipeline workflows + landing deploy                             |

## 7. Technical architecture

See [`04-architecture.md`](04-architecture.md).

## 8. Current implementation status

Full CLI surface implemented (13 subcommands), catalog/file classification,
shard planner, resumable downloader, tensorizer, fMRIPrep docker command
generator, production orchestrator, six workflows, dispatch wrappers, and
landing site. No released tensor corpus yet — production runs are
operator-triggered.

## 9. Non-functional requirements

See [`01-requirements.md`](01-requirements.md).

## 10. Design and UX

See [`07-ui-ux-design.md`](07-ui-ux-design.md).

## 11. Testing strategy

See [`09-testing-strategy.md`](09-testing-strategy.md).

## 12. Deployment

See [`11-deployment.md`](11-deployment.md) and [`12-operations.md`](12-operations.md).

## 13. Contributing

See [`AGENTS.md`](../AGENTS.md) and `packages/pipeline/AGENTS.md`-style
conventions in each package.

## 14. License

See [LICENSE](../LICENSE) (MIT).
