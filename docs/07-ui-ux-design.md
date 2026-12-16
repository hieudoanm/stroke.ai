# 07 — UI/UX Design

Operator-facing surfaces only; there is no end-user application UI.

## Unified landing page (`packages/landing`)

Single-page Next.js static export (`output: "export"`). Production `basePath` and `assetPrefix` are
`/stroke.fm`, producing `https://hieudoanm.github.io/stroke.fm/`.

Sections in order:

1. **Hero** — merged pipeline/model proposition, corpus statistics, and honest `0 public
checkpoints yet` status.
2. **Status/datasets** — flat workflow badges `01`–`06`, fixed-registry examples, and a link to the
   complete 960-dataset registry.
3. **Pipeline** — six numbered stages from cataloguing through stroke validation.
4. **Model** — concise masked-autoencoder architecture, validation caveats, input shape, and
   checkpoint status panel.
5. **Download** — three honest artifact cards: pending pretrained checkpoint, available source ZIP,
   and available development checkout.
6. **Features** — metadata-first, runner-boundary, and validation-before-release discipline.
7. **Workflows/CTA** — make commands and links to GitHub Actions/repository.

## Visual system

- Monochrome only: white-ish backgrounds, black-ish text/marks, gray borders and muted text.
- Red is reserved for errors and is not a brand accent.
- Shared molecules: `Navbar`, `Hero`, `Terminal`, `Features`, `CTA`, `Footer`.
- Canonical SVG/PNG/social assets live in `assets/branding/` and are synchronized into
  `packages/landing/public/`.

## Copy rules

- Never imply that broad OpenNeuro pretraining is clinical stroke validation.
- Never present `ds004498` as cohort-level evidence.
- Never show a checkpoint download as available before validated release artifacts exist.
