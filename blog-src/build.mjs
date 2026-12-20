// Tellyro blog generator. No dependencies, no network.
//
//   node blog-src/build.mjs            write blog/*.html, update sitemap.xml and the marked blocks in index.html + installation.html
//   node blog-src/build.mjs --check    write nothing; exit 1 if any generated file is out of date
//
// Source of truth: blog-src/articles.json (one copy of every article; the HTML is generated from it).
// blog-src/ is listed in .assetsignore, so it is never uploaded to Cloudflare. The generated blog/ folder is.
// Dates (published / modified) come from the JSON and are never refreshed automatically.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://tellyro.com';
const OG_IMAGE = `${SITE}/og-image.png?v=20261101`;
const CHECK = process.argv.includes('--check');

const articles = JSON.parse(fs.readFileSync(path.join(ROOT, 'blog-src', 'articles.json'), 'utf8')).sort((a, b) => a.order - b.order);
const CATEGORIES = ['Fire TV', 'Smart TV', 'Google TV', 'Apple TV', 'Roku', 'Troubleshooting'];
const catKey = c => c.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };

// ---------- escaping ----------
const escText = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => escText(s).replace(/"/g, '&quot;');
const ld = obj => JSON.stringify(obj).replace(/</g, '\\u003c');

// ---------- Markdown subset (paragraphs, ## / ###, ordered + bullet lists, pipe tables, links, bold, italic, code) ----------
function fmt(t) {
  return escText(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
}
function inline(s) {
  let out = '', last = 0, m;
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  while ((m = re.exec(s))) {
    out += fmt(s.slice(last, m.index));
    const ext = /^https?:\/\//i.test(m[2]);
    out += `<a href="${escAttr(m[2])}"${ext ? ' rel="noopener noreferrer"' : ''}>${fmt(m[1])}</a>`;
    last = re.lastIndex;
  }
  return out + fmt(s.slice(last));
}
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function renderMarkdown(body) {
  const lines = body.replace(/\r/g, '').split('\n');
  const out = [];
  const usedIds = new Set();
  const isTableSep = l => /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(l || '');
  const cells = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
  const special = l => /^#{2,3}\s/.test(l) || /^\d+\.\s/.test(l) || /^[-*]\s/.test(l) || /^\|/.test(l);
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{2,3})\s+(.*)$/))) {
      let id = slugify(m[2]) || 'section', n = 2; const base = id;
      while (usedIds.has(id)) id = `${base}-${n++}`;
      usedIds.add(id);
      out.push(`<h${m[1].length} id="${id}">${inline(m[2])}</h${m[1].length}>`);
      i++; continue;
    }
    if (/^\|/.test(l) && isTableSep(lines[i + 1])) {
      const head = cells(l); i += 2;
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
      out.push('<div class="b-tbl" role="region" aria-label="Comparison table" tabindex="0"><table><thead><tr>' +
        head.map(h => `<th scope="col">${inline(h)}</th>`).join('') + '</tr></thead><tbody>' +
        rows.map(r => '<tr>' + r.map((c, k) => k === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table></div>');
      continue;
    }
    if (/^\d+\.\s/.test(l) || /^[-*]\s/.test(l)) {
      const ordered = /^\d+\.\s/.test(l);
      const items = [];
      while (i < lines.length && (ordered ? /^\d+\.\s/.test(lines[i]) : /^[-*]\s/.test(lines[i]))) {
        items.push(lines[i].replace(ordered ? /^\d+\.\s+/ : /^[-*]\s+/, '')); i++;
      }
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.map(t => `<li>${inline(t)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    const para = [l.trim()]; i++;
    while (i < lines.length && lines[i].trim() && !special(lines[i])) { para.push(lines[i].trim()); i++; }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}
const plainWords = body => body.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[#|*`>_-]/g, ' ').split(/\s+/).filter(Boolean).length;
const readMinutes = a => Math.max(1, Math.ceil(plainWords(a.body) / 220));

// ---------- shared page chrome ----------
const ICONS = {
  'fire-tv': '<rect x="2.5" y="8.5" width="15" height="7" rx="2"/><path d="M17.5 12H21"/><circle cx="6.5" cy="12" r="1"/>',
  'smart-tv': '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8 20h8M12 16.5V20"/>',
  'google-tv': '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M10.5 8.2l4 2.3-4 2.3z"/><path d="M8 20h8M12 16.5V20"/>',
  'apple-tv': '<rect x="4.5" y="8" width="15" height="8.5" rx="3"/><path d="M9 20h6"/>',
  roku: '<path d="M2.5 9.2a14 14 0 0 1 19 0M5.5 12.6a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0"/><circle cx="12" cy="19.2" r=".9"/>',
  troubleshooting: '<path d="M14.5 6.5a4 4 0 0 0 4.9 4.9L11 19.8a2.1 2.1 0 0 1-3-3l8.4-8.3"/><path d="M14.5 6.5L17.2 3.8l2.5 2.5-2.7 2.7"/>'
};
const icon = (c, size = 24) => `<svg class="b-ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[catKey(c)] || ICONS.troubleshooting}</svg>`;

const LOGO = '<picture><source type="image/webp" srcset="/assets/img/tellyro-logo-color-300.webp 300w, /assets/img/tellyro-logo-color-420.webp 420w" sizes="127px"><img src="/assets/img/tellyro-logo-color-300.png" width="127" height="34" alt="Tellyro"></picture>';
const NAV = [['Home', '/'], ['Pricing', '/#pricing'], ['Devices', '/#devices'], ['Installation Guides', '/installation'], ['Blog', '/blog/'], ['Support', '/#support']];

function header(activeBlog) {
  const links = NAV.map(([t, h]) => `<a href="${h}"${activeBlog && h === '/blog/' ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<a class="b-skip" href="#main">Skip to content</a>
<header class="b-head"><div class="b-wrap b-hin"><a class="b-brand" href="/" aria-label="Tellyro home">${LOGO}</a>
<button class="b-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="bnav"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
<nav class="b-nav" id="bnav" aria-label="Main">${links}<a class="b-btn b-cta" href="/#trial">Get Free Trial</a></nav></div></header>`;
}
function footer() {
  return `<footer class="b-foot"><div class="b-wrap"><div class="b-fg">
<div><a class="b-brand" href="/" aria-label="Tellyro home">${LOGO}</a><p>Entertainment made simple, backed by real people.</p></div>
<div><h2>Explore</h2><a href="/">Home</a><a href="/#pricing">Pricing</a><a href="/#why">Features</a><a href="/#devices">Devices</a><a href="/blog/">Blog</a></div>
<div><h2>Support</h2><a href="/installation">Installation Guides</a><a href="https://tellyro.blog/" lang="en">Troubleshooting Blog</a><a href="/#faq">Help Center</a><a href="/#trial">Free Trial</a></div>
<div><h2>Company</h2><a href="/about">About</a><a href="/#support">Contact</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></div></div>
<p class="b-bot">© 2026 Tellyro. All rights reserved. Refund requests can be made within the first three days after activation; applicable statutory consumer rights are not affected. <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>.</p></div></footer>
<script src="/assets/blog.js" defer></script>`;
}
function head({ title, desc, canonical, ogType, extra = '', schema }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escText(title)}</title>
<meta name="description" content="${escAttr(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32"><link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="${ogType}"><meta property="og:site_name" content="Tellyro"><meta property="og:locale" content="en_US"><meta property="og:url" content="${canonical}">
<meta property="og:title" content="${escAttr(title)}"><meta property="og:description" content="${escAttr(desc)}">
<meta property="og:image" content="${OG_IMAGE}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">${extra}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escAttr(title)}"><meta name="twitter:description" content="${escAttr(desc)}"><meta name="twitter:image" content="${OG_IMAGE}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/blog.css">
<script>document.documentElement.className+=' js'</script>
<script type="application/ld+json">${ld(schema)}</script>
</head>`;
}

const url = a => `${SITE}/blog/${a.slug}/`;
const href = a => `/blog/${a.slug}/`;
const lastModified = articles.map(a => a.modified).sort().pop();

// ---------- cards ----------
function card(a, { featured = false, tag = 'h2' } = {}) {
  return `<li class="b-li${featured ? ' is-featured' : ''}" data-cat="${catKey(a.category)}"><article class="b-card">
<div class="b-card-top"><span class="b-ic">${icon(a.category, 26)}</span><span class="b-chip">${escText(a.category)}</span>${featured ? '<span class="b-flag">Featured</span>' : ''}</div>
<${tag} class="b-card-t"><a href="${href(a)}">${escText(a.title)}</a></${tag}>
<p>${escText(a.metaDescription)}</p>
<p class="b-card-m"><span>${readMinutes(a)} min read</span><span class="b-more" aria-hidden="true">Read guide <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></p>
</article></li>`;
}

// ---------- hub page ----------
function hubPage() {
  const canonical = `${SITE}/blog/`;
  const title = 'Tellyro Blog | Streaming Guides & Troubleshooting';
  const desc = 'Plain-English guides for Fire TV, smart TVs, Google TV, Apple TV and Roku: fix app and Wi-Fi problems and know what to check before buying a streaming device.';
  const counts = Object.fromEntries(CATEGORIES.map(c => [c, articles.filter(a => a.category === c).length]));
  const unknown = articles.filter(a => !CATEGORIES.includes(a.category));
  if (unknown.length) throw new Error('Category missing from CATEGORIES: ' + unknown.map(a => a.category).join(', '));
  const schema = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description: desc, url: canonical, inLanguage: 'en',
      isPartOf: { '@type': 'WebSite', name: 'Tellyro', url: `${SITE}/` },
      dateModified: lastModified,
      mainEntity: { '@type': 'ItemList', numberOfItems: articles.length, itemListElement: articles.map((a, k) => ({ '@type': 'ListItem', position: k + 1, url: url(a), name: a.title })) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: canonical }] }
  ];
  const chips = [`<button type="button" class="b-filter" data-filter="all" aria-pressed="true">All <span>${articles.length}</span></button>`]
    .concat(CATEGORIES.filter(c => counts[c]).map(c => `<button type="button" class="b-filter" data-filter="${catKey(c)}" aria-pressed="false">${escText(c)} <span>${counts[c]}</span></button>`)).join('');
  return `${head({ title, desc, canonical, ogType: 'website', schema })}
<body class="blog">
${header(true)}
<main id="main">
<section class="b-hero"><div class="b-wrap">
<nav class="b-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">Blog</li></ol></nav>
<div class="b-hero-in"><div class="b-hero-tx"><span class="b-eyebrow">Tellyro Blog</span>
<h1>Streaming guides &amp; <span>troubleshooting</span></h1>
<p class="b-lead">Short, practical guides for common streaming problems: apps that will not install, Wi-Fi that connects but will not stream, and what to check before you buy a new stick or box. Setting up Tellyro? Start with our <a href="/installation">installation guides</a>.</p></div>
<div class="b-hero-art" aria-hidden="true">${CATEGORIES.map(c => `<span class="b-tile">${icon(c, 38)}</span>`).join('')}</div></div>
</div></section>
<section class="b-list b-wrap" aria-labelledby="all-h">
<h2 id="all-h" class="b-sr">All guides</h2>
<div class="b-filters" data-filters hidden role="group" aria-label="Filter guides by device">${chips}</div>
<p class="b-count b-sr" id="b-count" role="status" aria-live="polite"></p>
<ul class="b-grid">
${articles.map(a => card(a, { featured: a.featuredOnHub })).join('\n')}
</ul>
<p class="b-howto"><strong>How these guides are written.</strong> Each one is based on the manufacturer's own support pages, linked under Sources at the end of the article. Menu names and app availability vary by model, region and software version, so check your own device.</p>
</section>
<section class="b-wrap"><div class="b-cta-band"><div><h2>Setting up Tellyro on a new device?</h2><p>Follow the step-by-step installation guide for your device, or message our team if you get stuck.</p></div><div class="b-cta-acts"><a class="b-btn" href="/installation">Installation guides</a><a class="b-btn b-ghost" href="/#support">Contact support</a></div></div></section>
</main>
${footer()}
</body>
</html>
`;
}

// ---------- article page ----------
// Same-category guides first, then the guides that follow this one in order (wrapping round), so every article
// receives roughly the same number of "More guides" links instead of the first few getting all of them.
function related(a) {
  const i = articles.findIndex(x => x.slug === a.slug);
  const cyclic = articles.slice(i + 1).concat(articles.slice(0, i));
  const same = cyclic.filter(x => x.category === a.category);
  const rest = cyclic.filter(x => x.category !== a.category);
  return same.concat(rest).slice(0, 3);
}
function articlePage(a) {
  const canonical = url(a);
  const title = a.seoTitle || (a.title.length <= 52 ? `${a.title} | Tellyro` : a.title);
  const body = renderMarkdown(a.body);
  const schema = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title, description: a.metaDescription, url: canonical,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }, datePublished: a.published, dateModified: a.modified, inLanguage: 'en',
      articleSection: a.category, wordCount: plainWords(a.body), image: [OG_IMAGE],
      author: { '@type': 'Organization', name: 'Tellyro', url: `${SITE}/` },
      publisher: { '@type': 'Organization', name: 'Tellyro', url: `${SITE}/`, logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` } } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog/` },
      { '@type': 'ListItem', position: 3, name: a.title, item: canonical }] }
  ];
  const extra = `\n<meta property="article:published_time" content="${a.published}"><meta property="article:modified_time" content="${a.modified}"><meta property="article:section" content="${escAttr(a.category)}">`;
  return `${head({ title, desc: a.metaDescription, canonical, ogType: 'article', extra, schema })}
<body class="blog">
${header(true)}
<main id="main">
<header class="b-ahero"><div class="b-wrap b-narrow">
<nav class="b-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/blog/">Blog</a></li><li aria-current="page">${escText(a.title)}</li></ol></nav>
<p class="b-meta-top"><span class="b-ic">${icon(a.category, 22)}</span><span class="b-chip">${escText(a.category)}</span></p>
<h1>${escText(a.title)}</h1>
<p class="b-meta">Published by Tellyro · <time datetime="${a.published}">${longDate(a.published)}</time>${a.modified !== a.published ? ` · Updated <time datetime="${a.modified}">${longDate(a.modified)}</time>` : ''} · ${readMinutes(a)} min read</p>
</div></header>
<div class="b-wrap b-narrow">
<article class="b-prose">
${body}
</article>
<aside class="b-sources" aria-labelledby="src-h"><h2 id="src-h">Sources</h2>
<ul>${a.sources.map(s => `<li><a href="${escAttr(s.url)}" rel="noopener noreferrer">${escText(s.title)}</a></li>`).join('')}</ul>
<p class="b-note"><strong>About this guide.</strong> It is based on the support pages above. We have not tested every device or software version, so menu names and app availability may differ on yours. Tellyro does not make the devices or apps mentioned here.</p></aside>
</div>
<section class="b-wrap b-rel" aria-labelledby="rel-h"><h2 id="rel-h">More guides</h2>
<ul class="b-grid b-grid3">
${related(a).map(r => card(r, { tag: 'h3' })).join('\n')}
</ul>
<p class="b-all"><a href="/blog/">See all guides</a></p></section>
<section class="b-wrap"><div class="b-cta-band"><div><h2>Setting up Tellyro on a new device?</h2><p>Follow the step-by-step installation guide for your device, or message our team if you get stuck.</p></div><div class="b-cta-acts"><a class="b-btn" href="/installation">Installation guides</a><a class="b-btn b-ghost" href="/#support">Contact support</a></div></div></section>
</main>
${footer()}
</body>
</html>
`;
}

// ---------- generated blocks in existing pages ----------
function homeBlock() {
  const picks = articles.filter(a => a.featuredOnHome);
  return `<section id="guides"><div class="wrap"><div class="c rv"><span class="eyebrow">Tellyro Blog</span><h2>Helpful guides for <em>a smoother setup.</em></h2><p class="sub">Plain-English help for Fire TV, smart TVs, Google TV, Apple TV and Roku, from app problems to Wi-Fi checks.</p></div>
<div class="grid bposts">
${picks.map(a => `<article class="card glass bpost rv"><span class="bp-cat" lang="en">${escText(a.category)}</span><h3 lang="en"><a href="${href(a)}">${escText(a.title)}</a></h3><p lang="en">${escText(a.metaDescription)}</p><span class="bp-more" aria-hidden="true">Read the guide</span></article>`).join('\n')}
</div>
<div class="c rv" style="margin-top:34px"><a class="btn" href="/blog/">View all guides</a></div></div></section>`;
}
function installBlock() {
  return articles.filter(a => a.linkedFromInstallation)
    .map(a => `<li><a href="${href(a)}" lang="en">${escText(a.title)}<span>${escText(a.metaDescription)}</span></a></li>`).join('\n');
}

// ---------- file writing ----------
let stale = 0;
function write(file, content) {
  const full = path.join(ROOT, file);
  const old = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
  if (old === content) return;
  stale++;
  console.log(`${CHECK ? 'OUT OF DATE' : 'wrote'}  ${file}`);
  if (CHECK) return;
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}
function fillRegion(file, name, html) {
  const full = path.join(ROOT, file);
  const x = fs.readFileSync(full, 'utf8');
  const re = new RegExp(`(<!-- blog:${name}:start -->)[\\s\\S]*?(<!-- blog:${name}:end -->)`);
  if (!re.test(x)) throw new Error(`${file}: marker blog:${name} not found`);
  write(file, x.replace(re, (_, a, b) => `${a}\n${html}\n${b}`));
}
function sitemap() {
  const full = path.join(ROOT, 'sitemap.xml');
  let x = fs.readFileSync(full, 'utf8');
  const eol = x.includes('\r\n') ? '\r\n' : '\n';
  x = x.replace(/^[ \t]*<url><loc>https:\/\/tellyro\.com\/blog\/[^<]*<\/loc><lastmod>[^<]*<\/lastmod><\/url>\r?\n/gm, '');
  const rows = [{ loc: `${SITE}/blog/`, lastmod: lastModified }].concat(articles.map(a => ({ loc: url(a), lastmod: a.modified })))
    .map(r => `  <url><loc>${r.loc}</loc><lastmod>${r.lastmod}</lastmod></url>`).join(eol) + eol;
  write('sitemap.xml', x.replace('</urlset>', () => rows + '</urlset>'));
}

write('blog/index.html', hubPage());
for (const a of articles) write(`blog/${a.slug}/index.html`, articlePage(a));
fillRegion('index.html', 'featured', homeBlock());
fillRegion('installation.html', 'install', installBlock());
sitemap();

console.log(stale ? (CHECK ? `${stale} file(s) out of date` : `${stale} file(s) written`) : 'Blog output is up to date.');
if (CHECK && stale) process.exit(1);
