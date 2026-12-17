---
title: Markdown reference
date: 2026-12-17
description: Every element the blog can render. Drafts only show up in npm run dev.
tags: [meta]
draft: true
---

This post is a **draft**, so it's never published. Use it to check how things render.

## Headings

### Third level

#### Fourth level

## Text

Plain paragraph with **bold**, *italic*, ~~strikethrough~~, `inline code` and a [link](https://hazzatur.com).

> Along the shore the cloud waves break,
> The twin suns sink behind the lake.

---

## Lists

- Unordered item
- Another item
  - Nested item

1. Ordered item
2. Another one

- [x] Done task
- [ ] Open task

## Code

```kotlin
fun scan(bitmap: Bitmap): Document =
    detector.findCorners(bitmap)
        ?.let { corners -> Document(bitmap.warp(corners)) }
        ?: error("No document found")
```

```js
const posts = await loadPosts({ drafts: false });
```

## Table

| Front matter | Required | Notes |
| --- | --- | --- |
| `title` | yes | Post title |
| `date` | yes* | `YYYY-MM-DD`, or taken from the file name |
| `description` | no | Used in lists, meta tags and RSS |
| `tags` | no | `[a, b]` or a YAML list |
| `draft` | no | `true` hides the post in production |
| `updated` | no | `YYYY-MM-DD` |
| `slug` | no | Overrides the URL slug |

## Images

Put images in `static/images/` and reference them as `/images/name.png`. A title becomes a caption:

```md
![Alt text](/images/name.png "Caption text")
```
