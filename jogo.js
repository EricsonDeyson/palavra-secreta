{
// Regras do jogo
const PALAVRAS = 6, PULOS = 4, PTS_ADIVINHA = 2, PTS_DICA = 1, CUSTO_AJUDA = 0.3, TEMPO = 90;
const MAX_JOGADORES = 10;
const CORES = ['#c2185b', '#1769c2', '#12804a', '#7a3fb0', '#a84f00', '#00737f', '#b3261e', '#4a5a00', '#3a3fa8', '#6b4a3a'];

const $ = s => document.querySelector(s);
const app = $('#app'), dlg = $('#dlg');
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const arred = n => Math.round(n * 10) / 10; // evita sobras como 0,30000004
const fmt = n => arred(n).toLocaleString('pt-BR').replace('-', '−');
const sinal = n => (n < 0 ? '' : '+') + fmt(n);
const plural = (n, um, varios) => `${fmt(n)} ${Math.abs(n) === 1 ? um : varios}`;

// Tudo fica guardado no aparelho, para continuar a partida depois
const ler = (k, padrao) => { try { return JSON.parse(localStorage.getItem('ps-' + k)) ?? padrao; } catch { return padrao; } };
const gravar = (k, v) => { try { localStorage.setItem('ps-' + k, JSON.stringify(v)); } catch {} };

let cfg = ler('cfg', {});
// Versão antiga guardava equipes: aproveita os nomes que já foram digitados
if (cfg.equipes) cfg.jogadores = cfg.equipes.flatMap(e => e.jogadores).filter(n => n.trim()).slice(0, MAX_JOGADORES);
cfg = { jogadores: cfg.jogadores || [], rodadas: cfg.rodadas || 2, temas: (cfg.temas || []).filter(t => TEMAS[t]), nivel: NIVEIS[cfg.nivel] ? cfg.nivel : 'todos' };
while (cfg.jogadores.length < 2) cfg.jogadores.push('');
let g = ler('partida', null);         // partida em andamento
if (g && g.equipes) g = null;
let vistas = new Set(ler('vistas', [])); // palavras que já saíram, até em outras partidas
let tela = 'inicio';
let convite = null;                   // convite de instalação do navegador

// ---------- Regras ----------
const embaralhar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const palavrasDe = (t, nivel) => NIVEIS[nivel] ? TEMAS[t].palavras.filter(p => TEMAS[t].nivel[p] === nivel) : TEMAS[t].palavras;

function sortear({ temas, nivel }) {
  const todas = [...new Map(temas.flatMap(t => palavrasDe(t, nivel).map(p => [p, t])))];
  const qtd = PALAVRAS + PULOS;
  const novas = embaralhar(todas.filter(([p]) => !vistas.has(p)));
  if (novas.length >= qtd) return novas.slice(0, qtd);
  // Acabaram as inéditas destes temas: recomeça, usando primeiro as que sobraram
  const usadas = embaralhar(todas.filter(([p]) => vistas.has(p)));
  usadas.forEach(([p]) => vistas.delete(p));
  return [...novas, ...usadas].slice(0, qtd);
}

// Numa rodada, cada um dá a dica uma vez e adivinha uma vez.
// A cada rodada o par muda, até todos terem jogado com todos.
function par(n) {
  const T = g.jogadores.length, i = n % T, r = Math.floor(n / T);
  return { dica: i, adivinha: (i + 1 + r % (T - 1)) % T };
}
// A última rodada vale o dobro (menos em partida de uma rodada só). Todos da mesma rodada seguem a mesma regra.
function valeDobro(n) {
  const T = g.jogadores.length, r = Math.floor(n / T), primeira = g.vezes[r * T];
  return primeira ? !!primeira.dobro : g.rodadas > 1 && r + 1 === g.rodadas;
}
const vale = v => v.dobro ? 2 : 1;
const criarVez = () => ({ ...par(g.vezes.length), dobro: valeDobro(g.vezes.length), palavras: sortear(g), log: [], ajudas: {}, resta: TEMPO, fim: false });
const qtdRodadas = () => cfg.rodadas === 'todos' ? cfg.jogadores.length - 1 : cfg.rodadas;
const vez = () => g.vezes[g.vezes.length - 1];
const conta = (v, r) => v.log.filter(x => x === r).length;
const feitas = v => v.log.length - conta(v, 'skip');
// ajudas guarda, para cada palavra, quais dos dois botões de dica foram abertos
const qtdAjudas = v => Object.entries(v.ajudas).reduce((s, [i, a]) => s + (+i < v.log.length + (v.fim && !v.estourou ? 0 : 1) ? a.length : 0), 0);
const totalVezes = () => g.rodadas * g.jogadores.length;

function placar() {
  const js = g.jogadores.map((nome, i) => ({ i, nome, pts: 0, adivinhou: 0, dicas: 0, ajudas: 0 }));
  for (const v of g.vezes) {
    const h = conta(v, 'hit'), a = qtdAjudas(v), A = js[v.adivinha], D = js[v.dica];
    A.pts += h * PTS_ADIVINHA * vale(v) - a * CUSTO_AJUDA; A.adivinhou += h; A.ajudas += a;
    D.pts += h * PTS_DICA * vale(v) - a * CUSTO_AJUDA; D.dicas += h; D.ajudas += a;
  }
  for (const j of js) j.pts = arred(j.pts);
  return js;
}

// Partida salva numa versão anterior: mantém os pontos e troca as palavras que faltam
if (g) for (const v of g.vezes) if (!v.ajudas) {
  v.ajudas = {}; v.resta = TEMPO;
  if (!v.fim) v.palavras = [...v.palavras.slice(0, v.log.length), ...sortear(g)];
}

// ---------- Telas ----------
const envelope = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<path d="M20 150 200 40l180 110v150H20z" fill="#35081f"/>
<g><rect x="78" y="34" width="244" height="240" rx="22" fill="#fff"/><path d="M300 34q22 0 22 22v218h-22z" fill="#ffd9bd"/>
<g fill="#4a0d2b"><ellipse cx="156" cy="104" rx="30" ry="34"/><ellipse cx="244" cy="104" rx="30" ry="34"/></g>
<g class="olhos" fill="#fff"><circle cx="160" cy="98" r="13"/><circle cx="248" cy="98" r="13"/></g>
<path d="M130 58q22-16 46-6M224 52q24-10 46 6" stroke="#4a0d2b" stroke-width="9" stroke-linecap="round" fill="none"/></g>
<path d="M20 148 200 262 380 148V320H20z" fill="#6d1640"/>
<path d="M20 148 200 262 20 320z" fill="#5a1135"/><path d="M380 148 200 262 380 320z" fill="#7d1c4b"/>
<path d="M20 148 200 262 380 148" fill="none" stroke="#8f2a5a" stroke-width="4"/>
<circle cx="200" cy="254" r="30" fill="#ffe14d"/><path d="M200 224a30 30 0 0 1 0 60 36 36 0 0 0 0-60" fill="#f2bd1d"/>
<path d="M190 247a10 10 0 1 1 14 9q-4 2-4 7" fill="none" stroke="#35081f" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="273" r="3.6" fill="#35081f"/></svg>`;
const trofeu = `<svg viewBox="0 0 150 130" aria-hidden="true"><path d="M35 22H12q0 36 34 42M115 22h23q0 36-34 42" fill="none" stroke="#f2bd1d" stroke-width="10"/><path d="M34 8h82v30q0 44-41 50-41-6-41-50z" fill="#ffe14d"/><path d="M94 8h22v30q0 44-41 50 19-14 19-50z" fill="#f2bd1d"/><path d="M68 84h14v20H68z" fill="#f2bd1d"/><path d="M44 102h62v22H44z" fill="#4a0d2b"/></svg>`;

const instalado = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const podeInstalar = () => !instalado() && window.self === window.top;

const quadroJogadores = js => {
  const max = Math.max(1, ...js.map(j => j.pts));
  return [...js].sort((a, b) => b.pts - a.pts).map(j => `<div class="eq" style="--c:${CORES[j.i]}">
    <div class="l"><span class="cor"></span><b>${esc(j.nome)}</b><span class="num">${fmt(j.pts)}</span></div>
    <div class="barra"><i style="width:${Math.max(0, j.pts) / max * 100}%"></i></div>
    <p class="jogs">Adivinhou ${j.adivinhou}, acertaram com a dica: ${j.dicas}${j.ajudas ? `, ajudas do app: ${j.ajudas}` : ''}</p></div>`).join('');
};

const telas = {
  inicio: () => ['inicio', `<div class="raios"></div>
    <div class="texto"><h1 tabindex="-1">Palavra Secreta</h1><p>Um dá a dica, o outro adivinha. Os dois ganham pontos.</p></div>
    ${envelope}
    <div class="acoes"><div>
      ${g && !g.fim ? '<button class="pri" data-a="continuar">Continuar partida</button><button class="sec" data-a="jogadores">Nova partida</button>' : '<button class="pri" data-a="jogadores">Jogar</button>'}
      ${g && g.fim ? '<button class="sec" data-a="continuar">Ver último placar</button>' : ''}
      ${podeInstalar() ? '<button class="sec" data-a="instalar">Instalar app</button>' : ''}
      <button class="lin" data-a="regras">Como jogar</button>
    </div></div>`],

  jogadores: () => {
    const N = cfg.jogadores.length, R = qtdRodadas();
    return ['', `<div class="miolo">
    <div class="topo"><h1 tabindex="-1">Quem vai jogar?</h1><button class="lin" data-a="inicio">Voltar</button></div>
    <fieldset><legend class="rot">É cada um por si. As duplas se revezam durante o jogo.</legend>
      <div class="nomes">${cfg.jogadores.map((n, j) => `<div class="campo" style="--c:${CORES[j]}"><label for="j${j}"><span class="cor"></span> Jogador ${j + 1}</label><div class="comx">
        <input type="text" id="j${j}" data-j="${j}" maxlength="16" autocomplete="off" placeholder="Nome" value="${esc(n)}">
        ${N > 2 ? `<button class="x" data-a="tiraJogador" data-j="${j}" aria-label="Remover jogador ${j + 1}">×</button>` : ''}</div></div>`).join('')}</div>
      ${N < MAX_JOGADORES ? '<button class="mini" id="mais" data-a="maisJogador">Adicionar jogador</button>' : ''}
    </fieldset>
    <fieldset><legend class="rot" id="rr">Quantas rodadas?</legend>
      <div class="opcoes" role="group" aria-labelledby="rr">${[1, 2, 3, 4, 6].map(n => `<button id="r${n}" data-a="rodadas" data-n="${n}" aria-pressed="${cfg.rodadas === n}">${n}</button>`).join('')}
      ${N > 2 ? `<button id="rtodos" data-a="rodadas" data-n="todos" aria-pressed="${cfg.rodadas === 'todos'}">Todos com todos</button>` : ''}</div>
      <p style="font-size:15px">Em cada rodada, todos dão a dica uma vez e adivinham uma vez, com ${PALAVRAS} palavras e ${TEMPO} segundos por dupla. Esta partida terá ${R * N} duplas em ${plural(R, 'rodada', 'rodadas')}.${R > 1 ? ' Na última, os acertos valem o dobro.' : ''}</p></fieldset>
    </div><div class="pe"><div><button class="pri" data-a="temas">Escolher o tema</button></div></div>`];
  },

  temas: () => {
    const todos = Object.keys(TEMAS), sel = cfg.temas;
    return ['', `<div class="miolo">
    <div class="topo"><h1 tabindex="-1">Qual é o tema?</h1><button class="lin" data-a="jogadores">Voltar</button></div>
    <fieldset><legend class="rot" id="rn">Dificuldade</legend>
      <div class="opcoes niveis" role="group" aria-labelledby="rn">${Object.entries({ ...NIVEIS, todos: 'Misturado' }).map(([n, nome]) => `<button id="n-${n}" data-a="nivel" data-n="${n}" aria-pressed="${cfg.nivel === n}">${nome}</button>`).join('')}</div></fieldset>
    <p>Escolha um tema ou misture vários.</p>
    <div class="temas"><button class="todos" id="t-todos" data-a="todos" aria-pressed="${sel.length === todos.length}">Todos misturados</button>
    ${todos.map(t => `<button id="t-${t}" data-a="tema" data-t="${t}" aria-pressed="${sel.includes(t)}">${TEMAS[t].nome}<small>${palavrasDe(t, cfg.nivel).length} palavras</small></button>`).join('')}</div>
    </div><div class="pe"><div><button class="pri" data-a="comecar" ${sel.length ? '' : 'disabled'}>${sel.length ? 'Começar partida' : 'Escolha pelo menos um tema'}</button></div></div>`];
  },

  vez: () => {
    const v = vez(), D = esc(g.jogadores[v.dica]), A = esc(g.jogadores[v.adivinha]), n = g.vezes.length;
    return ['', `<div class="miolo">
    <div class="topo"><p><b>Rodada ${Math.ceil(n / g.jogadores.length)} de ${g.rodadas}</b></p><button class="lin" data-a="inicio">Sair</button></div>
    ${v.dobro ? '<p class="dobro">Última rodada: cada acerto vale o dobro!</p>' : ''}
    <div class="vez"><h1 tabindex="-1">Próxima dupla</h1>
      <div class="dupla"><div><p>Dá a dica</p><p class="num">${D}</p></div><div><p>Adivinha</p><p class="num">${A}</p></div></div>
      <p>Entregue o aparelho para ${D}. ${A} não pode olhar a tela. Vocês têm ${TEMPO} segundos, e cada dica falada é de uma palavra só.</p>
      <button class="pri" data-a="mostrar">${v.resta < TEMPO ? `Continuar (${Math.ceil(v.resta)} segundos)` : 'Mostrar a palavra'}</button></div>
    <div class="placarzinho">${placar().map(j => `<span style="--c:${CORES[j.i]}"><i class="cor"></i>${esc(j.nome)} <b>${fmt(j.pts)}</b></span>`).join('')}</div></div>`];
  },

  jogo: () => {
    const v = vez(), [p, t] = v.palavras[v.log.length], f = feitas(v), abertas = v.ajudas[v.log.length] || [], resta = PULOS - conta(v, 'skip');
    const marcas = v.log.filter(x => x !== 'skip');
    const maior = Math.max(6, ...p.split(' ').map(s => s.length));
    return ['jogo', `<div class="cima">
      <div class="topo"><p>${esc(g.jogadores[v.dica])} dá a dica para ${esc(g.jogadores[v.adivinha])}</p><b class="num tempo${v.resta <= 10 ? ' fim' : ''}" id="tempo" role="timer">${Math.ceil(v.resta)}</b><button class="lin" data-a="inicio">Sair</button></div>
      <div class="pinos" role="img" aria-label="Palavra ${f + 1} de ${PALAVRAS}, ${plural(conta(v, 'hit'), 'acerto', 'acertos')}">${Array.from({ length: PALAVRAS }, (_, i) => `<i class="${marcas[i] || (i === f ? 'atual' : '')}">${marcas[i] === 'hit' ? '✓' : marcas[i] === 'miss' ? '✕' : i + 1}</i>`).join('')}</div></div>
    <div class="mesa"><div class="carta${cartaNova ? ' nova' : ''}" style="--n:${maior}"><p>${TEMAS[t].nome}, ${NIVEIS[TEMAS[t].nivel[p]].toLowerCase()}${v.dobro ? ' <span class="selo">Vale o dobro</span>' : ''}</p><h1 class="num" tabindex="-1">${esc(p)}</h1>
      <div class="ajudas">${[0, 1].map(i => abertas.includes(i) ? `<b class="aberta">${esc(TEMAS[t].dicas[p][i])}</b>` : `<button id="b-aj${i}" data-a="ajuda" data-i="${i}">Dica ${i + 1}<small>−${fmt(CUSTO_AJUDA)} cada um</small></button>`).join('')}</div></div></div>
    <div class="envelope"><div>
      <button class="errou" id="b-miss" data-a="marcar" data-r="miss">Errou</button>
      <button class="acertou" id="b-hit" data-a="marcar" data-r="hit">Acertou</button>
      <button class="pular" id="b-skip" data-a="marcar" data-r="skip" ${resta ? '' : 'disabled'}>${resta ? `Pular (${resta === 1 ? 'resta 1' : 'restam ' + resta})` : 'Sem pulos nesta vez'}</button>
      ${v.log.length ? '<button class="lin" id="b-desf" style="grid-column:1/-1" data-a="desfazer">Desfazer última</button>' : ''}
    </div></div>`];
  },

  resumo: () => {
    const v = vez(), h = conta(v, 'hit'), a = qtdAjudas(v), f = feitas(v), n = g.vezes.length, prox = par(n), custo = a * CUSTO_AJUDA;
    const nomes = { hit: 'Acertou', miss: 'Errou', skip: 'Pulou' };
    const usadas = i => v.ajudas[i]?.length ? ` <small>(${plural(v.ajudas[i].length, 'dica', 'dicas')})</small>` : '';
    return ['', `<div class="miolo">
    <div>${v.estourou ? '<p><b>O tempo acabou!</b></p>' : ''}<h1 tabindex="-1">${f ? `${plural(h, 'acerto', 'acertos')} em ${plural(f, 'palavra', 'palavras')}` : 'Nenhum acerto desta vez'}</h1></div>
    ${v.dobro ? '<p class="dobro">Pontos dos acertos em dobro!</p>' : ''}
    <div class="ganho"><div><p>${esc(g.jogadores[v.adivinha])} adivinhou</p><p class="num">${sinal(h * PTS_ADIVINHA * vale(v) - custo)}</p></div><div><p>${esc(g.jogadores[v.dica])} deu a dica</p><p class="num">${sinal(h * PTS_DICA * vale(v) - custo)}</p></div></div>
    ${a ? `<p>${plural(a, 'dica do app usada', 'dicas do app usadas')}: −${fmt(custo)} para cada um, já descontado.</p>` : ''}
    <section class="quadro"><h2>Placar</h2>${quadroJogadores(placar())}</section>
    <section class="quadro"><h2>Palavras da vez</h2>
      <ul class="lista">${v.log.map((r, i) => `<li><span>${esc(v.palavras[i][0])}${usadas(i)}</span><span class="troca"><b class="r-${r}">${nomes[r]}</b>${r === 'skip' ? '' : `<button class="lin" id="c${i}" data-a="corrigir" data-i="${i}" aria-label="Corrigir ${esc(v.palavras[i][0])}">Corrigir</button>`}</span></li>`).join('')}
      ${v.estourou ? `<li><span>${esc(v.palavras[v.log.length][0])}${usadas(v.log.length)}</span><b>Não deu tempo</b></li>` : ''}</ul></section>
    </div><div class="pe"><div><button class="pri" data-a="proxima">${n >= totalVezes() ? 'Ver resultado final' : `Próxima dupla: ${esc(g.jogadores[prox.dica])} e ${esc(g.jogadores[prox.adivinha])}`}</button></div></div>`];
  },

  final: () => {
    const js = placar(), max = Math.max(...js.map(j => j.pts)), top = js.filter(j => j.pts === max);
    const nomes = top.map(j => esc(j.nome)).join(', ').replace(/, ([^,]*)$/, ' e $1');
    return ['', `<div class="miolo">
    <div class="campeao">${trofeu}${top.length > 1 ? '' : '<p>Primeiro lugar</p>'}<h1 tabindex="-1">${top.length > 1 ? 'Deu empate!' : nomes}</h1>
      <p>${top.length > 1 ? `${nomes} com ${plural(max, 'ponto', 'pontos')}. Joguem mais uma rodada para desempatar.` : `${plural(max, 'ponto', 'pontos')} na partida`}</p></div>
    <section class="quadro"><h2>Placar final</h2>${quadroJogadores(js)}</section>
    </div><div class="pe solto"><div><button class="pri" data-a="maisRodada">Mais uma rodada</button><button class="sec" data-a="temas">Nova partida, mesmos jogadores</button><button class="lin" data-a="inicio">Início</button></div></div>`];
  }
};

let cartaAntes = '', cartaNova = true;
function mostrar(nova = tela) {
  const mudou = nova !== tela, foco = document.activeElement?.id, y = scrollY;
  tela = nova;
  if (tela === 'jogo') { const c = g.vezes.length + '-' + vez().log.length; cartaNova = mudou || c !== cartaAntes; cartaAntes = c; }
  const [classe, html] = telas[tela]();
  app.className = classe;
  app.innerHTML = html;
  if (mudou) { scrollTo(0, 0); app.querySelector('h1')?.focus({ preventScroll: true }); }
  else { scrollTo(0, y); if (foco) document.getElementById(foco)?.focus({ preventScroll: true }); }
  gravar('cfg', cfg); gravar('partida', g); gravar('vistas', [...vistas]);
  acordada(tela === 'jogo');
  cronometro(tela === 'jogo');
}

// ---------- Tempo ----------
let relogio = null, alvo = 0, som = null;
function cronometro(ligar) {
  if (!ligar) { clearInterval(relogio); relogio = null; return; }
  if (relogio) return;
  alvo = Date.now() + vez().resta * 1000;
  relogio = setInterval(() => {
    const v = vez(), antes = Math.ceil(v.resta);
    v.resta = Math.max(0, (alvo - Date.now()) / 1000);
    const agora = Math.ceil(v.resta);
    if (agora === antes) return;
    const el = $('#tempo');
    if (el) { el.textContent = agora; el.classList.toggle('fim', agora <= 10); }
    gravar('partida', g);
    if (agora > 0 && agora <= 5) apito(660, .08);
    if (agora === 0) { v.estourou = v.fim = true; apito(330, .7); ultimoToque = performance.now() + 250; mostrar('resumo'); }
  }, 100);
}
function apito(freq, seg) {
  try {
    const o = som.createOscillator(), v = som.createGain();
    o.frequency.value = freq; v.gain.value = .2;
    o.connect(v).connect(som.destination); o.start(); o.stop(som.currentTime + seg);
  } catch {}
}

// Não deixa a tela apagar durante a rodada
let trava = null;
async function acordada(sim) {
  try {
    if (sim && !trava) { trava = await navigator.wakeLock.request('screen'); trava.addEventListener('release', () => trava = null); }
    else if (!sim && trava) await trava.release();
  } catch {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) acordada(tela === 'jogo'); });

function abrir(html) {
  dlg.innerHTML = `<div>${html}</div>`;
  if (!dlg.open) dlg.showModal();
}

function instrucoes() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /android/i.test(navigator.userAgent);
  const passos = ios ? ['Abra esta página no Safari.', 'Toque no botão Compartilhar (quadrado com a seta para cima).', 'Escolha "Adicionar à Tela de Início" e toque em Adicionar.']
    : android ? ['Abra esta página no Chrome.', 'Toque nos três pontinhos, no canto de cima.', 'Escolha "Instalar app" ou "Adicionar à tela inicial".']
    : ['Abra esta página no Chrome ou no Edge.', 'Clique no ícone de instalar, no fim da barra de endereço.', 'Se ele não aparecer, abra o menu do navegador e procure "Instalar".'];
  abrir(`<h2 id="dlg-t">Instalar o app</h2><ol>${passos.map(p => `<li>${p}</li>`).join('')}</ol><button class="pri" data-a="fechar">Entendi</button>`);
}

// ---------- Ações dos botões ----------
let ultimoToque = 0;
const acoes = {
  inicio: () => mostrar('inicio'),
  jogadores: () => {
    if (tela === 'inicio' && g && !g.fim) return abrir(`<h2 id="dlg-t">Começar outra partida?</h2><p>A partida em andamento e o placar dela serão apagados.</p><button class="pri" data-a="apagar">Apagar e começar outra</button><button class="sec" data-a="fechar">Cancelar</button>`);
    mostrar('jogadores');
  },
  apagar: () => { g = null; dlg.close(); mostrar('jogadores'); },
  fechar: () => dlg.close(),
  temas: () => mostrar('temas'),
  continuar: () => mostrar(g.fim ? 'final' : vez().fim ? 'resumo' : 'vez'),
  regras: () => abrir(`<h2 id="dlg-t">Como jogar</h2><ul>
    <li>É cada um por si. Na sua vez, um jogador vê a palavra e dá a dica, e o outro tenta adivinhar.</li>
    <li>Antes de começar, escolha o tema e a dificuldade: fácil, médio, difícil ou tudo misturado.</li>
    <li>As duplas se revezam: a cada rodada você joga com uma pessoa diferente.</li>
    <li>Quem dá a dica só pode falar uma palavra por vez.</li>
    <li>Cada dupla tem ${TEMPO} segundos. Quando o tempo acaba, a vez termina.</li>
    <li>São ${PALAVRAS} palavras por dupla. Dá para pular até ${PULOS}, e a pulada é trocada por outra.</li>
    <li>Acertou: quem adivinhou ganha ${PTS_ADIVINHA} pontos e quem deu a dica ganha ${PTS_DICA}.</li>
    <li>Na última rodada, os acertos valem o dobro: ${PTS_ADIVINHA * 2} para quem adivinha e ${PTS_DICA * 2} para quem dá a dica.</li>
    <li>Errou: ninguém pontua e vem a próxima palavra.</li>
    <li>Travou? Cada palavra tem duas dicas do app. Cada uma que abrir tira ${fmt(CUSTO_AJUDA)} ponto de cada um da dupla.</li>
    <li>Não vale dizer a palavra, parte dela nem a tradução.</li></ul><button class="pri" data-a="fechar">Entendi</button>`),
  instalar: async () => {
    if (!convite) return instrucoes();
    const c = convite; convite = null;
    c.prompt(); await c.userChoice; mostrar();
  },
  maisJogador: () => { cfg.jogadores.push(''); mostrar(); $(`#j${cfg.jogadores.length - 1}`).focus(); },
  tiraJogador: d => {
    cfg.jogadores.splice(d.j, 1);
    if (cfg.jogadores.length === 2 && cfg.rodadas === 'todos') cfg.rodadas = 2;
    mostrar();
  },
  rodadas: d => { cfg.rodadas = d.n === 'todos' ? 'todos' : +d.n; mostrar(); },
  nivel: d => { cfg.nivel = d.n; mostrar(); },
  tema: d => { cfg.temas = cfg.temas.includes(d.t) ? cfg.temas.filter(t => t !== d.t) : [...cfg.temas, d.t]; mostrar(); },
  todos: () => { const t = Object.keys(TEMAS); cfg.temas = cfg.temas.length === t.length ? [] : t; mostrar(); },
  comecar: () => {
    g = { jogadores: cfg.jogadores.map((j, i) => j.trim() || `Jogador ${i + 1}`), rodadas: qtdRodadas(), temas: [...cfg.temas], nivel: cfg.nivel, vezes: [], fim: false };
    g.vezes.push(criarVez()); mostrar('vez');
  },
  mostrar: () => {
    try { som ||= new AudioContext(); som.resume(); } catch {}
    mostrar('jogo');
  },
  ajuda: d => {
    const v = vez(), a = v.ajudas[v.log.length] ||= [];
    if (!a.includes(+d.i)) a.push(+d.i);
    mostrar();
  },
  corrigir: d => { const v = vez(); v.log[d.i] = v.log[d.i] === 'hit' ? 'miss' : 'hit'; mostrar(); },
  marcar: d => {
    const v = vez();
    if (d.r === 'skip' && conta(v, 'skip') >= PULOS) return;
    vistas.add(v.palavras[v.log.length][0]);
    v.log.push(d.r);
    v.fim = feitas(v) >= PALAVRAS;
    mostrar(v.fim ? 'resumo' : 'jogo');
  },
  desfazer: () => { const v = vez(); v.log.pop(); v.fim = false; mostrar('jogo'); },
  proxima: () => {
    if (g.vezes.length >= totalVezes()) { g.fim = true; return mostrar('final'); }
    g.vezes.push(criarVez()); mostrar('vez');
  },
  maisRodada: () => { g.rodadas++; g.fim = false; g.vezes.push(criarVez()); mostrar('vez'); }
};

document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a]');
  if (!b || b.disabled) return;
  // Evita marcar duas palavras com um toque duplo sem querer
  if (tela === 'jogo' || b.dataset.a === 'proxima' || b.dataset.a === 'corrigir') {
    if (ev.timeStamp - ultimoToque < 350) return;
  }
  ultimoToque = ev.timeStamp;
  acoes[b.dataset.a](b.dataset);
});
document.addEventListener('input', ev => {
  const { j } = ev.target.dataset;
  if (j === undefined) return;
  cfg.jogadores[j] = ev.target.value;
  gravar('cfg', cfg);
});

// ---------- Instalação ----------
addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); convite = ev; });
addEventListener('appinstalled', () => { convite = null; if (tela === 'inicio') mostrar(); });
if ('serviceWorker' in navigator && window.self === window.top && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});

mostrar();
}
