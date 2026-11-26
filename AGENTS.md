# presentation-demo — agent guide

Slidev demo deck (HackBrasil final). Portuguese copy is intentional — the
deck is presented in PT-BR; don't translate slides to English.

## Commands

- `bun run dev` — Slidev dev server (:3030 default; `/presenter/`,
  `/overview/`)
- `bun run build` / `bun run export`

## Rules

- Theme comes from `github:ktbhealth/slidev-theme-ktb` (sibling repo
  `../slidev-theme-ktb`). Theme/styling fixes go THERE, get committed,
  then bump the dep — never patch `node_modules/@ktbhealth/slidev-theme-ktb`
  (lost on reinstall; we've been bitten by this).
- Components/tokens mirror `@ktbhealth/ui` — reuse, don't fork styles.
- Keep the channel-agnostic principle and documentation-only
  positioning in slide copy (see project proposals P-001, T-021).
