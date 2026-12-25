'use strict';
/* Roteador e telas: mapa, módulo, lição, quiz, cartões, serviços, labs, simulado e plano */
(() => {
const { h, $, $$, fmt, shuffle, S } = NQ;
const view = $('#view');
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }) : null;
const reveal = () => $$('.rv', view).forEach(el => io ? io.observe(el) : el.classList.add('in'));
const mount = (...n) => {
  view.replaceChildren(...n.filter(Boolean)); window.scrollTo(0, 0);
  view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter');
  reveal(); document.body.classList.remove('menu'); renderTree();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) $$('svg', view).forEach(s => { try { s.pauseAnimations(); } catch (e) { /* ok */ } });
};
const ICON = { fracos: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>', cards: '<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h13a1 1 0 011 1v11"/>', glossario: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', labs: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>', simulado: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>' };
const svgIcon = k => { const e = h('span', { class: 'ic' }); e.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[k] + '</svg>'; return e; };
const ring = pct => { const C = 2 * Math.PI * 38, fg = h('circle', { class: 'fg', cx: 48, cy: 48, r: 38 }); const box = h('div', { class: 'ring', role: 'img', 'aria-label': pct + '% concluído' }); box.innerHTML = '<svg viewBox="0 0 96 96" aria-hidden="true"><circle class="bg" cx="48" cy="48" r="38"/></svg><b>' + pct + '%</b>'; const sv = box.querySelector('svg'); const NSv = 'http://www.w3.org/2000/svg'; const c = document.createElementNS(NSv, 'circle'); c.setAttribute('class', 'fg'); c.setAttribute('cx', 48); c.setAttribute('cy', 48); c.setAttribute('r', 38); c.style.strokeDasharray = C; c.style.strokeDashoffset = C; sv.append(c); requestAnimationFrame(() => requestAnimationFrame(() => { c.style.strokeDashoffset = C * (1 - pct / 100); })); return box; };

/* ---------- menu lateral: trilha de módulos ---------- */
const openMods = new Set();
function renderTree() {
  const tree = $('#tree'); if (!tree) return;
  const r = (location.hash || '#home').slice(1), mm = r.match(/^(m\d+)(?:-(l\d+|quiz))?$/);
  if (mm) openMods.add(mm[1]);
  tree.replaceChildren();
  NQ.MODS.slice().sort((x, y) => x.n - y.n).forEach(m => {
    {
      const p = NQ.modProgress(m), open = openMods.has(m.id), cur = mm && mm[1] === m.id;
      const body = h('div', { class: 'les' + (open ? ' open' : '') }, h('div', {}, h('ol', {},
        h('li', {}, h('a', { href: '#' + m.id, 'aria-current': r === m.id ? 'page' : null }, h('i', {}), 'Visão geral')),
        m.lessons.map(l => h('li', {}, h('a', { href: '#' + m.id + '-' + l.id, class: S.lessons[NQ.lessonKey(m, l)] ? 'ok' : '', 'aria-current': r === m.id + '-' + l.id ? 'page' : null }, h('i', {}, S.lessons[NQ.lessonKey(m, l)] ? '✓' : ''), l.title))),
        h('li', {}, h('a', { href: '#' + m.id + '-quiz', class: 'q' + (p.quiz >= 70 ? ' ok' : ''), 'aria-current': r === m.id + '-quiz' ? 'page' : null }, h('i', {}, p.quiz >= 70 ? '✓' : ''), 'Quiz' + (p.quiz != null ? ' · ' + p.quiz + '%' : ''))))));
      const btn = h('button', { class: 'mod-b' + (p.complete ? ' done' : '') + (cur ? ' cur' : ''), type: 'button', 'aria-expanded': String(open) }, h('span', { class: 'nm' }, p.complete ? '✓' : String(m.n)), h('span', {}, m.title), (() => { const c = h('span'); c.innerHTML = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'; return c; })());
      btn.onclick = () => { const o = !body.classList.contains('open'); body.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); o ? openMods.add(m.id) : openMods.delete(m.id); };
      tree.append(btn, body);
    }
  });
  const cur = tree.querySelector('[aria-current="page"]'); if (cur && cur.scrollIntoView) { const box = $('#side'); const t = cur.getBoundingClientRect(); const b = box.getBoundingClientRect(); if (t.top < b.top + 120 || t.bottom > b.bottom - 120) cur.scrollIntoView({ block: 'center' }); }
}
NQ.tree = renderTree;
const crumbs = (...c) => h('div', { class: 'crumbs' }, c.map((x, i) => [i ? '/' : null, x.href ? h('a', { href: x.href }, x.t) : h('span', {}, x.t)]));
const domTag = d => h('span', { class: 'dtag' }, 'D' + d + ' · ' + NQ.DOMAINS[d].n);

/* ---------- ordem de estudo ---------- */
const nextStep = () => {
  for (const m of NQ.MODS) {
    for (const l of m.lessons) if (!S.lessons[NQ.lessonKey(m, l)]) return { href: '#' + m.id + '-' + l.id, label: 'Módulo ' + m.n + ' · ' + l.title };
    if (!(S.quiz[m.id] && S.quiz[m.id].best >= 70)) return { href: '#' + m.id + '-quiz', label: 'Quiz do módulo ' + m.n };
  }
  return { href: '#simulado', label: 'Fazer um simulado' };
};
const domainProgress = d => {
  const ms = NQ.MODS.filter(m => m.domain === d); if (!ms.length) return 0;
  return Math.round(ms.reduce((a, m) => { const p = NQ.modProgress(m); return a + (p.done + (p.quiz >= 70 ? 1 : 0)) / (p.total + 1); }, 0) / ms.length * 100);
};

/* ---------- conquistas ---------- */
const deck = () => {
  const out = [];
  NQ.MODS.forEach(m => m.lessons.forEach(l => (l.terms || []).forEach(([t, d]) => out.push({ key: m.id + '-' + l.id + '-' + t, t, d, m: m.id }))));
  NQ.GLOSS.forEach(g => out.push({ key: 'g-' + g.n, t: g.n, d: g.d, m: 'gl' }));
  return out;
};
const BADGES = [
  ['Primeiro passo', 'Conclua 1 lição', () => Object.keys(S.lessons).length >= 1],
  ['Fluxo mestre', 'Complete 10 fluxos animados', () => Object.keys(S.got).filter(k => k.startsWith('flow-')).length >= 10],
  ['Mão na massa', 'Conclua um laboratório', () => Object.keys(S.labs).length >= 1],
  ['Rodada perfeita', 'Jogo sem nenhum erro', () => Object.keys(S.got).some(k => k.startsWith('gamep-'))],
  ['Módulo fechado', 'Conclua um módulo inteiro', () => NQ.MODS.some(m => NQ.modProgress(m).complete)],
  ['Colecionador', 'Domine 20 cartões', () => Object.values(S.cards).filter(v => v >= 4).length >= 20],
  ['Constância', 'Estude 3 dias seguidos', () => S.streak.n >= 3],
  ['Pronto para a prova', 'Tire 70% ou mais em um simulado de 40+ questões', () => S.exams.some(e => e.pct >= 70 && e.n >= 40)],
  ['Cloud Practitioner', 'Conclua todos os módulos', () => NQ.MODS.length && NQ.MODS.every(m => NQ.modProgress(m).complete)]
];

/* ---------- HOME ---------- */
const modPct = m => { const p = NQ.modProgress(m); return Math.round((p.done + (p.quiz >= 70 ? 1 : 0)) / (p.total + 1) * 100); };
function home() {
  const nx = nextStep();
  const totalL = NQ.MODS.reduce((a, m) => a + m.lessons.length, 0), doneL = Object.keys(S.lessons).length;
  const overall = Math.round(NQ.MODS.reduce((a, m) => a + modPct(m), 0) / NQ.MODS.length);
  const art = h('div'); art.innerHTML = NQ.scene();
  const hero = h('div', { class: 'hero' },
    h('div', { class: 'card main-card' },
      h('div', {},
        h('span', { class: 'tag' }, 'AWS Certified Cloud Practitioner · CLF-C02'),
        h('h1', {}, 'Estude praticando até a prova virar ', h('em', {}, 'rotina.')),
        h('p', {}, 'Lições curtas, fluxos animados, jogos, laboratórios e simulado. Cada acerto rende XP.'),
        h('div', { class: 'row' }, h('a', { class: 'btn pri', href: nx.href }, 'Continuar: ' + nx.label)),
        h('div', { class: 'stats' }, [['65', 'questões'], ['90 min', 'de prova'], ['700/1000', 'para passar'], [doneL + '/' + totalL, 'lições feitas']].map(([a, b]) => h('span', {}, h('b', {}, a), ' ' + b)))),
      art.firstChild),
    h('div', { class: 'card prog-card' },
      h('div', { class: 'ring-row' }, ring(overall), h('div', {}, h('span', { class: 'tag' }, 'Seu progresso'), (() => { const i = NQ.rankIdx(S.xp), n2 = NQ.RANKS[i + 1]; return h('p', { style: 'margin:4px 0 0' }, h('b', {}, NQ.RANKS[i][1]), n2 ? ' · faltam ' + (n2[0] - S.xp) + ' XP para ' + n2[1] : ' · rank máximo'); })())),
      h('div', { class: 'dom' }, [1, 2, 3, 4].map(d => { const ms = NQ.MODS.filter(m => m.domain === d), p = ms.length ? Math.round(ms.reduce((a, m) => a + modPct(m), 0) / ms.length) : 0; return h('div', {}, h('span', {}, 'D' + d + ' ' + NQ.DOMAINS[d].n), h('span', { class: 'pct' }, p + '%'), h('div', { class: 'bar', title: NQ.DOMAINS[d].w + '% da prova' }, h('i', { style: 'width:' + p + '%' }))); })),
      h('p', { class: 'tag', style: 'margin:0 0 6px' }, 'Meta de hoje: ' + Math.min(NQ.todayN(), NQ.GOAL) + '/' + NQ.GOAL + ' questões' + (NQ.todayN() >= NQ.GOAL ? ' · cumprida' : '')),
      h('div', { class: 'bar', style: 'margin-bottom:12px' }, h('i', { style: 'width:' + Math.min(100, Math.round(NQ.todayN() / NQ.GOAL * 100)) + '%' })),
      h('p', { class: 'tag', style: 'margin:0' }, S.exams.length ? 'Melhor simulado: ' + Math.max(...S.exams.map(e => e.pct)) + '% (corte 70%)' : 'Nenhum simulado feito ainda')));
  const due = deck().filter(c => (S.cards[c.key] || 0) < 4 && (S.cardDue[c.key] || 0) <= Date.now()).length;
  const quick = h('div', { class: 'quick stag' },
    [['#cards', 'cards', 'Cartões', due + ' para memorizar'], ['#glossario', 'glossario', 'Serviços', 'O que cada um faz'], ['#labs', 'labs', 'Laboratórios', 'EC2, S3 e IAM sem risco'], ['#simulado', 'simulado', 'Simulado', 'No formato da prova'], ['#fracos', 'fracos', 'Pontos fracos', weakHint()]]
      .map(([href, ic, t, sub]) => h('a', { href }, h('div', { class: 'card' }, svgIcon(ic), h('h3', {}, t), h('p', { class: 'tag', style: 'margin:0' }, sub)))));
  const mapNodes = h('div', { class: 'map stag' }, NQ.MODS.slice().sort((x, y) => x.n - y.n).map(m => {
    const p = NQ.modProgress(m);
    return h('a', { class: 'card node' + (p.complete ? ' done' : ''), href: '#' + m.id },
      h('span', { class: 'num' }, 'MÓDULO ' + String(m.n).padStart(2, '0')), h('h3', {}, m.title), h('p', {}, m.blurb), h('span', { class: 'dtag' }, 'D' + m.domain + ' · ' + NQ.DOMAINS[m.domain].n),
      h('div', { class: 'meter' }, h('i', { style: 'width:' + modPct(m) + '%' })),
      h('div', { class: 'stat' }, h('span', {}, p.done + '/' + p.total + ' lições'), h('span', {}, p.quiz != null ? 'quiz ' + p.quiz + '%' : 'quiz pendente')));
  }));
  const earned = BADGES.filter(([, , f]) => f()).length;
  const badges = h('details', { class: 'fold' }, h('summary', {}, 'Conquistas ', h('span', { class: 'tag' }, earned + ' de ' + BADGES.length)), h('div', { class: 'badges' }, BADGES.map(([n, d, f]) => h('div', { class: 'badge' + (f() ? '' : ' locked'), title: d }, (f() ? '✓ ' : '') + n))));
  const listFold = h('details', { class: 'fold' }, h('summary', {}, 'Ver módulos em lista, com progresso ', h('span', { class: 'tag' }, NQ.MODS.length + ' módulos')), mapNodes);
  mount(hero, quick, h('div', { class: 'sec-title' }, h('h2', {}, 'Trilha de módulos'), h('span', { class: 'tag' }, 'clique em um hexágono para abrir')), NQ.honeycomb(null), listFold, badges);
}

/* ---------- MÓDULO ---------- */
function modulePage(m) {
  const p = NQ.modProgress(m), q = S.quiz[m.id];
  const items = m.lessons.map((l, i) => {
    const done = S.lessons[NQ.lessonKey(m, l)];
    return h('li', { class: done ? 'done' : '' }, h('span', { class: 'dot' }, done ? '✓' : String(i + 1)),
      h('a', { class: 'card', href: '#' + m.id + '-' + l.id }, h('div', {}, h('h3', {}, l.title), h('p', {}, l.goal)), h('span', { class: 'xpchip' + (done ? ' got' : '') }, done ? 'feita' : '+XP')));
  });
  items.push(h('li', { class: q && q.best >= 70 ? 'done' : '' }, h('span', { class: 'dot' }, q && q.best >= 70 ? '✓' : 'Q'),
    h('a', { class: 'card', href: '#' + m.id + '-quiz' }, h('div', {}, h('h3', {}, 'Quiz do módulo · ' + m.quiz.length + ' questões'), h('p', {}, q ? 'Melhor resultado: ' + q.best + '%. ' + (q.best >= 70 ? 'Aprovado.' : 'Tente passar de 70%.') : '10 XP por acerto e bônus de 50 XP ao passar de 70%.')), h('span', { class: 'xpchip' + (q && q.best >= 70 ? ' got' : '') }, q ? q.best + '%' : '+50 XP'))));
  mount(crumbs({ t: 'Início', href: '#home' }, { t: 'Módulo ' + m.n }),
    h('div', { class: 'mhead' }, ring(modPct(m)), h('div', {}, domTag(m.domain), h('h1', { style: 'margin:4px 0' }, m.n + '. ' + m.title), h('p', { style: 'margin:0' }, m.sub + '.'))),
    NQ.honeycomb(m.id),
    h('div', { class: 'sec-title' }, h('h2', {}, 'Lições'), h('span', { class: 'tag' }, p.done + ' de ' + p.total + ' concluídas')),
    h('ol', { class: 'tl stag' }, items));
}

/* ---------- LIÇÃO ---------- */
function blocks(list) {
  const root = h('div', { class: 'prose' });
  list.forEach(b => {
    let el;
    if (typeof b === 'string') el = b.startsWith('### ') ? h('h3', { style: 'margin-top:1.2em' }, b.slice(4)) : h('p', { html: fmt(b) });
    else if (b.t === 'ul') el = h('ul', {}, b.items.map(i => h('li', { html: fmt(i) })));
    else if (b.t === 'table') el = h('div', { class: 'tbl' }, h('table', {}, h('thead', {}, h('tr', {}, b.head.map(x => h('th', {}, x)))), h('tbody', {}, b.rows.map(r => h('tr', {}, r.map(c => h('td', { html: fmt(c) })))))));
    else if (b.t === 'img') el = NQ.visual(b.src, b.cap);
    else el = h('div', { class: 'callout ' + b.t }, h('span', { class: 'tag' }, { tip: 'Analogia', exam: 'Cai na prova', warn: 'Atenção' }[b.t]), h('p', { html: fmt(b.x) }));
    el.classList.add('rv'); root.append(el);
  });
  return root;
}
const sect = (no, id, title, xp, gotAll, ...kids) => h('section', { class: 'block rv', id }, h('div', { class: 'head' }, h('span', { class: 'no' }, no), h('h3', {}, title), h('span', { class: 'xpchip' + (gotAll ? ' got' : '') }, gotAll ? 'XP coletado' : '+' + xp + ' XP')), ...kids);

function lessonPage(m, l) {
  const key = NQ.lessonKey(m, l), i = m.lessons.indexOf(l);
  const flows = l.flows || (l.flow ? [l.flow] : []);
  const steps = [['Ler', 'top', true]];
  const main = h('div', { class: 'lesson' }, crumbs({ t: 'Início', href: '#home' }, { t: 'Módulo ' + m.n, href: '#' + m.id }, { t: l.title }), h('span', { class: 'tag' }, 'Lição ' + (i + 1) + ' de ' + m.lessons.length + ' · ' + m.title), h('h1', { id: 'top' }, l.title));
  const stepper = h('div', { class: 'stepper', role: 'group', 'aria-label': 'Etapas da lição' });
  main.append(stepper, h('div', { class: 'goal' }, h('b', {}, 'Objetivo: '), l.goal), blocks(l.blocks));
  let n = 1;
  const add = (label, id, got) => { stepper.append(h('button', { type: 'button', class: got ? 'ok' : '', onclick: () => { const t = $('#' + id); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, (got ? '✓ ' : '') + label)); };
  add('Ler', 'top', S.lessons[key]);
  if (flows.length) { const got = flows.every((f, k) => S.got['flow-' + key + '-' + k]); add('Ver', 'sec-ver', got); main.append(sect(++n - 1 + '', 'sec-ver', 'Veja funcionando', 10 * flows.length, got, ...flows.map((f, k) => h('div', { style: k ? 'margin-top:18px' : '' }, flows.length > 1 ? h('p', { class: 'tag', style: 'margin:0 0 8px' }, f.title) : null, NQ.flow(f, key + '-' + k))))); }
  if (l.game) { const got = !!S.got['game-' + key]; add('Jogar', 'sec-jogo', got); main.append(sect(String(n++), 'sec-jogo', 'Jogue: ' + l.game.title, 20, got, NQ.game(l.game, key))); }
  if (l.check) { const got = !!S.got['chk-' + key + '-0']; add('Testar', 'sec-teste', got); main.append(sect(String(n++), 'sec-teste', 'Teste rápido', 5 * l.check.length, got, NQ.quiz(l.check, { key: 'chk-' + key, label: 'Teste', pts: 5, title: 'Teste rápido' }))); }
  $$('.block .no', main).forEach((e, k) => { e.textContent = String(k + 1); });
  const nextHref = i + 1 < m.lessons.length ? '#' + m.id + '-' + m.lessons[i + 1].id : '#' + m.id + '-quiz';
  const finish = h('button', { class: 'btn pri', type: 'button' }, S.lessons[key] ? 'Lição concluída ✓' : 'Concluir lição (+15 XP)');
  finish.onclick = () => { const r = finish.getBoundingClientRect(); S.lessons[key] = 1; NQ.award('les-' + key, 15, 'lição concluída'); NQ.save(); NQ.burst(r.left + r.width / 2, r.top, 26); finish.textContent = 'Lição concluída ✓'; renderTree(); setTimeout(() => { location.hash = nextHref.slice(1); }, 650); };
  main.append(h('div', { class: 'pager' }, i > 0 ? h('a', { class: 'btn ghost', href: '#' + m.id + '-' + m.lessons[i - 1].id }, '← Lição anterior') : h('a', { class: 'btn ghost', href: '#' + m.id }, '← Módulo'), finish));
  mount(main);
}

function quizPage(m) {
  const best = S.quiz[m.id];
  const q = NQ.quiz(m.quiz.map((x, i) => Object.assign({ mod: m.id, key: m.id + '-q' + i, d: x.d || m.domain }, x)), {
    key: 'qz-' + m.id, pts: 10, title: 'Quiz do módulo ' + m.n, onFinish: r => {
      if (!best || r.pct > best.best) S.quiz[m.id] = { best: r.pct, total: r.total }; NQ.save();
      if (r.pct >= 70) NQ.award('modok-' + m.id, 50, 'quiz do módulo aprovado');
      if (r.pct === 100) NQ.award('perf-' + m.id, 25, 'gabarito!');
    }
  });
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Módulo ' + m.n, href: '#' + m.id }, { t: 'Quiz' }), h('h1', {}, 'Quiz do módulo ' + m.n), h('p', {}, 'Feedback a cada resposta. Passe de 70% para fechar o módulo.'), q);
}

/* ---------- CARTÕES (Leitner) ---------- */
function cardsPage() {
  const all = deck(); let filter = 'all';
  const wrap = h('div'); const area = h('div');
  const sel = h('select', { class: 'field', id: 'cf', 'aria-label': 'Filtrar cartões' }, h('option', { value: 'all' }, 'Todos os módulos'), NQ.MODS.map(m => h('option', { value: m.id }, 'Módulo ' + m.n + ' · ' + m.title)), h('option', { value: 'gl' }, 'Catálogo de serviços'));
  sel.onchange = () => { filter = sel.value; start(); };
  let queue = [], ix = 0, flipped = false, hits = 0;
  const start = () => {
    const pool = all.filter(c => filter === 'all' || c.m === filter);
    queue = pool.slice().sort((a, b) => (S.cards[a.key] || 0) - (S.cards[b.key] || 0) || Math.random() - .5).filter(c => (S.cards[c.key] || 0) < 4 && (S.cardDue[c.key] || 0) <= Date.now()).slice(0, 15);
    queue = shuffle(queue); ix = 0; hits = 0; draw();
  };
  const draw = () => {
    area.replaceChildren();
    const mastered = all.filter(c => (S.cards[c.key] || 0) >= 4).length;
    area.append(h('p', { class: 'tag' }, mastered + ' de ' + all.length + ' cartões dominados'));
    if (!queue.length) { area.append(h('div', { class: 'card result' }, h('h2', {}, 'Nada para memorizar aqui'), h('p', { style: 'margin:0 auto' }, 'Todos os cartões deste filtro estão dominados ou agendados para revisão. Mude o filtro ou volte amanhã.'))); return; }
    if (ix >= queue.length) { area.append(h('div', { class: 'card result' }, h('span', { class: 'tag' }, 'Rodada concluída'), h('div', { class: 'big' }, hits + '/' + queue.length), h('p', { style: 'margin:8px auto 16px' }, 'Os cartões que você errou voltam primeiro na próxima rodada.'), h('button', { class: 'btn pri', type: 'button', onclick: start }, 'Nova rodada'))); return; }
    const c = queue[ix], box = S.cards[c.key] || 0; flipped = false;
    const front = h('div', { class: 'face front' }, h('div', {}, h('span', { class: 'tag' }, 'Termo'), h('div', { class: 't' }, c.t), h('p', { class: 'tag', style: 'margin:14px auto 0' }, 'Toque para ver a definição')));
    const back = h('div', { class: 'face back', 'aria-hidden': 'true' }, h('div', {}, h('span', { class: 'tag' }, c.t), h('p', { class: 'd', style: 'margin:10px auto 0' }, c.d)));
    const face = h('button', { class: 'ff', type: 'button', 'aria-label': 'Virar cartão' }, front, back);
    const flip = h('div', { class: 'fcard-flip' }, face);
    const ans = h('div', { class: 'row', style: 'justify-content:center;margin-top:18px;visibility:hidden' },
      h('button', { class: 'btn', type: 'button', onclick: ev => rate(false, ev.currentTarget) }, 'Errei'), h('button', { class: 'btn pri', type: 'button', onclick: ev => rate(true, ev.currentTarget) }, 'Acertei'));
    face.onclick = () => { if (flipped) return; flipped = true; flip.classList.add('flipped'); back.removeAttribute('aria-hidden'); front.setAttribute('aria-hidden', 'true'); ans.style.visibility = 'visible'; };
    const rate = (ok, btn) => { S.cards[c.key] = ok ? Math.min(4, box + 1) : 1; S.cardDue[c.key] = ok ? Date.now() + [0, 1, 2, 4, 7][S.cards[c.key]] * 864e5 : 0; if (ok) { hits++; if (btn) { const r = btn.getBoundingClientRect(); NQ.burst(r.left + r.width / 2, r.top, S.cards[c.key] >= 4 ? 70 : 38); } if (S.cards[c.key] >= 4) NQ.award('card-' + c.key, 3, 'cartão dominado'); } NQ.save(); ix++; draw(); };
    area.append(h('div', { class: 'row', style: 'justify-content:space-between;margin-bottom:10px' }, h('span', { class: 'tag' }, 'Cartão ' + (ix + 1) + ' de ' + queue.length), h('div', { class: 'boxes', 'aria-label': 'Caixa ' + box }, [1, 2, 3, 4].map(n => h('span', { class: n === box ? 'act' : '' }, 'C' + n)))), flip, ans);
  };
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Cartões' }), h('h1', {}, 'Cartões de estudo'), h('p', {}, 'Repetição espaçada: acertar sobe o cartão de caixa (C1 a C4) e ele só volta depois de 1, 2, 4 e 7 dias. Errar volta para C1 e o cartão reaparece na hora. Cartão na C4 está dominado.'), h('div', { class: 'row', style: 'margin-bottom:18px' }, h('label', { for: 'cf', class: 'tag' }, 'Filtro'), sel), wrap, area);
  start();
}

/* ---------- CATÁLOGO DE SERVIÇOS ---------- */
const CAT_COL = { 'Computação': '#ff9900', 'Contêineres': '#e879f9', 'Armazenamento': '#14b8a6', 'Banco de dados': '#8c4fff', 'Rede': '#22d3ee', 'Segurança': '#4ade80', 'Governança': '#3b82f6', 'Gerenciamento': '#94a3b8', 'Custos': '#facc15', 'Analytics': '#f472b6', 'IA/ML': '#fb7185', 'Integração': '#a3e635', 'Migração': '#818cf8' };
function glossPage() {
  const cats = [...new Set(NQ.GLOSS.map(g => g.c))];
  const q = h('input', { type: 'search', id: 'gq', placeholder: 'Buscar serviço ou palavra-chave', 'aria-label': 'Buscar serviço' });
  const cat = h('select', { class: 'field', id: 'gc', 'aria-label': 'Filtrar por categoria' }, h('option', { value: '' }, 'Todas as categorias'), cats.map(c => h('option', { value: c }, c)));
  const list = h('div', { class: 'gl-wrap' }), count = h('span', { class: 'tag' });
  const draw = () => {
    const t = q.value.trim().toLowerCase(), c = cat.value;
    const rows = NQ.GLOSS.filter(g => (!c || g.c === c) && (!t || (g.n + ' ' + g.d + ' ' + g.u).toLowerCase().includes(t)));
    const order = Object.keys(CAT_COL), groups = order.concat(cats.filter(x => !order.includes(x))).map(k => [k, rows.filter(g => g.c === k)]).filter(([, r]) => r.length);
    list.replaceChildren(...groups.map(([k, r]) => h('section', { class: 'gl-sec', style: '--cc:' + (CAT_COL[k] || '#94a3b8') },
      h('h2', { class: 'gl-h' }, h('span', { class: 'gl-dot' }), k, h('span', { class: 'tag' }, r.length + (r.length === 1 ? ' serviço' : ' serviços'))),
      h('div', { class: 'gl-grid' }, r.map(g => h('div', { class: 'card gl-item' }, h('span', { class: 'pill cat' }, g.c), h('h4', {}, g.n), h('p', {}, g.d), h('p', { class: 'use' }, h('b', {}, 'Use quando: '), g.u)))))));
    count.textContent = rows.length + ' de ' + NQ.GLOSS.length + ' serviços';
  };
  q.oninput = draw; cat.onchange = draw;
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Serviços' }), h('h1', {}, 'Catálogo de serviços'), h('p', {}, 'Consulta rápida: o que cada serviço faz e a pista que o entrega na prova. Os mesmos itens viram cartões de estudo.'), h('div', { class: 'gl-tools' }, q, cat, count), list);
  draw();
}

/* ---------- LABS ---------- */
function labsHub() {
  const L = [['ec2', 'Lançar uma instância EC2', 'Escolha AMI, família e tamanho, lance, e veja o custo correr até você parar.'], ['s3', 'Bucket do S3 e classes de armazenamento', 'Envie arquivos, escolha a classe e crie uma regra de ciclo de vida.'], ['iam', 'Política do IAM com privilégio mínimo', 'Monte permissões e teste se cada ação é permitida ou negada.']];
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Labs' }), h('h1', {}, 'Laboratórios simulados'), h('p', {}, 'Parecem o console da AWS, mas rodam só aqui no navegador. Dá para errar à vontade, sem cartão e sem cobrança. Cada lab concluído vale 40 XP.'),
    h('div', { class: 'map' }, L.map(([k, t, d]) => h('a', { class: 'card node tick' + (S.labs[k] ? ' done' : ''), href: '#lab-' + k }, S.labs[k] ? h('span', { class: 'done-badge', 'aria-hidden': 'true' }, '✓') : null, h('span', { class: 'num' }, 'LAB'), h('h3', {}, t), h('p', { style: 'margin:0;color:var(--muted);font-size:.9rem' }, d), h('span', { class: 'lab-state' }, S.labs[k] ? 'Concluído · refazer' : 'Não iniciado')))),
    h('p', { class: 'tag', style: 'margin-top:20px' }, 'Quando se sentir pronto, abra uma conta gratuita da AWS e repita os mesmos passos de verdade, com alerta de orçamento ligado.'));
}
function labPage(k) {
  const T = { ec2: 'Lançar uma instância EC2', s3: 'Bucket do S3 e ciclo de vida', iam: 'Política do IAM com privilégio mínimo' };
  const box = h('div');
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Labs', href: '#labs' }, { t: T[k] }), h('h1', {}, T[k]), box);
  NQ.labs[k](box, () => { S.labs[k] = 1; NQ.award('lab-' + k, 40, 'laboratório concluído'); NQ.save(); });
}

/* ---------- SIMULADO ---------- */
function examSetup() {
  const bank = NQ.allQuestions();
  const mk = (n, mins) => h('button', { class: 'btn' + (n === 65 ? ' pri' : ''), type: 'button', onclick: () => examRun(n, mins) }, n === 65 ? 'Simulado completo (65 questões, 90 min)' : 'Treino rápido (' + n + ' questões, ' + mins + ' min)');
  const hist = S.exams.slice(-5).reverse();
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Simulado' }), h('h1', {}, 'Simulado cronometrado'), h('p', {}, 'Sem feedback durante a prova, como no exame real. Você pode marcar questões para revisar e navegar entre elas. As questões são sorteadas respeitando o peso dos domínios.'),
    h('div', { class: 'callout warn' }, h('span', { class: 'tag' }, 'Antes de começar'), h('p', {}, 'O banco tem ' + bank.length + ' questões. ' + (bank.length < 65 ? 'O simulado completo usa todas elas, repetindo nenhuma.' : 'Cada tentativa sorteia um conjunto diferente.') + ' A nota mostrada é uma estimativa: a AWS usa escala de 100 a 1000 e nota mínima de 700.')),
    h('div', { class: 'row' }, mk(20, 30), mk(40, 60), mk(65, 90)),
    hist.length ? h('div', {}, h('h2', { style: 'margin-top:30px' }, 'Últimas tentativas'), h('div', { class: 'tbl' }, h('table', {}, h('thead', {}, h('tr', {}, ['Data', 'Questões', 'Acertos', 'Estimativa'].map(x => h('th', {}, x)))), h('tbody', {}, hist.map(e => h('tr', {}, h('td', {}, e.date), h('td', {}, String(e.n)), h('td', {}, e.pct + '%'), h('td', {}, e.est + (e.pct >= 70 ? ' · acima do corte' : ' · abaixo do corte')))))))) : null);
}
function sample(bank, n) {
  const want = {}; let tot = 0;
  [1, 2, 3, 4].forEach(d => { want[d] = Math.round(n * NQ.DOMAINS[d].w / 100); tot += want[d]; });
  want[3] += n - tot;
  const pick = []; const left = [];
  [1, 2, 3, 4].forEach(d => { const pool = shuffle(bank.filter(q => q.d === d)); pick.push(...pool.slice(0, want[d])); left.push(...pool.slice(want[d])); });
  const need = Math.min(n, bank.length) - pick.length;
  if (need > 0) pick.push(...shuffle(left).slice(0, need));
  return shuffle(pick).slice(0, n);
}
function examRun(n, mins) {
  const qs = sample(NQ.allQuestions(), n);
  const ord = qs.map(q => shuffle(q.o.map((_, i) => i)));
  const ans = qs.map(() => []), flag = qs.map(() => false);
  let cur = 0, left = mins * 60, tm;
  const timer = h('span', { class: 'timer' }), nav = h('div', { class: 'qnav' }), body = h('div', { class: 'qwrap' });
  const finBtn = h('button', { class: 'btn sm pri', type: 'button', hidden: true, onclick: () => { const un = ans.filter(a => !a.length).length; if (!un || confirm2(un)) finish(); } }, 'Finalizar simulado');
  const cnt = h('span', { class: 'tag exam-cnt' });
  const fmtT = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const tick = () => { timer.textContent = fmtT(left); timer.classList.toggle('low', left < 300); if (left-- <= 0) { clearInterval(tm); finish(); } };
  const drawNav = () => { const nOk = ans.filter(a => a.length).length; cnt.textContent = nOk + '/' + qs.length + ' respondidas'; finBtn.hidden = nOk < qs.length; nav.replaceChildren(...qs.map((_, i) => h('button', { type: 'button', class: (ans[i].length ? 'ans ' : '') + (flag[i] ? 'flag ' : '') + (i === cur ? 'cur' : ''), 'aria-label': 'Ir para a questão ' + (i + 1) + (ans[i].length ? ', respondida' : ', sem resposta') + (flag[i] ? ', marcada para revisar' : ''), onclick: () => { cur = i; draw(); } }, String(i + 1)))); };
  const draw = () => {
    drawNav(); const q = qs[cur], multi = NQ.isMulti(q); body.replaceChildren();
    body.append(h('div', { class: 'qhead' }, h('span', { class: 'tag' }, 'Questão ' + (cur + 1) + ' de ' + qs.length), h('button', { class: 'btn sm ghost', type: 'button', onclick: () => { flag[cur] = !flag[cur]; draw(); } }, flag[cur] ? 'Desmarcar revisão' : 'Marcar para revisar')), h('div', { class: 'qtext', html: fmt(q.q) }));
    if (multi) body.append(h('span', { class: 'qmulti' }, 'Selecione ' + q.a.length + ' alternativas'));
    body.append(h('div', { class: 'opts' }, ord[cur].map((oi, pos) => {
      const on = ans[cur].includes(oi);
      return h('button', { type: 'button', class: 'opt' + (on ? ' sel' : ''), onclick: () => { const a = ans[cur]; const at = a.indexOf(oi); if (multi) { if (at >= 0) a.splice(at, 1); else if (a.length < q.a.length) a.push(oi); } else ans[cur] = [oi]; draw(); } }, h('span', { class: 'l' }, 'ABCDE'[pos]), h('span', { html: fmt(q.o[oi]) }));
    })));
    body.append(h('div', { class: 'pager' }, h('button', { class: 'btn ghost', type: 'button', disabled: cur === 0, onclick: () => { cur--; draw(); } }, '← Anterior'),
      cur < qs.length - 1 ? h('button', { class: 'btn', type: 'button', onclick: () => { cur++; draw(); } }, 'Próxima →') : h('button', { class: 'btn pri', type: 'button', onclick: () => { const un = ans.filter(a => !a.length).length; if (!un || confirm2(un)) finish(); } }, 'Finalizar simulado')));
  };
  const confirm2 = un => { if (body.querySelector('.cf')) return false; const c = h('div', { class: 'callout warn cf' }, h('p', {}, 'Faltam ' + un + ' questões sem resposta. Finalizar mesmo assim?'), h('div', { class: 'row' }, h('button', { class: 'btn sm pri', type: 'button', onclick: finish }, 'Sim, finalizar'), h('button', { class: 'btn sm ghost', type: 'button', onclick: () => c.remove() }, 'Voltar'))); body.append(c); return false; };
  const finish = () => {
    clearInterval(tm);
    let ok = 0; const byD = { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0] }; const miss = [];
    qs.forEach((q, i) => { const r = NQ.isRight(q, ans[i]); byD[q.d][1]++; if (r) { ok++; byD[q.d][0]++; } else miss.push(i); });
    qs.forEach((q, i) => NQ.rec(q, NQ.isRight(q, ans[i])));
    const pct = Math.round(ok / qs.length * 100), est = Math.round(100 + pct * 9);
    S.exams.push({ date: new Date().toLocaleDateString('pt-BR'), n: qs.length, pct, est }); NQ.save();
    NQ.award('exam-' + Date.now(), ok * 2, 'simulado concluído');
    mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Simulado', href: '#simulado' }, { t: 'Resultado' }),
      h('div', { class: 'card result' }, h('span', { class: 'tag' }, 'Resultado do simulado'), h('div', { class: 'big' }, pct + '%'), h('p', { style: 'margin:8px auto' }, ok + ' de ' + qs.length + ' certas. Nota estimada: ' + est + ' de 1000. ' + (pct >= 70 ? 'Acima do corte de 700.' : 'Abaixo do corte de 700. Revise os domínios mais fracos.')), h('div', { class: 'row', style: 'justify-content:center' }, h('a', { class: 'btn pri', href: '#simulado' }, 'Novo simulado'), h('a', { class: 'btn', href: '#fracos' }, 'Treinar pontos fracos'), h('a', { class: 'btn', href: '#home' }, 'Voltar ao mapa'))),
      h('h2', { style: 'margin-top:26px' }, 'Por domínio'), h('div', { class: 'dom card' }, [1, 2, 3, 4].map(d => { const [a, b] = byD[d]; const p = b ? Math.round(a / b * 100) : 0; return h('div', {}, h('span', {}, 'D' + d + ' ' + NQ.DOMAINS[d].n + ' · peso ' + NQ.DOMAINS[d].w + '%' + (b ? '' : ' (sem questões)')), h('span', { class: 'pct' }, b ? a + '/' + b : '-'), h('div', { class: 'bar' }, h('i', { style: 'width:' + p + '%' }))); })),
      h('h2', { style: 'margin-top:26px' }, 'Revisão dos erros (' + miss.length + ')'),
      h('div', { style: 'display:grid;gap:14px' }, miss.map(i => { const q = qs[i], A = NQ.isMulti(q) ? q.a : [q.a]; return h('div', { class: 'card' }, h('span', { class: 'tag' }, 'Questão ' + (i + 1) + ' · ' + NQ.srcName(q)), h('p', { class: 'qtext', style: 'margin-top:8px', html: fmt(q.q) }), h('p', { html: '<b>Sua resposta:</b> ' + (ans[i].length ? ans[i].map(x => fmt(q.o[x])).join('; ') : 'em branco') }), h('div', { class: 'expl' }, h('b', {}, 'Certa: '), A.map(x => q.o[x]).join('; '), h('br'), h('span', { html: fmt(q.e || '') })), studyLink(q)); })));
  };
  const legend = h('div', { class: 'qleg' }, h('span', {}, h('i', { class: 'k ans' }), 'Respondida'), h('span', {}, h('i', { class: 'k flag' }), 'Marcada'), h('span', {}, h('i', { class: 'k cur' }), 'Atual'), h('span', {}, h('i', { class: 'k' }), 'Em branco'));
  mount(h('div', { class: 'exam-bar' }, h('span', { class: 'tag' }, qs.length + ' questões'), cnt, timer, h('span', { class: 'exam-act' }, finBtn, h('button', { class: 'btn sm ghost', type: 'button', onclick: () => { clearInterval(tm); finish(); } }, 'Encerrar agora'))), nav, legend, body);
  tick(); tm = setInterval(tick, 1000); draw();
}


/* ---------- PONTOS FRACOS ---------- */
const TOPIC_MOD = { 'Benefícios da nuvem': 'm1', 'Alta disponibilidade': 'm4', 'Infraestrutura global': 'm4', 'Well-Architected': 'm13', 'Projeto de sistemas': 'm13', 'CAF': 'm12', 'Migração': 'm12', 'Economia da nuvem': 'm1', 'Responsabilidades': 'm9', 'Computação sem servidor': 'm3', 'Custo e desempenho': 'm11', 'Cloud Computing': 'm1', 'IAM': 'm9', 'Criptografia': 'm9', 'Proteção contra ameaças': 'm9', 'Boas práticas': 'm9', 'Suporte à segurança': 'm9', 'Responsabilidade compartilhada': 'm9', 'Organizations': 'm10', 'Auditoria e conformidade': 'm10', 'Rede e segurança': 'm5', 'EC2': 'm2', 'ELB': 'm2', 'Contêineres': 'm3', 'Computação': 'm3', 'Lambda': 'm3', 'Mensageria': 'm3', 'API': 'm3', 'S3': 'm6', 'EBS': 'm6', 'EFS': 'm6', 'FSx': 'm6', 'Armazenamento': 'm6', 'RDS': 'm7', 'Aurora': 'm7', 'DynamoDB': 'm7', 'Redshift': 'm7', 'ElastiCache': 'm7', 'Bancos de dados': 'm7', 'VPC': 'm5', 'Conectividade': 'm5', 'Route 53': 'm4', 'CloudFront': 'm4', 'Global Accelerator': 'm4', 'Automação': 'm4', 'Streaming': 'm8', 'Analytics': 'm8', 'IA/ML': 'm8', 'Monitoramento': 'm10', 'Outros serviços': 'm13', 'Modelos de preço': 'm11', 'Ferramentas de custo': 'm11', 'Faturamento': 'm11', 'Suporte': 'm11', 'Preços de serviços': 'm11' };
const modOf = q => q.mod && q.mod !== 'bank' ? q.mod : (TOPIC_MOD[q.t] || null);
const topicOf = q => q.mod && q.mod !== 'bank' ? (NQ.mod(q.mod) ? 'Módulo ' + NQ.mod(q.mod).n + ' · ' + NQ.mod(q.mod).title : q.mod) : q.t;
function studyLink(q) { const id = modOf(q), m = id && NQ.mod(id); return m ? h('p', { style: 'margin:10px 0 0' }, h('a', { class: 'btn sm ghost', href: '#' + m.id }, 'Estudar: módulo ' + m.n + ' · ' + m.title)) : null; }
function weakStats() {
  const all = NQ.allQuestions(), st = S.qstat || {};
  const dom = { 1: { ok: 0, bad: 0, seen: 0, tot: 0 }, 2: { ok: 0, bad: 0, seen: 0, tot: 0 }, 3: { ok: 0, bad: 0, seen: 0, tot: 0 }, 4: { ok: 0, bad: 0, seen: 0, tot: 0 } }, top = {};
  all.forEach(q => {
    const s = st[q.key], D = dom[q.d]; if (!D) return; D.tot++;
    const tk = topicOf(q), T = top[tk] || (top[tk] = { name: tk, d: q.d, ok: 0, bad: 0, mod: modOf(q) });
    if (s) { D.seen++; D.ok += s.ok; D.bad += s.bad; T.ok += s.ok; T.bad += s.bad; }
  });
  return { all, st, dom, top: Object.values(top) };
}
function weakHint() { const n = Object.keys(S.qstat || {}).length; return n ? n + ' questões já respondidas' : 'Descubra onde errar menos'; }
function pickWeak(n, filter) {
  const { all, st } = weakStats(), now = Date.now(), W = NQ.DOMAINS;
  const scored = all.filter(q => !filter || filter(q)).map(q => {
    const s = st[q.key], pw = s ? (s.bad + 1) / (s.ok + s.bad + 2) : 0.5;
    let sc = pw * (0.6 + W[q.d].w / 30 * 0.4) + Math.random() * 0.15;
    if (s && s.last === false) sc += 0.3;
    if (s && s.last === true && now - s.t < 864e5) sc -= 0.35;
    if (!s) sc -= 0.05;
    return { q, sc };
  }).sort((a, b) => b.sc - a.sc);
  const per = {}, out = [];
  for (const x of scored) { const k = x.q.t || x.q.mod; per[k] = (per[k] || 0) + 1; if (per[k] <= 3) out.push(x.q); if (out.length >= n) break; }
  return shuffle(out);
}
function weakPage() {
  const { dom, top, st } = weakStats();
  const answered = Object.keys(st).length;
  const missedNow = NQ.allQuestions().filter(q => st[q.key] && st[q.key].last === false);
  const run = (qs, title) => mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Pontos fracos', href: '#fracos' }, { t: title }), h('h1', {}, title), h('p', {}, 'Feedback a cada resposta. O que você erra volta mais vezes nas próximas sessões.'), NQ.quiz(qs, { key: null, title, onFinish: () => NQ.save() }));
  const acc = o => (o.ok + o.bad) ? Math.round(o.ok / (o.ok + o.bad) * 100) : null;
  const need = [1, 2, 3, 4].filter(d => acc(dom[d]) !== null).sort((x, y) => (100 - acc(dom[y])) * NQ.DOMAINS[y].w - (100 - acc(dom[x])) * NQ.DOMAINS[x].w);
  const first = need[0];
  const domRows = [1, 2, 3, 4].map(d => { const D = dom[d], a = acc(D); return h('div', {}, h('span', {}, 'D' + d + ' ' + NQ.DOMAINS[d].n + ' · peso ' + NQ.DOMAINS[d].w + '%' + (d === first && a < 90 ? ' · prioridade' : '')), h('span', { class: 'pct' }, a === null ? 'sem dados' : a + '% · ' + D.seen + '/' + D.tot + ' vistas'), h('div', { class: 'bar' }, h('i', { style: 'width:' + (a || 0) + '%' }))); });
  const weakTop = top.filter(t => t.ok + t.bad >= 2).map(t => Object.assign({ a: acc(t) }, t)).filter(t => t.a < 80).sort((x, y) => x.a - y.a || y.bad - x.bad).slice(0, 8);
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Pontos fracos' }), h('h1', {}, 'Treino de pontos fracos'),
    h('p', {}, 'Cada questão respondida no site (quizzes dos módulos, treino e simulados) entra no seu histórico. Aqui o site monta sessões com o que você mais erra, dando mais peso aos domínios que valem mais na prova.'),
    answered ? null : h('div', { class: 'callout warn' }, h('span', { class: 'tag' }, 'Comece por aqui'), h('p', {}, 'Ainda não há histórico. Faça um quiz de módulo ou um simulado rápido e volte. Enquanto isso, o treino abaixo sorteia questões variadas.')),
    h('div', { class: 'row', style: 'margin:16px 0' },
      h('button', { class: 'btn pri', type: 'button', onclick: () => run(pickWeak(15), 'Treino de pontos fracos') }, answered ? 'Treinar pontos fracos (15 questões)' : 'Treino variado (15 questões)'),
      missedNow.length ? h('button', { class: 'btn', type: 'button', onclick: () => run(shuffle(missedNow).slice(0, 20), 'Refazer o que errei') }, 'Refazer o que errei (' + Math.min(20, missedNow.length) + ')') : null),
    h('h2', {}, 'Desempenho por domínio'), h('div', { class: 'dom card' }, domRows),
    weakTop.length ? h('div', {}, h('h2', { style: 'margin-top:26px' }, 'Tópicos para reforçar'),
      h('div', { class: 'tbl' }, h('table', {}, h('thead', {}, h('tr', {}, ['Tópico', 'Acertos', 'Ação'].map(x => h('th', {}, x)))),
        h('tbody', {}, weakTop.map(t => h('tr', {}, h('td', {}, t.name), h('td', {}, t.a + '% (' + t.ok + '/' + (t.ok + t.bad) + ')'),
          h('td', {}, h('button', { class: 'btn sm', type: 'button', onclick: () => run(pickWeak(10, q => topicOf(q) === t.name), 'Treino: ' + t.name) }, 'Treinar'), ' ', t.mod && NQ.mod(t.mod) ? h('a', { class: 'btn sm ghost', href: '#' + t.mod }, 'Estudar') : null))))))) : null,
    answered ? h('p', { class: 'tag', style: 'margin-top:20px' }, 'Seu histórico fica salvo neste navegador.') : null);
}


/* ---------- BACKUP DO PROGRESSO ---------- */
function backupBox() {
  const ta = h('textarea', { class: 'field', rows: 4, style: 'width:100%;font:12px var(--f-mono)', 'aria-label': 'Código do progresso', placeholder: 'Cole aqui um código de progresso para importar' });
  const msg = h('p', { class: 'tag', style: 'margin:8px 0 0' });
  const say = t => { msg.textContent = t; };
  const exp = () => { ta.value = 'NQ1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); ta.focus(); ta.select(); try { navigator.clipboard.writeText(ta.value).then(() => say('Código copiado. Guarde em um lugar seguro.'), () => say('Selecionei o código: copie com Ctrl+C.')); } catch (e) { say('Selecionei o código: copie com Ctrl+C.'); } };
  const imp = () => {
    try {
      const t = ta.value.trim(); if (!t.startsWith('NQ1:')) throw new Error('formato');
      const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(4)))));
      if (typeof o !== 'object' || o === null || typeof o.xp !== 'number' || typeof o.got !== 'object') throw new Error('conteúdo');
      Object.assign(S, o); NQ.save(); say('Progresso importado. Recarregando…'); setTimeout(() => location.reload(), 600);
    } catch (e) { say('Código inválido. Cole o código completo, começando com NQ1:'); }
  };
  return h('div', {}, h('h2', { style: 'margin-top:30px' }, 'Seu progresso'),
    h('p', {}, 'O progresso fica salvo só neste navegador. Para levar para outro aparelho ou guardar uma cópia, exporte o código e importe lá.'),
    ta, h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn', type: 'button', onclick: exp }, 'Exportar código'), h('button', { class: 'btn ghost', type: 'button', onclick: imp }, 'Importar código')), msg);
}

/* ---------- PLANO ---------- */
function planPage() {
  const W = [['Semana 1', 'Módulos 1 e 2', 'Conceitos de nuvem, EC2 e preços. Faça o Lab EC2. Meta: quiz dos dois módulos acima de 70%.'], ['Semana 2', 'Módulos 3 e 4', 'Lambda, contêineres, Regiões e CloudFormation. Cartões todos os dias, 15 minutos.'], ['Semana 3', 'Módulos 5 e 6', 'VPC, segurança de rede e armazenamento. Faça o Lab S3.'], ['Semana 4', 'Módulos 7 e 8', 'Bancos de dados, IA/ML e analytics. Atenção às pistas de cada serviço.'], ['Semana 5', 'Módulos 9 e 10', 'Segurança (30% da prova) e governança. Faça o Lab IAM. Refaça os erros.'], ['Semana 6', 'Módulos 11 a 13', 'Preços, suporte, migração e arquitetura (Well-Architected). Dois simulados completos antes de agendar.']];
  const curWeek = S.start ? Math.min(W.length - 1, Math.floor((Date.now() - S.start) / (7 * 864e5))) : -1;
  mount(crumbs({ t: 'Mapa', href: '#home' }, { t: 'Plano' }), h('h1', {}, 'Plano de 6 semanas'), h('p', {}, 'Cerca de 8 horas por semana. Ajuste o ritmo à sua rotina, o que importa é a constância.'),
    h('ol', { class: 'tl stag' }, W.map(([a, b, c], wi) => h('li', { class: wi === curWeek ? 'now' : '' }, h('span', { class: 'dot' }, a.replace('Semana ', 'S')),
      h('div', { class: 'card tlc' }, h('div', {}, h('h3', {}, b, wi === curWeek ? h('span', { class: 'tag', style: 'margin-left:10px' }, 'você está aqui') : null), h('p', {}, c)))))),
    h('p', { class: 'tag', style: 'margin-top:16px' }, 'Meta diária sugerida: ' + NQ.GOAL + ' questões (hoje: ' + NQ.todayN() + ') e 10 minutos de cartões.'),
    h('h2', { style: 'margin-top:30px' }, 'Estratégia para o dia da prova'),
    h('div', { class: 'callout exam' }, h('span', { class: 'tag' }, 'Cai na prova'), h('ul', { style: 'margin:0;padding-left:1.2em' },
      ['Leia a pergunta inteira e destaque palavras como MELHOR, MENOR CUSTO, MENOS ESFORÇO OPERACIONAL e ALTA DISPONIBILIDADE.', 'Elimine duas alternativas absurdas antes de decidir.', 'Em questões de "selecione DUAS", cada uma precisa estar certa. Não há nota parcial.', 'Nunca deixe em branco: não há penalidade por erro.', 'Marque as dúvidas e volte no fim. Você tem cerca de 1 minuto e 20 segundos por questão.'].map(t => h('li', {}, t)))),
    backupBox(),
    h('h2', { style: 'margin-top:30px' }, 'Fontes oficiais'),
    h('ul', { class: 'prose' }, [['Guia oficial do exame CLF-C02', 'https://docs.aws.amazon.com/aws-certification/latest/examguides/cloud-practitioner-02.html'], ['AWS Skill Builder', 'https://skillbuilder.aws/'], ['Calculadora de preços da AWS', 'https://calculator.aws/'], ['Nível gratuito da AWS', 'https://aws.amazon.com/free/']].map(([t, u]) => h('li', {}, h('a', { href: u, target: '_blank', rel: 'noopener' }, t)))));
}

/* ---------- PÁGINAS LEGAIS ---------- */
const LEGAL_UPDATED = '24/12/2026';
const LEGAL = {
  termos: ['Termos de uso', [
    ['1. Aceite', 'Ao usar o Nuvem Quest você concorda com estes termos. Se não concordar, não use o site.'],
    ['2. O que é o site', 'O Nuvem Quest é uma ferramenta gratuita de estudo, em formato de jogo, para quem se prepara para o exame AWS Certified Cloud Practitioner (CLF-C02). Reúne lições, fluxos animados, cartões, laboratórios simulados e simulados.'],
    ['3. Sem afiliação com a AWS', 'Este é um projeto independente. Não é afiliado, patrocinado, aprovado nem endossado pela Amazon Web Services nem pela Amazon.com, Inc. "AWS", "Amazon Web Services", os nomes dos serviços e "AWS Certified Cloud Practitioner" são marcas de seus respectivos titulares e aparecem aqui apenas para identificar o conteúdo estudado.'],
    ['4. Sem garantia de aprovação', 'O conteúdo é educacional e foi preparado com base em material de estudo do curso e no guia do exame, mas pode conter erros ou ficar desatualizado, pois preços, planos de suporte e serviços da AWS mudam. As notas dos simulados são estimativas. Não garantimos aprovação no exame. Confira sempre a documentação e o guia oficial da AWS antes de agendar a prova.'],
    ['5. Uso permitido', 'O uso é pessoal e não comercial. Você pode estudar, exportar e importar o seu próprio progresso e compartilhar o link do site. Não é permitido copiar, revender, redistribuir ou publicar o conteúdo, o código ou o design do site sem autorização, nem tentar prejudicar o funcionamento do serviço.'],
    ['6. Direitos autorais', 'Os textos de apoio, o código, o design e a organização do site são protegidos por direitos autorais, e todos os direitos são reservados. O conteúdo e as marcas da AWS pertencem à Amazon e a suas afiliadas, e as questões oficiais do curso pertencem aos seus titulares.'],
    ['7. Limitação de responsabilidade', 'O site é oferecido "como está", sem garantias de disponibilidade contínua ou de ausência de erros. Na extensão permitida pela lei, não nos responsabilizamos por decisões tomadas com base no conteúdo, por perda de progresso salvo no navegador (faça backup pela página Plano de estudo) nem por danos indiretos.'],
    ['8. Alterações', 'Podemos atualizar estes termos e o conteúdo do site a qualquer momento. A data da última atualização aparece no fim da página.'],
    ['9. Lei aplicável', 'Estes termos seguem a legislação brasileira.']
  ]],
  privacidade: ['Política de privacidade', [
    ['1. Resumo', 'O Nuvem Quest não exige cadastro nem login e não coleta seus dados pessoais em um servidor próprio. Seu progresso fica salvo apenas no seu navegador.'],
    ['2. Que dados ficam no seu navegador', 'XP, lições concluídas, respostas e histórico de questões, cartões, laboratórios, simulados, preferência de tema e sequência de estudo. Esses dados ficam no armazenamento local do navegador (localStorage), no seu dispositivo, e não são enviados a nós.'],
    ['3. Dados técnicos de acesso', 'Para entregar o site, o serviço de hospedagem e a rede que o disponibilizam podem registrar dados técnicos padrão de acesso, como endereço IP, tipo de navegador e horário. Esse tratamento é feito pelo provedor, conforme a política dele.'],
    ['4. Serviços de terceiros', 'As fontes de texto (Sora, Inter e JetBrains Mono) são carregadas do Google Fonts. Ao carregá-las, seu navegador se conecta aos servidores do Google, que podem receber seu endereço IP e dados do navegador, de acordo com a política de privacidade do Google. O site não usa anúncios, ferramentas de análise nem pixels de rastreamento.'],
    ['5. Backup do progresso', 'O código de backup da página Plano de estudo é gerado no seu navegador e fica sob seu controle. Quem tiver esse código consegue importar seu progresso, então guarde-o com cuidado.'],
    ['6. Seus direitos (LGPD)', 'Como o site não mantém seus dados em servidor próprio, você controla tudo pelo navegador: para apagar o progresso, limpe os dados do site nas configurações do navegador. Para dúvidas sobre privacidade, use o mesmo canal pelo qual você recebeu o link do site.'],
    ['7. Crianças e adolescentes', 'O site não é direcionado a menores de 13 anos e não coleta dados pessoais de ninguém.'],
    ['8. Alterações', 'Esta política pode ser atualizada. A data da última atualização aparece no fim da página.']
  ]],
  cookies: ['Política de cookies', [
    ['1. Não usamos cookies de rastreamento', 'O Nuvem Quest não usa cookies de publicidade, de análise de audiência nem de perfil de usuário, e não define cookies próprios.'],
    ['2. Armazenamento local (essencial)', 'Para funcionar, o site usa o armazenamento local do navegador (localStorage) com a chave nuvem-quest-clf-c02-v1. Ele guarda seu progresso, suas respostas e a escolha de tema claro ou escuro. É necessário para o funcionamento e fica só no seu dispositivo.'],
    ['3. Terceiros', 'As fontes são carregadas do Google Fonts. Essa requisição expõe seu endereço IP ao Google, e a política do Google vale para esse tratamento.'],
    ['4. Como gerenciar', 'Você pode apagar o armazenamento local e os cookies a qualquer momento nas configurações do navegador (privacidade ou dados do site). Ao fazer isso, o progresso salvo neste navegador é perdido. Faça um backup antes, na página Plano de estudo.']
  ]],
  aviso: ['Aviso legal', [
    ['Projeto independente', 'O Nuvem Quest é um material de estudo independente e não tem relação oficial com a Amazon Web Services, a Amazon.com, Inc. ou suas afiliadas.'],
    ['Marcas', 'AWS, Amazon Web Services, AWS Certified Cloud Practitioner, CLF-C02 e os nomes dos serviços citados são marcas ou nomes comerciais de seus respectivos titulares, usados aqui só para identificar o assunto de estudo.'],
    ['Conteúdo educacional', 'O conteúdo se baseia no material do curso AWS Cloud Practitioner Essentials e no guia oficial do exame CLF-C02, e foi revisado em 24/12/2026. Preços, regras do nível gratuito, planos de suporte e serviços mudam. Confira sempre a documentação oficial da AWS e o guia do exame antes de decidir qualquer coisa ou agendar a prova.'],
    ['Direitos autorais', '© 2026 Nuvem Quest. Todos os direitos reservados. É proibida a reprodução, a distribuição ou o uso comercial do conteúdo, do código ou do design sem autorização prévia.']
  ]]
};
function legalPage(k) {
  const [title, secs] = LEGAL[k];
  mount(crumbs({ t: 'Início', href: '#home' }, { t: title }), h('h1', {}, title),
    h('div', { class: 'prose legal' }, secs.map(([t, d]) => h('section', {}, h('h2', {}, t), h('p', {}, d))), h('p', { class: 'tag' }, 'Última atualização: ' + LEGAL_UPDATED)),
    h('div', { class: 'row', style: 'margin-top:20px' }, Object.keys(LEGAL).filter(x => x !== k).map(x => h('a', { class: 'btn sm', href: '#' + x }, LEGAL[x][0]))));
}

/* ---------- rotas ---------- */
function route() {
  const r = (location.hash || '#home').slice(1);
  const key = r.startsWith('lab') ? 'labs' : /^m\d+/.test(r) ? '' : r;
  $$('#nav a').forEach(a => a.getAttribute('aria-current') && a.removeAttribute('aria-current'));
  const act = $('#nav a[data-k="' + key + '"]'); if (act) act.setAttribute('aria-current', 'page');
  let mm;
  if ((mm = r.match(/^(m\d+)-quiz$/)) && NQ.mod(mm[1])) return quizPage(NQ.mod(mm[1]));
  if ((mm = r.match(/^(m\d+)-(l\d+)$/)) && NQ.mod(mm[1])) { const m = NQ.mod(mm[1]), l = m.lessons.find(x => x.id === mm[2]); if (l) return lessonPage(m, l); }
  if ((mm = r.match(/^(m\d+)$/)) && NQ.mod(mm[1])) return modulePage(NQ.mod(mm[1]));
  if ((mm = r.match(/^lab-(ec2|s3|iam)$/))) return labPage(mm[1]);
  if (LEGAL[r]) return legalPage(r);
  ({ cards: cardsPage, glossario: glossPage, labs: labsHub, simulado: examSetup, fracos: weakPage, plano: planPage }[r] || home)();
}
const THEME_ICON = { dark: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>', light: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.2 5.2L7 7M17 17l1.8 1.8M18.8 5.2L17 7M7 17l-1.8 1.8"/>' };
const applyTheme = () => {
  if (S.theme) document.documentElement.dataset.theme = S.theme; else delete document.documentElement.dataset.theme;
  const k = (S.theme || 'dark'), b = $('#theme');
  b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + THEME_ICON[k] + '</svg><span>' + (k === 'dark' ? 'Escuro' : 'Claro') + '</span>';
  b.setAttribute('aria-label', 'Tema ' + (k === 'dark' ? 'escuro' : 'claro') + ' ativo. Alternar para o tema ' + (k === 'dark' ? 'claro' : 'escuro'));
};
$('#theme').onclick = () => { const dark = (S.theme || 'dark') === 'dark'; S.theme = dark ? 'light' : 'dark'; applyTheme(); NQ.save(); };
applyTheme(); NQ.renderHud();
const burger = $('#burger'), setMenu = on => { document.body.classList.toggle('menu', on); burger.setAttribute('aria-expanded', String(on)); };
burger.onclick = () => setMenu(!document.body.classList.contains('menu'));
$('#scrim').onclick = () => setMenu(false);
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
const rp = $('#rp');
addEventListener('scroll', () => { const d = document.documentElement; const max = d.scrollHeight - innerHeight; rp.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%'; }, { passive: true });
addEventListener('hashchange', () => { NQ.renderHud(); route(); });
route();
})();
