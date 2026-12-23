# Terminum website

Everything needed to build the Terminum website: specs, design tokens, reference images and a working demo of the homepage with its scroll animations.

**Implementing this with an AI agent? Point it to [AGENTS.md](AGENTS.md).**

| Path | What it is |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Instructions for the implementing agent: reading order, rules, order of work |
| [docs/SPEC.md](docs/SPEC.md) | Homepage build spec: layout, motion, responsive behaviour, acceptance checklist |
| [docs/COMPONENTS.md](docs/COMPONENTS.md) | Components, variants and text styles |
| [docs/PAGES.md](docs/PAGES.md) | Team and Contact pages, including the form |
| [docs/FIGMA-ANNOTATIONS.md](docs/FIGMA-ANNOTATIONS.md) | The Figma annotations as text |
| [docs/images/](docs/images) | Reference images of the homepage and the Contact page |
| [tokens/](tokens) | Design tokens as CSS and JSON, light and dark |
| [demo/](demo) | Homepage demo. Plain HTML, CSS and JavaScript, no build step |

## Run the demo

```sh
cd demo
python3 -m http.server 8000
```

Open http://localhost:8000.

## What is in the demo

| File | Purpose |
| --- | --- |
| `index.html` | Markup and copy |
| `styles.css` | Tokens (shortened names, see `docs/COMPONENTS.md`), layout, light and dark themes |
| `motion.config.js` | Every scroll distance, duration and easing |
| `main.js` | Scroll animations and interactions |
| `assets/`, `fonts/` | Images, icons and self-hosted fonts (Manrope, Geist, DM Mono) |

To change the motion, update `motion.config.js` and the tables in the spec.

Some copy and numbers are placeholders. The spec lists what to confirm before launch.
