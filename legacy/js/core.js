'use strict';
/* Núcleo: estado salvo no navegador, XP, ranks e utilitários de DOM */
const NQ = window.NQ = { MODS: [], GLOSS: [] };

NQ.DOMAINS = {
  1: { n: 'Conceitos de nuvem', w: 24 },
  2: { n: 'Segurança e conformidade', w: 30 },
  3: { n: 'Tecnologia e serviços de nuvem', w: 34 },
  4: { n: 'Cobrança, preços e suporte', w: 12 }
};
NQ.RANKS = [
  [0, 'Explorador'], [150, 'Aprendiz de Nuvem'], [400, 'Operador'], [800, 'Construtor'],
  [1300, 'Arquiteto Jr.'], [1900, 'Arquiteto'], [2600, 'Cloud Practitioner']
];

const KEY = 'nuvem-quest-clf-c02-v1';
const blank = () => ({ xp: 0, got: {}, lessons: {}, quiz: {}, cards: {}, labs: {}, exams: [], qstat: {}, cardDue: {}, iso: true, start: null, daily: { d: null, n: 0 }, streak: { last: null, n: 0 }, theme: null });
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* sem armazenamento */ }
if (!S.start) S.start = Date.now();
NQ.S = S;
NQ.GOAL = 15;
NQ.todayN = () => { const t = new Date().toDateString(); return S.daily && S.daily.d === t ? S.daily.n : 0; };
NQ.rec = (q, ok) => { if (!q || !q.key) return; { const t = new Date().toDateString(); if (!S.daily || S.daily.d !== t) S.daily = { d: t, n: 0 }; S.daily.n++; if (!S.start) S.start = Date.now(); } const s = S.qstat[q.key] || (S.qstat[q.key] = { ok: 0, bad: 0, last: null, t: 0 }); if (ok) s.ok++; else s.bad++; s.last = !!ok; s.t = Date.now(); };
NQ.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignora */ } };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in (attrs || {})) {
    const v = attrs[k];
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat(9).forEach(c => { if (c == null || c === false) return; e.append(c.nodeType ? c : document.createTextNode(c)); });
  return e;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* texto simples: **negrito**, `código`, quebra de linha */
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
Object.assign(NQ, { $, $$, h, esc, fmt, shuffle });

let toastT;
NQ.toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); };

NQ.rankIdx = xp => { let i = 0; NQ.RANKS.forEach((r, k) => { if (xp >= r[0]) i = k; }); return i; };
/* contador animado do XP */
let shownXp = null;
const countTo = (el, to, from) => {
  if (from == null || from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = to + ' XP'; return; }
  const t0 = performance.now(), d = 700;
  const step = now => { const p = Math.min(1, (now - t0) / d); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))) + ' XP'; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
};
const FRASES = ['Bora estudar!', 'Um passo de cada vez.', 'Quem pratica, grava.', 'Errar no quiz sai de graça.', 'Foco na próxima lição.', 'Constância ganha da pressa.'];
NQ.renderHud = () => {
  const i = NQ.rankIdx(S.xp), cur = NQ.RANKS[i][0], nxt = NQ.RANKS[i + 1] ? NQ.RANKS[i + 1][0] : cur;
  $('#rank').textContent = NQ.RANKS[i][1];
  const pct = nxt === cur ? 100 : Math.round((S.xp - cur) / (nxt - cur) * 100);
  $('#xpfill').style.width = pct + '%';
  $('#xpbar').setAttribute('aria-valuenow', pct);
  countTo($('#xpn'), S.xp, shownXp); shownXp = S.xp;
  $('#xpmini').textContent = S.xp + ' XP';
  $('#xpnext').textContent = NQ.RANKS[i + 1] ? 'faltam ' + (nxt - S.xp) + ' XP' : 'rank máximo';
  $('#streak').textContent = S.streak.n ? S.streak.n + (S.streak.n === 1 ? ' dia' : ' dias') + ' seguidos' : '';
  if (NQ.tree) NQ.tree();
  const nv = $('#nuvi'); if (nv && !nv.dataset.t) { nv.dataset.t = 1; nv.textContent = FRASES[Math.floor(Math.random() * FRASES.length)]; }
};
/* confete leve (some sozinho) */
NQ.burst = (x, y, n = 18) => {
  const fx = $('#fx'); if (!fx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cols = ['#4ade80', '#22d3ee', '#2563eb', '#ff9900', '#8c4fff'];
  for (let k = 0; k < n; k++) {
    const e = document.createElement('span'), a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 190;
    e.style.cssText = `left:${x}px;top:${y}px;background:${cols[k % cols.length]};--dx:${Math.cos(a) * v}px;--dy:${Math.sin(a) * v - 60 + 170}px;--rot:${Math.random() * 720 - 360}deg`;
    fx.append(e); setTimeout(() => e.remove(), 1300);
  }
};
/* concede XP uma única vez por chave */
NQ.award = (key, xp, msg) => {
  if (S.got[key]) return false;
  const before = NQ.rankIdx(S.xp);
  S.got[key] = xp; S.xp += xp;
  NQ.touchStreak(); NQ.save(); NQ.renderHud();
  const after = NQ.rankIdx(S.xp);
  NQ.toast(after > before ? 'Novo rank: ' + NQ.RANKS[after][1] + ' (+' + xp + ' XP)' : '+' + xp + ' XP' + (msg ? ' · ' + msg : ''));
  if (after > before) NQ.burst(innerWidth / 2, innerHeight / 3, 60); else if (xp >= 10) NQ.burst(innerWidth / 2, innerHeight - 70, 14);
  return true;
};
NQ.touchStreak = () => {
  const today = new Date().toISOString().slice(0, 10);
  if (S.streak.last === today) return;
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  S.streak.n = S.streak.last === y ? S.streak.n + 1 : 1;
  S.streak.last = today;
};

/* consultas ao conteúdo */
NQ.mod = id => NQ.MODS.find(m => m.id === id);
NQ.lessonKey = (m, l) => m.id + '-' + l.id;
NQ.modProgress = m => {
  const done = m.lessons.filter(l => S.lessons[NQ.lessonKey(m, l)]).length;
  const q = S.quiz[m.id];
  return { done, total: m.lessons.length, quiz: q ? q.best : null, complete: done === m.lessons.length && q && q.best >= 70 };
};
NQ.allQuestions = () => NQ.MODS.flatMap(m => (m.quiz || []).map((q, i) => Object.assign({ mod: m.id, key: m.id + '-q' + i, d: q.d || m.domain }, q))).concat((NQ.BANK || []).map((q, i) => Object.assign({ mod: 'bank', key: 'bk' + i }, q)));
NQ.srcName = q => q.mod === 'bank' ? 'Banco · ' + q.t : (NQ.mod(q.mod) ? NQ.mod(q.mod).title : '');
