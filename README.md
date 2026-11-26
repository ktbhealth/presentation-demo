# presentation-demo

Slidev demo deck for KTB Health's HackBrasil final presentation (pt-BR) — forked from presentation-draft.

## Run

```bash
bun install
bun run dev      # dev server
bun run build    # static export to dist/
```

## Theme

The deck consumes `@ktbhealth/slidev-theme-ktb`, installed as a git
dependency pinned to a commit (`github:ktbhealth/slidev-theme-ktb#<sha>`,
in `package.json`) until the package is published to npm. When it is
published, replace the git specifier with the registry version.

`bunfig.toml` pins `linker = "hoisted"`: bun's default isolated linker does
not resolve the theme's transitive `@unocss/*` dependencies correctly.

## Content notes

- Positioning: KTB Health is a documentation platform. It never diagnoses,
  decides, or induces clinical decisions. The physician reviews and approves
  everything.
- 9 slides covering title, problem, what KTB Health is, what it never
  does (positioning), demo flow (audio to anamnesis), privacy/data
  ownership, why now, roadmap, and thanks.
- Slide copy avoids em/en dashes by convention.
