#!/usr/bin/env node
// Scaffold a new post:  npm run new -- "My post title"
import { writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { slugify } from "./templates.js";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Usage: npm run new -- "My post title"');
  process.exit(1);
}
const date = new Date().toISOString().slice(0, 10);
const file = `posts/${date}-${slugify(title)}.md`;
if (existsSync(file)) {
  console.error(`✗ ${file} already exists`);
  process.exit(1);
}
await mkdir("posts", { recursive: true });
await writeFile(file, `---
title: ${JSON.stringify(title)}
date: ${date}
description: ""
tags: []
draft: true
---

Start writing here.
`);
console.log(`✓ created ${file} (draft: set draft: false to publish)`);
