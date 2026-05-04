# Website Build

This project is an exploration of building websites using [Claude Code](https://claude.ai/code) with the **`frontend-design` skill plugin** — a specialized agent that generates distinctive, production-grade frontend interfaces with high design quality.

## About

This repository documents the process of discovering how AI-assisted frontend development works in practice. Each page or component in this project was built through a collaborative workflow between human direction and Claude Code's `frontend-design` skill, which enforces anti-generic design guardrails (custom color palettes, layered shadows, paired typography, intentional spacing) to produce polished results.

## Tech Stack

- Plain HTML/CSS (single `index.html`)
- [Tailwind CSS](https://tailwindcss.com/) via CDN
- [Puppeteer](https://pptr.dev/) for screenshot-based visual review

## Development

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
node serve.mjs
```

Take a screenshot for visual review:

```bash
node screenshot.mjs http://localhost:3000
```

## Structure

```
.
├── index.html          # Main page
├── brand_assets/       # Logos, color guides, and brand images
├── serve.mjs           # Local static file server
├── screenshot.mjs      # Puppeteer screenshot utility
└── CLAUDE.md           # Claude Code instructions for this project
```
