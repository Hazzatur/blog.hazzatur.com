---
title: Hello from Carcosa
date: 2026-12-17
description: I rebuilt hazzatur.com and this blog without frameworks. Here's why, and what's coming.
tags: [meta, web]
---

Four years ago I set up this domain the way everyone did at the time: SvelteKit for the main site, Nuxt for the blog, and Sanity as a headless CMS behind it. Three repositories, a few hundred dependencies, and in the end a page that said *Hello World*.

So I started over.

## What changed

The main site, [hazzatur.com](https://hazzatur.com), is now one HTML file, one stylesheet and one script. There's no build step. What's in the repo is what gets served.

This blog is Markdown files in a folder. A few hundred lines of plain Node, with [marked](https://marked.js.org) as the only dependency, turns them into static HTML, an RSS feed and a sitemap. Cloudflare Pages runs the script on every push.

```bash
npm run new -- "My next post"   # scaffold a draft
npm run dev                     # preview with live reload
git push                        # publish
```

No CMS, no hydration, no framework upgrades to chase.

## Why now

Browsers have caught up. CSS has nesting, `color-mix()`, container queries and `:has()`. JavaScript has everything I used to install a library for. For a personal site, the platform is the framework.

I also use AI agents for most of my day-to-day engineering now, and that changes the calculation: when a capable agent sits next to you, writing plain HTML and CSS is faster than configuring a toolchain to write it for you.

## What's coming

I'll write here about:

- **Android**: Jetpack Compose, CameraX, and keeping native libraries like OpenCV and PDFium small
- **Legacy systems**: migrations, observability, and getting old modules into shape
- **AI-assisted engineering**: agents, MCP servers, skills, and what actually works
- **Linux**: Arch, dotfiles, tmux, and automating my own setup

> Strange is the night where black stars rise.

See you around.
