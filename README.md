# presentation-draft

Slidev deck for KTB Health's HackBrasil talk (pt-BR).

## Run

```bash
bun install
bun run dev      # dev server
bun run build    # static export to dist/
```

## Theme

The deck consumes `@ktbhealth/slidev-theme-ktb`, installed as a git
dependency (`github:ktbhealth/slidev-theme-ktb`) until the package is
published to npm. When it is published, replace the git specifier with the
registry version in `package.json`.

`bunfig.toml` pins `linker = "hoisted"`: bun's default isolated linker does
not resolve the theme's transitive `@unocss/*` dependencies correctly.

## Content notes

- Positioning: KTB Health is a documentation platform. It never diagnoses,
  decides, or induces clinical decisions. The physician reviews and approves
  everything.
- 12 slides covering problem, positioning, demo flow, architecture
  (ports/adapters, Effect, Cloudflare Workers + D1), transcription tiers,
  LLM providers, privacy, roadmap, and Q&A.
- Slide copy avoids em/en dashes by convention.
