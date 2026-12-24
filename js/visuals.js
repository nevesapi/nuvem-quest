'use strict';
/* Visualizações isométricas 2.5D originais e colmeia interativa dos 13 módulos.
   100% vetorial (SVG/CSS/HTML), sem imagens externas nem assets de terceiros. */
(() => {
const { h } = NQ;
let UID = 0;
const uid = (p = 'iv') => p + (++UID);

const PAL = {
  lime: '#4ade80',
  cyan: '#22d3ee',
  eblue: '#2563eb',
  orange: '#ff9900',
  purple: '#8c4fff',
  teal: '#00a88f',
  red: '#fb7185',
  muted: '#94a3b8',
  panel: '#111a28',
  card: '#141a24',
  deep: '#0d1520'
};

/* ---------- ícones vetoriais minimalistas originais (traço fino, 24x24) ---------- */
const HIC = {
  m1:  '<path d="M7 17.5a3.5 3.5 0 010-7 4.8 4.8 0 019.2-.8A3.8 3.8 0 0116.5 17.5z"/>',
  m2:  '<rect x="7" y="7" width="10" height="10" rx="1.8"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>',
  m3:  '<path d="M12 4c3 2.5 4.2 6.2 4.2 9.5L12 17l-4.2-3.5C7.8 10.2 9 6.5 12 4z"/><path d="M9.5 15.5L8 19l4-1.5L16 19l-1.5-3.5"/><circle cx="12" cy="10.2" r="1.4"/>',
  m4:  '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.8 3 2.8 13 0 16M12 4c-2.8 3-2.8 13 0 16"/>',
  m5:  '<path d="M12 3.5l7 3v5.5c0 4.2-3 7-7 8.5-4-1.5-7-4.3-7-8.5V6.5z"/><circle cx="12" cy="11.5" r="2.2"/><path d="M12 13.7V16.5"/>',
  m6:  '<path d="M4.5 8l7.5-4 7.5 4v8l-7.5 4-7.5-4z"/><path d="M4.5 8L12 12l7.5-4M12 12v8"/>',
  m7:  '<ellipse cx="12" cy="6.5" rx="6.8" ry="2.6"/><path d="M5.2 6.5v11c0 1.4 3 2.6 6.8 2.6s6.8-1.2 6.8-2.6v-11M5.2 12c0 1.4 3 2.6 6.8 2.6s6.8-1.2 6.8-2.6"/>',
  m8:  '<circle cx="12" cy="12" r="3.4"/><path d="M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M18 6l-1.8 1.8M7.8 16.2L6 18"/>',
  m9:  '<rect x="6" y="10.5" width="12" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/><circle cx="12" cy="15" r="1.2"/>',
  m10: '<path d="M3.5 12h3.5l2.2-5 3.6 10 2.2-5h5.5"/>',
  m11: '<path d="M6.5 4.5h11v15l-2.2-1.4-2.2 1.4-1.1-.7-1.1.7-2.2-1.4-2.2 1.4z"/><path d="M9.5 9.5h5M9.5 13h3.5"/>',
  m12: '<path d="M7 17.5a3.5 3.5 0 010-7 4.8 4.8 0 019.2-.8A3.8 3.8 0 0116.5 17.5z"/><path d="M12 15.5V9.8M9.4 12.2L12 9.6l2.6 2.6"/>',
  m13: '<polygon points="12,4 16,6.3 16,10.9 12,13.2 8,10.9 8,6.3"/><polygon points="8,10.9 12,13.2 12,17.8 8,20.1 4,17.8 4,13.2"/><polygon points="16,10.9 20,13.2 20,17.8 16,20.1 12,17.8 12,13.2"/>'
};

const MOD_META = {
  m1:  { s: 'Nuvem',      c: PAL.teal },
  m2:  { s: 'EC2',        c: PAL.orange },
  m3:  { s: 'Serverless', c: PAL.orange },
  m4:  { s: 'Global',     c: PAL.cyan },
  m5:  { s: 'VPC & Rede', c: PAL.purple },
  m6:  { s: 'Storage',    c: PAL.teal },
  m7:  { s: 'Bancos',     c: PAL.purple },
  m8:  { s: 'IA & Dados', c: PAL.eblue },
  m9:  { s: 'Segurança',  c: PAL.lime },
  m10: { s: 'Monitorar',  c: PAL.cyan },
  m11: { s: 'Custos',     c: PAL.lime },
  m12: { s: 'Migração',   c: PAL.teal },
  m13: { s: 'Soluções',   c: PAL.cyan }
};

/* ---------- helpers SVG isométricos 2.5D ---------- */
const P = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
const pts = arr => arr.map(p => P(p[0], p[1])).join(' ');
const escA = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escT = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Projeção isométrica real 2:1 em torno de (ox, oy) */
function makeProj(ox, oy, sx = 1, sy = 0.45) {
  return (x, y, z = 0) => [ox + (x - y) * sx, oy + (x + y) * sy - z];
}

function isoGridStr(proj, x, y, w, d, step = 22, z = 0) {
  let out = '';
  for (let gx = x + step; gx < x + w - 1; gx += step) {
    const a = proj(gx, y, z), b = proj(gx, y + d, z);
    out += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  }
  for (let gy = y + step; gy < y + d - 1; gy += step) {
    const a = proj(x, gy, z), b = proj(x + w, gy, z);
    out += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  }
  return out;
}

function isoPlate(proj, x, y, w, d, th, opts = {}) {
  const c = opts.color || PAL.cyan;
  const z = opts.z || 0;
  const fill = opts.fill || PAL.panel;
  const topOp = opts.topOp != null ? opts.topOp : 0.9;
  const dash = opts.dash ? `stroke-dasharray="${opts.dash}"` : '';
  const p0 = proj(x, y, z), p1 = proj(x + w, y, z), p2 = proj(x + w, y + d, z), p3 = proj(x, y + d, z);
  const b1 = proj(x + w, y, z - th), b2 = proj(x + w, y + d, z - th), b3 = proj(x, y + d, z - th);
  const grid = opts.grid ? `<g class="iv-grid" stroke="${c}" stroke-opacity="${opts.gridOp || 0.14}" stroke-width="0.7">${isoGridStr(proj, x, y, w, d, opts.step || 24, z)}</g>` : '';
  const glow = opts.glow ? `<polygon points="${pts([proj(x, y, z - th - 4), proj(x + w, y, z - th - 4), proj(x + w, y + d, z - th - 4), proj(x, y + d, z - th - 4)])}" fill="${c}" fill-opacity="0.14" filter="url(#${opts.glow})"/>` : '';
  return `${glow}<g class="iv-plate">
    <polygon points="${pts([p3, p2, b2, b3])}" fill="${c}" fill-opacity="0.18" stroke="${c}" stroke-opacity="0.45" stroke-width="0.85" stroke-linejoin="round"/>
    <polygon points="${pts([p2, p1, b1, b2])}" fill="${c}" fill-opacity="0.30" stroke="${c}" stroke-opacity="0.52" stroke-width="0.85" stroke-linejoin="round"/>
    <polygon class="iv-top" points="${pts([p0, p1, p2, p3])}" fill="${fill}" fill-opacity="${topOp}" stroke="${opts.stroke || c}" stroke-width="${opts.sw || 1.4}" stroke-linejoin="round" ${dash}/>
    ${grid}
  </g>`;
}

/* Plataforma retangular inclinada em falsa perspectiva 2.5D (ótima para emoldurar fluxogramas largos) */
function perspFrame(x, y, w, hgt, c, label, opts = {}) {
  const th = opts.th || 8;
  const dash = opts.dash ? `stroke-dasharray="${opts.dash}"` : '';
  const fill = opts.fill || '#0f1826';
  const op = opts.op != null ? opts.op : 0.72;
  const skew = opts.skew || 0;
  let grid = '';
  if (opts.grid) {
    const st = opts.step || 28;
    for (let gx = x + st; gx < x + w; gx += st) grid += `<line x1="${gx}" y1="${y}" x2="${gx}" y2="${y + hgt}"/>`;
    for (let gy = y + st; gy < y + hgt; gy += st) grid += `<line x1="${x}" y1="${gy}" x2="${x + w}" y2="${gy}"/>`;
    grid = `<g stroke="${c}" stroke-opacity="0.09" stroke-width="0.7">${grid}</g>`;
  }
  const glow = opts.glow ? `<rect x="${x}" y="${y + th}" width="${w}" height="${hgt}" rx="16" fill="${c}" fill-opacity="0.12" filter="url(#${opts.glow})"/>` : '';
  const lbl = label ? `<text x="${x + 14}" y="${y + 18}" class="iv-gl-t" style="fill:${opts.lblColor || c}">${escT(label)}</text>` : '';
  return `${glow}<g class="iv-frame" transform="skewX(${skew})">
    <rect x="${x + 5}" y="${y + th}" width="${w}" height="${hgt}" rx="14" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-opacity="0.35" stroke-width="0.9"/>
    <rect class="iv-top" x="${x}" y="${y}" width="${w}" height="${hgt}" rx="14" fill="${fill}" fill-opacity="${op}" stroke="${c}" stroke-width="${opts.sw || 1.35}" ${dash}/>
    ${grid}${lbl}
  </g>`;
}

function isoBlock(proj, x, y, w, d, hgt, c, z = 0, op = 0.25) {
  const t0 = proj(x, y, z + hgt), t1 = proj(x + w, y, z + hgt), t2 = proj(x + w, y + d, z + hgt), t3 = proj(x, y + d, z + hgt);
  const b1 = proj(x + w, y, z), b2 = proj(x + w, y + d, z), b3 = proj(x, y + d, z);
  return `<g stroke="${c}" stroke-width="1.15" stroke-linejoin="round">
    <polygon points="${pts([t3, t2, b2, b3])}" fill="${c}" fill-opacity="${(op * 0.65).toFixed(2)}"/>
    <polygon points="${pts([t2, t1, b1, b2])}" fill="${c}" fill-opacity="${(op * 1.15).toFixed(2)}"/>
    <polygon points="${pts([t0, t1, t2, t3])}" fill="${c}" fill-opacity="${(op * 1.75).toFixed(2)}"/>
  </g>`;
}

function hexPts(cx, cy, r, flat = false) {
  const arr = [];
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 180) * (flat ? 60 * i : 60 * i - 30);
    arr.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
  }
  return arr;
}

function pulse(d, color = PAL.lime, dur = 2.6, begin = 0, r = 3.0) {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-opacity="0.6" stroke-width="1.45" stroke-dasharray="4 5" class="iv-dash"/>`
       + `<circle r="${r}" fill="${color}" stroke="#ffffff" stroke-width="0.9" class="iv-pulse"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${d}"/></circle>`;
}

function nodeCard(x, y, w, hgt, title, sub, color, iconKey, tip) {
  const cx = x + w / 2;
  const hasIc = !!(iconKey && HIC[iconKey]);
  const icon = hasIc
    ? `<g transform="translate(${(cx - 10).toFixed(1)},${(y + 9).toFixed(1)}) scale(0.84)" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${HIC[iconKey]}</g>`
    : '';
  const ty = hasIc ? y + 44 : (sub ? y + hgt / 2 - 2 : y + hgt / 2 + 4);
  const sy = ty + 14;
  return `<g class="iv-node" data-tip="${escA(tip || title + (sub ? ': ' + sub : ''))}" tabindex="0" role="button" aria-label="${escA(title)}">
    <g class="iv-depth" fill="${color}" stroke="${color}" stroke-opacity="0.4" stroke-width="0.8">
      <rect x="${x + 6}" y="${y + 8}" width="${w}" height="${hgt}" rx="11" fill-opacity="0.34"/>
      <rect x="${x + 4}" y="${y + 5.5}" width="${w}" height="${hgt}" rx="11" fill-opacity="0.24"/>
      <rect x="${x + 2}" y="${y + 3}" width="${w}" height="${hgt}" rx="11" fill-opacity="0.16"/>
    </g>
    <rect class="iv-box" x="${x}" y="${y}" width="${w}" height="${hgt}" rx="11" fill="${PAL.card}" stroke="${color}" stroke-width="1.45"/>
    ${icon}
    <text x="${cx}" y="${ty}" text-anchor="middle" class="iv-t">${escT(title)}</text>
    ${sub ? `<text x="${cx}" y="${sy}" text-anchor="middle" class="iv-s">${escT(sub)}</text>` : ''}
  </g>`;
}

function baseDefs(gid, glowId, patId) {
  const pat = patId
    ? `<pattern id="${patId}" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M 26 0 L 0 0 0 26" fill="none" stroke="rgba(34,211,238,0.08)" stroke-width="0.7"/></pattern>`
    : '';
  return `<defs>
    <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${PAL.lime}"/>
      <stop offset="52%" stop-color="${PAL.cyan}"/>
      <stop offset="100%" stop-color="${PAL.eblue}"/>
    </linearGradient>
    <filter id="${glowId}" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="7" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    ${pat}
  </defs>`;
}

function cleanCap(cap) {
  if (!cap) return '';
  return cap
    .replace(/^Figura do curso:\s*/i, '')
    .replace(/^O diagrama do curso:\s*/i, '')
    .replace(/^./, ch => ch.toUpperCase());
}

const TRUE_ISO = new Set(['beneficios-recursos.png', 'componentes-ami.png', 'maneiras-ami.png', 'desafios-de-infra.png', 'seguranca-nuvem.png']);

function wrapVisual(svgMarkup, cap, src, defaultTip) {
  const hintText = defaultTip || 'Passe o mouse ou clique em um bloco para ver detalhes.';
  const tipSpan = h('span', { class: 'iv-tip-t' }, hintText);
  const tipEl = h('div', { class: 'iv-tip', 'aria-live': 'polite' }, h('span', { class: 'iv-dot' }), tipSpan);
  const stage = h('div', { class: 'iv-stage' });
  stage.innerHTML = svgMarkup;

  const setTip = txt => { tipSpan.textContent = txt || hintText; };
  stage.querySelectorAll('[data-tip]').forEach(el => {
    const t = el.getAttribute('data-tip');
    el.addEventListener('mouseenter', () => setTip(t));
    el.addEventListener('focus', () => setTip(t));
    el.addEventListener('click', () => setTip(t));
    el.addEventListener('mouseleave', () => setTip(hintText));
    el.addEventListener('blur', () => setTip(hintText));
    if (el.getAttribute('role') === 'button') {
      if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', t);
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTip(t); } });
    }
  });
  const rootSvg = stage.querySelector('svg');
  if (rootSvg && !rootSvg.hasAttribute('role')) { rootSvg.setAttribute('role', 'group'); rootSvg.setAttribute('aria-label', 'Diagrama interativo: ' + (cleanCap(cap) || 'arquitetura na nuvem') + '. Use Tab para percorrer os blocos.'); }

  const c = cleanCap(cap);
  const canTilt = false;
  const card = h('div', { class: 'iv-card' + (canTilt ? ' iv-tilt' : '') });
  const tog = canTilt ? h('button', { type: 'button', class: 'iv-tog', title: 'Alternar vista em perspectiva 2.5D / 2D' }, '2.5D') : null;
  if (tog) { tog.setAttribute('aria-pressed', 'true'); tog.onclick = () => { const on = card.classList.toggle('iv-tilt'); tog.textContent = on ? '2.5D' : '2D'; tog.setAttribute('aria-pressed', String(on)); }; }
  card.append(
    h('div', { class: 'iv-badge-row' },
      h('span', { class: 'iv-pill' }, TRUE_ISO.has(src) ? 'ISOMÉTRICO 3D' : 'DIAGRAMA 3D'),
      c ? h('span', { class: 'iv-cap-inline' }, c) : null,
      tog
    ),
    stage,
    tipEl
  );
  return h('figure', { class: 'iv-fig' }, card);
}

/* =====================================================================
   1. COLMEIA INTERATIVA DOS 13 MÓDULOS (substitui 1-nuvem / 2-computacao / 3-servicos-computacionais)
   ===================================================================== */
NQ.honeycomb = (activeId = null) => {
  const mods = NQ.MODS.slice().sort((a, b) => a.n - b.n);
  const byNum = {};
  mods.forEach(m => { byNum[m.n] = m; });

  const R = 44, gap = 7;
  const W = R * Math.sqrt(3);
  const dx = W + gap;
  const dy = 1.5 * R + gap * 0.866;
  const x0 = 54, y0 = 64;
  const gid = uid('hxG'), glowId = uid('hxGl');

  let tiles = [];
  const place = (num, cx, cy) => {
    const m = byNum[num];
    if (!m) return;
    const meta = MOD_META[m.id] || { s: m.title, c: PAL.cyan };
    const p = NQ.modProgress(m);
    const isAct = activeId === m.id;
    const c = meta.c;
    const topPts = pts(hexPts(cx, cy, R, false));
    const backPts = pts(hexPts(cx, cy + 8, R, false));
    const innerPts = pts(hexPts(cx, cy, R - 5, false));
    const tip = `Módulo ${String(m.n).padStart(2, '0')} · ${m.title} — ${p.done}/${p.total} lições` + (p.quiz != null ? ` · quiz ${p.quiz}%` : ' · clique para abrir');
    const fillHex = isAct ? c : (p.complete ? PAL.lime : PAL.card);
    const fillOp = isAct ? 0.22 : (p.complete ? 0.14 : 0.96);
    const strokeCol = p.complete && !isAct ? PAL.lime : c;
    const sw = isAct ? 2.5 : 1.4;
    const numTxt = String(m.n).padStart(2, '0');
    const badgeDone = p.complete
      ? `<g transform="translate(${(cx + 21).toFixed(1)},${(cy - 22).toFixed(1)})"><circle r="7.5" fill="${PAL.lime}" stroke="${PAL.deep}" stroke-width="1.4"/><path d="M-3 0.2l2 2 4-4.2" fill="none" stroke="#06131c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`
      : '';
    tiles.push(`<a href="#${m.id}" class="hx-tile${isAct ? ' active' : ''}${p.complete ? ' done' : ''}" data-tip="${escA(tip)}" aria-label="${escA('Abrir Módulo ' + m.n + ': ' + m.title)}" style="--hx-c:${c}">
      <g class="hx-inner">
        <polygon class="hx-depth" points="${backPts}" fill="${c}" fill-opacity="${isAct ? 0.44 : 0.19}" stroke="${c}" stroke-opacity="${isAct ? 0.85 : 0.36}" stroke-width="0.9" stroke-linejoin="round"/>
        ${isAct ? `<polygon points="${topPts}" fill="${c}" fill-opacity="0.18" filter="url(#${glowId})"/>` : ''}
        <polygon class="hx-face" points="${topPts}" fill="${fillHex}" fill-opacity="${fillOp}" stroke="${strokeCol}" stroke-width="${sw}" stroke-linejoin="round"/>
        <polygon points="${innerPts}" fill="none" stroke="${c}" stroke-opacity="${isAct ? 0.48 : 0.18}" stroke-width="0.8"/>
        <text x="${cx.toFixed(1)}" y="${(cy - 21).toFixed(1)}" text-anchor="middle" class="hx-num">M${numTxt}</text>
        <g transform="translate(${(cx - 11.5).toFixed(1)},${(cy - 16).toFixed(1)}) scale(0.96)" fill="none" stroke="${isAct ? '#ffffff' : c}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="hx-ic">${HIC[m.id] || HIC.m1}</g>
        <text x="${cx.toFixed(1)}" y="${(cy + 19.5).toFixed(1)}" text-anchor="middle" class="hx-lbl">${escT(meta.s)}</text>
        ${badgeDone}
      </g>
    </a>`);
  };

  /* layout em favo: linhas alternam cols e cols-1 hexágonos, então a colmeia se adapta à largura */
  const layout = cols => {
    tiles = [];
    let num = 1, r = 0;
    while (num <= 13) {
      const n = Math.min(r % 2 === 0 ? cols : cols - 1, 14 - num);
      for (let k = 0; k < n; k++) place(num++, x0 + (r % 2 ? dx / 2 : 0) + k * dx, y0 + r * dy);
      r++;
    }
    const vw = Math.round(x0 * 2 + (cols - 1) * dx), vh = Math.round(y0 + (r - 1) * dy + 72);
    return `<svg class="hx-svg" viewBox="0 0 ${vw} ${vh}" style="max-width:${Math.round(vw * 1.42)}px" role="navigation" aria-label="Mapa em colmeia dos 13 módulos">
    ${baseDefs(gid, glowId)}
    <g class="hx-grid">${tiles.join('')}</g>
  </svg>`;
  };
  const colsFor = w => (w >= 640 ? 7 : w >= 470 ? 5 : 4);

  const actMod = activeId ? NQ.mod(activeId) : null;
  const defMsg = actMod
    ? `Módulo ${String(actMod.n).padStart(2, '0')} ativo · ${actMod.title} — clique em outro hexágono para pular direto`
    : 'Colmeia interativa · passe o mouse ou clique em um hexágono para navegar entre os 13 módulos';

  const statusText = h('span', { class: 'hx-status-t' }, defMsg);
  const statusBar = h('div', { class: 'hx-status', 'aria-live': 'polite' }, h('span', { class: 'iv-dot' }), statusText);
  const svgWrap = h('div', { class: 'hx-scroll' });
  const bind = () => svgWrap.querySelectorAll('.hx-tile').forEach(el => {
    const t = el.getAttribute('data-tip');
    el.addEventListener('mouseenter', () => { statusText.textContent = t; });
    el.addEventListener('focus', () => { statusText.textContent = t; });
    el.addEventListener('mouseleave', () => { statusText.textContent = defMsg; });
    el.addEventListener('blur', () => { statusText.textContent = defMsg; });
  });
  let curCols = colsFor(innerWidth > 900 ? innerWidth - 400 : innerWidth - 60);
  const render = () => { svgWrap.innerHTML = layout(curCols); bind(); };
  render();
  if (window.ResizeObserver) {
    let to = 0;
    new ResizeObserver(() => {
      clearTimeout(to);
      to = setTimeout(() => { const w = svgWrap.clientWidth; if (!w) return; const c = colsFor(w); if (c !== curCols) { curCols = c; render(); } }, 120);
    }).observe(svgWrap);
  }

  return h('div', { class: 'card hx-card' },
    h('div', { class: 'hx-head' },
      h('span', { class: 'iv-pill' }, 'COLMEIA DE MÓDULOS'),
      h('span', { class: 'tag' }, '13 módulos · clique para navegar')
    ),
    svgWrap,
    statusBar
  );
};

/* =====================================================================
   2. DIAGRAMAS ISOMÉTRICOS 2.5D (substituem todas as 18 imagens das lições)
   ===================================================================== */
const BUILDERS = {
  /* m01 l2 — Benefícios de recursos sob demanda */
  'beneficios-recursos.png': () => {
    const g = uid('g'), gl = uid('gl');
    const pr = makeProj(360, 42, 1.15, 0.45);
    return `<svg class="iv-svg" viewBox="0 0 720 272">${baseDefs(g, gl)}
      ${isoPlate(pr, 0, 0, 210, 210, 10, { color: PAL.cyan, fill: '#0e1726', grid: true, step: 30, topOp: 0.72, glow: gl })}
      ${pulse('M322,130 L240,86', PAL.lime, 2.5, 0)}
      ${pulse('M398,130 L480,86', PAL.cyan, 2.5, 0.45)}
      ${pulse('M322,148 L240,196', PAL.orange, 2.5, 0.9)}
      ${pulse('M398,148 L480,196', PAL.purple, 2.5, 1.35)}
      ${isoBlock(pr, 76, 76, 58, 58, 26, PAL.teal, 2, 0.28)}
      <text x="360" y="106" text-anchor="middle" class="iv-t" style="font-size:12px">Nuvem</text>
      <text x="360" y="120" text-anchor="middle" class="iv-s">Sob demanda</text>
      ${nodeCard(26, 48, 214, 70, 'Provisione em minutos', 'EC2 sem esperar hardware', PAL.lime, 'm3', 'Sem compra antecipada nem semanas esperando entrega física.')}
      ${nodeCard(480, 48, 214, 70, 'Escala sob demanda', 'Aumente ou reduza', PAL.cyan, 'm10', 'Elasticidade vertical e horizontal acompanhando a carga real.')}
      ${nodeCard(26, 162, 214, 70, 'Pague só executando', 'Cobrança por segundo/hora', PAL.orange, 'm11', 'Desligou a instância? A cobrança de computação cessa.')}
      ${nodeCard(480, 162, 214, 70, 'Pare ao concluir', 'Encerre workloads', PAL.purple, 'm9', 'Testes e lotes podem ser desligados assim que terminam.')}
    </svg>`;
  },

  /* m02 l1 — 3 etapas do EC2 */
  'etapas.png': () => {
    const g = uid('g'), gl = uid('gl'), pat = uid('p');
    return `<svg class="iv-svg" viewBox="0 0 720 198">${baseDefs(g, gl, pat)}
      ${perspFrame(20, 22, 680, 152, PAL.eblue, 'CICLO DE USO · AMAZON EC2', { grid: true, fill: '#0e1624', op: 0.65, th: 8 })}
      ${pulse('M222,108 L266,108', PAL.lime, 2.0, 0)}
      ${pulse('M454,108 L498,108', PAL.cyan, 2.0, 0.6)}
      ${nodeCard(42, 66, 180, 84, '01 · Iniciar', 'AMI + tipo + rede', PAL.eblue, 'm3', 'Escolha a imagem (AMI), família de instância, VPC e volume EBS.')}
      ${nodeCard(266, 66, 188, 84, '02 · Conectar', 'SSH / RDP / Console', PAL.lime, 'm5', 'Acesse a instância pela rede segura usando chave ou Session Manager.')}
      ${nodeCard(498, 66, 180, 84, '03 · Usar', 'Rode a aplicação', PAL.teal, 'm2', 'Instale dependências, sirva tráfego e monitore o custo.')}
    </svg>`;
  },

  /* m02 l2 — 5 famílias de instâncias EC2 */
  'tipos-de-instacias.png': () => {
    const g = uid('g'), gl = uid('gl');
    const items = [
      { x: 24,  t: 'Uso geral',     s: 'CPU = RAM',  c: PAL.cyan,   k: 'm13', h: 20, tip: 'Equilíbrio entre CPU, memória e rede. Ideal para sites e apps com demanda incerta.' },
      { x: 162, t: 'Computação',    s: 'Alta CPU',   c: PAL.orange, k: 'm2',  h: 40, tip: 'Família C: jogos, HPC, modelagem científica e processamento intenso.' },
      { x: 300, t: 'Memória',       s: 'Muita RAM',  c: PAL.purple, k: 'm8',  h: 32, tip: 'Família R/X: bancos em memória, analytics pesado e big data.' },
      { x: 438, t: 'Acelerada',     s: 'GPU / ML',   c: PAL.lime,   k: 'm3',  h: 46, tip: 'Família G/P: renderização gráfica, vídeo e treino de IA/ML.' },
      { x: 576, t: 'Armazenamento', s: 'I/O rápido', c: PAL.teal,   k: 'm7',  h: 26, tip: 'Família I: disco local NVMe para bancos massivos e data warehouse.' }
    ];
    return `<svg class="iv-svg" viewBox="0 0 720 220">${baseDefs(g, gl)}
      ${perspFrame(12, 18, 696, 182, PAL.eblue, 'FAMÍLIAS DE INSTÂNCIA EC2', { grid: true, fill: '#0d1522', op: 0.58, th: 8 })}
      ${pulse('M82,118 L636,118', PAL.lime, 3.6, 0, 2.8)}
      ${items.map((it, i) => `
        <g transform="translate(0,${i % 2 === 0 ? -10 : 10})">
          <rect x="${it.x + 28}" y="${168 - it.h}" width="64" height="${it.h}" rx="5" fill="${it.c}" fill-opacity="0.14" stroke="${it.c}" stroke-opacity="0.35" stroke-width="0.8"/>
          ${nodeCard(it.x, 70, 120, 82, it.t, it.s, it.c, it.k, it.tip)}
        </g>
      `).join('')}
    </svg>`;
  },

  /* m02 l3 — Componentes e molde AMI */
  'componentes-ami.png': () => {
    const g = uid('g'), gl = uid('gl');
    const pr = makeProj(148, 66, 0.90, 0.42);
    const pr2 = makeProj(512, 24, 0.86, 0.40);
    const pr3 = makeProj(512, 152, 0.86, 0.40);
    return `<svg class="iv-svg" viewBox="0 0 720 278">${baseDefs(g, gl)}
      ${isoPlate(pr, 0, 0, 116, 110, 12, { color: PAL.teal, fill: '#10202e', grid: true, step: 22, glow: gl })}
      ${isoBlock(pr, 22, 18, 32, 32, 18, PAL.teal, 2, 0.3)}
      ${isoBlock(pr, 62, 18, 32, 32, 18, PAL.cyan, 2, 0.3)}
      ${isoBlock(pr, 22, 60, 72, 28, 14, PAL.lime, 2, 0.26)}
      ${nodeCard(50, 182, 196, 52, 'AMI (Molde Inicial)', 'SO + software + config', PAL.teal, null, 'Modelo imutável contendo sistema operacional, pacotes e configurações.')}
      ${pulse('M244,126 C318,108 378,80 448,58', PAL.lime, 2.3, 0)}
      ${pulse('M244,138 C318,158 378,178 448,194', PAL.cyan, 2.3, 0.7)}
      <text x="342" y="138" text-anchor="middle" class="iv-s" style="fill:${PAL.lime}">iniciar instâncias</text>
      ${isoPlate(pr2, 0, 0, 96, 72, 8, { color: PAL.orange, fill: '#131b29', grid: true, step: 20 })}
      ${isoBlock(pr2, 12, 14, 20, 20, 16, PAL.orange, 1, 0.32)}
      ${isoBlock(pr2, 38, 22, 20, 20, 16, PAL.orange, 1, 0.32)}
      ${isoBlock(pr2, 64, 30, 20, 20, 16, PAL.orange, 1, 0.32)}
      ${nodeCard(446, 102, 152, 38, 'Grupo EC2 · A', 'cópias idênticas', PAL.orange, null, 'Novas instâncias nascem com exatamente a mesma configuração da AMI.')}
      ${isoPlate(pr3, 0, 0, 96, 72, 8, { color: PAL.lime, fill: '#131b29', grid: true, step: 20 })}
      ${isoBlock(pr3, 12, 14, 20, 20, 16, PAL.lime, 1, 0.28)}
      ${isoBlock(pr3, 38, 22, 20, 20, 16, PAL.lime, 1, 0.28)}
      ${isoBlock(pr3, 64, 30, 20, 20, 16, PAL.lime, 1, 0.28)}
      ${nodeCard(446, 228, 152, 38, 'Grupo EC2 · B', 'mesmo molde', PAL.lime, null, 'Permite replicar o mesmo ambiente em outra AZ ou Região.')}
    </svg>`;
  },

  /* m02 l3 — 3 maneiras de obter uma AMI (hexágonos 2.5D) */
  'maneiras-ami.png': () => {
    const g = uid('g'), gl = uid('gl');
    const hexCard = (cx, cy, c, t, s, k, tip) => {
      const top = pts(hexPts(cx, cy, 56, true));
      const dep = pts(hexPts(cx, cy + 12, 56, true));
      return `<g class="iv-node" data-tip="${escA(tip)}" tabindex="0" role="button" aria-label="${escA(t)}">
        <polygon points="${dep}" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-opacity="0.45" stroke-width="1" stroke-linejoin="round"/>
        <polygon class="iv-box" points="${top}" fill="${PAL.card}" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>
        <g transform="translate(${cx - 12},${cy - 32})" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${HIC[k]}</g>
        <text x="${cx}" y="${cy + 10}" text-anchor="middle" class="iv-t">${escT(t)}</text>
        <text x="${cx}" y="${cy + 25}" text-anchor="middle" class="iv-s">${escT(s)}</text>
      </g>`;
    };
    return `<svg class="iv-svg" viewBox="0 0 720 226">${baseDefs(g, gl)}
      ${pulse('M360,26 L160,72', PAL.lime, 2.3, 0)}
      ${pulse('M360,26 L360,72', PAL.cyan, 2.3, 0.4)}
      ${pulse('M360,26 L560,72', PAL.purple, 2.3, 0.8)}
      <circle cx="360" cy="26" r="8" fill="${PAL.card}" stroke="url(#${g})" stroke-width="2"/>
      ${hexCard(160, 134, PAL.lime, 'Criar a sua', 'imagem própria', 'm2', 'Customize uma instância e salve como AMI privada para sua equipe.')}
      ${hexCard(360, 134, PAL.cyan, 'AMIs da AWS', 'prontas p/ uso', 'm1', 'Linux, Ubuntu ou Windows mantidos e atualizados pela AWS.')}
      ${hexCard(560, 134, PAL.purple, 'Marketplace', 'de terceiros', 'm11', 'Compre ou teste soluções prontas de fornecedores independentes.')}
    </svg>`;
  },

  /* m02 l3 — Repetibilidade com AMI */
  'repetibilidade-ami.png': () => {
    const g = uid('g'), gl = uid('gl');
    const steps = [
      { x: 24,  t: 'Mesma config',  s: 'molde único',    c: PAL.teal,  k: 'm6',  tip: 'Todas as instâncias partem do mesmo SO e pacotes.' },
      { x: 196, t: 'Automação',     s: 'deploy rápido',  c: PAL.lime,  k: 'm3',  tip: 'Provisione servidores sem etapas manuais sujeitas a erro.' },
      { x: 368, t: 'Consistência',  s: 'dev = produção', c: PAL.cyan,  k: 'm13', tip: 'O que funciona no teste se repete em produção.' },
      { x: 540, t: 'Auto Scaling',  s: 'com confiança',  c: PAL.eblue, k: 'm10', tip: 'Lance cópias extras automaticamente nos picos.' }
    ];
    return `<svg class="iv-svg" viewBox="0 0 720 190">${baseDefs(g, gl)}
      <path d="M18,86 L652,86 L652,66 L702,102 L652,138 L652,118 L18,118 Z" fill="url(#${g})" fill-opacity="0.16" stroke="url(#${g})" stroke-opacity="0.58" stroke-width="1.2"/>
      ${pulse('M32,102 L684,102', PAL.lime, 3.0, 0)}
      ${steps.map(s => nodeCard(s.x, 54, 152, 86, s.t, s.s, s.c, s.k, s.tip)).join('')}
    </svg>`;
  },

  /* m02 l5 — Desafios da infraestrutura tradicional */
  'desafios-de-infra.png': () => {
    const g = uid('g'), gl = uid('gl');
    const pr = makeProj(360, 14, 0.85, 0.42);
    return `<svg class="iv-svg" viewBox="0 0 720 242">${baseDefs(g, gl)}
      ${isoPlate(pr, 0, 0, 88, 88, 8, { color: PAL.muted, fill: '#141a24', grid: true, step: 22 })}
      ${isoBlock(pr, 16, 16, 26, 26, 30, PAL.muted, 1, 0.35)}
      ${isoBlock(pr, 48, 28, 26, 26, 20, PAL.orange, 1, 0.28)}
      <text x="360" y="100" text-anchor="middle" class="iv-s">Data center físico (on-premises)</text>
      ${pulse('M186,168 L206,168', PAL.orange, 2.1, 0)}
      ${pulse('M358,168 L378,168', PAL.orange, 2.1, 0.4)}
      ${pulse('M530,168 L550,168', PAL.red, 2.1, 0.8)}
      ${nodeCard(26, 124, 156, 86, '1. CapEx alto', 'gasto antecipado', PAL.orange, 'm11', 'Comprar hardware físico exige grande investimento inicial.')}
      ${nodeCard(198, 124, 156, 86, '2. Espera longa', 'entrega de racks', PAL.orange, 'm12', 'Pode levar semanas ou meses para os servidores chegarem.')}
      ${nodeCard(370, 124, 156, 86, '3. Instalação', 'espaço e energia', PAL.red, 'm6', 'Montagem física, refrigeração, cabeamento e espaço próprio.')}
      ${nodeCard(542, 124, 152, 86, '4. Operação', 'configuração manual', PAL.red, 'm10', 'Patches, rede e substituição de peças ficam com sua equipe.')}
    </svg>`;
  },

  /* m02 l5 — Alta demanda (Auto Scaling cresce para 4) */
  'alta-demanda.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 228">${baseDefs(g, gl)}
      ${perspFrame(386, 20, 314, 184, PAL.orange, 'AUTO SCALING · 4 INSTÂNCIAS', { grid: true, dash: '6 5', fill: '#121a28', op: 0.78, glow: gl })}
      ${pulse('M162,116 L216,116', PAL.lime, 1.8, 0)}
      ${pulse('M342,108 L406,82', PAL.orange, 1.9, 0.15)}
      ${pulse('M342,114 L556,82', PAL.orange, 2.1, 0.45)}
      ${pulse('M342,120 L406,154', PAL.cyan, 1.9, 0.75)}
      ${pulse('M342,126 L556,154', PAL.lime, 2.1, 1.05)}
      ${nodeCard(22, 76, 140, 80, 'Pico de usuários', 'tráfego alto', PAL.cyan, 'm1', 'Aumento repentino de acessos aciona o escalonamento horizontal.')}
      ${nodeCard(212, 76, 130, 80, 'ELB', 'distribui carga', PAL.purple, 'm5', 'O Elastic Load Balancer reparte o tráfego entre todas as instâncias saudáveis.')}
      ${nodeCard(406, 56, 128, 52, 'EC2 · 01', 'ativa', PAL.orange, null, 'Instância base em execução.')}
      ${nodeCard(554, 56, 128, 52, 'EC2 · 02', 'ativa', PAL.orange, null, 'Instância base em execução.')}
      ${nodeCard(406, 128, 128, 52, 'EC2 · 03', '+ nova', PAL.cyan, null, 'Instância adicionada automaticamente pela política de scaling.')}
      ${nodeCard(554, 128, 128, 52, 'EC2 · 04', '+ nova', PAL.lime, null, 'Segunda instância adicionada para absorver o pico.')}
    </svg>`;
  },

  /* m02 l5 — Baixa demanda (Auto Scaling encolhe para 2) */
  'baixa-demanda.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 228">${baseDefs(g, gl)}
      ${perspFrame(386, 20, 314, 184, PAL.teal, 'AUTO SCALING · 2 INSTÂNCIAS', { grid: true, dash: '6 5', fill: '#101926', op: 0.78 })}
      ${pulse('M162,116 L216,116', PAL.teal, 2.7, 0)}
      ${pulse('M342,110 L406,82', PAL.orange, 2.5, 0.3)}
      ${pulse('M342,122 L554,82', PAL.orange, 2.5, 0.9)}
      ${nodeCard(22, 76, 140, 80, 'Poucos usuários', 'tráfego baixo', PAL.muted, 'm1', 'Quando a demanda cai, o grupo reduz a capacidade automaticamente.')}
      ${nodeCard(212, 76, 130, 80, 'ELB', 'rota otimizada', PAL.purple, 'm5', 'O tráfego é dividido apenas entre as instâncias que permanecem ligadas.')}
      ${nodeCard(406, 56, 128, 52, 'EC2 · 01', 'ativa', PAL.orange, null, 'Mantida ativa conforme o mínimo configurado.')}
      ${nodeCard(554, 56, 128, 52, 'EC2 · 02', 'ativa', PAL.orange, null, 'Mantida ativa para redundância básica.')}
      <g class="iv-node" data-tip="Instância removida automaticamente — você para de pagar por capacidade ociosa." tabindex="0" role="button">
        <rect x="406" y="128" width="128" height="52" rx="11" fill="none" stroke="${PAL.muted}" stroke-dasharray="4 4" stroke-width="1.2"/>
        <text x="470" y="152" text-anchor="middle" class="iv-s">slot liberado</text>
        <text x="470" y="166" text-anchor="middle" class="iv-s" style="fill:${PAL.lime}">sem cobrança</text>
      </g>
      <g class="iv-node" data-tip="Instância removida automaticamente — você para de pagar por capacidade ociosa." tabindex="0" role="button">
        <rect x="554" y="128" width="128" height="52" rx="11" fill="none" stroke="${PAL.muted}" stroke-dasharray="4 4" stroke-width="1.2"/>
        <text x="618" y="152" text-anchor="middle" class="iv-s">slot liberado</text>
        <text x="618" y="166" text-anchor="middle" class="iv-s" style="fill:${PAL.lime}">sem cobrança</text>
      </g>
    </svg>`;
  },

  /* m02 l5 — Balanceamento de carga evita instância com falha */
  'balanceamento-de-carga.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 228">${baseDefs(g, gl)}
      ${perspFrame(386, 20, 314, 184, PAL.purple, 'HEALTH CHECK · ALTA DISPONIBILIDADE', { grid: true, dash: '6 5', fill: '#121a28', op: 0.78 })}
      ${pulse('M162,116 L216,116', PAL.cyan, 1.9, 0)}
      ${pulse('M342,108 L406,82', PAL.lime, 2.0, 0.1)}
      ${pulse('M342,114 L554,82', PAL.lime, 2.2, 0.45)}
      ${pulse('M342,122 L406,154', PAL.lime, 2.0, 0.8)}
      <path d="M342,130 L554,154" fill="none" stroke="${PAL.red}" stroke-dasharray="4 4" stroke-width="1.6"/>
      <text x="454" y="188" text-anchor="middle" class="iv-s" style="fill:${PAL.red};font-weight:700">✕ rota cortada para EC2 · 04</text>
      ${nodeCard(22, 76, 140, 80, 'Usuários', 'requisições', PAL.cyan, 'm1', 'O usuário continua navegando sem perceber a instância com erro.')}
      ${nodeCard(212, 76, 130, 80, 'ELB', 'desvia da falha', PAL.purple, 'm5', 'Detecta a falha no health check e envia tráfego só para destinos saudáveis.')}
      ${nodeCard(406, 56, 128, 52, 'EC2 · 01', '✓ saudável', PAL.lime, null, 'Recebendo tráfego normalmente.')}
      ${nodeCard(554, 56, 128, 52, 'EC2 · 02', '✓ saudável', PAL.lime, null, 'Recebendo tráfego normalmente.')}
      ${nodeCard(406, 128, 128, 52, 'EC2 · 03', '✓ saudável', PAL.lime, null, 'Recebendo tráfego normalmente.')}
      ${nodeCard(554, 128, 128, 52, 'EC2 · 04', '✕ falha', PAL.red, null, 'Instância reprovada no health check: o ELB corta o envio de tráfego.')}
    </svg>`;
  },

  /* m02 l6 — Monolito acoplado */
  'monolitic-service.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 226">${baseDefs(g, gl)}
      ${perspFrame(134, 18, 452, 186, PAL.red, 'SERVIÇO ÚNICO MONOLÍTICO (ACOPLAMENTO FORTE)', { grid: true, fill: '#1a1322', op: 0.9, th: 12, glow: gl })}
      <path d="M326,84 L394,84 M326,156 L394,156 M250,112 L250,128 M470,112 L470,128" stroke="${PAL.red}" stroke-opacity="0.7" stroke-width="1.6" stroke-dasharray="3 3"/>
      ${nodeCard(170, 56, 156, 56, 'Pedidos', 'mesmo processo', PAL.orange, null, 'Se este módulo travar, todo o sistema monolítico cai junto.')}
      ${nodeCard(394, 56, 156, 56, 'Inventário', 'mesmo banco', PAL.orange, null, 'Acoplado ao mesmo ciclo de deploy dos demais módulos.')}
      ${nodeCard(170, 128, 156, 56, 'Pagamentos', 'mesmo código', PAL.red, null, 'Para escalar apenas pagamentos, é preciso replicar o sistema inteiro.')}
      ${nodeCard(394, 128, 156, 56, 'Envio', 'mesma falha', PAL.red, null, 'Falha em cadeia: um gargalo afeta todos os clientes.')}
    </svg>`;
  },

  /* m02 l6 — Microsserviços desacoplados */
  'micro-services.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 226">${baseDefs(g, gl)}
      ${perspFrame(110, 18, 500, 186, PAL.cyan, 'MICROSSERVIÇOS INDEPENDENTES (ACOPLAMENTO FRACO)', { grid: true, dash: '6 5', fill: '#0d1522', op: 0.55, th: 8 })}
      ${pulse('M310,84 L410,84', PAL.lime, 2.3, 0)}
      ${pulse('M230,114 L230,134', PAL.cyan, 2.3, 0.45)}
      ${pulse('M490,114 L490,134', PAL.cyan, 2.3, 0.9)}
      ${pulse('M310,162 L410,162', PAL.eblue, 2.3, 1.35)}
      ${nodeCard(150, 56, 160, 56, 'Pedidos', 'escala própria', PAL.lime, null, 'Deploy e escala independentes; comunica por API ou fila.')}
      ${nodeCard(410, 56, 160, 56, 'Inventário', 'serviço isolado', PAL.cyan, null, 'Falhas aqui não derrubam o checkout nem pagamentos.')}
      ${nodeCard(150, 134, 160, 56, 'Pagamentos', 'alta resiliência', PAL.purple, null, 'Isolado para reforçar segurança e conformidade.')}
      ${nodeCard(410, 134, 160, 56, 'Envio', 'assíncrono', PAL.teal, null, 'Pode processar mensagens no próprio ritmo via SQS.')}
    </svg>`;
  },

  /* m02 l6 — SQS (fila de tickets) */
  'sqs.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 226">${baseDefs(g, gl)}
      ${perspFrame(18, 16, 684, 192, PAL.cyan, 'DESACOPLAMENTO COM FILA DO AMAZON SQS', { grid: true, fill: '#0e1726', op: 0.62, th: 8 })}
      ${pulse('M162,148 L210,148', PAL.cyan, 2.0, 0)}
      ${pulse('M282,114 L310,72', PAL.lime, 2.1, 0.4)}
      ${pulse('M444,72 L520,142', PAL.orange, 2.2, 0.85)}
      ${nodeCard(32, 110, 130, 76, 'Cliente', 'envia problema', PAL.cyan, 'm1', 'O usuário abre uma solicitação sem esperar o processamento final.')}
      ${nodeCard(210, 110, 142, 76, 'Atendente', 'adiciona ticket', PAL.teal, 'm10', 'O produtor coloca a mensagem na fila SQS e segue livre para o próximo cliente.')}
      <g class="iv-node" data-tip="Amazon SQS: buffer gerenciado que guarda mensagens até um consumidor processá-las — nada se perde em picos." tabindex="0" role="button">
        <rect x="292" y="38" width="152" height="58" rx="12" fill="${PAL.card}" stroke="${PAL.lime}" stroke-width="1.8"/>
        <text x="368" y="56" text-anchor="middle" class="iv-t" style="fill:${PAL.lime}">Fila do SQS</text>
        <rect x="310" y="65" width="32" height="19" rx="4" fill="${PAL.lime}" fill-opacity="0.28" stroke="${PAL.lime}" stroke-width="1"/>
        <rect x="352" y="65" width="32" height="19" rx="4" fill="${PAL.cyan}" fill-opacity="0.28" stroke="${PAL.cyan}" stroke-width="1"/>
        <rect x="394" y="65" width="32" height="19" rx="4" fill="${PAL.eblue}" fill-opacity="0.28" stroke="${PAL.eblue}" stroke-width="1"/>
      </g>
      ${nodeCard(518, 110, 166, 76, 'Especialista', 'processa no ritmo', PAL.orange, 'm2', 'Consumidor lê da fila quando disponível e confirma a conclusão.')}
    </svg>`;
  },

  /* m05 l1 — diagrama.png (VPC em perspectiva com sub-redes públicas/privadas em 2 AZs) */
  'diagrama.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 318">${baseDefs(g, gl)}
      ${perspFrame(170, 14, 532, 286, PAL.teal, 'NUVEM AWS · REGIÃO', { grid: true, dash: '6 5', fill: '#0b1522', op: 0.72, th: 8 })}
      ${perspFrame(186, 46, 498, 240, PAL.purple, 'AMAZON VPC (REDE PRIVADA ISOLADA)', { fill: '#111829', op: 0.82, th: 10, glow: gl })}
      ${perspFrame(324, 72, 166, 194, PAL.lime, 'ZONA A', { grid: true, dash: '5 4', fill: '#0e1f22', op: 0.88, th: 6 })}
      ${perspFrame(504, 72, 166, 194, PAL.cyan, 'ZONA B', { grid: true, dash: '5 4', fill: '#0e1c2b', op: 0.88, th: 6 })}
      ${pulse('M124,162 L198,162', PAL.cyan, 1.8, 0)}
      ${pulse('M298,154 L340,130', PAL.lime, 2.0, 0.25)}
      ${pulse('M298,160 L518,130', PAL.cyan, 2.2, 0.55)}
      ${pulse('M406,162 L406,192', PAL.orange, 1.8, 0.9)}
      ${pulse('M588,162 L588,192', PAL.orange, 1.8, 1.2)}
      ${nodeCard(16, 126, 108, 72, 'Usuário', 'internet', PAL.cyan, 'm4', 'Acessa a aplicação via HTTPS vindo da internet pública.')}
      ${nodeCard(198, 126, 100, 72, 'IGW', 'Internet GW', PAL.purple, 'm5', 'Porta de entrada e saída entre a internet pública e a Amazon VPC.')}
      ${nodeCard(340, 106, 134, 56, 'Sub-rede pública 1', 'Instâncias EC2', PAL.orange, null, 'Rota para o IGW: recebe tráfego HTTP/HTTPS da internet.')}
      ${nodeCard(340, 192, 134, 56, 'Sub-rede privada 1', 'Bancos de dados', PAL.purple, null, 'Sem rota direta à internet: protege dados e sistemas internos.')}
      ${nodeCard(520, 106, 134, 56, 'Sub-rede pública 2', 'Instâncias EC2', PAL.orange, null, 'Segunda sub-rede pública em outra AZ para alta disponibilidade.')}
      ${nodeCard(520, 192, 134, 56, 'Sub-rede privada 2', 'Bancos de dados', PAL.purple, null, 'Standby/réplica do banco isolado na Zona de Disponibilidade B.')}
    </svg>`;
  },

  /* m05 l1 — beneficios-vpc.png */
  'beneficios-vpc.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 198">${baseDefs(g, gl)}
      ${perspFrame(20, 18, 680, 160, PAL.purple, 'BENEFÍCIOS DO AMAZON VPC', { grid: true, fill: '#111829', op: 0.78, th: 9, glow: gl })}
      ${pulse('M226,106 L268,106', PAL.lime, 2.1, 0)}
      ${pulse('M452,106 L494,106', PAL.cyan, 2.1, 0.6)}
      ${nodeCard(42, 62, 184, 86, 'Mais segurança', 'isolamento lógico', PAL.lime, 'm5', 'Sub-redes privadas isolam dados e bancos da internet aberta.')}
      ${nodeCard(268, 62, 184, 86, 'Economiza tempo', 'rede definida', PAL.cyan, 'm10', 'Defina faixas de IP, rotas e gateways rapidamente sem hardware físico.')}
      ${nodeCard(494, 62, 184, 86, 'Controle total', 'regras granulares', PAL.purple, 'm9', 'Grupos de segurança (stateful) e NACLs (stateless) protegem o tráfego.')}
    </svg>`;
  },

  /* m09 l1 — seguranca-nuvem.png (3 camadas isométricas 3D empilhadas!) */
  'seguranca-nuvem.png': () => {
    const g = uid('g'), gl = uid('gl');
    const pr = makeProj(360, 30, 0.86, 0.36);
    return `<svg class="iv-svg" viewBox="0 0 720 344">${baseDefs(g, gl)}
      <!-- Base: AWS (DA nuvem) -->
      <g class="iv-node" data-tip="Segurança DA nuvem (AWS): hardware físico, data centers, Regiões, AZs, virtualização e software base." tabindex="0" role="button">
        ${isoPlate(pr, 0, 0, 152, 152, 22, { color: PAL.orange, fill: '#261a10', grid: true, step: 28, z: -136, topOp: 0.94 })}
      </g>
      <!-- Meio: Compartilhado -->
      <g class="iv-node" data-tip="Varia por serviço: criptografia no servidor, proteção de tráfego de rede, patches de SO/plataforma e firewall." tabindex="0" role="button">
        ${isoPlate(pr, 0, 0, 152, 152, 22, { color: PAL.cyan, fill: '#0e2234', grid: true, step: 28, z: -68, topOp: 0.94 })}
      </g>
      <!-- Topo: Cliente (NA nuvem) -->
      <g class="iv-node" data-tip="Segurança NA nuvem (Cliente): seus dados, IAM, MFA e criptografia no lado do cliente." tabindex="0" role="button">
        ${isoPlate(pr, 0, 0, 152, 152, 22, { color: PAL.lime, fill: '#0e261f', grid: true, step: 28, z: 0, topOp: 0.94, glow: gl })}
      </g>
      ${pulse('M192,85 L229,85', PAL.lime, 2.2, 0)}
      ${pulse('M192,153 L229,153', PAL.cyan, 2.2, 0.45)}
      ${pulse('M192,221 L229,221', PAL.orange, 2.2, 0.9)}
      ${pulse('M491,85 L528,85', PAL.lime, 2.2, 0.2)}
      ${pulse('M491,153 L528,153', PAL.cyan, 2.2, 0.65)}
      ${pulse('M491,221 L528,221', PAL.orange, 2.2, 1.1)}
      ${nodeCard(20, 61, 172, 48, 'Camada de Dados', 'você decide', PAL.lime, null, 'Você decide quais dados armazenar e quem tem acesso.')}
      ${nodeCard(20, 129, 172, 48, 'SO · Rede · Apps', 'depende do modelo', PAL.cyan, null, 'Security Groups, NACLs e patches variam conforme IaaS vs. gerenciado.')}
      ${nodeCard(20, 197, 172, 48, 'Camada Física', 'infraestrutura AWS', PAL.orange, null, 'Proteção física e redundância das Regiões e AZs.')}
      ${nodeCard(528, 57, 172, 56, 'Cliente · NA nuvem', 'Dados + IAM + cripto', PAL.lime, null, 'Seus dados, permissões IAM e criptografia no lado do cliente.')}
      ${nodeCard(528, 125, 172, 56, 'Compartilhado', 'varia por serviço', PAL.cyan, null, 'No EC2 você atualiza o SO; no Lambda/S3 a AWS cuida da plataforma.')}
      ${nodeCard(528, 193, 172, 56, 'AWS · DA nuvem', 'Hardware + infra', PAL.orange, null, 'Data centers, energia, rede física, hipervisor e software base.')}
      <text x="360" y="328" text-anchor="middle" class="iv-s">Passe o mouse nas placas 3D para comparar quem cuida de cada camada</text>
    </svg>`;
  },

  /* m11 l5 — otimizacao-custos.png (recriação 2.5D neon do m11-diagrama.jpg) */
  'otimizacao-custos.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 330">${baseDefs(g, gl)}
      ${perspFrame(16, 12, 688, 306, PAL.teal, 'NUVEM AWS · REGIÃO', { grid: true, dash: '6 5', fill: '#0b1522', op: 0.72, th: 8 })}
      ${perspFrame(108, 42, 456, 260, PAL.purple, 'AMAZON VPC', { fill: '#111829', op: 0.84, th: 10, glow: gl })}
      ${perspFrame(128, 129, 194, 157, PAL.orange, 'AZ A', { grid: true, dash: '5 4', fill: '#161a24', op: 0.9, th: 5 })}
      ${perspFrame(350, 129, 194, 157, PAL.orange, 'AZ B', { grid: true, dash: '5 4', fill: '#161a24', op: 0.9, th: 5 })}
      ${pulse('M336,68 L336,84', PAL.purple, 1.7, 0)}
      ${pulse('M336,120 L225,158', PAL.orange, 2.0, 0.25)}
      ${pulse('M336,120 L447,158', PAL.orange, 2.0, 0.55)}
      ${pulse('M225,208 L225,228', PAL.cyan, 1.8, 0.85)}
      ${pulse('M447,208 L447,228', PAL.cyan, 1.8, 1.15)}
      ${pulse('M298,250 L374,250', PAL.lime, 2.0, 0.2)}
      ${pulse('M374,262 L298,262', PAL.cyan, 2.0, 1.0)}
      ${pulse('M564,182 L584,182', PAL.teal, 2.3, 0.4)}
      ${nodeCard(272, 26, 128, 42, 'Internet GW', 'entrada', PAL.purple, null, 'Gateway da Internet gerenciado pela AWS.')}
      ${nodeCard(246, 82, 180, 42, 'ALB + Auto Scaling', 'remove excesso', PAL.purple, null, 'Elastic Load Balancing e Auto Scaling desligam o excesso fora dos picos.')}
      ${nodeCard(148, 158, 154, 50, 'EC2 · Instância', 'Rightsizing / Spot', PAL.orange, null, 'Compute Optimizer sugere tamanho certo; Spot dá até ~90% de desconto.')}
      ${nodeCard(370, 158, 154, 50, 'EC2 · Instância', 'Rightsizing / Spot', PAL.orange, null, 'Alta disponibilidade com instâncias dimensionadas à demanda real.')}
      ${nodeCard(148, 228, 154, 46, 'Amazon RDS', 'primário', PAL.purple, null, 'Escalonamento automático de armazenamento e dimensionamento correto.')}
      ${nodeCard(370, 228, 154, 46, 'RDS Réplica', 'ElastiCache', PAL.purple, null, 'Réplicas de leitura e cache em memória reduzem a carga no primário.')}
      <text x="336" y="246" text-anchor="middle" class="iv-s" style="fill:${PAL.lime}">replicação</text>
      ${nodeCard(584, 146, 108, 72, 'Amazon S3', 'ciclo de vida', PAL.teal, 'm6', 'Use Intelligent-Tiering, Glacier Deep Archive e Endpoint da VPC (sem internet pública).')}
      <text x="574" y="172" text-anchor="middle" class="iv-s" style="fill:${PAL.teal}">VPCE</text>
    </svg>`;
  },

  /* m13 l3 — well-architected-modelo.png (arquitetura completa em camadas) */
  'well-architected-modelo.png': () => {
    const g = uid('g'), gl = uid('gl');
    return `<svg class="iv-svg" viewBox="0 0 720 344">${baseDefs(g, gl)}
      ${perspFrame(136, 70, 444, 196, PAL.teal, 'REGIÃO · ARQUITETURA WELL-ARCHITECTED', { grid: true, dash: '6 5', fill: '#0b1522', op: 0.72, th: 8 })}
      ${perspFrame(152, 98, 412, 156, PAL.purple, 'AMAZON VPC · 2 ZONAS DE DISPONIBILIDADE', { fill: '#111829', op: 0.85, th: 9, glow: gl })}
      ${pulse('M112,178 L164,178', PAL.cyan, 1.9, 0)}
      ${pulse('M262,172 L292,150', PAL.orange, 2.0, 0.25)}
      ${pulse('M262,184 L292,216', PAL.orange, 2.0, 0.55)}
      ${pulse('M396,150 L438,150', PAL.purple, 2.0, 0.85)}
      ${pulse('M396,216 L438,216', PAL.purple, 2.0, 1.15)}
      ${pulse('M488,172 L488,194', PAL.lime, 1.8, 0.4)}
      ${pulse('M580,178 L600,178', PAL.orange, 2.3, 0.7)}
      <!-- Topo -->
      ${nodeCard(154, 12, 134, 44, 'S3 + IAM / MFA', 'Segurança', PAL.lime, null, 'Pilar Segurança: dados estáticos no S3, menor privilégio e MFA.')}
      ${nodeCard(300, 12, 134, 44, 'Compute Opt.', 'Desempenho', PAL.cyan, null, 'Pilar Eficiência de Desempenho: dimensionamento ideal.')}
      ${nodeCard(446, 12, 134, 44, 'CloudWatch', 'Confiabilidade', PAL.teal, null, 'Monitoramento, logs e alarmes acionando autorrecuperação.')}
      <!-- Centro -->
      ${nodeCard(16, 144, 96, 68, 'Usuários', 'CloudFront', PAL.cyan, 'm4', 'Edge cache no CloudFront reduz latência e alivia a origem.')}
      ${nodeCard(164, 144, 98, 68, 'IGW + ALB', 'entrada', PAL.purple, 'm5', 'Gateway da internet e Application Load Balancer.')}
      ${nodeCard(292, 128, 104, 44, 'EC2 · AZ A', 'Auto Scaling', PAL.orange, null, 'Excelência operacional: grupo escalável entre AZs.')}
      ${nodeCard(292, 194, 104, 44, 'EC2 · AZ B', 'Auto Scaling', PAL.orange, null, 'Sobrevive à queda de uma AZ inteira.')}
      ${nodeCard(438, 128, 102, 44, 'RDS Prim.', 'AZ A', PAL.purple, null, 'Banco relacional gerenciado com replicação síncrona.')}
      ${nodeCard(438, 194, 102, 44, 'RDS Stby.', 'AZ B', PAL.purple, null, 'Failover automático em caso de incidente.')}
      ${nodeCard(600, 144, 104, 68, 'Lambda', 'serverless', PAL.orange, 'm3', 'Tarefas assíncronas e eventos sem gerenciar servidores.')}
      <!-- Base FinOps -->
      ${nodeCard(154, 286, 134, 44, 'Cost Explorer', 'Tendências', PAL.lime, null, 'Pilar Otimização de Custos: analisa histórico e prevê gastos.')}
      ${nodeCard(300, 286, 134, 44, 'AWS Budgets', 'Alertas', PAL.lime, null, 'Avisa quando o custo previsto ultrapassa o orçamento.')}
      ${nodeCard(446, 286, 134, 44, 'CUR · Sustent.', 'Uso eficiente', PAL.teal, null, 'Relatório detalhado para reduzir desperdício e energia.')}
    </svg>`;
  }
};

NQ.visual = (src, cap) => {
  const fn = BUILDERS[src];
  if (!fn) {
    return h('div', { class: 'callout tip' }, h('span', { class: 'tag' }, 'Diagrama'), h('p', {}, cleanCap(cap)));
  }
  return wrapVisual(fn(), cap, src);
};
})();
