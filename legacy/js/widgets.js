'use strict';
/* Componentes: fluxo animado, jogos (classificar, combinar, ordenar) e quiz */
(() => {
const { h, $, $$, fmt, shuffle, S } = NQ;
const NS = 'http://www.w3.org/2000/svg';
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const svg = (t, a = {}, ...k) => { const e = document.createElementNS(NS, t); for (const n in a) if (a[n] != null) e.setAttribute(n, a[n]); k.flat().forEach(c => c != null && e.append(c.nodeType ? c : document.createTextNode(c))); return e; };

/* ---------- ícones simples (grade 24x24) ---------- */
const IC = {
  user: '<circle cx="12" cy="8" r="4" class="f"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8"/>',
  laptop: '<rect x="3" y="5" width="18" height="12" rx="1.5" class="f"/><path d="M2 20h20"/>',
  server: '<rect x="3" y="4" width="18" height="6" rx="1.5" class="f"/><rect x="3" y="14" width="18" height="6" rx="1.5" class="f"/><path d="M7 7h.01M7 17h.01"/>',
  ec2: '<rect x="6" y="6" width="12" height="12" class="f"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3" class="f"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  bucket: '<path d="M4 7h16l-2 13H6z" class="f"/><ellipse cx="12" cy="7" rx="8" ry="2.5" class="f"/>',
  cloud: '<path d="M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1A4.5 4.5 0 0117 18z" class="f"/>',
  queue: '<rect x="2" y="8" width="5" height="8" class="f"/><rect x="9.5" y="8" width="5" height="8" class="f"/><rect x="17" y="8" width="5" height="8" class="f"/>',
  fn: '<path d="M6 20L12 4M10 12l8 8"/>',
  lb: '<circle cx="5" cy="12" r="2.5" class="f"/><circle cx="19" cy="5" r="2.5" class="f"/><circle cx="19" cy="12" r="2.5" class="f"/><circle cx="19" cy="19" r="2.5" class="f"/><path d="M7.5 12h9M7 11l10-5M7 13l10 5"/>',
  globe: '<circle cx="12" cy="12" r="9" class="f"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  key: '<circle cx="8" cy="12" r="4" class="f"/><path d="M12 12h9M18 12v4M21 12v3"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2" class="f"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" class="f"/><path d="M8.5 12l2.5 2.5L15.5 10"/>',
  coin: '<circle cx="12" cy="12" r="9" class="f"/><path d="M14.5 9c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6v1.5M12 16.5V18"/>',
  doc: '<path d="M6 3h8l4 4v14H6z" class="f"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  bell: '<path d="M6 17v-6a6 6 0 0112 0v6l2 2H4z" class="f"/><path d="M10 21a2 2 0 004 0"/>',
  chart: '<path d="M4 20V4M4 20h16"/><rect x="7" y="12" width="3" height="8" class="f"/><rect x="12" y="8" width="3" height="12" class="f"/><rect x="17" y="5" width="3" height="15" class="f"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z" class="f"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2" class="f"/><path d="M3 7l9 6 9-6"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" class="f"/><circle cx="12" cy="12" r="3"/>',
  gear: '<circle cx="12" cy="12" r="3.5" class="f"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
  plug: '<path d="M9 3v5M15 3v5"/><path d="M6 8h12v4a6 6 0 01-12 0z" class="f"/><path d="M12 18v3"/>',
  building: '<rect x="5" y="3" width="14" height="18" class="f"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  router: '<rect x="3" y="13" width="18" height="6" rx="1" class="f"/><path d="M7 16h.01M11 16h.01M8 13L5 8M16 13l3-5M12 13V6"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z" class="f"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  brain: '<circle cx="12" cy="12" r="4" class="f"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>'
};
NQ.icon = k => IC[k] || IC.cloud;

/* ---------- fluxo animado ----------
   F = { title, w, h, nodes:[{id,l,s,k,x,y}], links:[[a,b]], groups:[{l,x,y,w,h}],
         steps:[{t, on:[ids], bad:[ids], go:[[a,b,rótulo]], lit:[[a,b]]}] } */
NQ.flow = (F, key) => {
  const W = F.w || 640, H = F.h || 270, NW = 108, NH = 64;
  const nodes = {}; F.nodes.forEach(n => nodes[n.id] = n);
  const s = svg('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Diagrama animado: ' + F.title });
  const uid = String(key || 'f').replace(/[^a-zA-Z0-9_-]/g, '') + '-' + Math.random().toString(36).slice(2, 6);
  const gId = 'ig-' + uid, pId = 'ip-' + uid;
  const defs = svg('defs');
  defs.innerHTML = `<linearGradient id="${gId}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4ade80"/><stop offset="52%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#2563eb"/></linearGradient><pattern id="${pId}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(34,211,238,0.09)" stroke-width="0.8"/></pattern>`;
  s.append(defs);
  s.append(svg('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 16, fill: `url(#${pId})`, stroke: 'rgba(34,211,238,0.14)', 'stroke-width': 1 }));
  const catOf = k => ({ ec2: 'compute', server: 'compute', fn: 'compute', gear: 'compute', db: 'network', router: 'network', lb: 'network', globe: 'network', lock: 'network', shield: 'network', key: 'network', bucket: 'storage', box: 'storage', cloud: 'storage' }[k] || 'default');
  const grps = [];
  (F.groups || []).forEach(g => { const r = svg('rect', { x: g.x, y: g.y, width: g.w, height: g.h, rx: 12, class: 'fl-grp' }); const tx = svg('text', { x: g.x + 10, y: g.y + 15, class: 'fl-gl' }, g.l); s.append(r, tx); grps.push([r, tx]); });
  const lines = {};
  (F.links || []).forEach(([a, b]) => {
    const A = nodes[a], B = nodes[b];
    const ln = svg('line', { x1: A.x, y1: A.y, x2: B.x, y2: B.y, class: 'fl-l' }); lines[a + '>' + b] = ln; lines[b + '>' + a] = ln; s.append(ln);
  });
  const els = {};
  F.nodes.forEach(n => {
    const g = svg('g', { class: 'fl-n', 'data-cat': catOf(n.k), transform: `translate(${n.x - NW / 2},${n.y - NH / 2})` });
    [[6, 7.5, .34], [4, 5, .24], [2, 2.5, .16]].forEach(([ox, oy, op]) => g.append(svg('rect', { class: 'fl-iso-base', x: ox, y: oy, width: NW, height: NH, rx: 14, 'fill-opacity': op })));
    g.append(svg('rect', { class: 'box', width: NW, height: NH, rx: 14, style: catOf(n.k) === 'default' ? `stroke:url(#${gId})` : null }));
    const ic = svg('g', { class: 'ic', transform: `translate(${NW / 2 - 11},6) scale(.92)`, 'aria-hidden': 'true' }); ic.innerHTML = IC[n.k] || IC.cloud; g.append(ic);
    g.append(svg('text', { x: NW / 2, y: 43 }, n.l));
    if (n.s) g.append(svg('text', { x: NW / 2, y: 55, class: 's' }, n.s));
    s.append(g); els[n.id] = g;
  });
  const packLayer = svg('g'); s.append(packLayer);

  let i = -1, timer = null, raf = [];
  const cap = h('div', { class: 'cap', 'aria-live': 'polite' });
  const prev = h('button', { class: 'btn sm', type: 'button', 'aria-label': 'Passo anterior' }, '◀'), next = h('button', { class: 'btn sm', type: 'button', 'aria-label': 'Próximo passo' }, '▶');
  const play = h('button', { class: 'btn sm pri', type: 'button' }, 'Reproduzir');
  const reset = h('button', { class: 'btn sm ghost', type: 'button' }, 'Reiniciar');
  const cnt = h('span', { class: 'tag' }, '');
  const clear = () => { raf.forEach(cancelAnimationFrame); raf = []; packLayer.replaceChildren(); grps.forEach(([r, t]) => { r.setAttribute('class', 'fl-grp'); t.setAttribute('class', 'fl-gl'); }); Object.values(els).forEach(g => g.setAttribute('class', 'fl-n')); Object.values(lines).forEach(l => l.setAttribute('class', 'fl-l')); };
  const fly = (a, b, label) => {
    const A = nodes[a], B = nodes[b];
    const c = svg('circle', { r: 7, class: 'pk', cx: A.x, cy: A.y });
    const t = label ? svg('text', { class: 'pk-t', x: A.x, y: A.y - 12 }, label) : null;
    packLayer.append(c); if (t) packLayer.append(t);
    const dur = 900, t0 = performance.now();
    if (reduce()) { c.setAttribute('cx', B.x); c.setAttribute('cy', B.y); if (t) { t.setAttribute('x', B.x); t.setAttribute('y', B.y - 12); } return; }
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const x = A.x + (B.x - A.x) * e, y = A.y + (B.y - A.y) * e;
      c.setAttribute('cx', x); c.setAttribute('cy', y); if (t) { t.setAttribute('x', x); t.setAttribute('y', y - 12); }
      if (p < 1) raf.push(requestAnimationFrame(tick));
    };
    raf.push(requestAnimationFrame(tick));
  };
  const show = n => {
    i = Math.max(-1, Math.min(F.steps.length - 1, n)); clear();
    if (i < 0) { cap.innerHTML = '<b>0</b>Pressione <strong>Reproduzir</strong> ou avance passo a passo.'; }
    else {
      const st = F.steps[i];
      (st.grp || []).forEach(k => { if (grps[k]) { grps[k][0].setAttribute('class', 'fl-grp on'); grps[k][1].setAttribute('class', 'fl-gl on'); } });
      Object.keys(els).forEach(id => { if (st.on && st.on.includes(id)) els[id].classList.add('on'); if (st.bad && st.bad.includes(id)) els[id].classList.add('bad'); });
      (st.lit || []).forEach(([a, b]) => lines[a + '>' + b] && lines[a + '>' + b].classList.add('on'));
      (st.go || []).forEach(([a, b, lb]) => { if (lines[a + '>' + b]) lines[a + '>' + b].classList.add('on'); fly(a, b, lb); });
      cap.innerHTML = '<b>' + (i + 1) + '</b>' + fmt(st.t);
      if (i === F.steps.length - 1) { stop(); NQ.award('flow-' + key, 10, 'fluxo concluído'); }
    }
    cnt.textContent = (i + 1) + ' / ' + F.steps.length;
    prev.disabled = i < 0; next.disabled = i >= F.steps.length - 1;
  };
  const stop = () => { clearInterval(timer); timer = null; play.textContent = 'Reproduzir'; };
  const go = () => { if (i >= F.steps.length - 1) show(-1); play.textContent = 'Pausar'; show(i + 1); timer = setInterval(() => { if (i >= F.steps.length - 1) stop(); else show(i + 1); }, 3200); };
  play.onclick = () => timer ? stop() : go();
  next.onclick = () => { stop(); show(i + 1); };
  prev.onclick = () => { stop(); show(i - 1); };
  reset.onclick = () => { stop(); show(-1); };
  const stage = h('div', { class: 'fl-stage' }, s);
  const box = h('div', { class: 'card flow' }, stage, h('div', { class: 'ctrl' }, prev, play, next, reset, cnt), cap);
  show(-1);
  return box;
};

/* ---------- jogos ---------- */
const finishGame = (box, key, good, errs, total) => {
  const perfect = errs === 0;
  const got = NQ.award('game-' + key, 20, 'jogo concluído');
  if (perfect) NQ.award('gamep-' + key, 10, 'sem erros');
  box.append(h('div', { class: 'callout' }, h('span', { class: 'tag' }, 'Resultado'), h('p', {}, `Você acertou ${total} de ${total} com ${errs} ${errs === 1 ? 'erro' : 'erros'}.` + (perfect ? ' Rodada perfeita.' : ' Jogue de novo para zerar os erros.'))));
  if (!got) box.append(h('p', { class: 'tag' }, 'XP deste jogo já foi coletado.'));
};

NQ.classify = (G, key) => {
  const box = h('div', { class: 'card game' });
  let sel = null, errs = 0, placed = 0;
  const build = () => {
    box.replaceChildren(); sel = null; errs = 0; placed = 0;
    box.append(h('p', { class: 'hint' }, G.hint || 'Toque em um item e depois no grupo certo.'));
    const pool = h('div', { class: 'pool' });
    const bs = G.buckets.map((b, bi) => {
      const inn = h('div', { class: 'in' });
      const el = h('button', { type: 'button', class: 'bucket', 'aria-label': 'Grupo ' + b }, h('h4', {}, b), inn);
      el.onclick = () => {
        if (!sel) return;
        const it = sel; sel = null;
        if (it.b === bi) { it.el.remove(); inn.append(h('div', { class: 'chip good' }, it.t)); placed++; if (placed === G.items.length) finishGame(box, key, placed, errs, G.items.length); }
        else { errs++; it.el.classList.remove('sel'); it.el.classList.add('bad'); setTimeout(() => it.el.classList.remove('bad'), 400); NQ.toast('Esse não é de "' + b + '"'); }
      };
      return el;
    });
    shuffle(G.items.map(([t, b]) => ({ t, b }))).forEach(it => {
      it.el = h('button', { type: 'button', class: 'chip' }, it.t);
      it.el.onclick = () => { if (sel) sel.el.classList.remove('sel'); sel = it; it.el.classList.add('sel'); };
      pool.append(it.el);
    });
    box.append(pool, h('div', { class: 'buckets' }, bs), h('div', { class: 'row', style: 'margin-top:12px' }, h('button', { class: 'btn sm ghost', type: 'button', onclick: build }, 'Recomeçar')));
  };
  build(); return box;
};

NQ.match = (G, key) => {
  const box = h('div', { class: 'card game' });
  const build = () => {
    box.replaceChildren();
    let L = null, errs = 0, done = 0;
    box.append(h('p', { class: 'hint' }, G.hint || 'Toque em um item da esquerda e depois no par correspondente à direita.'));
    const left = h('div', { class: 'col' }), right = h('div', { class: 'col' });
    const rs = shuffle(G.pairs.map((p, i) => ({ t: p[1], i })));
    G.pairs.forEach((p, i) => {
      const el = h('button', { type: 'button', class: 'chip' }, p[0]);
      el.onclick = () => { if (el.classList.contains('good')) return; if (L) L.el.classList.remove('sel'); L = { i, el }; el.classList.add('sel'); };
      left.append(el);
    });
    rs.forEach(r => {
      const el = h('button', { type: 'button', class: 'chip' }, r.t);
      el.onclick = () => {
        if (!L || el.classList.contains('good')) return;
        if (G.pairs[L.i][1] === r.t) { L.el.classList.remove('sel'); L.el.classList.add('good'); el.classList.add('good'); L = null; done++; if (done === G.pairs.length) finishGame(box, key, done, errs, G.pairs.length); }
        else { errs++; el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 400); }
      };
      right.append(el);
    });
    box.append(h('div', { class: 'match' }, left, right), h('div', { class: 'row', style: 'margin-top:12px' }, h('button', { class: 'btn sm ghost', type: 'button', onclick: build }, 'Recomeçar')));
  };
  build(); return box;
};

NQ.order = (G, key) => {
  const box = h('div', { class: 'card game' });
  const build = () => {
    box.replaceChildren();
    let k = 0, errs = 0;
    box.append(h('p', { class: 'hint' }, G.hint || 'Toque nos passos na ordem em que acontecem.'));
    const list = h('div', { class: 'order-list' }), pool = h('div', { class: 'pool' });
    shuffle(G.items.map((t, i) => ({ t, i }))).forEach(it => {
      const el = h('button', { type: 'button', class: 'chip' }, it.t);
      el.onclick = () => {
        if (it.i === k) { el.remove(); list.append(h('div', { class: 'chip good' }, it.t)); k++; if (k === G.items.length) finishGame(box, key, k, errs, G.items.length); }
        else { errs++; el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 400); }
      };
      pool.append(el);
    });
    box.append(list, pool, h('div', { class: 'row' }, h('button', { class: 'btn sm ghost', type: 'button', onclick: build }, 'Recomeçar')));
  };
  build(); return box;
};

NQ.game = (G, key) => G.t === 'match' ? NQ.match(G, key) : G.t === 'order' ? NQ.order(G, key) : NQ.classify(G, key);

/* ---------- quiz ----------
   q = { q, o:[...], a: índice | [índices], e: explicação, fix?: true } */
const L = 'ABCDE';
NQ.isMulti = q => Array.isArray(q.a);
NQ.isRight = (q, picks) => { const A = NQ.isMulti(q) ? q.a : [q.a]; return picks.length === A.length && A.every(x => picks.includes(x)); };

/* roda uma lista de questões, uma por vez, com feedback imediato */
NQ.quiz = (qs, opts = {}) => {
  const root = h('div', { class: 'qwrap' });
  let idx = 0, right = 0, wrong = [], pts = opts.pts || 5;
  const order = qs.map(q => q.fix ? q.o.map((_, i) => i) : shuffle(q.o.map((_, i) => i)));
  const draw = () => {
    root.replaceChildren();
    const q = qs[idx], ord = order[idx], multi = NQ.isMulti(q);
    root.append(h('div', { class: 'qhead' }, h('span', { class: 'tag' }, (opts.label || 'Questão') + ' ' + (idx + 1) + ' de ' + qs.length), h('span', { class: 'tag' }, right + ' certas')));
    root.append(h('div', { class: 'qtext', html: fmt(q.q) }));
    if (multi) root.append(h('span', { class: 'qmulti' }, 'Selecione ' + q.a.length + ' alternativas'));
    const picks = []; const list = h('div', { class: 'opts', role: multi ? 'group' : 'radiogroup' });
    const btns = ord.map((oi, pos) => {
      const b = h('button', { type: 'button', class: 'opt' }, h('span', { class: 'l' }, L[pos]), h('span', { html: fmt(q.o[oi]) }));
      b.onclick = () => {
        if (b.disabled) return;
        if (multi) { const at = picks.indexOf(oi); if (at >= 0) { picks.splice(at, 1); b.classList.remove('sel'); } else if (picks.length < q.a.length) { picks.push(oi); b.classList.add('sel'); } conf.disabled = picks.length !== q.a.length; }
        else { picks.push(oi); settle(); }
      };
      list.append(b); return b;
    });
    const conf = h('button', { class: 'btn pri', type: 'button', disabled: true, onclick: () => settle() }, 'Confirmar resposta');
    const fb = h('div');
    const settle = () => {
      const ok = NQ.isRight(q, picks), A = multi ? q.a : [q.a];
      btns.forEach((b, pos) => { b.disabled = true; const oi = ord[pos]; if (A.includes(oi)) b.classList.add('right'); else if (picks.includes(oi)) b.classList.add('wrong'); b.classList.remove('sel'); });
      conf.remove();
      NQ.rec(q, ok); if (ok) { right++; if (opts.key) NQ.award(opts.key + '-' + idx, pts, 'resposta certa'); } else wrong.push(q);
      const txt = list => list.map(oi => h('li', { html: fmt(q.o[oi]) }));
      fb.append(h('div', { class: 'expl' + (ok ? '' : ' no') },
        h('span', { class: 'vd' }, ok ? '✓ Correto' : '✕ Incorreto'),
        h('div', { class: 'ex-row' }, h('span', { class: 'ex-l' }, A.length > 1 ? 'Respostas corretas' : 'Resposta correta'), h('ul', { class: 'ex-ans' }, txt(A))),
        ok ? null : h('div', { class: 'ex-row' }, h('span', { class: 'ex-l' }, 'Você marcou'), h('ul', { class: 'ex-ans mine' }, txt(picks))),
        q.e ? h('div', { class: 'ex-row' }, h('span', { class: 'ex-l' }, 'Por quê'), h('p', { class: 'ex-why', html: fmt(q.e) })) : null));
      fb.append(h('div', { class: 'row', style: 'margin-top:14px' }, h('button', { class: 'btn pri', type: 'button', onclick: () => { idx++; idx < qs.length ? draw() : done(); } }, idx + 1 < qs.length ? 'Próxima' : 'Ver resultado')));
      fb.firstChild.scrollIntoView({ block: 'nearest', behavior: reduce() ? 'auto' : 'smooth' });
    };
    root.append(...[list, multi ? h('div', { class: 'row', style: 'margin-top:12px' }, conf) : null, fb].filter(Boolean));
  };
  const done = () => {
    const pct = Math.round(right / qs.length * 100);
    root.replaceChildren(h('div', { class: 'card result' },
      h('span', { class: 'tag' }, opts.title || 'Resultado'), h('div', { class: 'big' }, pct + '%'),
      h('p', { style: 'margin:8px auto 16px' }, `${right} de ${qs.length} certas. ` + (pct >= 70 ? 'Acima da nota de corte da prova (70%).' : 'A prova exige cerca de 70%. Revise os erros e tente de novo.')),
      h('div', { class: 'row', style: 'justify-content:center' },
        wrong.length ? h('button', { class: 'btn', type: 'button', onclick: () => { const w = wrong.slice(); root.replaceWith(NQ.quiz(w, Object.assign({}, opts, { key: null, title: 'Revisão dos erros', label: 'Revisão', onFinish: null }))); } }, 'Refazer só os erros (' + wrong.length + ')') : null,
        h('button', { class: 'btn pri', type: 'button', onclick: () => { const r = NQ.quiz(qs, opts); root.replaceWith(r); } }, 'Jogar de novo'))));
    if (opts.onFinish) opts.onFinish({ right, total: qs.length, pct, wrong });
  };
  draw(); return root;
};
})();
