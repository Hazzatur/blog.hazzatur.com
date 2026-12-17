#!/usr/bin/env node
// blog.hazzatur.com: a tiny static site generator.
// Markdown in posts/ → HTML in dist/. One dependency: marked.
//
//   node build.js            build once (drafts excluded)
//   node build.js --dev      build, serve on :4000, rebuild + live-reload on change (drafts included)

import { readFile, writeFile, mkdir, rm, readdir, cp } from "node:fs/promises";
import { watch, existsSync, createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { join, extname, basename, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Marked } from "marked";
import { slugify, escapeHtml } from "./templates.js";

const ROOT = dirname(fileURLToPath(import.meta.url));
const POSTS = join(ROOT, "posts");
const STATIC = join(ROOT, "static");
const OUT = join(ROOT, "dist");
const DEV = process.argv.includes("--dev");
const PORT = Number(process.env.PORT) || 4000;

const SITE = {
  url: "https://blog.hazzatur.com",
  title: "Notes from Carcosa",
  description: "The blog of Hazzatur (Ángel Alexis Rojas Rubio): software engineering, Android, the web, Linux, and building with AI agents.",
  author: "Ángel Alexis Rojas Rubio",
  home: "https://hazzatur.com",
};

/* ── Markdown ──────────────────────────────────────────────── */

function createMarkdown() {
  const used = new Map();
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      heading({ tokens, depth, text }) {
        const html = this.parser.parseInline(tokens);
        if (depth === 1) return `<h1>${html}</h1>\n`;
        let id = slugify(text) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id += `-${n}`;
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${html}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = (lang || "").split(/\s/)[0];
        const label = language ? `<span class="code__lang">${escapeHtml(language)}</span>` : "";
        return `<figure class="code">${label}<pre><code${language ? ` class="language-${escapeHtml(language)}"` : ""}>${escapeHtml(text)}</code></pre></figure>\n`;
      },
      image({ href, title, text }) {
        const t = title ? ` title="${escapeHtml(title)}"` : "";
        const img = `<img src="${escapeHtml(href)}" alt="${escapeHtml(text)}" loading="lazy" decoding="async"${t}>`;
        return title ? `<figure>${img}<figcaption>${escapeHtml(title)}</figcaption></figure>` : img;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.startsWith(SITE.url);
        const t = title ? ` title="${escapeHtml(title)}"` : "";
        return `<a href="${escapeHtml(href)}"${t}${external ? ' rel="noopener"' : ""}>${text}</a>`;
      },
    },
  });
  return md;
}

/* ── Front matter (a small, strict YAML subset) ────────────── */

function parseFrontMatter(src, file) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!m) return { data: {}, body: src };
  const data = {};
  let listKey = null;
  for (const raw of m[1].split(/\r?\n/)) {
    const line = raw.replace(/\s+#.*$/, "");
    if (!line.trim()) continue;
    const item = /^\s+-\s+(.*)$/.exec(line);
    if (item && listKey) { data[listKey].push(unquote(item[1])); continue; }
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) throw new Error(`${file}: can't parse front matter line: ${raw}`);
    const [, key, value] = kv;
    listKey = null;
    if (value === "") { data[key] = []; listKey = key; }
    else if (/^\[.*\]$/.test(value)) data[key] = value.slice(1, -1).split(",").map((v) => unquote(v.trim())).filter(Boolean);
    else if (value === "true" || value === "false") data[key] = value === "true";
    else data[key] = unquote(value);
  }
  return { data, body: src.slice(m[0].length) };
}
const unquote = (v) => v.replace(/^(["'])(.*)\1$/, "$2");

/* ── Posts ─────────────────────────────────────────────────── */

async function loadPosts({ drafts }) {
  if (!existsSync(POSTS)) return [];
  const files = (await readdir(POSTS)).filter((f) => f.endsWith(".md"));
  const posts = [];
  for (const file of files) {
    const src = await readFile(join(POSTS, file), "utf8");
    const { data, body } = parseFrontMatter(src, file);
    if (data.draft && !drafts) continue;
    if (!data.title) throw new Error(`posts/${file}: missing "title" in front matter`);
    const fileDate = /^(\d{4}-\d{2}-\d{2})-/.exec(file)?.[1];
    const date = new Date(`${data.date || fileDate}T12:00:00Z`);
    if (Number.isNaN(+date)) throw new Error(`posts/${file}: missing or invalid "date" (use YYYY-MM-DD)`);
    const slug = data.slug || basename(file, ".md").replace(/^\d{4}-\d{2}-\d{2}-/, "");
    const html = createMarkdown().parse(body);
    const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
    posts.push({
      ...data,
      slug,
      date,
      updated: data.updated ? new Date(`${data.updated}T12:00:00Z`) : null,
      tags: (data.tags || []).map((t) => t.toLowerCase()),
      html,
      minutes: Math.max(1, Math.round(words / 220)),
      url: `/posts/${slug}/`,
    });
  }
  return posts.sort((a, b) => b.date - a.date);
}

/* ── Build ─────────────────────────────────────────────────── */

async function write(path, content) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
}

async function build() {
  const t0 = performance.now();
  // re-import templates on every build so edits show up in --dev
  const tpl = await import(`${pathToFileURL(join(ROOT, "templates.js")).href}?t=${Date.now()}`);
  const posts = await loadPosts({ drafts: DEV });
  const ctx = { site: SITE, dev: DEV };

  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  if (existsSync(STATIC)) await cp(STATIC, OUT, { recursive: true });

  await write(join(OUT, "index.html"), tpl.indexPage({ ...ctx, posts }));

  for (const [i, post] of posts.entries()) {
    const newer = posts[i - 1], older = posts[i + 1];
    await write(join(OUT, "posts", post.slug, "index.html"), tpl.postPage({ ...ctx, post, newer, older }));
  }

  const tags = new Map();
  for (const p of posts) for (const t of p.tags) tags.set(t, [...(tags.get(t) || []), p]);
  for (const [tag, tagged] of tags) {
    await write(join(OUT, "tags", slugify(tag), "index.html"), tpl.tagPage({ ...ctx, tag, posts: tagged }));
  }

  await write(join(OUT, "404.html"), tpl.notFoundPage(ctx));
  await write(join(OUT, "feed.xml"), tpl.feed({ ...ctx, posts }));
  await write(join(OUT, "sitemap.xml"), tpl.sitemap({ ...ctx, posts, tags: [...tags.keys()].map(slugify) }));

  console.log(`✓ built ${posts.length} post${posts.length === 1 ? "" : "s"}, ${tags.size} tag${tags.size === 1 ? "" : "s"} → dist/ in ${Math.round(performance.now() - t0)}ms`);
}

/* ── Dev server with live reload ───────────────────────────── */

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".gif": "image/gif", ".xml": "application/xml", ".txt": "text/plain",
  ".json": "application/json", ".ico": "image/x-icon", ".woff2": "font/woff2",
};

function serve() {
  const clients = new Set();
  createServer((req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (url === "/__reload") {
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
      clients.add(res);
      req.on("close", () => clients.delete(res));
      return;
    }
    let file = join(OUT, url);
    if (!file.startsWith(OUT)) { res.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) { res.writeHead(404, { "content-type": MIME[".html"] }); createReadStream(join(OUT, "404.html")).pipe(res); return; }
    res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream", "cache-control": "no-store" });
    createReadStream(file).pipe(res);
  }).listen(PORT, () => console.log(`→ http://localhost:${PORT}  (drafts visible, live reload on)`));

  let timer;
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try { await build(); for (const c of clients) c.write("data: reload\n\n"); }
      catch (err) { console.error("✗", err.message); }
    }, 60);
  };
  for (const target of [POSTS, STATIC, join(ROOT, "templates.js")]) {
    if (existsSync(target)) watch(target, { recursive: true }, rebuild);
  }
}

try {
  await build();
  if (DEV) serve();
} catch (err) {
  console.error("✗", err.message);
  process.exit(1);
}
