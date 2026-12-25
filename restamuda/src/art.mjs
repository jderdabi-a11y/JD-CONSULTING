// Ilustraciones SVG de la web, con los colores del logo.
const N = '#0b3a62', D = '#06233f', O = '#e6720f', G = '#828330', W = '#fff', C = '#fbe6c8', L = '#a9ab55';
const wrap = (vb, body) => `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
const leaf = (x, y, r, s = 1, c = G) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C-34-26-38-84 0-128C38-84 34-26 0 0Z" fill="${c}"/>`;

// Portada: Tetuán bajo la campana del logo.
export const city = (() => {
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tones = [W, '#f6eee0', '#fdf8ee', '#ece1cd'];
  let houses = '';
  for (const [base, h, w] of [[352, 66, 40], [392, 72, 48], [440, 80, 58]]) {
    for (let x = 40 - rnd() * 30; x < 620; ) {
      const ww = w * (0.8 + rnd() * 0.6), rise = 46 * (1 - Math.abs(x + ww / 2 - 330) / 300), hh = h * (0.7 + rnd() * 0.5) + rise, y = base - hh;
      houses += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}h${ww.toFixed(1)}V460h-${ww.toFixed(1)}Z" fill="${tones[Math.floor(rnd() * 4)]}"/>`;
      const door = rnd();
      houses += `<path transform="translate(${(x + ww * 0.3).toFixed(1)} ${(y + 14).toFixed(1)})" d="M0 14V5a5 5 0 0 1 10 0v9Z" fill="${door > 0.75 ? O : door > 0.5 ? G : N}"/>`;
      if (ww > 48) houses += `<path transform="translate(${(x + ww * 0.65).toFixed(1)} ${(y + 14).toFixed(1)})" d="M0 14V5a5 5 0 0 1 10 0v9Z" fill="${N}"/>`;
      x += ww - 1;
    }
  }
  const minaret = `<g transform="translate(392 168)"><path d="M0 24h42v200H0Z" fill="${W}"/><path d="M-4 18h50v10H-4ZM10-8h22v26H10Z" fill="#f6eee0"/><path d="M8-8 21-28 34-8Z" fill="${G}"/><path d="M21-28v-14" stroke="${O}" stroke-width="4"/><path d="M8 40h26v26H8ZM8 78h26v26H8Z" fill="${G}"/><path d="M14 62V52a7 7 0 0 1 14 0v10ZM14 100V90a7 7 0 0 1 14 0v10Z" fill="${W}"/></g>`;
  return wrap('-50 50 740 500', `<defs><clipPath id="dome"><path d="M70 440A270 300 0 0 1 610 440Z"/></clipPath></defs>
  <g clip-path="url(#dome)"><path d="M0 0h680v460H0Z" fill="${C}"/><circle cx="215" cy="262" r="50" fill="${O}"/>
  <path d="M0 330 120 240 190 292 300 178 392 262 470 200 680 350V460H0Z" fill="${L}"/><path d="M0 380 150 300 260 350 420 280 560 332 680 300V460H0Z" fill="${G}"/>${minaret}${houses}</g>
  <path d="M70 440A270 300 0 0 1 610 440" fill="none" stroke="${W}" stroke-width="20" stroke-linecap="round"/>
  <ellipse cx="340" cy="92" rx="46" ry="25" fill="${W}"/><path d="M322 108h36v32h-36Z" fill="${W}"/>
  <path d="M8 540C190 410 470 398 672 506C478 446 220 452 8 540Z" fill="${O}"/>
  ${leaf(92, 456, -48, 1.05)}${leaf(82, 470, -88, 0.85, L)}`);
})();

// Restauración colectiva: una bandeja vista desde arriba.
export const tray = wrap('0 0 680 480', `<rect x="20" y="30" width="640" height="420" rx="54" fill="#dfe8ef"/><rect x="40" y="50" width="600" height="380" rx="40" fill="${W}"/>
<circle cx="270" cy="262" r="146" fill="#dfe8ef"/><circle cx="270" cy="262" r="126" fill="${C}"/><circle cx="270" cy="262" r="92" fill="#f3b968"/>
${Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, r = 13 * Math.sqrt(i); return `<circle cx="${(270 + r * Math.cos(a)).toFixed(1)}" cy="${(262 + r * Math.sin(a)).toFixed(1)}" r="4" fill="${i % 3 ? '#fbdca4' : '#e09a3a'}"/>`; }).join('')}
<g stroke-linecap="round" stroke-width="22"><path d="M220 226 262 284" stroke="${O}"/><path d="M256 212 296 268" stroke="${G}"/><path d="M302 214 322 282" stroke="${O}"/><path d="M226 292 268 316" stroke="${L}"/></g>
<rect x="444" y="80" width="166" height="140" rx="30" fill="#dfe8ef"/>${leaf(500, 200, -28, 0.72)}${leaf(540, 204, 14, 0.74, L)}${leaf(570, 202, 48, 0.55)}<circle cx="492" cy="174" r="19" fill="#c8452b"/><circle cx="556" cy="182" r="16" fill="#c8452b"/><circle cx="526" cy="150" r="13" fill="#c8452b"/>
<circle cx="500" cy="322" r="66" fill="#dfe8ef"/><circle cx="500" cy="322" r="50" fill="${O}"/><path d="M470 326c16-20 26 12 42-6 10-10 18-4 20 0" fill="none" stroke="${C}" stroke-width="7" stroke-linecap="round"/>
<circle cx="600" cy="282" r="26" fill="#cfe3ee"/><circle cx="600" cy="282" r="17" fill="#eef7fb"/>
<g fill="${N}"><rect x="74" y="190" width="10" height="190" rx="5"/><path d="M64 110h6v44h6v-44h6v44h6v-44h6v58a15 15 0 0 1-30 0Z"/></g>`);

// Traiteur: té, dulces y una fuente de varios pisos.
export const feast = (() => {
  const row = (y, x0, n, gap, r) => Array.from({ length: n }, (_, i) => { const x = x0 + i * gap; return i % 2 ? `<path d="M${x - r} ${y}a${r} ${r * 1.1} 0 0 1 ${2 * r} 0Z" fill="#f3b968"/><circle cx="${x}" cy="${y - r * 1.05}" r="4" fill="#c8452b"/>` : `<path d="M${x - r} ${y} ${x} ${y - r * 1.5} ${x + r} ${y}Z" fill="#fff3dc"/><circle cx="${x}" cy="${y - r * 0.55}" r="4" fill="${G}"/>`; }).join('');
  const glass = (x) => `<g transform="translate(${x} 330)"><path d="M0 0h52l-7 80H7Z" fill="#fff" opacity=".9"/><path d="M3 24h46l-5 50H8Z" fill="#c98a1d"/><path d="M2 14h48" stroke="${N}" stroke-width="5"/>${leaf(28, 24, 12, 0.3)}${leaf(24, 24, -20, 0.26)}</g>`;
  return wrap('0 0 680 480', `<path d="M-900 408h2480v72H-900Z" fill="${W}"/><path d="M-900 408h2480v12H-900Z" fill="#f7d3ad"/>
  <g fill="${N}"><path d="M222 96h12v312h-12Z"/><path d="M174 408a54 20 0 0 1 108 0Z"/><circle cx="228" cy="86" r="14"/></g>
  <path d="M148 176h160l-14 14H162ZM108 270h240l-16 15H124ZM64 364h328l-18 16H82Z" fill="${W}"/>
  ${row(176, 176, 4, 35, 16)}${row(270, 138, 6, 36, 17)}${row(364, 98, 8, 37, 18)}
  <g transform="translate(424 176)"><path d="M150 72C196 66 206 26 226 24" fill="none" stroke="${D}" stroke-width="20" stroke-linecap="round"/><path d="M42 62C-14 60-12 150 48 142" fill="none" stroke="${D}" stroke-width="14"/><path d="M46 52h102c40 60 26 122-10 140H58C20 174 6 112 46 52Z" fill="${N}"/><path d="M50 50C58 8 136 8 144 50Z" fill="${N}"/><circle cx="97" cy="10" r="11" fill="${O}"/><path d="M26 112c46 16 96 16 142 0" fill="none" stroke="${O}" stroke-width="7"/><path d="M62 192h70v14H62Z" fill="${D}"/></g>${glass(410)}${glass(604)}<path d="M470 382h118v26H470Z" fill="${D}"/>`);
})();

// Calidad: una caja del mercado.
export const crate = wrap('0 0 680 480', `${leaf(160, 270, -26, 1.5)}${leaf(200, 268, -4, 1.7, L)}${leaf(244, 268, 20, 1.45)}
<g stroke-linecap="round"><path d="M520 150 486 280" stroke="${O}" stroke-width="44"/><path d="M590 168 548 286" stroke="${O}" stroke-width="42"/></g>${leaf(522, 146, -20, 0.8, L)}${leaf(526, 146, 14, 0.8)}${leaf(596, 160, 26, 0.75, L)}
<path d="M286 270c-14-92 24-158 66-150 44 8 44 92 14 150Z" fill="#42285c"/><path d="M322 128c10-34 50-30 62 0-18 14-42 14-62 0Z" fill="${G}"/>
<g fill="#c8452b"><circle cx="122" cy="262" r="46"/><circle cx="430" cy="252" r="54"/></g><path d="M430 200l12 14 18-4-10 16-20 4-20-4-10-16 18 4Z" fill="${G}"/>
<ellipse cx="226" cy="262" rx="50" ry="40" fill="#f6c83c"/><ellipse cx="348" cy="270" rx="46" ry="38" fill="#f6c83c"/>
<g fill="${C}"><rect x="50" y="262" width="580" height="52" rx="6"/><rect x="50" y="326" width="580" height="52" rx="6"/><rect x="50" y="390" width="580" height="52" rx="6"/></g><g fill="#e7c796"><rect x="70" y="252" width="34" height="200" rx="4"/><rect x="576" y="252" width="34" height="200" rx="4"/></g>`);

export const wave = `<svg class="swoosh" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90C380-20 1010-30 1440 62V90Z" fill="currentColor"/></svg>`;
