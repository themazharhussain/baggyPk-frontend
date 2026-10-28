// Generates the product and scene illustrations in public/images.
// Run with: node scripts/generate-illustrations.cjs
const fs = require('fs');
const OUT = require('path').join(__dirname, '..', 'public', 'images');
fs.mkdirSync(OUT + '/products', { recursive: true });
fs.mkdirSync(OUT + '/scenes', { recursive: true });

const defsCommon = (bg1, bg2) => `
  <radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></radialGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></linearGradient>
  <filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="4"/></filter>
  <pattern id="canvas" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.5h6M0 4.5h6" stroke="#000" stroke-opacity=".035" stroke-width="1"/><path d="M1.5 0v6M4.5 0v6" stroke="#fff" stroke-opacity=".05" stroke-width="1"/></pattern>
  <pattern id="jute" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="none"/><path d="M0 3.5h14M0 10.5h14" stroke="#5b3d16" stroke-opacity=".28" stroke-width="3"/><path d="M3.5 0v14M10.5 0v14" stroke="#fff3d6" stroke-opacity=".18" stroke-width="3"/><path d="M0 0l14 14" stroke="#5b3d16" stroke-opacity=".08" stroke-width="1"/></pattern>
  <linearGradient id="shadeBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
  <linearGradient id="shadeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".10"/><stop offset=".12" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".10"/></linearGradient>`;

const svg = (w, h, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${defs}</defs>${body}</svg>`;
const stage = (w, h) => `<rect width="${w}" height="${h}" fill="url(#bg)"/><rect y="${h * 0.62}" width="${w}" height="${h * 0.38}" fill="url(#floor)"/>`;

// A tote bag group drawn around a 300-wide body. opts: color, side, inner, texture, handle, handleW, handleTop, trim, extra, round
function tote(o) {
  const { x = 250, y = 400, w = 300, h = 400, d = 46 } = o;
  const hx1 = x + w * 0.27, hx2 = x + w * 0.73, top = o.handleTop ?? y - 230;
  const handleBack = o.round
    ? `<circle cx="${x + w / 2 + 14}" cy="${y - 70}" r="${w * 0.27}" fill="none" stroke="${o.handleDark}" stroke-width="${o.handleW}"/>`
    : `<path d="M${hx1 + 18} ${y - 8} C ${hx1 + 18} ${top - 6}, ${hx2 + 18} ${top - 6}, ${hx2 + 18} ${y - 8}" fill="none" stroke="${o.handleDark}" stroke-width="${o.handleW}" stroke-linecap="round"/>`;
  const handleFront = o.round
    ? `<circle cx="${x + w / 2}" cy="${y - 60}" r="${w * 0.27}" fill="none" stroke="${o.handle}" stroke-width="${o.handleW}"/>${o.bamboo ? [0,1,2,3,4,5,6,7].map(i => { const a = (i / 8) * Math.PI * 2 + 0.2; const r = w * 0.27; const cx = x + w / 2 + Math.cos(a) * r, cy = y - 60 + Math.sin(a) * r; return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${o.handleW / 2 + 1}" fill="none" stroke="#7a5326" stroke-opacity=".55" stroke-width="2"/>`; }).join('') : ''}`
    : `<path d="M${hx1} ${y + 26} C ${hx1} ${top}, ${hx2} ${top}, ${hx2} ${y + 26}" fill="none" stroke="${o.handle}" stroke-width="${o.handleW}" stroke-linecap="round"/><path d="M${hx1 - 4} ${y + 10} C ${hx1 - 4} ${top + 8}, ${hx2 - 4} ${top + 8}, ${hx2 - 4} ${y + 10}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>`;
  const front = `M${x} ${y} L${x + w} ${y} L${x + w + 8} ${y + h} L${x - 8} ${y + h} Z`;
  const side = `M${x + w} ${y} L${x + w + d} ${y - 16} L${x + w + d + 4} ${y + h - 22} L${x + w + 8} ${y + h} Z`;
  const inner = `M${x} ${y} L${x + d * 0.7} ${y - 18} L${x + w + d} ${y - 16} L${x + w} ${y} Z`;
  const tex = o.texture ? `url(#${o.texture})` : 'none';
  return `
  <ellipse cx="${x + w / 2 + 20}" cy="${y + h + 6}" rx="${w * 0.72}" ry="22" fill="#3b2c1a" opacity=".28" filter="url(#blur)"/>
  ${handleBack}
  <path d="${inner}" fill="${o.inner}"/>
  <path d="${side}" fill="${o.side}"/><path d="${side}" fill="${tex}"/>
  <path d="${front}" fill="${o.color}"/><path d="${front}" fill="${tex}"/><path d="${front}" fill="url(#shadeBody)"/><path d="${front}" fill="url(#shadeV)"/>
  ${o.trim ? `<path d="M${x} ${y} L${x + w} ${y} L${x + w + 0.6} ${y + o.trim} L${x - 0.6} ${y + o.trim} Z" fill="${o.trimColor}"/><path d="M${x + w} ${y} L${x + w + d} ${y - 16} L${x + w + d + 0.4} ${y - 16 + o.trim} L${x + w + 0.6} ${y + o.trim} Z" fill="${o.trimColor}" opacity=".8"/>` : ''}
  <path d="M${x + 6} ${y + (o.trim || 0) + 14} H${x + w - 6}" stroke="${o.stitch || '#000'}" stroke-opacity=".28" stroke-width="2" stroke-dasharray="7 6"/>
  <path d="M${x - 2} ${y + h - 16} H${x + w + 2}" stroke="${o.stitch || '#000'}" stroke-opacity=".18" stroke-width="2" stroke-dasharray="7 6"/>
  ${o.extra || ''}
  ${handleFront}
  ${!o.round ? `<rect x="${hx1 - 13}" y="${y + 14}" width="26" height="30" rx="4" fill="${o.handle}"/><rect x="${hx2 - 13}" y="${y + 14}" width="26" height="30" rx="4" fill="${o.handle}"/><circle cx="${hx1}" cy="${y + 29}" r="4" fill="${o.rivet || '#c9a86a'}"/><circle cx="${hx2}" cy="${y + 29}" r="4" fill="${o.rivet || '#c9a86a'}"/>` : ''}`;
}

function flower(cx, cy, r, petal, center) {
  let p = '';
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 360; p += `<ellipse cx="${cx}" cy="${cy - r}" rx="${r * 0.55}" ry="${r}" fill="${petal}" transform="rotate(${a} ${cx} ${cy})"/>`; }
  return p + `<circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${center}"/>`;
}
function leaf(x, y, len, ang, c) { return `<path d="M${x} ${y} q ${len * 0.5} ${-len * 0.35} ${len} 0 q ${-len * 0.5} ${len * 0.35} ${-len} 0z" fill="${c}" transform="rotate(${ang} ${x} ${y})"/>`; }

const BAGS = {
  'heritage-tote': { color: '#EEE6D6', side: '#D9CFBC', inner: '#C9BEA9', texture: 'canvas', handle: '#9C6236', handleDark: '#7a4a27', handleW: 18 },
  'desert-bloom': {
    color: '#E2CFAE', side: '#CDB993', inner: '#BBA680', texture: 'canvas', handle: '#D4BE97', handleDark: '#B8A27A', handleW: 22, stitch: '#6b4e2b',
    extra: (() => { const x = 250, y = 400; let s = `<path d="M${x + 40} ${y + 330} C ${x + 90} ${y + 230}, ${x + 160} ${y + 300}, ${x + 200} ${y + 190} S ${x + 260} ${y + 120}, ${x + 270} ${y + 90}" fill="none" stroke="#6F7A4E" stroke-width="4"/>`;
      s += leaf(x + 80, y + 270, 46, -40, '#8F9B6E') + leaf(x + 150, y + 262, 40, 20, '#6F7A4E') + leaf(x + 205, y + 200, 44, -60, '#8F9B6E') + leaf(x + 238, y + 140, 36, 10, '#6F7A4E');
      s += flower(x + 120, y + 240, 20, '#C0643F', '#E9B872') + flower(x + 210, y + 175, 24, '#B5532F', '#F0C987') + flower(x + 268, y + 96, 16, '#C9774F', '#E9B872') + flower(x + 52, y + 318, 14, '#C9774F', '#E9B872');
      for (let i = 0; i < 9; i++) s += `<circle cx="${x + 60 + i * 26}" cy="${y + 360}" r="3.5" fill="#B5532F" opacity=".8"/>`;
      return s; })(),
  },
  'jute-carryall': { color: '#C8A15F', side: '#AE8746', inner: '#93702F', texture: 'jute', handle: '#C99A55', handleDark: '#A57A3A', handleW: 20, round: true, bamboo: true, trim: 34, trimColor: '#7A5A2E', stitch: '#3b2a12' },
  'executive-tote': {
    color: '#45484A', side: '#363839', inner: '#1F2021', texture: 'canvas', handle: '#1C1C1C', handleDark: '#111', handleW: 18, trim: 30, trimColor: '#1F1F1F', stitch: '#fff', rivet: '#9a9a9a',
    extra: `<path d="M268 396 L540 396 L552 372 L280 372 Z" fill="#2B2D2E"/><path d="M290 384 H530" stroke="#8b8b8b" stroke-width="2"/><rect x="345" y="560" width="110" height="64" rx="6" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/><rect x="345" y="562" width="110" height="64" rx="6" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="2"/>`,
  },
};

const MAIN='translate(-120 -150) scale(1.3)'; const ALT='translate(-200 -210) scale(1.5)';
const bags = (name, bg1, bg2, transform = MAIN) => {
  const o = BAGS[name];
  return svg(800, 1000, defsCommon(bg1, bg2), stage(800, 1000) + `<g transform="${transform}">${tote(o)}</g>`);
};

function shopper(bg1, bg2) {
  return svgScale(shopperRaw(bg1,bg2)); }
function shopperRaw(bg1, bg2) {
  const body = `M280 330 C 270 520, 262 700, 290 820 L 520 820 C 548 700, 540 520, 530 330 Z`;
  return svg(800, 1000, defsCommon(bg1, bg2), stage(800, 1000) + `
  <ellipse cx="420" cy="830" rx="230" ry="20" fill="#3b2c1a" opacity=".25" filter="url(#blur)"/>
  <path d="M318 338 Q 330 150 405 118 M492 338 Q 480 150 405 118" fill="none" stroke="#5E6343" stroke-width="13" stroke-linecap="round"/>
  <ellipse cx="405" cy="120" rx="14" ry="10" fill="#555A3C"/>
  <path d="${body}" fill="#6E7350"/><path d="${body}" fill="url(#canvas)"/><path d="${body}" fill="url(#shadeBody)"/>
  <path d="M330 420 C 340 560, 330 680, 340 800" stroke="#000" stroke-opacity=".10" stroke-width="10" fill="none" filter="url(#soft)"/>
  <path d="M470 380 C 480 520, 490 640, 470 800" stroke="#fff" stroke-opacity=".08" stroke-width="12" fill="none" filter="url(#soft)"/>
  <path d="M290 346 H520" stroke="#000" stroke-opacity=".25" stroke-width="2" stroke-dasharray="7 6"/>
  <ellipse cx="625" cy="836" rx="92" ry="12" fill="#3b2c1a" opacity=".25" filter="url(#blur)"/>
  <rect x="548" y="730" width="150" height="104" rx="18" fill="#646947"/><rect x="548" y="730" width="150" height="104" rx="18" fill="url(#canvas)"/>
  <path d="M548 760 H698" stroke="#000" stroke-opacity=".18" stroke-width="3"/><path d="M560 744 H686" stroke="#000" stroke-opacity=".25" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M622 760 q -18 26 -6 46 M622 760 q 18 26 6 46" stroke="#E6DED1" stroke-width="4" fill="none" stroke-linecap="round"/>`);
}

function ecoPack(bg1, bg2) {
  return svgScale(svg(800, 1000, defsCommon(bg1, bg2), stage(800, 1000) + `
  <ellipse cx="400" cy="808" rx="300" ry="26" fill="#3b2c1a" opacity=".25" filter="url(#blur)"/>
  <!-- mailer envelope leaning -->
  <g transform="rotate(-8 300 520)">
    <rect x="150" y="300" width="300" height="400" rx="10" fill="#B98A5A"/><rect x="150" y="300" width="300" height="400" rx="10" fill="url(#canvas)"/>
    <path d="M150 310 L300 430 L450 310" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
    <rect x="190" y="560" width="140" height="70" rx="4" fill="#F3EEE6" opacity=".75"/><path d="M205 585 H310 M205 605 H280" stroke="#9C8464" stroke-width="4" stroke-linecap="round"/>
  </g>
  <!-- tissue stack -->
  <path d="M540 760 l 140 -40 l 0 -18 l -140 40 z" fill="#E9E1D3"/><path d="M540 742 l 140 -40 l 0 -14 l -140 40 z" fill="#F4EFE7"/><path d="M540 728 l 140 -40 l 0 -10 l -140 40 z" fill="#DCD2C1"/>
  <!-- kraft box isometric -->
  <g>
    <path d="M300 640 L470 700 L470 810 L300 750 Z" fill="#C49A6C"/>
    <path d="M470 700 L640 640 L640 750 L470 810 Z" fill="#A97E52"/>
    <path d="M300 640 L470 580 L640 640 L470 700 Z" fill="#D7B285"/>
    <path d="M300 640 L470 700 L640 640" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
    <path d="M300 640 L470 700 L470 810 L300 750 Z" fill="url(#canvas)"/>
    <!-- twine -->
    <path d="M385 610 L555 670 L555 780 M555 670 L385 730 L385 620" fill="none" stroke="#7A5A2E" stroke-width="4" opacity=".0"/>
    <path d="M385 610 L555 670" stroke="#6E5230" stroke-width="5"/><path d="M555 610 L385 670" stroke="#6E5230" stroke-width="5"/>
    <path d="M385 670 L385 780" stroke="#6E5230" stroke-width="5"/><path d="M555 670 L555 780" stroke="#5c4428" stroke-width="5"/>
    <path d="M470 640 c -40 -40 -70 -10 -40 6 M470 640 c 40 -40 70 -10 40 6 M470 640 l -22 40 M470 640 l 26 36" fill="none" stroke="#6E5230" stroke-width="5" stroke-linecap="round"/>
    <circle cx="470" cy="640" r="7" fill="#5c4428"/>
    <!-- leaf sticker -->
    <circle cx="360" cy="715" r="20" fill="#F3EEE6"/>${leaf(348, 718, 26, -30, '#5A5A40')}
  </g>
  <!-- small box -->
  <path d="M180 760 L250 785 L250 830 L180 805 Z" fill="#C49A6C"/><path d="M250 785 L320 760 L320 805 L250 830 Z" fill="#A97E52"/><path d="M180 760 L250 735 L320 760 L250 785 Z" fill="#D7B285"/>`));
}

function svgScale(x){ return x.replace(/(<\/defs>)([\s\S]*)(<\/svg>)$/, (m,a,b,c)=>{ const i=b.indexOf('</rect>') ; return a + b.replace(/^(<rect[^>]*\/><rect[^>]*\/>)/, '$1<g transform="translate(-60 -90) scale(1.15)">') + '</g>' + c; }); }
const write = (p, s) => { fs.writeFileSync(`${OUT}/${p}`, s); };

// Products: main + alt view
write('products/heritage-tote.svg', bags('heritage-tote', '#F6F1E9', '#E4DACA'));
write('products/heritage-tote-alt.svg', bags('heritage-tote', '#E8EBDD', '#CBD1B6', ALT));
write('products/desert-bloom.svg', bags('desert-bloom', '#F6F0E6', '#E2D6C2'));
write('products/desert-bloom-alt.svg', bags('desert-bloom', '#F3E3D6', '#DDBFA9', ALT));
write('products/jute-carryall.svg', bags('jute-carryall', '#F5F0E6', '#E2D8C6'));
write('products/jute-carryall-alt.svg', bags('jute-carryall', '#EDE9DC', '#CFC8B2', ALT));
write('products/executive-tote.svg', bags('executive-tote', '#F2EEE8', '#DAD3C8'));
write('products/executive-tote-alt.svg', bags('executive-tote', '#E6E4DF', '#C7C3BA', ALT));
write('products/minimalist-shopper.svg', shopper('#F6F1E9', '#E4DACA'));
write('products/eco-packaging.svg', ecoPack('#F6F1E9', '#E4DACA'));
write('products/eco-packaging-alt.svg', ecoPack('#EAEDE0', '#CCD2B8'));

// Scenes
const lineup = (w, h, bg1, bg2) => svg(w, h, defsCommon(bg1, bg2), stage(w, h) +
  `<g transform="translate(${w / 2 - 830} ${h - 1020}) scale(1)">
     <g transform="translate(0 40) scale(.92)">${tote(BAGS['jute-carryall'])}</g>
     <g transform="translate(380 0)">${tote(BAGS['heritage-tote'])}</g>
     <g transform="translate(760 40) scale(.92)">${tote({ ...BAGS['desert-bloom'] })}</g>
     <g transform="translate(1120 60) scale(.88)">${tote(BAGS['executive-tote'])}</g>
   </g>`);
write('scenes/collection-wide.svg', lineup(1920, 1000, '#EFE7DA', '#D8CCB8'));
write('scenes/collection.svg', lineup(1600, 1000, '#F1EBE1', '#DDD3C3'));

// Material swatches (square)
const swatch = (fill, tex, deco = '') => svg(600, 600, defsCommon('#F6F1E9', '#E4DACA'), `<rect width="600" height="600" fill="${fill}"/><rect width="600" height="600" fill="url(#${tex})"/>${deco}<rect width="600" height="600" fill="url(#shadeBody)"/>`);
let fibres = ''; for (let i = 0; i < 26; i++) { const y = 60 + i * 19; fibres += `<path d="M-20 ${y} C 150 ${y - 30 + (i % 5) * 9}, 420 ${y + 34 - (i % 4) * 11}, 640 ${y - 8}" stroke="${i % 3 ? '#B48A47' : '#E0C48C'}" stroke-width="${5 + (i % 4)}" fill="none" stroke-linecap="round" opacity=".9"/>`; }
write('scenes/material-canvas.svg', swatch('#EEE6D6', 'canvas', `<rect x="380" y="90" width="120" height="70" rx="6" fill="#9C6236"/><circle cx="398" cy="125" r="6" fill="#c9a86a"/><path d="M372 125 H330" stroke="#9C6236" stroke-width="6"/><path d="M0 420 C 160 380, 380 470, 600 400 L600 600 L0 600Z" fill="#E2D8C4"/><path d="M0 418 C 160 378, 380 468, 600 398" stroke="#000" stroke-opacity=".25" stroke-width="2" stroke-dasharray="8 7" fill="none"/>`));
write('scenes/material-jute.svg', swatch('#C8A15F', 'jute'));
write('scenes/material-fibre.svg', svg(600, 600, defsCommon('#F6F1E9', '#E4DACA'), `<rect width="600" height="600" fill="#EFE5D2"/>${fibres}<rect x="0" y="250" width="600" height="80" fill="#7A5A2E" opacity=".0"/><path d="M270 0 v600 M330 0 v600" stroke="#6E5230" stroke-width="10" opacity=".35"/>`));
write('scenes/material-ink.svg', svg(600, 600, defsCommon('#F6F1E9', '#E4DACA'), `<rect width="600" height="600" fill="#F3EEE6"/><rect width="600" height="600" fill="url(#canvas)"/>
  <circle cx="210" cy="230" r="120" fill="#5A5A40" opacity=".85"/><circle cx="380" cy="300" r="110" fill="#C0643F" opacity=".75"/><circle cx="260" cy="400" r="95" fill="#E9B872" opacity=".8"/>
  ${leaf(120, 520, 90, -20, '#8F9B6E')}${leaf(430, 110, 80, 160, '#8F9B6E')}`));

// Botanical hero (square)
let bot = ''; const lv = [[300, 620, 260, -70, '#5A5A40'], [300, 620, 240, -110, '#6F7A4E'], [300, 620, 220, -40, '#8F9B6E'], [300, 620, 230, -140, '#8F9B6E'], [300, 620, 180, -20, '#B1B994'], [300, 620, 190, -160, '#B1B994']];
lv.forEach(([x, y, l, a, c]) => bot += leaf(x, y, l, a, c) + `<path d="M${x} ${y} l ${l * Math.cos(a * Math.PI / 180) * .95} ${l * Math.sin(a * Math.PI / 180) * .95}" stroke="#F3EEE6" stroke-opacity=".35" stroke-width="2"/>`);
write('scenes/botanical.svg', svg(800, 800, defsCommon('#F3EDE2', '#DCD3C0'), `<rect width="800" height="800" fill="url(#bg)"/><circle cx="560" cy="250" r="140" fill="#E9B872" opacity=".55"/>
  <g transform="translate(100 60)">${bot}<path d="M300 620 v 160" stroke="#5A5A40" stroke-width="8"/></g>
  <path d="M0 700 C 200 660, 600 740, 800 690 L800 800 L0 800Z" fill="#C8A15F" opacity=".55"/><path d="M0 700 C 200 660, 600 740, 800 690 L800 800 L0 800Z" fill="url(#jute)"/>`));

// Blog covers 16:10
const cover = (w, h, inner, bg1, bg2) => svg(w, h, defsCommon(bg1, bg2), `<rect width="${w}" height="${h}" fill="url(#bg)"/>${inner}`);
write('scenes/journal-ethical.svg', cover(1280, 800, `<g transform="translate(-170 -100) scale(.9)">${lineup(1600, 1000, '#EFE7DA', '#D8CCB8').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`, '#EFE7DA', '#D8CCB8'));
write('scenes/journal-jute.svg', cover(1280, 800, `<rect width="1280" height="800" fill="#EFE5D2"/>${fibres.replace(/640/g, '1300')}<g transform="translate(700 120) scale(.75)">${tote(BAGS['jute-carryall'])}</g>`, '#EFE5D2', '#E0D3B9'));
const sketch = `<g fill="none" stroke="#9C8464" stroke-width="2" opacity=".6"><path d="M120 120 H1160 V680 H120 Z" stroke-dasharray="4 8"/><path d="M180 640 H520 M180 640 v-20 M520 640 v-20"/><text x="300" y="670" font-family="Georgia, serif" font-size="22" fill="#9C8464" stroke="none">15 in</text><circle cx="980" cy="260" r="90"/><path d="M890 260 H1070 M980 170 V350"/></g>`;
write('scenes/journal-design.svg', cover(1280, 800, `<rect width="1280" height="800" fill="#F1ECE3"/>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#C9BEA9" stroke-opacity=".45"/></pattern><rect width="1280" height="800" fill="url(#grid)"/>${sketch}<g transform="translate(110 -60) scale(.88)">${tote(BAGS['heritage-tote'])}</g>`, '#F1ECE3', '#E2D8C6'));

console.log(fs.readdirSync(OUT + '/products').join(' '), '|', fs.readdirSync(OUT + '/scenes').join(' '));
