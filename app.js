/* Report Semanal · Conquest Brasil */
'use strict';

// Nome bonito e cidade de cada loja (a chave é o nome da coluna LOJA, só letras e minúsculo)
const LOJAS = {
  insidegames: { nome: 'Inside Games', cidade: 'Brasília-DF' },
  top8inside: { nome: 'Inside Games (Top 8)', cidade: 'Brasília-DF' },
  vitoriocardshop: { nome: 'Vitorio Card Shop', cidade: 'Brasília-DF' },
  ludrisboardgames: { nome: 'Ludris Board Games', cidade: 'Goiânia-GO' },
  fortaludicajogosburger: { nome: 'Fortalúdica Jogos & Burger', cidade: 'Brasília-DF' },
  paladinsgamesstore: { nome: 'Paladins Games Store', cidade: 'Goiânia-GO' },
  dominariacardsgames: { nome: 'Dominária Cards & Games', cidade: 'Fortaleza-CE' },
  spellcard: { nome: 'Spellcard', cidade: 'Fortaleza-CE' },
  conquestshowdown: { nome: 'Conquest Showdown', cidade: 'online' },
  conquestsaoluis: { nome: 'Conquest São Luís', cidade: 'São Luís-MA' },
  grutabsb: { nome: 'Gruta BSB', cidade: 'Brasília-DF' },
  conquestonlinegyn: { nome: 'Conquest Online Gyn', cidade: 'online' },
  conquestonline: { nome: 'Conquest Online', cidade: 'online' },
  balboashobbygames: { nome: "Balboa's Hobby Games", cidade: 'Fortaleza-CE' },
  smashnplay: { nome: "Smash n' Play", cidade: 'Brasília-DF' },
  nexuscardgameclub: { nome: 'Nexus Card Game Club', cidade: 'São Luís-MA' },
  asgardbrasilia: { nome: 'Asgard Brasília', cidade: 'Brasília-DF' },
  jogarudf: { nome: 'J.O.G.A.R (UDF)', cidade: 'Brasília-DF' },
  dragontempleofgames: { nome: 'Dragon: Temple of Games', cidade: 'Goiânia-GO' },
  jalmingames: { nome: 'Jalmin Games', cidade: 'Goiânia-GO' },
  conquestcasual: { nome: 'Conquest Casual', cidade: 'Goiânia-GO' },
  conquestclandestino: { nome: 'Conquest Clandestino', cidade: 'Goiânia-GO' },
  pikaquest: { nome: 'Pikaquest', cidade: 'Goiânia-GO' },
  invitationbsbseriea: { nome: 'Invitation BSB Série A', cidade: 'Brasília-DF' },
  invitationbsbserieb: { nome: 'Invitation BSB Série B', cidade: 'Brasília-DF' },
  utopiagamesandfood: { nome: 'Utopia Games and Food', cidade: 'Brasília-DF' },
};
// Nome de cada player = nome atual do perfil no ManaSync (padronização da planilha, 04/12/2026).
// 'como aparece na planilha': 'nome que vale'. Só acrescentar depois de confirmar que é a mesma pessoa.
// "Roberto" (São Luís) NÃO é o Kore. Comparação ignora acentos, maiúsculas e espaços.
// Capa do report no Instagram de cada semana (início da semana → comandante), da seção 12 das REGRAS do Report
// Se o comandante foi campeão mais de uma vez na semana, o destaque vai para o melhor resultado.
const CAPAS = {
  '2025-06-15': 'Marwyn, the Nurturer',
  '2025-06-22': 'Celes, Rune Knight',
  '2025-06-29': 'Vivi Ornitier',
  '2025-07-06': 'The Ur-Dragon',
  '2025-07-13': 'Pir & Toothy',
  '2025-07-20': 'Lightning, Army of One',
  '2025-07-27': 'Breena, the Demagogue',
  '2025-08-03': 'Ms. Bumbleflower',
  '2025-08-10': 'Voja, Jaws of the Conclave',
  '2025-08-24': 'Celes, Rune Knight',
  '2025-10-19': 'Deadpool, Trading Card',
  '2025-10-26': 'Ajani, Nacatl Pariah',
  '2025-11-09': 'Noctis, Prince of Lucis',
  '2025-11-16': 'The Infamous Cruelclaw',
  '2025-12-07': 'Klothys, God of Destiny',
  '2025-12-14': 'Vren, the Relentless',
  '2025-12-21': 'Shorikai, Genesis Engine',
  '2025-12-28': 'Terra, Magical Adept',
  '2026-01-18': 'Ozai, the Phoenix King',
  '2026-01-25': 'Kefka, Court Mage',
  '2026-02-01': 'Electro, Assaulting Battery',
  '2026-03-29': 'Susan Foreman & The Twelfth Doctor',
  '2026-04-05': 'Mai and Zuko',
  '2026-04-12': 'Chulane, Teller of Tales',
  '2026-05-03': 'Miirym, Sentinel Wyrm',
  '2026-05-10': 'Sanar, Unfinished Genius',
  '2026-05-17': 'Helga, Skittish Seer',
  '2026-06-14': "Caesar, Legion's Emperor",
  '2026-06-21': 'Yoshimaru & Ardenn',
  '2026-06-28': 'Hidetsugu and Kairi',
  '2026-07-05': 'Vadrik, Astral Archmage',
  '2026-07-26': 'Animar, Soul of Elements',
  '2026-08-23': 'Prossh, Skyraider of Kher',
  '2026-10-11': 'Vraska, Soul of Stone',
  '2026-10-18': 'Haktos the Unscarred',
  '2026-11-01': 'Alexios, Deimos of Kosmos',
  '2026-11-15': 'Dack Fayden, Helping Hand',
  '2026-11-22': 'Yuna, Grand Summoner',
  '2026-11-29': 'Lord Windgrace',
  '2026-12-06': 'Commander Spock',
  '2026-12-13': 'Jeska & Ishai',
  '2026-12-20': 'Bard, Heir of Girion',
};

const APELIDOS = {
  "Airton Rodrigues": "Avidanaofazacordos",
  "Alexandre Martins": "Alexandre",
  "Ami aram": "Ami",
  "bruno lino felix": "Bruno Lino Felix",
  "Bruno Lino": "Bruno Lino Felix",
  "Caique dias": "Caique Holanda de Sousa",
  "cesar Agmon": "Cesar",
  "Daneiel de Lima": "Daniel de Lima",
  "Daniel Araújo Sobrinho": "Daniel Sobrinho",
  "Daniel_Sobrinho": "Daniel Sobrinho",
  "daniel de lima": "Daniel de Lima",
  "Daniel Dionisio": "Daniel Dionísio Ferreira da Silva",
  "Daniel MACHADO": "Daniel Machado",
  "Daniel": "Daniel Sobrinho",
  "Douglas Machado": "Doug",
  "DuarteD": "Duarte",
  "Erick aranha": "Erick Aranha",
  "Fabricio Maia": "Lemuraleso (Fabrício Maia)",
  "Felipe portela": "Felipe Portela",
  "Ferrari Castro": "Ferraricastro",
  "Gabriel \"Loth4r\" Brandao": "Loth4r",
  "Gabriel Brandão": "Loth4r",
  "Gabriel Brunello": "Brunello",
  "Gabriel Brunelo": "Brunello",
  "Gabriel Medeiros": "Gaboo",
  "Gabriel Milagre": "GrixisWolf",
  "Gabriel print": "PRINT",
  "Gabriel Valtuille": "Gabriel \"PK2\" Valtuille",
  "Gabriel vatuille": "Gabriel \"PK2\" Valtuille",
  "Gilberto Brandao": "Gilberto",
  "Gustavo": "Gustavo, Uktabi Prince",
  "Isabele Nascimento": "Isa",
  "Jack/gaboo/Gabriel/Felipe/medeiros/Marmelada em...": "Gaboo",
  "Jalmin": "Jalme Junior",
  "João Paulo Souza": "João Paulo B. Souza",
  "Jorge mendes": "Jorge",
  "Jorge Simeão": "Jrg",
  "Júlio Nogueira": "Nagaita",
  "Kenai c. Lopes": "Kenai C. Lopes",
  "KORE": "Kore",
  "Lemuraleso": "Lemuraleso (Fabrício Maia)",
  "Leonardo Bezerra": "Leonardo Beserra",
  "Lord Rodrigo": "Rodrigo Lord",
  "Lothar": "Loth4r",
  "Lucas Otanari": "Otanari",
  "Matheus moreira": "Matheus Moreira",
  "Megamacaco": "MegaMacaco",
  "Miguel moreschi": "Miguel Moreschi",
  "Nexus card game": "Nexusofcards",
  "Rafael Lavenere": "Rafael Lavenère",
  "Roberto \"Kore\" Nishino": "Kore",
  "Roberto Nishino": "Kore",
  "Roberto Nishiro": "Kore",
  "Ruidher Ferreira": "Ruidher",
  "Ruither": "Ruidher",
  "Sato": "Eduardo",
  "Thiago jose gomes": "Thiago Jose Gomes",
  "Thiago Velho": "Thiago the Coffeebringer",
  "victoitor": "Victoitor",
  "Victoritor": "Victoitor",
  "Vinicius cabral": "Vinicius Cabral",
  "Vitu": "Victor",
  "Walter Carlos": "Walter",
  "XAVIER": "Xavier",
};
const nomeOficial = (() => {
  const m = {};
  for (const [de, para] of Object.entries(APELIDOS)) m[de.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')] = para;
  return (nome) => m[String(nome ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '')] || nome;
})();
const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const chave = (t) => String(t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const data = (iso) => new Date(iso + 'T12:00:00');
const ddmm = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7);
// Season do report = semestre da data do evento: jan a jun = 2026/1, jul a dez = 2026/2.
// (A season do Showdown é outra coisa: vem da planilha e conta 12 edições.)
const temporadaDe = (iso) => iso.slice(0, 4) + '/' + (+iso.slice(5, 7) <= 6 ? 1 : 2);
const saldoTxt = (s) => (s ? `${s.v}-${s.d}-${s.e}` : '–');
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

function infoLoja(nome) {
  const k = chave(nome);
  return LOJAS[k] || { nome: nome || '—' };
}

let DADOS, EVENTOS, semanaAtual = 0, rankingTipo = 'player', rankingTodos = false;

/* ---------------- Semana ---------------- */
// O card do campeão e o do Showdown (desenho, artes e enquadramento) ficam no cards.js.
function mostrarSemana(i) {
  semanaAtual = Math.max(0, Math.min(DADOS.semanas.length - 1, i));
  const s = DADOS.semanas[semanaAtual];
  const evs = [...s.eventos].sort((a, b) => a.data.localeCompare(b.data) || (b.players || 0) - (a.players || 0));
  $('#sel-semana').value = String(semanaAtual);
  $('#ant').disabled = semanaAtual >= DADOS.semanas.length - 1;
  $('#prox').disabled = semanaAtual === 0;
  const [anoI, anoF] = [s.inicio.slice(0, 4), s.fim.slice(0, 4)];
  $('#periodo').textContent = anoI === anoF ? `de ${ddmm(s.inicio)} à ${ddmm(s.fim)}, ${anoI}` : `de ${ddmm(s.inicio)}/${anoI} à ${ddmm(s.fim)}/${anoF}`;
  const totalPlayers = evs.reduce((t, e) => t + (e.players || 0), 0);
  const maior = Math.max(...evs.map((e) => e.players || 0));
  $('#resumo-semana').innerHTML = `
    <div class="chip"><b>${evs.length}</b><span>${evs.length === 1 ? 'evento' : 'eventos'}</span></div>
    <div class="chip"><b>${totalPlayers}</b><span>players</span></div>
    <div class="chip"><b>${maior}</b><span>maior evento</span></div>`;
  $('#cards').classList.add('maior'); // cards maiores (+20% e +10%) em todas as semanas
  // capa do report no Instagram: borda dourada + selo "capa da semana" (na carta dupla, vale a face da frente)
  const frente = (n) => String(n || '').split('//')[0].trim().toLowerCase();
  const capa = frente(CAPAS[s.inicio]);
  evs.forEach((e) => { e.capa = false; });
  const melhor = evs.filter((e) => capa && frente(e.comandante) === capa).sort((a, b) =>
    ((b.saldo?.v ?? 0) - (a.saldo?.v ?? 0)) || ((a.saldo?.d ?? 0) - (b.saldo?.d ?? 0)) || ((b.players || 0) - (a.players || 0)))[0];
  if (melhor) melhor.capa = true;
  montar($('#cards'), evs, true);      // modelo azul em todas as semanas
  history.replaceState(null, '', semanaAtual === 0 ? location.pathname : '?semana=' + s.inicio);
}

/* ---------------- Temporada ---------------- */
// Seletor por semestre: a season mais nova é a 0. Números, gráfico e rankings contam só a season escolhida.
// A última opção é '' = All Time: junta todas as seasons (e o gráfico passa a ser por season).
let TEMPORADAS = [], temporadaAtual = 0, EVENTOS_T = [];
function agrupar(campo) {
  const g = new Map();
  for (const e of EVENTOS_T) {
    let nome = campo === 'loja' ? infoLoja(e.loja).nome : e[campo];
    if (campo === 'comandante') nome = nome.split('//')[0].trim();
    const k = chave(nome);
    if (!k) continue;
    if (!g.has(k)) g.set(k, { nome, n: 0, players: 0, v: 0, d: 0, e: 0, variantes: {} });
    const x = g.get(k);
    x.n++; x.players += e.players || 0;
    if (e.saldo) { x.v += e.saldo.v; x.d += e.saldo.d; x.e += e.saldo.e; }
    x.variantes[nome] = (x.variantes[nome] || 0) + 1;
  }
  for (const x of g.values()) x.nome = Object.entries(x.variantes).sort((a, b) => b[1] - a[1])[0][0];
  return [...g.values()].sort((a, b) => b.n - a.n || b.v - a.v || b.players - a.players || a.nome.localeCompare(b.nome));
}
function mostrarTemporada(i) {
  temporadaAtual = Math.max(0, Math.min(TEMPORADAS.length - 1, i));
  const t = TEMPORADAS[temporadaAtual];
  EVENTOS_T = EVENTOS.filter((e) => !t || temporadaDe(e.data) === t);
  rankingTodos = false;
  $('#ano').textContent = t || 'All Time';
  $('#sel-temporada').value = String(temporadaAtual);
  $('#tp-ant').disabled = temporadaAtual >= TEMPORADAS.length - 1;
  $('#tp-prox').disabled = temporadaAtual === 0;
  const semanas = DADOS.semanas.filter((s) => s.eventos.some((e) => !t || temporadaDe(e.data) === t)).length;
  const soma = EVENTOS_T.reduce((t, e) => t + (e.players || 0), 0);
  const tiles = [
    [EVENTOS_T.length, 'eventos'], [semanas, 'semanas de report'], [soma.toLocaleString('pt-BR'), 'vagas jogadas'],
    [agrupar('player').length, 'campeões diferentes'], [agrupar('comandante').length, 'comandantes campeões'], [agrupar('loja').length, 'lojas'],
  ];
  $('#tiles').innerHTML = tiles.map(([n, t]) => `<div class="tile"><b>${n}</b><span>${t}</span></div>`).join('');

  // eventos por mês (no All Time, por season, da mais antiga para a mais nova)
  let barras; // [rótulo, nº de eventos]
  if (t) {
    const porMes = Array(12).fill(0);
    for (const e of EVENTOS_T) porMes[data(e.data).getMonth()]++;
    const comEvento = EVENTOS_T.map((e) => data(e.data).getMonth());
    const primeiro = Math.min(...comEvento);
    barras = porMes.slice(primeiro, Math.max(...comEvento) + 1).map((n, i) => [MESES[primeiro + i], n]);
  } else {
    barras = TEMPORADAS.filter(Boolean).reverse().map((x) => [x, EVENTOS.filter((e) => temporadaDe(e.data) === x).length]);
  }
  $('#por-mes-titulo').textContent = t ? 'Eventos por mês' : 'Eventos por season';
  const max = Math.max(...barras.map((b) => b[1]));
  $('#por-mes').innerHTML = barras.map(([r, n]) =>
    `<div class="col" data-dica="<b>${r.toUpperCase()}</b>: ${plural(n, 'evento', 'eventos')}"><span class="col-val">${n || ''}</span><div class="col-barra" style="height:calc((100% - 26px) * ${(n / max).toFixed(3)})"></div></div>`).join('');
  $('#por-mes-rot').innerHTML = barras.map(([r]) => `<span>${r}</span>`).join('');
  mostrarRanking();
}
function mostrarRanking() {
  const lista = agrupar(rankingTipo);
  const onde = TEMPORADAS[temporadaAtual] ? 'na season' : 'em todas as seasons';
  const notas = {
    player: `Títulos ${onde}. Clique num nome para ver as vitórias.`,
    comandante: 'Comandantes com mais títulos. Clique para ver quem jogou.',
    loja: `Eventos por loja ${onde}.`,
  };
  $('#nota-ranking').textContent = notas[rankingTipo];
  const vis = rankingTodos ? lista : lista.slice(0, 10);
  const max = lista[0] ? lista[0].n : 1;
  let pos = 0, anterior = null;
  $('#ranking').innerHTML = vis.map((x, i) => {
    if (x.n !== anterior) { pos = i + 1; anterior = x.n; }
    const extra = rankingTipo === 'loja' ? `<b>${plural(x.n, 'evento', 'eventos')}</b> · ${x.players} players` : `<b>${plural(x.n, 'título', 'títulos')}</b> · ${x.v}-${x.d}-${x.e}`;
    return `<li><span class="rk-pos">${pos}</span><button class="rk-nome" data-busca="${esc(x.nome)}" title="${esc(x.nome)}">${esc(x.nome)}</button>
      <div class="rk-barra"><span class="rk-trilho"><i style="width:${(x.n / max) * 100}%"></i></span><span>${extra}</span></div></li>`;
  }).join('');
  $('#mais-ranking').hidden = lista.length <= 10;
  $('#mais-ranking').textContent = rankingTodos ? 'Mostrar só o top 10' : `Ver todos (${lista.length})`;
}

/* ---------------- Histórico ---------------- */
function mostrarHistorico() {
  const termo = chave($('#busca').value);
  const loja = $('#filtro-loja').value;
  const temp = $('#filtro-temporada').value;
  const lista = EVENTOS.filter((e) => {
    if (loja && infoLoja(e.loja).nome !== loja) return false;
    if (temp && temporadaDe(e.data) !== temp) return false;
    if (!termo) return true;
    return [e.player, e.comandante, infoLoja(e.loja).nome].some((t) => chave(t).includes(termo));
  });
  $('#contagem').textContent = plural(lista.length, 'evento', 'eventos');
  $('#linhas').innerHTML = lista.map((e) => {
    const l = infoLoja(e.loja);
    const dia = DIAS[data(e.data).getDay()].slice(0, 3);
    return `<tr>
      <td class="data"><b>${ddmm(e.data)}/${e.data.slice(2, 4)}</b> ${dia}</td>
      <td>${e.lojaLink ? `<a href="${esc(e.lojaLink)}" target="_blank" rel="noopener">${esc(l.nome)}</a>` : esc(l.nome)}</td>
      <td>${esc(e.player)}</td>
      <td>${!e.comandante ? '—' : e.deck ? `<a href="${esc(e.deck)}" target="_blank" rel="noopener">${esc(e.comandante)}</a>` : esc(e.comandante)}</td>
      <td class="num">${e.evento ? `<a href="${esc(e.evento)}" target="_blank" rel="noopener">${saldoTxt(e.saldo)}</a>` : saldoTxt(e.saldo)}</td>
      <td class="num">${e.players ?? ''}</td></tr>`;
  }).join('') || '<tr><td colspan="6">Nada encontrado.</td></tr>';
}

/* ---------------- Showdown ---------------- */
// Abas por season (como o seletor das semanas): a season mais nova é a 0.
let SEASONS = [], seasonAtual = 0;
function mostrarShowdown(i) {
  seasonAtual = Math.max(0, Math.min(SEASONS.length - 1, i));
  const n = SEASONS[seasonAtual];
  $('#sel-season').value = String(seasonAtual);
  $('#sd-ant').disabled = seasonAtual >= SEASONS.length - 1;
  $('#sd-prox').disabled = seasonAtual === 0;
  const lista = DADOS.showdown.filter((s) => (s.season || 1) === n).reverse();
  montarShowdown($('#showdown-lista'), lista); // card no cards.js
}

// Fundo da seção: arte do último campeão (de todas as seasons), em P&B, 20% e granulado (CSS).
// Partners e Backgrounds: só uma arte, a do primeiro nome (a criatura vem primeiro nos Backgrounds).
async function fundoShowdown() {
  const ultimo = DADOS.showdown[DADOS.showdown.length - 1];
  if (!ultimo) return;
  const artes = (await artesDoComandante(ultimo.comandante)).slice(0, 1);
  $('#sd-fundo').innerHTML = artes.map((a) => {
    const [fx, fy] = a.foco || [0.5, 0.35];
    // "fundoY" (enquadramento.json): desce a arte quando o rosto fica alto demais, esfumando a borda de cima
    const desce = a.fundoY ? `;transform:translateY(${a.fundoY * 100}%);-webkit-mask-image:linear-gradient(transparent,#000 14%);mask-image:linear-gradient(transparent,#000 14%)` : '';
    return `<img src="${esc(a.url)}" alt="" loading="lazy" style="object-position:${fx * 100}% ${a.fundoY ? 0 : fy * 100}%${desce}">`;
  }).join('');
}

/* ---------------- Dica (tooltip) ---------------- */
function ligarDicas() {
  const dica = $('#dica');
  document.addEventListener('mousemove', (ev) => {
    const alvo = ev.target.closest('[data-dica]');
    if (!alvo) { dica.hidden = true; return; }
    dica.innerHTML = alvo.dataset.dica;
    dica.hidden = false;
    dica.style.left = Math.min(ev.clientX + 14, innerWidth - dica.offsetWidth - 8) + 'px';
    dica.style.top = ev.clientY + 14 + 'px';
  });
}

/* ---------------- Início ---------------- */
async function iniciar() {
  DADOS = await fetch('dados.json', { cache: 'no-cache' }).then((r) => r.json());
  ARTES_LOCAIS = await fetch('artes.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  for (const s of DADOS.semanas) for (const e of s.eventos) {
    e.player = nomeOficial(e.player);
    if (/^\?+$|sem deck/i.test(String(e.comandante || '').trim())) e.comandante = ''; // planilha sem comandante: o card fica sem nome e sem arte
  }
  for (const s of DADOS.showdown) s.player = nomeOficial(s.player);
  EVENTOS = DADOS.semanas.flatMap((s) => s.eventos).sort((a, b) => b.data.localeCompare(a.data) || (b.players || 0) - (a.players || 0));

  // lista de semanas agrupada por season (a semana que vira o semestre fica na season em que começou)
  const grupos = new Map();
  DADOS.semanas.forEach((s, i) => {
    const t = temporadaDe(s.inicio);
    grupos.set(t, (grupos.get(t) || '') + `<option value="${i}">${ddmm(s.inicio)} a ${ddmm(s.fim)} · ${plural(s.eventos.length, 'evento', 'eventos')}</option>`);
  });
  $('#sel-semana').innerHTML = [...grupos].map(([t, o]) => `<optgroup label="Season ${t}">${o}</optgroup>`).join('');
  $('#sel-semana').addEventListener('change', (e) => mostrarSemana(+e.target.value));
  $('#ant').addEventListener('click', () => mostrarSemana(semanaAtual + 1));
  $('#prox').addEventListener('click', () => mostrarSemana(semanaAtual - 1));
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    if (e.key === 'ArrowLeft') mostrarSemana(semanaAtual + 1);
    if (e.key === 'ArrowRight') mostrarSemana(semanaAtual - 1);
  });

  const pedida = new URLSearchParams(location.search).get('semana');
  const idx = pedida ? DADOS.semanas.findIndex((s) => s.inicio === pedida) : 0;
  mostrarSemana(idx < 0 ? 0 : idx);
  document.fonts.ready.then(() => document.querySelectorAll('#cards .card').forEach(ajustar)); // a fonte muda a largura dos textos

  TEMPORADAS = [...new Set(EVENTOS.map((e) => temporadaDe(e.data)))].sort().reverse();
  $('#sel-temporada').innerHTML = TEMPORADAS.map((t, i) => `<option value="${i}">SEASON ${t}</option>`).join('');
  $('#filtro-temporada').insertAdjacentHTML('beforeend', TEMPORADAS.map((t) => `<option value="${t}">Season ${t}</option>`).join(''));
  $('#sel-temporada').addEventListener('change', (e) => mostrarTemporada(+e.target.value));
  $('#tp-ant').addEventListener('click', () => mostrarTemporada(temporadaAtual + 1));
  $('#tp-prox').addEventListener('click', () => mostrarTemporada(temporadaAtual - 1));
  $('#filtro-temporada').addEventListener('change', mostrarHistorico);
  TEMPORADAS.push(''); // All Time, depois da season mais antiga
  $('#sel-temporada').insertAdjacentHTML('beforeend', `<option value="${TEMPORADAS.length - 1}">ALL TIME</option>`);
  mostrarTemporada(0);
  $('#abas-ranking').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    rankingTipo = b.dataset.r; rankingTodos = false;
    document.querySelectorAll('#abas-ranking button').forEach((x) => x.setAttribute('aria-selected', x === b));
    mostrarRanking();
  });
  $('#mais-ranking').addEventListener('click', () => { rankingTodos = !rankingTodos; mostrarRanking(); });
  $('#ranking').addEventListener('click', (e) => {
    const b = e.target.closest('[data-busca]'); if (!b) return;
    if (rankingTipo === 'loja') { $('#busca').value = ''; $('#filtro-loja').value = b.dataset.busca; }
    else { $('#busca').value = b.dataset.busca; $('#filtro-loja').value = ''; }
    $('#filtro-temporada').value = TEMPORADAS[temporadaAtual]; // o histórico abre na mesma season do ranking
    mostrarHistorico();
    $('#historico').scrollIntoView();
  });

  const lojas = [...new Set(EVENTOS.map((e) => infoLoja(e.loja).nome))].sort((a, b) => a.localeCompare(b));
  $('#filtro-loja').insertAdjacentHTML('beforeend', lojas.map((l) => `<option>${esc(l)}</option>`).join(''));
  $('#busca').addEventListener('input', mostrarHistorico);
  $('#filtro-loja').addEventListener('change', mostrarHistorico);
  mostrarHistorico();
  SEASONS = [...new Set(DADOS.showdown.map((s) => s.season || 1))].sort((a, b) => b - a);
  $('#sel-season').innerHTML = SEASONS.map((n, i) => `<option value="${i}">SEASON ${n}</option>`).join('');
  $('#sel-season').addEventListener('change', (e) => mostrarShowdown(+e.target.value));
  $('#sd-ant').addEventListener('click', () => mostrarShowdown(seasonAtual + 1));
  $('#sd-prox').addEventListener('click', () => mostrarShowdown(seasonAtual - 1));
  mostrarShowdown(0);
  fundoShowdown();
  ligarDicas();
}
iniciar().catch((err) => {
  console.error(err);
  $('#cards').innerHTML = '<div class="vazio">Não foi possível carregar os dados.</div>';
});
