# blog.hazzatur.com: Notes from Carcosa

The blog of **Hazzatur**. Markdown in `posts/`, static HTML out in `dist/`.
A few hundred lines of plain Node ([build.js](build.js) + [templates.js](templates.js)), with [marked](https://marked.js.org) as the only dependency.

## Write

```bash
npm install
npm run new -- "My post title"   # creates posts/YYYY-MM-DD-my-post-title.md as a draft
npm run dev                      # http://localhost:4000, live reload, drafts visible
```

Front matter:

```yaml
---
title: My post title          # required
date: 2026-12-17              # required (or taken from the file name)
description: One-line summary # used in lists, meta tags and RSS
tags: [android, ai]           # or a YAML list
draft: true                   # hidden from production builds
updated: 2027-01-02           # optional
slug: custom-url              # optional, defaults to the file name
---
```

Images go in `static/images/` and are referenced as `/images/name.png`.
Everything in `static/` is copied to the site root as-is.

## Build

```bash
npm run build   # → dist/
```

Generates the index, one page per post, tag pages, `feed.xml` (RSS with full content), `sitemap.xml` and `404.html`.

## Deploy (Cloudflare Pages)

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | from `.node-version` (22) |

Every push to `main` builds and goes live.
