// Writes free-trial.html and pricing.html. Prices come from assets/plans.js, so rerun after a price change:
//   node blog-src/pages.mjs
// Keep the wording in line with terms.html; do not add claims that are not there.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const win = {};
new Function('window', fs.readFileSync(path.join(ROOT, 'assets', 'plans.js'), 'utf8'))(win);
const P = win.TELLYRO_PLANS;

const page = ({ slug, title, description, eyebrow, h1, lead, body }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#06112A">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="https://tellyro.com/${slug}">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32"><link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:url" content="https://tellyro.com/${slug}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="https://tellyro.com/og-image.png?v=20261101">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/install.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="sitehead"><div class="wrap headwrap"><a class="brand" href="/" aria-label="Tellyro home"><picture><source type="image/webp" srcset="/assets/img/tellyro-logo-300.webp 300w, /assets/img/tellyro-logo-420.webp 420w" sizes="127px"><img class="logo-img" src="/assets/img/tellyro-logo-300.png" width="127" height="34" alt="Tellyro"></picture></a><div class="headlinks"><a href="/">Home</a><a href="/pricing">Pricing</a><a href="/installation">Installation Guides</a><a href="/blog/">Blog</a><a href="/#support">Support</a></div></div></header>
<main id="main">
<section class="hero wrap"><span class="eyebrow">${eyebrow}</span><h1>${h1}</h1><p>${lead}</p></section>
<section class="about wrap">
${body}
</section>
</main>
<footer><div class="wrap"><span>© 2026 Tellyro. Entertainment made simple.</span><nav><a href="/">Home</a><a href="/about">About</a><a href="/free-trial">Free Trial</a><a href="/pricing">Compare plans</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="/installation">Installation Guides</a><a href="/#support">Support</a><a href="/blog/">Blog</a></nav></div></footer>
</body>
</html>
`;

const trial = page({
  slug: 'free-trial',
  title: 'Request a Free Streaming Trial | Tellyro',
  description: 'Check what you need and request a free Tellyro trial. See how to activate it with our team on WhatsApp or Telegram.',
  eyebrow: 'Free trial',
  h1: 'Try Tellyro <span class="acc">on your device.</span>',
  lead: 'The free trial lasts 24 hours. No payment details are needed to request a trial. After you send your request, message our team on WhatsApp or Telegram to activate it.',
  body: `<p class="acts"><a class="btn wa" href="/#trial">Request free trial</a></p>

<h2>How the trial works</h2>
<ol>
<li>Fill in the <a href="/#trial">trial request form</a>: your name, email, country, device and the channel regions you prefer.</li>
<li>Send the message shown on screen to our team on WhatsApp or Telegram.</li>
<li>We set up your account and send your login details by email or in the chat.</li>
</ol>
<p>A request or confirmation email alone is not activation. One trial request is accepted per email address.</p>

<h2>Before you request</h2>
<p>You need a compatible device, a player app and a stable internet connection. Find your device in our <a href="/installation">installation guides</a>, or ask support if you are not sure.</p>
<p>Channels, titles and quality can vary by region or change. Choosing a region on the form tells us what you are interested in; it does not guarantee a particular channel.</p>

<h2>More information</h2>
<p><a href="/pricing">Compare plans and prices</a> · <a href="/terms">Terms of Service</a> · <a href="/privacy">Privacy Policy</a></p>`
});

const term = m => `${m} ${m === 1 ? 'month' : 'months'}`;
const screens = d => `${d} ${d === 1 ? 'device' : 'devices'}`;
const rows = P.months.map(m => `<tr><th scope="row">${term(m)}</th>${P.devices.map(d => `<td><a href="/order?type=purchase&amp;devices=${d}&amp;months=${m}" aria-label="Choose ${screens(d)}, ${term(m)}, $${P.prices[d][m].toFixed(2)}">$${P.prices[d][m].toFixed(2)}</a></td>`).join('')}</tr>`).join('\n');

const pricing = page({
  slug: 'pricing',
  title: 'Streaming Subscription Plans &amp; Prices | Tellyro',
  description: 'Compare total prices in USD by subscription length and number of devices. See how payment, renewal and refund requests work.',
  eyebrow: 'Pricing',
  h1: 'Compare Tellyro <span class="acc">plans.</span>',
  lead: 'Choose by subscription length and by how many devices you want to watch on at the same time.',
  body: `<h2>Total price per plan (USD)</h2>
<table class="plantable">
<thead><tr><th scope="col">Length</th>${P.devices.map(d => `<th scope="col">${screens(d)}</th>`).join('')}</tr></thead>
<tbody>
${rows}
</tbody>
</table>
<p>Each price is the total for the whole period, not a monthly charge. Select a price to send a request for that plan.</p>

<h2>Devices at the same time</h2>
<p>Each account streams on one device at a time. With a 2-device or 3-device plan, our team can provide separate accounts so each screen has its own login.</p>

<h2>Payment and renewal</h2>
<p>This website takes no payments. Payment is arranged with our team on WhatsApp or Telegram, and your plan starts once we confirm it. Before paying, confirm the total price and any fees.</p>
<p>A plan ends on its expiry date unless you renew. The website never renews it automatically. <a href="/order?type=renewal">Request a renewal</a>.</p>

<h2>Refunds</h2>
<p>You can request a refund within the first three days after activation, including after a renewal. Each request is reviewed, so a refund is not guaranteed. Your legal consumer rights are not affected. Details are in our <a href="/terms">Terms of Service</a>.</p>

<h2>Not sure yet?</h2>
<p class="acts"><a class="btn wa" href="/free-trial">How the free trial works</a><a class="btn" href="/about">About Tellyro</a></p>`
});

fs.writeFileSync(path.join(ROOT, 'free-trial.html'), trial);
fs.writeFileSync(path.join(ROOT, 'pricing.html'), pricing);
console.log('Wrote free-trial.html and pricing.html');
