# Third-party code, fonts & libraries

## Adapted UI components (21st.dev)

These began as 21st.dev community components and were substantially rewritten for this site. **21st.dev's terms say each component keeps its original author's license**, and they don't grant commercial use themselves. Confirm each license before launch (open items are marked).

| Component (ours) | Original | Author / source | License | Status |
|---|---|---|---|---|
| `src/components/ui/mission-machine.tsx` | Agentic Factory 3D | eugeneshilow / vibecoding.tech (agentic-3d-templates) | Not found (repo not public) | ⚠️ **Confirm with author** |
| `src/components/ui/process-timeline.tsx` | Timeline | Hyperiux Vault (vault.hyperiux.com) | Not stated | ⚠️ **Confirm with author** |
| `src/components/ui/cinematic-reveal.tsx`, `briefing-list.tsx` | SmoothScrollHero | 21st.dev listing (well-known free tutorial pattern) | Not stated | ⚠️ **Confirm** |
| `src/components/ui/tilted-grid-hero.tsx` | TiltedGridHero | 21st.dev listing | Not stated | ⚠️ **Confirm** |

Attribution comments are kept at the top of each file.

## Fonts (self-hosted, `src/fonts/`)

| Font | License |
|---|---|
| Archivo Variable | SIL Open Font License 1.1 (`Archivo-OFL.txt`) |
| Geist Variable | SIL Open Font License 1.1 (`Geist-OFL.txt`) |
| Geist Mono Variable | SIL Open Font License 1.1 (`GeistMono-OFL.txt`) |

## npm libraries (all permit commercial use)

next, react, next-intl, tailwindcss, shadcn/radix-ui, lucide-react, lenis, motion, three (MIT); gsap incl. ScrollTrigger & SplitText (free "Standard No Charge" license since v3.13); react-hook-form, zod (MIT).

## Build-time tools (not shipped)

| Tool | Used for | License |
|---|---|---|
| [potrace](https://www.npmjs.com/package/potrace) (devDependency) | `scripts/trace-logo.mjs` traces the logo PNG into SVG paths | GPL-2.0. It applies to the tool only: the traced paths are our artwork, and no potrace code reaches the site. |
