'use strict';
/* Laboratórios simulados: tudo roda no navegador, com preços fictícios para treino */
(() => {
const { h, $, fmt } = NQ;
const L = NQ.labs = {};
const money = v => 'US$ ' + v.toFixed(v < 1 ? 4 : 2);
const mission = (title, items) => {
  const ul = h('ul', { style: 'list-style:none;padding:0;margin:0;display:grid;gap:6px' });
  const els = items.map(t => { const li = h('li', { style: 'display:flex;gap:8px' }, h('span', { class: 'mono' }, '[ ]'), h('span', { html: fmt(t) })); ul.append(li); return li; });
  const card = h('div', { class: 'callout exam' }, h('span', { class: 'tag' }, title), ul);
  return { card, set: (i, ok) => { els[i].firstChild.textContent = ok ? '[x]' : '[ ]'; els[i].style.opacity = ok ? .6 : 1; } };
};
const fld = (label, ctl, help) => h('div', { class: 'fld' }, h('label', {}, label), ctl, help ? h('span', { class: 'help' }, help) : null);

/* ================= EC2 ================= */
L.ec2 = (box, done) => {
  const TYPES = [
    ['t3.micro', 'Uso geral', 0.0104, 'Pequena, boa para testes e sites leves.'],
    ['m5.large', 'Uso geral', 0.096, 'Equilíbrio de CPU, memória e rede.'],
    ['c5.large', 'Otimizada para computação', 0.085, 'Muito processador: HPC, jogos, ML.'],
    ['r5.large', 'Otimizada para memória', 0.126, 'Muita RAM: bancos em memória, big data.'],
    ['g5.xlarge', 'Computação acelerada', 1.006, 'Com GPU: gráficos e machine learning.'],
    ['i3.large', 'Otimizada para armazenamento', 0.156, 'Disco local rápido: I/O intenso.']
  ];
  const AMIS = [['Amazon Linux 2023', 1], ['Ubuntu Server', 1], ['Windows Server', 1.9]];
  const insts = []; let n = 0, spent = 0, started = false, clock = null, ledger;
  const log = h('div', { class: 'log', 'aria-live': 'polite' }, 'Log de eventos aparece aqui.');
  const say = t => { log.prepend(h('div', {}, '› ' + t)); };
  const M = mission('Missão', ['Lance uma instância de **Uso geral** (o servidor web terá demanda incerta).', 'Abra a porta **HTTP 80** para a internet, mas **não** deixe o SSH aberto para o mundo todo.', 'Deixe rodar alguns segundos e depois **pare** a instância (veja o custo de computação parar).', '**Encerre** (terminate) a instância para zerar a cobrança.']);
  const state = { launched: false, ok: false, stopped: false, ended: false };
  const check = () => { M.set(0, state.launched); M.set(1, state.ok); M.set(2, state.stopped); M.set(3, state.ended); if (state.launched && state.ok && state.stopped && state.ended) { done(); say('Missão cumprida: +40 XP'); } };
  const name = h('input', { class: 'field', id: 'ec2n', value: 'servidor-web', 'aria-label': 'Nome' });
  const ami = h('select', { class: 'field', id: 'ec2a', 'aria-label': 'AMI' }, AMIS.map(a => h('option', {}, a[0])));
  const typ = h('select', { class: 'field', id: 'ec2t', 'aria-label': 'Tipo' }, TYPES.map(t => h('option', { value: t[0] }, t[0] + ' · ' + t[1] + ' · ' + money(t[2]) + '/h')));
  const help = h('span', { class: 'help' }, TYPES[0][3]); typ.onchange = () => { help.textContent = TYPES.find(t => t[0] === typ.value)[3]; };
  const buy = h('select', { class: 'field', id: 'ec2b', 'aria-label': 'Opção de compra' }, h('option', { value: 'od' }, 'Sob demanda'), h('option', { value: 'spot' }, 'Spot (cerca de 70% mais barato, pode ser interrompida)'));
  const ssh = h('select', { class: 'field', id: 'ec2s', 'aria-label': 'Regra SSH' }, h('option', { value: 'world' }, 'SSH (22) aberto para 0.0.0.0/0 (qualquer lugar)'), h('option', { value: 'me' }, 'SSH (22) só do meu IP'), h('option', { value: 'none' }, 'Sem SSH'));
  const http = h('input', { type: 'checkbox', id: 'ec2h' }); const httpL = h('label', { for: 'ec2h', style: 'display:flex;gap:8px;align-items:center' }, http, 'HTTP (80) aberto para a internet');
  const gb = h('input', { type: 'number', class: 'field', id: 'ec2g', min: 8, max: 200, value: 8, 'aria-label': 'Disco em GB' });
  const list = h('div', { style: 'display:grid;gap:10px' });
  ledger = h('div', { class: 'ledger' }, money(0));
  const cost = i => { const t = TYPES.find(x => x[0] === i.type)[2] * i.mult * (i.spot ? .3 : 1); return { compute: t, disk: i.gb * 0.0001 }; };
  const draw = () => {
    list.replaceChildren(...(insts.length ? insts.map(i => h('div', { class: 'inst' },
      h('div', { class: 'row', style: 'justify-content:space-between' }, h('b', {}, i.name), h('span', { class: 'state ' + (i.st === 'running' ? 'run' : i.st === 'stopped' ? 'stop' : 'term') }, { running: 'em execução', stopped: 'parada', terminated: 'encerrada' }[i.st])),
      h('span', { class: 'tag' }, i.type + ' · ' + i.ami + ' · ' + (i.spot ? 'spot' : 'sob demanda') + ' · ' + i.gb + ' GB'),
      i.st !== 'terminated' ? h('div', { class: 'row' },
        i.st === 'running' ? h('button', { class: 'btn sm', type: 'button', onclick: () => { i.st = 'stopped'; state.stopped = true; say(i.name + ' parada. Computação não cobra, mas o disco EBS continua cobrando.'); check(); draw(); } }, 'Parar') : h('button', { class: 'btn sm', type: 'button', onclick: () => { i.st = 'running'; say(i.name + ' iniciada de novo.'); draw(); } }, 'Iniciar'),
        h('button', { class: 'btn sm ghost', type: 'button', onclick: () => { i.st = 'terminated'; state.ended = true; say(i.name + ' encerrada. Instância e disco removidos, cobrança zerada.'); check(); draw(); } }, 'Encerrar')) : null)) : [h('p', { class: 'tag' }, 'Nenhuma instância ainda.')]));
  };
  const tick = () => {
    let any = false;
    insts.forEach(i => { if (i.st === 'terminated') return; const c = cost(i); if (i.st === 'running') { spent += c.compute; any = true; } spent += c.disk; });
    ledger.textContent = money(spent);
  };
  const launch = () => {
    const t = typ.value, fam = TYPES.find(x => x[0] === t)[1];
    const inst = { name: (name.value.trim() || 'instancia') + '-' + (++n), type: t, ami: ami.value, mult: AMIS.find(a => a[0] === ami.value)[1], spot: buy.value === 'spot', gb: Math.max(8, Math.min(200, +gb.value || 8)), st: 'running' };
    insts.push(inst);
    say('Lançada ' + inst.name + ' (' + t + '). ' + (ssh.value === 'world' ? 'Aviso: SSH aberto para o mundo todo é um risco de segurança.' : ''));
    if (fam === 'Uso geral') state.launched = true; else say('Dica: a missão pede a família Uso geral.');
    if (fam === 'Uso geral' && http.checked && ssh.value !== 'world') state.ok = true;
    if (ami.value === 'Windows Server') say('Windows Server inclui licença e custa cerca de o dobro.');
    if (!clock) clock = setInterval(() => { if (!document.body.contains(box)) { clearInterval(clock); return; } tick(); }, 1000);
    check(); draw();
  };
  box.append(M.card, h('div', { class: 'lab' },
    h('div', { class: 'console' }, h('div', { class: 'bar' }, h('span', {}, 'Console simulado · EC2 · Lançar instância'), h('span', {}, 'sa-east-1')), h('div', { class: 'body' },
      fld('Nome', name), fld('Imagem (AMI)', ami, 'A AMI é o modelo com SO e software. Windows tem licença embutida.'), fld('Tipo de instância', typ, ''), help,
      fld('Opção de compra', buy), fld('Grupo de segurança (firewall da instância)', ssh), httpL, fld('Armazenamento EBS (GB)', gb),
      h('button', { class: 'btn pri', type: 'button', onclick: launch }, 'Lançar instância'))),
    h('div', { class: 'console' }, h('div', { class: 'bar' }, h('span', {}, 'Painel · Instâncias'), h('span', {}, '1 s = 1 hora simulada')), h('div', { class: 'body' },
      h('div', {}, h('span', { class: 'tag' }, 'Custo acumulado (valores fictícios para treino)'), ledger), list, log))));
};

/* ================= S3 ================= */
L.s3 = (box, done) => {
  const CLS = [['Standard', 0.023, 'Acesso frequente', 'Dados quentes: sites, apps, análises.'], ['Standard-IA', 0.0125, 'Acesso infrequente', 'Acessados raramente, mas precisam de resposta imediata.'], ['Glacier Instant Retrieval', 0.004, 'Arquivo, leitura imediata', 'Arquivo consultado cerca de uma vez por trimestre.'], ['Glacier Flexible Retrieval', 0.0036, 'Arquivo, minutos a horas', 'Backups e arquivos que podem esperar para voltar.'], ['Glacier Deep Archive', 0.00099, 'Arquivo de longo prazo', 'Retenção de anos (conformidade), recuperação em horas.']];
  const FILES = [['relatorio.pdf', 0.002], ['foto.jpg', 0.005], ['backup-2022.zip', 50], ['logs.txt', 1]];
  let bucket = null; const objs = []; const rules = [];
  const M = mission('Missão', ['Crie um bucket com **bloqueio de acesso público ligado**.', 'Envie **3 ou mais objetos**.', 'Coloque o backup antigo em uma **classe de arquivo** (Glacier).', 'Crie uma **regra de ciclo de vida** que mova objetos para uma classe mais barata.']);
  const check = () => { M.set(0, !!bucket && bucket.block); M.set(1, objs.length >= 3); M.set(2, objs.some(o => o.cls.startsWith('Glacier'))); M.set(3, rules.length > 0); if (bucket && bucket.block && objs.length >= 3 && objs.some(o => o.cls.startsWith('Glacier')) && rules.length) { done(); } };
  const out = h('div', { style: 'display:grid;gap:12px' });
  const bn = h('input', { class: 'field', id: 's3n', placeholder: 'ex.: meus-dados-2026', 'aria-label': 'Nome do bucket' });
  const blk = h('input', { type: 'checkbox', id: 's3b', checked: true }), ver = h('input', { type: 'checkbox', id: 's3v' });
  const msg = h('p', { class: 'tag', 'aria-live': 'polite' });
  const draw = () => {
    out.replaceChildren();
    if (!bucket) { out.append(h('p', { class: 'tag' }, 'Crie um bucket para começar.')); return; }
    const fsel = h('select', { class: 'field', id: 's3f', 'aria-label': 'Arquivo' }, FILES.map(f => h('option', { value: f[0] }, f[0] + ' (' + (f[1] < 1 ? Math.round(f[1] * 1024) + ' MB' : f[1] + ' GB') + ')')));
    const csel = h('select', { class: 'field', id: 's3c', 'aria-label': 'Classe de armazenamento' }, CLS.map(c => h('option', {}, c[0])));
    const info = h('span', { class: 'help' }, CLS[0][2] + '. ' + CLS[0][3]); csel.onchange = () => { const c = CLS.find(x => x[0] === csel.value); info.textContent = c[2] + '. ' + c[3]; };
    const total = objs.reduce((a, o) => a + o.gb * CLS.find(c => c[0] === o.cls)[1], 0), std = objs.reduce((a, o) => a + o.gb * CLS[0][1], 0);
    out.append(h('div', { class: 'card' }, h('b', {}, 's3://' + bucket.name), h('p', { class: 'tag', style: 'margin:4px 0' }, 'Acesso público: ' + (bucket.block ? 'bloqueado' : 'PERMITIDO (arriscado)') + ' · Versionamento: ' + (bucket.ver ? 'ligado' : 'desligado'))),
      h('div', { class: 'console' }, h('div', { class: 'bar' }, h('span', {}, 'Enviar objeto'), h('span', {}, 'upload')), h('div', { class: 'body' }, fld('Arquivo', fsel), fld('Classe de armazenamento', csel), info,
        h('button', { class: 'btn pri', type: 'button', onclick: () => { objs.push({ n: fsel.value, gb: FILES.find(f => f[0] === fsel.value)[1], cls: csel.value }); check(); draw(); } }, 'Enviar'))),
      objs.length ? h('div', { class: 'tbl' }, h('table', {}, h('thead', {}, h('tr', {}, ['Objeto', 'Classe', 'Custo/mês'].map(x => h('th', {}, x)))), h('tbody', {}, objs.map(o => h('tr', {}, h('td', {}, o.n), h('td', {}, o.cls), h('td', {}, money(o.gb * CLS.find(c => c[0] === o.cls)[1]))))))) : null,
      objs.length ? h('p', { class: 'tag' }, 'Total: ' + money(total) + '/mês. Tudo no Standard custaria ' + money(std) + '/mês. Economia de ' + (std ? Math.round((1 - total / std) * 100) : 0) + '%. (Valores ilustrativos.)') : null);
    const days = h('input', { type: 'number', class: 'field', id: 's3d', min: 1, value: 30, 'aria-label': 'Dias' }), to = h('select', { class: 'field', id: 's3t', 'aria-label': 'Mover para' }, CLS.slice(1).map(c => h('option', {}, c[0])));
    out.append(h('div', { class: 'console' }, h('div', { class: 'bar' }, h('span', {}, 'Regra de ciclo de vida'), h('span', {}, 'automação')), h('div', { class: 'body' },
      fld('Após quantos dias', days), fld('Mover para', to, 'Ciclo de vida move objetos antigos para classes mais baratas, ou os expira, sem intervenção manual.'),
      h('button', { class: 'btn', type: 'button', onclick: () => { rules.push({ d: +days.value || 30, to: to.value }); check(); draw(); } }, 'Criar regra'),
      rules.length ? h('ul', { style: 'margin:0;padding-left:1.1em' }, rules.map(r => h('li', {}, 'Após ' + r.d + ' dias: mover para ' + r.to))) : null)));
    if (bucket.block && objs.length >= 3 && objs.some(o => o.cls.startsWith('Glacier')) && rules.length) out.append(h('div', { class: 'callout' }, h('span', { class: 'tag' }, 'Missão cumprida'), h('p', {}, 'Bucket privado, objetos em classes diferentes e ciclo de vida criado. +40 XP.')));
  };
  const create = () => {
    const v = bn.value.trim();
    if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(v)) { msg.textContent = 'Nome inválido: use de 3 a 63 caracteres, só letras minúsculas, números, ponto e hífen. Sem espaços nem sublinhado.'; return; }
    bucket = { name: v, block: blk.checked, ver: ver.checked }; msg.textContent = 'Bucket criado. Nomes de bucket são únicos no mundo todo.'; check(); draw();
  };
  box.append(M.card, h('div', { class: 'lab' },
    h('div', { class: 'console' }, h('div', { class: 'bar' }, h('span', {}, 'Console simulado · S3 · Criar bucket'), h('span', {}, 'sa-east-1')), h('div', { class: 'body' },
      fld('Nome do bucket', bn, 'Único globalmente. Só minúsculas, números, ponto e hífen.'), h('label', { for: 's3b', style: 'display:flex;gap:8px;align-items:center' }, blk, 'Bloquear todo o acesso público (recomendado)'),
      h('label', { for: 's3v', style: 'display:flex;gap:8px;align-items:center' }, ver, 'Ligar versionamento'), h('button', { class: 'btn pri', type: 'button', onclick: create }, 'Criar bucket'), msg)),
    out));
  draw();
  box.append(h('div', { class: 'tbl', style: 'margin-top:18px' }, h('table', {}, h('thead', {}, h('tr', {}, ['Classe', 'Pense em', 'Quando usar'].map(x => h('th', {}, x)))), h('tbody', {}, CLS.map(c => h('tr', {}, h('td', {}, c[0]), h('td', {}, c[2]), h('td', {}, c[3])))))));
};

/* ================= IAM ================= */
L.iam = (box, done) => {
  const ACT = ['s3:GetObject', 's3:PutObject', 's3:DeleteObject', 's3:*', 'ec2:RunInstances', 'iam:CreateUser', '*'];
  const RES = ['arn:aws:s3:::relatorios/*', 'arn:aws:s3:::*', '*'];
  const TESTS = [
    ['Maria lê relatorios/q1.pdf', 's3:GetObject', 'arn:aws:s3:::relatorios/q1.pdf', true],
    ['Maria apaga relatorios/q1.pdf', 's3:DeleteObject', 'arn:aws:s3:::relatorios/q1.pdf', false],
    ['Maria lê financeiro/folha.xlsx', 's3:GetObject', 'arn:aws:s3:::financeiro/folha.xlsx', false],
    ['Maria lança uma instância EC2', 'ec2:RunInstances', 'arn:aws:ec2:*:*:instance/*', false],
    ['Maria cria um usuário IAM', 'iam:CreateUser', 'arn:aws:iam::123456789012:user/novo', false]
  ];
  const stmts = [{ eff: 'Allow', acts: ['s3:GetObject'], res: RES[1] }];
  const M = mission('Missão', ['Maria é analista e só precisa **ler os relatórios do bucket `relatorios`**.', 'Passe nos **5 testes** de acesso.', 'Siga o **privilégio mínimo**: nada além do necessário.']);
  const ok = (m, s) => m === '*' || s === '*' || (m.endsWith('*') && s.startsWith(m.slice(0, -1))) || m === s;
  const actMatch = (a, act) => a === '*' || a === act || (a.endsWith(':*') && act.startsWith(a.slice(0, -1)));
  const resMatch = (r, res) => r === '*' || (r.endsWith('*') ? res.startsWith(r.slice(0, -1)) || (r === 'arn:aws:s3:::*' && res.startsWith('arn:aws:s3:::')) : r === res);
  const evalAcc = (act, res) => { let allow = false; for (const s of stmts) if (s.acts.some(a => actMatch(a, act)) && resMatch(s.res, res)) { if (s.eff === 'Deny') return 'Negado (negação explícita)'; allow = true; } return allow ? 'Permitido' : 'Negado (padrão: tudo é negado)'; };
  const json = h('pre', { class: 'json' }), results = h('div', { style: 'display:grid;gap:8px' }), forms = h('div', { style: 'display:grid;gap:12px' }), verdict = h('div');
  const draw = () => {
    json.textContent = JSON.stringify({ Version: '2012-10-17', Statement: stmts.map(s => ({ Effect: s.eff, Action: s.acts.length === 1 ? s.acts[0] : s.acts, Resource: s.res })) }, null, 2);
    forms.replaceChildren(...stmts.map((s, i) => {
      const eff = h('select', { class: 'field', id: 'ie' + i, 'aria-label': 'Efeito' }, ['Allow', 'Deny'].map(e => h('option', { selected: e === s.eff }, e)));
      eff.onchange = () => { s.eff = eff.value; draw(); };
      const res = h('select', { class: 'field', id: 'ir' + i, 'aria-label': 'Recurso' }, RES.map(r => h('option', { selected: r === s.res }, r)));
      res.onchange = () => { s.res = res.value; draw(); };
      const acts = h('div', { class: 'tabs' }, ACT.map(a => { const on = s.acts.includes(a); const b = h('button', { type: 'button', class: 'chip' + (on ? ' sel' : ''), 'aria-pressed': on }, a); b.onclick = () => { s.acts = on ? s.acts.filter(x => x !== a) : [...s.acts, a]; draw(); }; return b; }));
      return h('div', { class: 'console' }, h('div', { class: 'bar' }, h('span', {}, 'Instrução ' + (i + 1)), stmts.length > 1 ? h('button', { class: 'icon-btn', type: 'button', onclick: () => { stmts.splice(i, 1); draw(); } }, 'remover') : h('span')), h('div', { class: 'body' }, fld('Efeito', eff), fld('Ações', acts), fld('Recurso', res, '`*` significa tudo. Quanto mais largo, maior o risco.')));
    }));
    results.replaceChildren(); let pass = 0;
    TESTS.forEach(([t, a, r, want]) => { const got = evalAcc(a, r), allowed = got === 'Permitido', good = allowed === want; if (good) pass++; results.append(h('div', { class: 'chip ' + (good ? 'good' : 'bad'), style: 'cursor:default' }, (good ? '✓ ' : '✗ ') + t + ' → ' + got + (good ? '' : ' (esperado: ' + (want ? 'permitido' : 'negado') + ')'))); });
    const tight = stmts.every(s => s.eff === 'Deny' || (!s.acts.includes('*') && !s.acts.includes('s3:*') && s.res !== '*' && s.res !== 'arn:aws:s3:::*'));
    M.set(0, pass === TESTS.length); M.set(1, pass === TESTS.length); M.set(2, pass === TESTS.length && tight);
    verdict.replaceChildren(pass === TESTS.length ? (tight ? h('div', { class: 'callout' }, h('span', { class: 'tag' }, 'Missão cumprida'), h('p', {}, 'Todos os testes passam e a política segue o privilégio mínimo. +40 XP.')) : h('div', { class: 'callout warn' }, h('span', { class: 'tag' }, 'Quase'), h('p', {}, 'Passou nos testes, mas a política é larga demais (curingas em ação ou recurso). Estreite para dar só o necessário.'))) : h('p', { class: 'tag' }, pass + ' de ' + TESTS.length + ' testes corretos.'));
    if (pass === TESTS.length && tight) done();
  };
  box.append(M.card, h('div', { class: 'callout' }, h('span', { class: 'tag' }, 'Regras do IAM que caem na prova'), h('ul', { style: 'margin:0;padding-left:1.2em' }, ['Tudo é **negado por padrão**.', 'Uma permissão **Allow** libera a ação.', 'Um **Deny explícito** vence qualquer Allow.', 'Dê só o necessário: **privilégio mínimo**.'].map(t => h('li', { html: fmt(t) })))),
    h('div', { class: 'lab' }, h('div', {}, forms, h('div', { class: 'row', style: 'margin-top:12px' }, h('button', { class: 'btn', type: 'button', onclick: () => { stmts.push({ eff: 'Allow', acts: [], res: RES[0] }); draw(); } }, 'Adicionar instrução'))),
      h('div', { style: 'display:grid;gap:12px;align-content:start' }, h('span', { class: 'tag' }, 'Política gerada (JSON)'), json, h('span', { class: 'tag' }, 'Testes de acesso'), results, verdict)));
  draw();
};
})();
