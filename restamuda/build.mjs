import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { langs, pages, t } from './src/content.mjs';

const here = (p) => new URL(p, import.meta.url);
const cfg = JSON.parse(readFileSync(here('config.json'), 'utf8'));
const wa = cfg.whatsapp.replace(/\D/g, '');
const draft = !wa;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const url = (l, p) => `${cfg.site}/${l === 'fr' ? '' : l + '/'}${p === 'index' ? '' : p + '.html'}`;
const waIcon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" d="M4 28l1.800-6.300A12 12 0 1 1 10.400 26.300Z"/><path fill="#fff" d="M11.500 9.500c-1 .6-1.700 1.800-1.300 3.500.9 3.800 4.200 7.300 8.400 8.400 1.800.4 3.200-.4 3.700-1.600.2-.6.1-1.100-.3-1.300l-2.700-1.300c-.4-.2-.8-.1-1.100.3l-.9 1.100c-1.700-.7-3.200-2.100-4-3.900l1-1.100c.3-.3.3-.7.200-1l-1.200-2.700c-.3-.6-1.100-.8-1.800-.4Z"/></svg>';

function page(l, p) {
  const c = t[l], up = l === 'fr' ? '' : '../', i = pages.indexOf(p);
  const d = { index: c.home, 'restauration-collective': c.coll, traiteur: c.trait, qualite: c.qual, contact: c.cont }[p];
  const title = p === 'index' ? `RESTAMUDA | ${c.tagline}` : `${c.nav[i]} | RESTAMUDA`;
  const waLink = `https://wa.me/${wa}?text=${encodeURIComponent(c.cont.hello)}`;
  const img = (n, w, h, cls = '', eager = false) => `<img class="${cls}" src="${up}assets/${n}.webp"${n === 'hero' ? ` srcset="${up}assets/hero-s.webp 900w, ${up}assets/hero.webp 2000w" sizes="100vw"` : ''} width="${w}" height="${h}" alt=""${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
  const grid = (items) => `<ul class="grid">${items.map(([h, x]) => `<li><h3>${esc(h)}</h3><p>${esc(x)}</p></li>`).join('')}</ul>`;
  const steps = `<section class="s steps"><div class="in"><h2>${esc(c.home.stepsH)}</h2><ol>${c.steps.map(([h, x]) => `<li><h3>${esc(h)}</h3><p>${esc(x)}</p></li>`).join('')}</ol></div></section>`;
  const cta = `<section class="cta"><div class="in"><div><h2>${esc(c.home.ctaH)}</h2><p>${esc(c.home.ctaP)}</p></div><div class="btns"><a class="btn" href="contact.html${p === 'traiteur' ? '#event' : ''}">${esc(c.quote)}</a><a class="btn line" href="${waLink}">${esc(c.wa)}</a></div></div></section>`;
  const split = (pic, h, x, items, link, flip = '') => `<section class="s split ${flip}"><div class="in"><div class="pic">${img(pic, 1400, 1026)}</div><div class="txt"><h2>${esc(h)}</h2>${x ? `<p class="intro">${esc(x)}</p>` : ''}${grid(items)}${link ? `<a class="btn navy" href="${link}">${esc(c.home.all)}</a>` : ''}</div></div></section>`;
  const head = (pic, hash = '') => `<section class="head"><div class="in"><div class="t"><h1>${esc(d.h1)}</h1><p>${esc(d.lead)}</p><a class="btn" href="contact.html${hash}">${esc(c.quote)}</a></div></div><div class="pic">${img(pic, 1400, 1026, '', true)}</div></section>`;
  const ask = (left, right) => `<section class="ask s"><div class="in"><div><h2>${esc(d.askH)}</h2>${left}</div><div>${right}</div></div></section>`;
  const askList = () => ask('', `<ul>${d.ask.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`);

  const main = {
    index: () => `<section class="hero">${img('hero', 2000, 1100, '', true)}<div class="in"><h1>${esc(d.h1)}</h1><p>${esc(d.lead)}</p><div class="btns"><a class="btn" href="contact.html">${esc(c.quote)}</a><a class="btn line" href="${waLink}">${esc(c.wa)}</a></div></div></section>`
      + `<div class="in"><div class="panel">${d.doors.map(([h, x], n) => `<a href="${pages[n + 1]}.html"><h2>${esc(h)}</h2><p>${esc(x)}</p><span class="go">${esc(c.nav[n + 1])}</span></a>`).join('')}</div></div>`
      + split('canteen', d.whoH, d.whoP, c.coll.items, 'restauration-collective.html')
      + split('buffet', d.eventH, d.eventP, c.trait.items, 'traiteur.html', 'flip')
      + `<section class="local"><div class="pic">${img('market', 1400, 963)}</div><div class="in"><div class="t"><h2>${esc(d.localH)}</h2><p>${esc(d.localP)}</p><a class="btn line" href="qualite.html">${esc(d.localA)}</a></div></div></section>`
      + steps + cta,
    'restauration-collective': () => head('canteen') + split('tagine', d.h2, '', d.items) + askList() + steps + cta,
    traiteur: () => head('table', '#event') + split('buffet', d.h2, '', d.items) + askList() + steps + cta,
    qualite: () => head('prep') + split('market', d.h2, '', d.items) + ask(`<p>${esc(d.askP)}</p>`, `<div class="btns"><a class="btn" href="${waLink}">${esc(c.wa)}</a><a class="btn line" href="mailto:${cfg.email}">${cfg.email}</a></div>`) + cta,
    contact: () => {
      const f = (id, label, input, cls = '') => `<div class="${cls}"><label for="${id}">${esc(label)}</label>${input.replace('>', ` id="${id}" name="${id}" data-label="${esc(label)}">`)}</div>`;
      const dl = [['WhatsApp', wa ? `<a href="${waLink}"><bdi dir="ltr">+${wa}</bdi></a>` : esc(c.soon)], [c.cont.email, `<a href="mailto:${cfg.email}">${cfg.email}</a>`], [c.cont.addr, esc(cfg.address || c.city)], ...(cfg.hours ? [[c.cont.hours, esc(cfg.hours)]] : []), [c.cont.zone, esc(c.area)]];
      return `<div class="in contact"><div><h1>${esc(d.h1)}</h1><p class="intro">${esc(d.lead)}</p>
<form class="form" id="quote" data-wa="${wa}" data-mail="${cfg.email}" data-hello="${esc(d.hello)}" data-services="${esc(JSON.stringify([c.coll.items.map((x) => x[0]), c.trait.items.map((x) => x[0])]))}">
<fieldset class="w"><legend>${esc(d.kind)}</legend><div class="seg">${d.kinds.map((k, n) => `<label><input type="radio" name="kind" value="${n}"${n ? '' : ' checked'}><span>${esc(k)}</span></label>`).join('')}</div></fieldset>
${f('service', d.service, `<select required><option value="">${esc(d.choose)}</option></select>`, 'w')}
${f('date', d.date, '<input type="date">')}${f('people', d.people, '<input type="number" min="1" inputmode="numeric" required>')}
${f('place', d.place, '<input autocomplete="address-level2">')}${f('person', d.person, '<input autocomplete="name" required>')}
${f('note', d.note, '<textarea></textarea>', 'w')}
<div class="w sendrow"><a class="btn" id="send" href="${waLink}" target="_blank" rel="noopener">${esc(d.send)}</a><a id="mail" href="mailto:${cfg.email}">${esc(d.mail)}</a></div><p class="w note">${esc(d.privacy)}</p></form></div>
<aside class="side"><h2>${esc(d.direct)}</h2><dl>${dl.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl></aside></div>`;
    }
  }[p]();

  const ld = { '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'RESTAMUDA', url: cfg.site, logo: `${cfg.site}/assets/og.png`, email: cfg.email, ...(wa && { telephone: '+' + wa }), address: { '@type': 'PostalAddress', addressLocality: 'Tétouan', addressCountry: 'MA', ...(cfg.address && { streetAddress: cfg.address }) }, areaServed: ['Tétouan', 'Martil', "M'diq", 'Fnideq'] };
  return `<!DOCTYPE html>
<html lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(d.desc)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(d.desc)}">
${draft ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${url(l, p)}">
${langs.map((x) => `<link rel="alternate" hreflang="${x}" href="${url(x, p)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('fr', p)}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(d.desc)}"><meta property="og:url" content="${url(l, p)}"><meta property="og:image" content="${cfg.site}/assets/og.png"><meta property="og:locale" content="${c.locale}">
<meta name="theme-color" content="#0b3a62">
<link rel="icon" href="${up}assets/icon.png"><link rel="apple-touch-icon" href="${up}assets/icon.png">
<link rel="stylesheet" href="${up}assets/style.css">
${p === 'index' ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">${esc(c.skip)}</a>
${draft ? `<div class="draft"><p>${esc(c.draft)}</p></div>` : ''}
<header class="top"><div class="util"><div class="in"><span>${esc(c.area)}</span><nav class="lang" aria-label="${esc(c.langLabel)}">${langs.map((x) => `<a lang="${x}" hreflang="${x}" href="${up}${x === 'fr' ? '' : x + '/'}${p}.html"${x === l ? ' aria-current="true"' : ''}>${t[x].name}</a>`).join('')}</nav></div></div>
<div class="in bar"><a class="logo" href="index.html"><img src="${up}assets/logo.webp" width="820" height="242" alt="RESTAMUDA"></a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav">${esc(c.menu)}</button>
<nav class="nav" id="nav" aria-label="${esc(c.menu)}">${pages.slice(0, 4).map((x, n) => `<a href="${x}.html"${x === p ? ' aria-current="page"' : ''}>${esc(c.nav[n])}</a>`).join('')}<a class="btn" href="contact.html"${p === 'contact' ? ' aria-current="page"' : ''}>${esc(c.quote)}</a></nav></div></header>
<main id="main">${main}</main>
<footer><div class="in"><div class="fg"><div><div class="plate"><img src="${up}assets/logo.webp" width="820" height="242" alt="RESTAMUDA" loading="lazy"></div><p>${esc(c.tagline)}</p></div>
<ul>${pages.map((x, n) => `<li><a href="${x}.html">${esc(c.nav[n])}</a></li>`).join('')}</ul>
<div class="c"><a href="mailto:${cfg.email}">${cfg.email}</a><br><a href="${waLink}">WhatsApp${wa ? ` <bdi dir="ltr">+${wa}</bdi>` : ''}</a><p>${esc(cfg.address || c.city)}</p></div></div>
<p class="legal">© ${new Date().getFullYear()} RESTAMUDA SARL AU. ${esc(c.home.photo)}</p></div></footer>
${p === 'contact' ? '' : `<a class="float" href="${waLink}" aria-label="${esc(c.wa)}">${waIcon}</a>`}
<script src="${up}assets/site.js" defer></script>
</body>
</html>
`;
}

const dist = here('dist/');
rmSync(dist, { recursive: true, force: true });
mkdirSync(new URL('assets/', dist), { recursive: true });
cpSync(here('assets/'), new URL('assets/', dist), { recursive: true, filter: (s) => !/logo-original|FOTOS/.test(s) });
for (const f of ['style.css', 'site.js']) cpSync(here('src/' + f), new URL('assets/' + f, dist));
for (const l of langs) {
  const dir = l === 'fr' ? dist : new URL(l + '/', dist);
  mkdirSync(dir, { recursive: true });
  for (const p of pages) writeFileSync(new URL(p + '.html', dir), page(l, p));
}
writeFileSync(new URL('robots.txt', dist), draft ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${cfg.site}/sitemap.xml\n`);
writeFileSync(new URL('sitemap.xml', dist), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${langs.flatMap((l) => pages.map((p) => `<url><loc>${url(l, p)}</loc></url>`)).join('\n')}\n</urlset>\n`);
console.log(`${langs.length * pages.length} páginas en dist/${draft ? ' (BORRADOR: falta "whatsapp" en config.json; no se indexará)' : ''}`);
