// HTML templates for the blog: plain template literals, nothing else.

export const escapeHtml = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const slugify = (s) =>
  String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");

const e = escapeHtml;
const iso = (d) => d.toISOString().slice(0, 10);
const human = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const tagHref = (t) => `/tags/${slugify(t)}/`;

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="sigil" viewBox="0 0 64 64"><path d="M15.5 19.5V8.2Q20.5 12.6 23.8 13.6Q28.6 9.2 32 2.2Q35.4 9.2 40.2 13.6Q43.5 12.6 48.5 8.2V19.5Z"/><path d="M22 29.6Q32 33.4 42 29.6V34.4Q32 38.2 22 34.4Z"/><path d="M16.7 22.5 16.7 23.2 16.8 24.0 16.8 24.8 16.9 25.5 16.9 26.2 17.0 27.0 17.0 27.8 17.1 28.5 17.1 29.2 17.2 30.0 17.2 30.8 17.3 31.5 17.3 32.2 17.4 33.0 17.4 33.8 17.4 34.5 17.5 35.2 17.5 36.0 17.6 36.8 17.6 37.5 17.7 38.2 17.7 39.0 17.8 39.8 17.8 40.5 17.9 41.2 17.9 42.0 18.0 42.7 18.0 43.5 18.0 44.2 18.0 44.8 18.0 45.5 18.0 46.2 17.9 46.8 17.7 47.4 17.6 48.0 17.3 48.6 17.1 49.1 16.7 49.6 16.4 50.0 15.9 50.4 15.5 50.7 15.0 50.9 14.5 51.1 13.9 51.1 13.4 51.1 12.8 50.9 12.4 50.7 11.9 50.4 11.6 49.9 11.4 49.4 11.2 48.9 11.3 48.3 11.4 47.8 11.7 47.3 12.2 46.9 12.7 46.7 13.3 46.6 13.9 46.7 14.5 47.0 14.9 47.4 15.2 47.5 15.4 47.4 15.2 46.9 14.6 46.3 13.9 45.9 13.0 45.7 12.1 45.8 11.3 46.1 10.6 46.7 10.1 47.5 9.7 48.4 9.7 49.3 9.8 50.2 10.2 51.1 10.7 51.9 11.5 52.5 12.3 53.0 13.2 53.3 14.1 53.5 15.1 53.4 16.0 53.2 16.9 52.9 17.8 52.5 18.5 51.9 19.2 51.3 19.8 50.6 20.3 49.8 20.7 49.0 21.0 48.2 21.3 47.4 21.5 46.5 21.7 45.7 21.8 44.9 21.9 44.1 22.0 43.3 22.0 42.5 22.1 41.8 22.1 41.0 22.2 40.2 22.2 39.5 22.3 38.8 22.3 38.0 22.4 37.2 22.4 36.5 22.5 35.8 22.5 35.0 22.6 34.2 22.6 33.5 22.7 32.8 22.7 32.0 22.8 31.2 22.8 30.5 22.9 29.8 22.9 29.0 22.9 28.2 23.0 27.5 23.0 26.8 23.1 26.0 23.1 25.2 23.2 24.5 23.2 23.8 23.3 23.0 23.3 22.5Z"/><path d="M40.7 22.5 40.7 23.2 40.8 24.0 40.8 24.8 40.9 25.5 40.9 26.2 41.0 27.0 41.0 27.8 41.1 28.5 41.1 29.2 41.2 30.0 41.2 30.8 41.3 31.5 41.3 32.2 41.4 33.0 41.4 33.8 41.4 34.5 41.5 35.2 41.5 36.0 41.6 36.8 41.6 37.5 41.7 38.2 41.7 39.0 41.8 39.8 41.8 40.5 41.9 41.2 41.9 42.0 42.0 42.8 42.0 43.5 42.1 44.3 42.2 45.1 42.4 46.0 42.5 46.8 42.8 47.6 43.1 48.5 43.4 49.3 43.9 50.1 44.4 50.8 45.0 51.5 45.7 52.1 46.5 52.6 47.4 53.0 48.3 53.3 49.2 53.5 50.2 53.4 51.1 53.2 52.0 52.9 52.8 52.3 53.5 51.6 54.0 50.8 54.3 49.9 54.3 49.0 54.2 48.0 53.8 47.2 53.2 46.5 52.4 46.0 51.6 45.7 50.7 45.7 49.8 46.0 49.1 46.5 48.7 47.2 48.7 47.4 48.9 47.5 49.2 47.3 49.7 46.8 50.3 46.6 50.9 46.6 51.5 46.7 52.0 47.0 52.4 47.5 52.7 48.0 52.8 48.5 52.7 49.1 52.6 49.6 52.3 50.1 51.9 50.5 51.5 50.8 51.0 51.0 50.5 51.1 49.9 51.1 49.4 51.0 48.9 50.8 48.4 50.6 47.9 50.2 47.5 49.8 47.1 49.4 46.8 48.9 46.6 48.4 46.4 47.8 46.2 47.2 46.1 46.6 46.0 46.0 46.0 45.3 46.0 44.6 46.0 43.9 46.0 43.2 46.0 42.5 46.1 41.8 46.1 41.0 46.2 40.2 46.2 39.5 46.3 38.8 46.3 38.0 46.4 37.2 46.4 36.5 46.5 35.8 46.5 35.0 46.6 34.2 46.6 33.5 46.7 32.8 46.7 32.0 46.8 31.2 46.8 30.5 46.9 29.8 46.9 29.0 46.9 28.2 47.0 27.5 47.0 26.8 47.1 26.0 47.1 25.2 47.2 24.5 47.2 23.8 47.3 23.0 47.3 22.5Z"/><path d="M29.7 33.5 29.7 33.9 29.7 34.3 29.7 34.7 29.7 35.1 29.6 35.5 29.5 36.0 29.4 36.4 29.3 36.9 29.2 37.4 29.1 37.8 29.0 38.3 28.9 38.9 28.8 39.4 28.7 39.9 28.6 40.5 28.6 41.1 28.5 41.6 28.5 42.2 28.5 42.8 28.6 43.4 28.6 43.9 28.7 44.5 28.8 45.0 29.0 45.6 29.1 46.1 29.3 46.6 29.4 47.1 29.6 47.6 29.7 48.1 29.9 48.6 30.0 49.0 30.2 49.5 30.3 49.9 30.4 50.4 30.5 50.8 30.5 51.2 30.6 51.7 30.6 52.1 30.6 52.6 30.6 53.0 30.6 53.6 30.6 54.1 30.6 54.7 30.7 55.2 30.8 55.8 30.9 56.3 31.0 56.8 31.2 57.4 31.5 57.9 31.8 58.4 32.1 58.9 32.5 59.3 33.0 59.7 33.4 60.0 34.0 60.3 34.5 60.4 35.1 60.6 35.7 60.6 36.3 60.5 36.8 60.3 37.3 60.0 37.8 59.7 38.2 59.3 38.4 58.8 38.6 58.2 38.6 57.7 38.6 57.5 38.5 57.5 38.3 57.5 38.2 57.6 38.1 58.1 37.9 58.5 37.7 58.8 37.3 59.1 37.0 59.3 36.6 59.5 36.1 59.5 35.7 59.5 35.3 59.5 34.9 59.3 34.5 59.2 34.2 58.9 33.9 58.7 33.6 58.3 33.4 58.0 33.2 57.6 33.0 57.2 32.9 56.8 32.8 56.4 32.7 56.0 32.7 55.5 32.6 55.1 32.7 54.7 32.7 54.2 32.8 53.7 32.8 53.3 32.9 52.7 33.0 52.2 33.0 51.6 33.0 51.1 33.0 50.5 32.9 50.0 32.9 49.4 32.8 48.9 32.7 48.4 32.6 47.9 32.5 47.4 32.4 46.9 32.3 46.4 32.3 45.9 32.2 45.5 32.1 45.0 32.1 44.6 32.0 44.1 32.0 43.7 32.0 43.3 32.0 42.8 32.1 42.4 32.1 42.0 32.2 41.6 32.3 41.2 32.4 40.7 32.5 40.3 32.7 39.9 32.8 39.4 33.0 39.0 33.2 38.5 33.3 38.0 33.5 37.5 33.7 37.0 33.8 36.4 34.0 35.9 34.1 35.3 34.2 34.7 34.3 34.1 34.3 33.5Z"/><path d="M23.6 34.5 23.6 34.7 23.6 35.0 23.6 35.2 23.6 35.5 23.6 35.7 23.6 35.9 23.6 36.2 23.6 36.4 23.6 36.6 23.6 36.9 23.6 37.1 23.6 37.4 23.5 37.6 23.5 37.8 23.5 38.1 23.5 38.3 23.5 38.6 23.4 38.8 23.4 39.0 23.4 39.3 23.4 39.5 23.3 39.7 23.3 40.0 23.3 40.2 23.2 40.5 23.2 40.7 23.1 40.9 23.1 41.2 23.0 41.4 23.0 41.7 22.9 41.9 22.9 42.2 22.9 42.4 22.8 42.7 22.8 43.0 22.8 43.2 22.7 43.5 22.7 43.8 22.7 44.0 22.7 44.3 22.7 44.6 22.7 44.8 22.7 45.1 22.7 45.4 22.7 45.7 22.8 45.9 22.8 46.2 22.9 46.5 23.0 46.8 23.0 47.0 23.1 47.3 23.2 47.6 23.4 47.8 23.5 48.1 23.6 48.3 23.8 48.6 24.0 48.8 24.1 49.0 24.3 49.2 24.6 49.4 24.8 49.6 25.0 49.8 25.2 49.9 25.5 50.1 25.8 50.2 26.0 50.3 26.3 50.3 26.6 50.4 26.9 50.4 27.2 50.5 27.4 50.4 27.7 50.4 28.0 50.4 28.3 50.3 28.5 50.2 28.8 50.0 29.0 49.9 29.2 49.7 29.4 49.5 29.6 49.3 29.8 49.1 29.9 48.8 30.0 48.6 30.1 48.3 30.1 48.3 30.1 48.2 30.1 48.1 30.0 48.1 29.9 48.1 29.9 48.1 29.8 48.1 29.8 48.2 29.7 48.4 29.5 48.6 29.4 48.8 29.3 48.9 29.1 49.1 28.9 49.2 28.7 49.3 28.5 49.4 28.3 49.5 28.1 49.6 27.9 49.6 27.7 49.6 27.5 49.6 27.2 49.6 27.0 49.6 26.8 49.5 26.6 49.4 26.4 49.4 26.2 49.3 26.0 49.2 25.9 49.0 25.7 48.9 25.5 48.8 25.4 48.6 25.3 48.4 25.1 48.3 25.0 48.1 24.9 47.9 24.8 47.7 24.7 47.5 24.7 47.3 24.6 47.1 24.5 46.9 24.5 46.7 24.4 46.5 24.4 46.2 24.4 46.0 24.4 45.8 24.4 45.6 24.4 45.4 24.4 45.1 24.4 44.9 24.4 44.7 24.5 44.5 24.5 44.2 24.5 44.0 24.6 43.8 24.6 43.5 24.7 43.3 24.7 43.1 24.8 42.9 24.9 42.6 24.9 42.4 25.0 42.2 25.1 41.9 25.1 41.7 25.2 41.4 25.3 41.2 25.4 40.9 25.4 40.7 25.5 40.4 25.6 40.2 25.6 39.9 25.7 39.7 25.8 39.4 25.8 39.2 25.9 38.9 25.9 38.7 26.0 38.4 26.0 38.1 26.1 37.9 26.1 37.6 26.1 37.4 26.2 37.1 26.2 36.9 26.3 36.6 26.3 36.3 26.3 36.1 26.3 35.8 26.4 35.5 26.4 35.3 26.4 35.0 26.4 34.8 26.4 34.5Z"/><path d="M37.5 34.5 37.6 34.8 37.6 35.0 37.6 35.3 37.6 35.5 37.7 35.8 37.7 36.1 37.7 36.3 37.7 36.6 37.8 36.9 37.8 37.1 37.9 37.4 37.9 37.6 37.9 37.9 38.0 38.1 38.0 38.4 38.1 38.7 38.1 38.9 38.2 39.2 38.2 39.4 38.3 39.7 38.4 39.9 38.4 40.2 38.5 40.4 38.6 40.7 38.6 40.9 38.7 41.2 38.8 41.4 38.9 41.7 38.9 41.9 39.0 42.2 39.1 42.4 39.1 42.6 39.2 42.9 39.3 43.1 39.3 43.3 39.4 43.5 39.4 43.8 39.5 44.0 39.5 44.2 39.5 44.5 39.6 44.7 39.6 44.9 39.6 45.1 39.6 45.4 39.6 45.6 39.6 45.8 39.6 46.0 39.6 46.2 39.6 46.5 39.5 46.7 39.5 46.9 39.4 47.1 39.3 47.3 39.3 47.5 39.2 47.7 39.1 47.9 39.0 48.1 38.9 48.3 38.7 48.4 38.6 48.6 38.5 48.8 38.3 48.9 38.1 49.0 38.0 49.2 37.8 49.3 37.6 49.4 37.4 49.4 37.2 49.5 37.0 49.6 36.8 49.6 36.5 49.6 36.3 49.6 36.1 49.6 35.9 49.6 35.7 49.5 35.5 49.4 35.3 49.3 35.1 49.2 34.9 49.1 34.7 48.9 34.6 48.8 34.5 48.6 34.3 48.4 34.2 48.2 34.2 48.1 34.1 48.1 34.1 48.1 34.0 48.1 33.9 48.1 33.9 48.2 33.9 48.3 33.9 48.3 34.0 48.6 34.1 48.8 34.2 49.1 34.4 49.3 34.6 49.5 34.8 49.7 35.0 49.9 35.2 50.0 35.5 50.2 35.7 50.3 36.0 50.4 36.3 50.4 36.6 50.4 36.8 50.5 37.1 50.4 37.4 50.4 37.7 50.3 38.0 50.3 38.2 50.2 38.5 50.1 38.8 49.9 39.0 49.8 39.2 49.6 39.4 49.4 39.7 49.2 39.9 49.0 40.0 48.8 40.2 48.6 40.4 48.3 40.5 48.1 40.6 47.8 40.8 47.6 40.9 47.3 41.0 47.0 41.0 46.8 41.1 46.5 41.2 46.2 41.2 45.9 41.3 45.7 41.3 45.4 41.3 45.1 41.3 44.8 41.3 44.6 41.3 44.3 41.3 44.0 41.3 43.8 41.3 43.5 41.2 43.2 41.2 43.0 41.2 42.7 41.1 42.4 41.1 42.2 41.1 41.9 41.0 41.7 41.0 41.4 40.9 41.2 40.9 40.9 40.8 40.7 40.8 40.5 40.7 40.2 40.7 40.0 40.7 39.7 40.6 39.5 40.6 39.3 40.6 39.0 40.6 38.8 40.5 38.6 40.5 38.3 40.5 38.1 40.5 37.8 40.5 37.6 40.4 37.4 40.4 37.1 40.4 36.9 40.4 36.6 40.4 36.4 40.4 36.2 40.4 35.9 40.4 35.7 40.4 35.5 40.4 35.2 40.4 35.0 40.4 34.7 40.5 34.5Z"/></symbol></svg>`;
const SIGIL = `<svg class="sigil" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><use href="#sigil"/></svg>`;

const LIVE_RELOAD = `<script>new EventSource("/__reload").onmessage = () => location.reload();</script>`;

/* ── Layout ────────────────────────────────────────────────── */

function layout({ site, dev, title, description, path = "/", type = "website", head = "", body }) {
  const fullTitle = title ? `${title} · ${site.title}` : `${site.title} · Hazzatur`;
  const url = site.url + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(fullTitle)}</title>
  <meta name="description" content="${e(description || site.description)}">
  <meta name="theme-color" content="#0c0b09">
  <meta name="color-scheme" content="dark">
  <meta name="author" content="${e(site.author)}">
  <link rel="canonical" href="${e(url)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="alternate" type="application/rss+xml" title="${e(site.title)}" href="/feed.xml">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="${e(site.title)}">
  <meta property="og:title" content="${e(title || site.title)}">
  <meta property="og:description" content="${e(description || site.description)}">
  <meta property="og:url" content="${e(url)}">
  <meta property="og:image" content="${site.url}/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
  <link rel="stylesheet" href="/styles.css">
  <script src="/main.js" defer></script>
${head}</head>
<body>
  ${SPRITE}
  <a class="skip" href="#main">Skip to content</a>
  <div class="progress" data-progress aria-hidden="true"></div>
  <header class="top">
    <div class="wrap top__inner">
      <a class="brand" href="/">
        ${SIGIL}
        <span><strong>Hazzatur</strong><em>${e(site.title)}</em></span>
      </a>
      <nav aria-label="Primary">
        <ul>
          <li><a href="/">Posts</a></li>
          <li><a href="${site.home}">About</a></li>
          <li><a href="/feed.xml" title="RSS feed">RSS</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main id="main">
${body}
  </main>
  <footer class="foot">
    <div class="wrap foot__inner">
      <p>© ${new Date().getFullYear()} <a href="${site.home}">${e(site.author)}</a></p>
      <p class="muted">Markdown in, HTML out. No frameworks were summoned.</p>
    </div>
  </footer>
${dev ? LIVE_RELOAD : ""}</body>
</html>
`;
}

/* ── Pieces ────────────────────────────────────────────────── */

const tagList = (tags) =>
  tags.length ? `<ul class="tags">${tags.map((t) => `<li><a href="${tagHref(t)}">${e(t)}</a></li>`).join("")}</ul>` : "";

const postItem = (p) => `
      <li class="entry">
        <a class="entry__link" href="${p.url}">
          <time datetime="${iso(p.date)}">${human(p.date)}</time>
          <h3>${e(p.title)}${p.draft ? ' <span class="draft">draft</span>' : ""}</h3>
          ${p.description ? `<p>${e(p.description)}</p>` : ""}
          <span class="entry__meta">${p.minutes} min read${p.tags.length ? ` · ${p.tags.map(e).join(", ")}` : ""}</span>
        </a>
      </li>`;

function postsByYear(posts) {
  if (!posts.length) return `<p class="empty">Nothing here yet. The twin suns haven’t set.</p>`;
  const years = new Map();
  for (const p of posts) {
    const y = p.date.getUTCFullYear();
    years.set(y, [...(years.get(y) || []), p]);
  }
  return [...years].map(([y, ps]) => `
    <section class="year">
      <h2 class="year__label">${y}</h2>
      <ol class="entries">${ps.map(postItem).join("")}
      </ol>
    </section>`).join("");
}

/* ── Pages ─────────────────────────────────────────────────── */

export function indexPage(ctx) {
  return layout({
    ...ctx,
    body: `
    <section class="intro wrap">
      <p class="kicker">blog.hazzatur.com</p>
      <h1>Notes from <span class="gold">Carcosa</span></h1>
      <p class="lede">Writing on software engineering: Android and the web, Linux, legacy systems,
      and building with AI agents, MCP and skills. By <a href="${ctx.site.home}">Hazzatur</a>.</p>
    </section>
    <div class="wrap list">${postsByYear(ctx.posts)}
    </div>`,
  });
}

export function tagPage(ctx) {
  return layout({
    ...ctx,
    title: `#${ctx.tag}`,
    description: `Posts tagged ${ctx.tag}.`,
    path: tagHref(ctx.tag),
    body: `
    <section class="intro wrap">
      <p class="kicker"><a href="/">← All posts</a></p>
      <h1><span class="gold">#</span>${e(ctx.tag)}</h1>
      <p class="lede">${ctx.posts.length} post${ctx.posts.length === 1 ? "" : "s"}.</p>
    </section>
    <div class="wrap list">${postsByYear(ctx.posts)}
    </div>`,
  });
}

export function postPage({ post, newer, older, ...ctx }) {
  const { site } = ctx;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description || undefined,
    datePublished: post.date.toISOString(),
    dateModified: (post.updated || post.date).toISOString(),
    author: { "@type": "Person", name: site.author, url: site.home },
    url: site.url + post.url,
    keywords: post.tags.join(", ") || undefined,
  };
  return layout({
    ...ctx,
    title: post.title,
    description: post.description,
    path: post.url,
    type: "article",
    head: `  <meta property="article:published_time" content="${post.date.toISOString()}">
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
`,
    body: `
    <article class="post">
      <header class="post__head wrap wrap--narrow">
        <p class="kicker"><a href="/">← All posts</a></p>
        <h1>${e(post.title)}</h1>
        ${post.description ? `<p class="lede">${e(post.description)}</p>` : ""}
        <p class="post__meta">
          <time datetime="${iso(post.date)}">${human(post.date)}</time>
          <span aria-hidden="true">·</span> ${post.minutes} min read
          ${post.updated ? `<span aria-hidden="true">·</span> updated <time datetime="${iso(post.updated)}">${human(post.updated)}</time>` : ""}
          ${post.draft ? '<span class="draft">draft</span>' : ""}
        </p>
        ${tagList(post.tags)}
      </header>
      <div class="prose wrap wrap--narrow">
${post.html}
      </div>
      <footer class="post__foot wrap wrap--narrow">
        <div class="byline">
          ${SIGIL}
          <p>Written by <a href="${site.home}">Ángel Alexis Rojas Rubio</a>, a.k.a. Hazzatur.
          Software Engineer in Mexico City. Find me on <a href="https://github.com/Hazzatur">GitHub</a> or
          <a href="https://www.linkedin.com/in/angel-alexis-rojas-rubio">LinkedIn</a>.</p>
        </div>
        <nav class="pager" aria-label="More posts">
          ${older ? `<a class="pager__prev" href="${older.url}"><span>← Older</span>${e(older.title)}</a>` : "<span></span>"}
          ${newer ? `<a class="pager__next" href="${newer.url}"><span>Newer →</span>${e(newer.title)}</a>` : "<span></span>"}
        </nav>
      </footer>
    </article>`,
  });
}

export function notFoundPage(ctx) {
  return layout({
    ...ctx,
    title: "Lost",
    path: "/404",
    head: `  <meta name="robots" content="noindex">\n`,
    body: `
    <section class="intro intro--center wrap">
      <p class="kicker">404</p>
      <h1>Strange is the night<br>where <span class="gold">this page</span> should be.</h1>
      <p class="lede">It isn’t here. Maybe it never was.</p>
      <p><a class="btn" href="/">Back to all posts</a></p>
    </section>`,
  });
}

/* ── Feeds ─────────────────────────────────────────────────── */

const cdata = (s) => `<![CDATA[${String(s).replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
// make root-relative links absolute so feed readers can follow them
const absolutize = (html, base) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`);

export function feed({ site, posts }) {
  const items = posts.slice(0, 30).map((p) => `
    <item>
      <title>${e(p.title)}</title>
      <link>${site.url}${p.url}</link>
      <guid isPermaLink="true">${site.url}${p.url}</guid>
      <pubDate>${p.date.toUTCString()}</pubDate>
      ${p.description ? `<description>${e(p.description)}</description>` : ""}
      ${p.tags.map((t) => `<category>${e(t)}</category>`).join("")}
      <content:encoded>${cdata(absolutize(p.html, site.url))}</content:encoded>
    </item>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${e(site.title)}</title>
    <link>${site.url}/</link>
    <description>${e(site.description)}</description>
    <language>en</language>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
    ${posts[0] ? `<lastBuildDate>${posts[0].date.toUTCString()}</lastBuildDate>` : ""}${items}
  </channel>
</rss>
`;
}

export function sitemap({ site, posts, tags }) {
  const urls = [
    `${site.url}/`,
    ...posts.map((p) => site.url + p.url),
    ...tags.map((t) => `${site.url}/tags/${t}/`),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${e(u)}</loc></url>`).join("\n")}
</urlset>
`;
}
