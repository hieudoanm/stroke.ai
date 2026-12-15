# assets/

Canonical branding for **stroke.ai** — the OpenNeuro fMRI cataloguing and
fMRIPrep orchestration pipeline for stroke foundation models.

## Layout

```
assets/
├── AGENTS.md                  # conventions for agents working here
├── README.md                  # this file
├── svg-to-png.sh              # render branding/svg/*.svg → branding/png/*.png
├── sync-assets.sh             # publish branding into packages/landing/public/
└── branding/
    ├── svg/                   # canonical sources — edit these
    │   ├── logo.svg           # app logo
    │   ├── favicon.svg        # browser favicon mark
    │   └── og.svg             # 1200×630 social share card
    └── png/                   # generated output — never edit by hand
        ├── logo.png
        ├── favicon.png
        └── og.png
```

## The brand mark

A light (`#F5F5F5`) rounded square (`rx=16` on a 64 viewBox) carrying a black-ish
(`#181818`) cardiac-pulse polyline with round endpoint dots — the fMRI time-series motif.
`logo.svg` and `favicon.svg` currently share the same mark.

The social card uses a white-ish `#FAFAFA` canvas, the light `#F5F5F5` mark
tile, and black-ish `#181818` wordmark text.

## Regenerating outputs

Requires `rsvg-convert` (`brew install librsvg`) and, for `favicon.ico`,
ImageMagick (`brew install imagemagick`).

```bash
assets/svg-to-png.sh    # re-render branding/png/*.png from the SVGs
assets/sync-assets.sh   # copy SVGs/PNGs into packages/landing/public/
                        # and render public/og.png + public/favicon.ico
```

`sync-assets.sh` publishes:

| source                     | destination                                        |
| -------------------------- | -------------------------------------------------- |
| `branding/svg/logo.svg`    | `packages/landing/public/logo.svg`                 |
| `branding/svg/favicon.svg` | `packages/landing/public/favicon.svg`              |
| `branding/png/logo.png`    | `packages/landing/public/logo.png`                 |
| `branding/svg/og.svg`      | `packages/landing/public/og.png` (1200×630)        |
| `public/favicon.svg`       | `packages/landing/public/favicon.ico` (multi-size) |

## Rules

- **SVGs are canonical.** Never edit files in `branding/png/` or
  `packages/landing/public/` directly — edit the SVG and re-run the scripts.
- Keep the pulse path identical across `logo.svg`, `favicon.svg`, and `og.svg`.
- `favicon.ico` is a generated fallback; browsers use `favicon.svg`.
