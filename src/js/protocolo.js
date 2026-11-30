// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Regras do Protocolo A.C.T: etapas, trilha sem volta, descanso obrigatório e tempo silencioso.
// As regras que não podem mudar sem querer estão em REGRAS.md e são conferidas pelos testes.
import { BANCO } from './banco.js';
import { S, salvar, gravarRegistro, apagarTentativa } from './dados.js';
import { APARELHO } from './guarda.js';
import { tempoDe, FOCO_LONGO_MIN } from './tempos.js';
import { MINIMO, sondaDe } from './reflexao.js';

export const MODS = [
  ['logica', 'Lógica de Programação', 'LOG', 'Variáveis, laços, recursão, estruturas de dados, estados'],
  ['python', 'Python & Engenharia', 'PY', 'Pythônico, Git, POO, Pydantic, dados, retries, asyncio, testes'],
  ['sql', 'SQL & Bancos de Dados', 'SQL', 'JOINs, agregações, CTEs, janelas, índices, pgvector'],
  ['json', 'JSON & Contratos', 'JSON', 'Sintaxe, schema, JSON de LLM, function calling, streaming'],
  ['redes', 'Redes, APIs & Infra', 'NET', 'HTTP, FastAPI, segurança, Docker, SSE, filas']];
export const NOMES = { ...Object.fromEntries(MODS.map(m => [m[0], m[1]])), ia: 'Engenharia de IA em Produção' };
export const NIVEL = { I: 'Iniciante', M: 'Intermediário', A: 'Avançado', X: 'Aplicações do dia a dia', F: 'Fase 2' };
export const ORDEM = ['I', 'M', 'A', 'X', 'F'];
export const PILARES = [...MODS.map(m => m[0]), 'ia'];
export const PASSOU = 70;

export const EX = {}, LISTA = {};
for (const [m, arr] of Object.entries(BANCO)) LISTA[m] = arr.map((e, i) => {
  EX[e.id] = { ...e, mod: m, num: i + 1 };   // e.id é fixo; num é só a posição exibida
  return e.id;
});

// ---------- progresso derivado dos registros ----------
export const chave = (rodada, id) => 'r' + rodada + '_' + id;
const respondido = id => !!S.regs[chave(0, id)];
export const feitos = m => LISTA[m].filter(respondido).length;
export const moduloFeito = m => feitos(m) === LISTA[m].length;
export const modulosFeitos = () => MODS.filter(m => moduloFeito(m[0])).length;
export const tudoFeito = () => modulosFeitos() === 5 && moduloFeito('ia');

// ---------- etapas: Iniciante → Intermediário → Avançado → Aplicações do dia a dia ----------
export const etapas = m => ORDEM.filter(n => LISTA[m].some(id => EX[id].n === n));
export const daEtapa = (m, n) => LISTA[m].filter(id => EX[id].n === n);
export const etapaFeita = (m, n) => daEtapa(m, n).every(respondido);
export const proximaEtapa = m => etapas(m).find(n => !etapaFeita(m, n));
/** Módulo começado e não terminado. Enquanto existir, os outros ficam travados. */
export const moduloAberto = () => PILARES.find(m => feitos(m) > 0 && !moduloFeito(m));
export const moduloLiberado = m => (m !== 'ia' || modulosFeitos() === 5) && (!moduloAberto() || moduloAberto() === m);

/** Todas as tentativas de um exercício, da primeira à última. */
export const tentativas = id => Object.keys(S.regs).filter(k => S.regs[k].ex === id).sort((a, b) => S.regs[a].rodada - S.regs[b].rodada);
export const ultima = id => tentativas(id).at(-1);
export const semNota = ids => ids.flatMap(tentativas).filter(k => !S.notas[k]);
/** Entre os exercícios dados, os que têm a última tentativa abaixo da linha de corte. */
export const falhas = ids => ids.filter(id => (S.notas[ultima(id)]?.score ?? 100) < PASSOU);
/** Reforço final: erro ou atrito alto. */
export const criticos = () => Object.keys(EX).filter(id => {
  const k = ultima(id); if (!k || !S.notas[k]) return false;
  return S.notas[k].score < PASSOU || S.regs[k].atrito >= 4;
});

// ---------- trilha ----------
export const pendente = () => S.est.trilha?.fila.find(id => !S.regs[chave(S.est.trilha.rodada, id)]);
export const descansando = () => !!S.est.descanso && Date.now() < S.est.descanso.ate;

export function iniciarTrilha(tipo, mod, fila, etapa = null) {
  if (S.est.trilha || descansando() || !fila.length) return;     // uma trilha por vez, e só depois do descanso
  const rodada = tipo === 'refazer' || tipo === 'reforco' ? ++S.est.rodada : 0;
  S.est.trilha = { tipo, mod, etapa, fila: [...fila], rodada };
  S.est.passo = null;
  abrirProximo();
}
export function iniciarEtapa(m) {
  const n = proximaEtapa(m);
  if (n && moduloLiberado(m)) iniciarTrilha('etapa', m, daEtapa(m, n).filter(id => !respondido(id)), n);
}

/** Sessão de estudo: serve só para saber quando o foco já está longo. */
function marcarSessao(agora) {
  const s = S.est.sessao;
  if (!s || agora - s.ultimo > 30 * 60e3) S.est.sessao = { inicio: agora, marco: agora, ultimo: agora };
  else s.ultimo = agora;
}

export function abrirProximo() {
  const est = S.est;
  if (descansando()) return salvar();              // descanso obrigatório: nada abre antes do fim
  est.descanso = null;
  if (!pendente()) return concluirTrilha();
  delete est.trilha.reiniciada;
  const agora = Date.now();
  marcarSessao(agora);
  est.passo = { fase: 'resp', id: pendente(), aberto: agora, ativoMs: 0, rascunho: '', travando: false, tentou: '', duvida: '',
    explica: '', teste: '', atrito: 0 };
  est.trilha.aparelho = APARELHO;
  salvar();
}

/** Saiu da tela cheia no meio de um exercício: a trilha em andamento volta ao começo. */
export function reiniciarTrilha() {
  const t = S.est.trilha; if (!t) return;
  t.fila.forEach(id => apagarTentativa(chave(t.rodada, id)));
  S.est.passo = null;                              // o descanso em andamento NÃO é apagado
  t.aparelho = APARELHO;
  t.reiniciada = true;
  salvar();
}
export function concluirTrilha() {
  const t = S.est.trilha;
  S.est.trilha = null; S.est.passo = null;
  salvar();
  aoConcluir?.(t);
}
let aoConcluir;
export const quandoConcluir = fn => { aoConcluir = fn; };

/** Congela os tempos sem mostrá-los. */
function congelar(p) {
  p.tempo = Math.round(p.ativoMs / 1000);
  p.fora = Math.max(0, Math.round((Date.now() - p.aberto - p.ativoMs) / 1000));
}
export function enviarResposta() {
  const p = S.est.passo; if (p?.fase !== 'resp' || p.travando) return;
  congelar(p);
  p.fase = 'evoc';
  salvar();
}

export const reflexaoValida = p => p.explica.trim().length >= MINIMO && (EX[p.id].k === 'mc' || p.teste.trim().length >= MINIMO) && p.atrito > 0;
export const travaValida = p => p.tentou.trim().length >= MINIMO && p.duvida.trim().length >= MINIMO;

/** Grava a tentativa, começa o descanso obrigatório e encerra a trilha se foi a última. */
function guardar(extra) {
  const { passo: p, trilha: t, sessao } = S.est;
  gravarRegistro(chave(t.rodada, p.id), { ex: p.id, rodada: t.rodada, resposta: p.rascunho, tempo: p.tempo, fora: p.fora,
    ...extra, quando: new Date().toISOString() });
  const agora = Date.now(), min = tempoDe(EX[p.id]).descanso;
  S.est.descanso = { ate: agora + min * 60e3, min, pergunta: 0 };
  if (sessao) {
    sessao.ultimo = S.est.descanso.ate;
    if (agora - sessao.marco >= FOCO_LONGO_MIN * 60e3) S.est.descanso.pergunta = Math.round((agora - sessao.inicio) / 60e3);
  }
  S.est.passo = null;
  pendente() ? salvar() : concluirTrilha();
}
export function selar() {
  const p = S.est.passo;
  if (p?.fase !== 'evoc' || !reflexaoValida(p)) return;
  const comTeste = EX[p.id].k !== 'mc';
  guardar({ evoc: p.explica, pergunta: comTeste ? sondaDe(EX[p.id], S.est.trilha.rodada) : '', teste: comTeste ? p.teste : '', atrito: p.atrito });
}
/** "Estou travada": segue sem ver a resposta. Conta como não passou e vai para o Caderno. */
export function registrarTrava() {
  const p = S.est.passo;
  if (p?.fase !== 'resp' || !p.travando || !travaValida(p)) return;
  congelar(p);
  guardar({ travada: true, tentou: p.tentou, duvida: p.duvida, evoc: '', pergunta: '', teste: '', atrito: 5 });
}
/** Resposta à pergunta de foco longo. Nenhuma das duas encurta o descanso obrigatório. */
export function responderPergunta(pausar) {
  const { descanso: d, sessao: s } = S.est;
  if (s) s.marco = Date.now();
  if (d) { d.pergunta = 0; d.pausa = pausar; }
  salvar();
}

/** Chamado a cada 250 ms: soma o tempo ativo (só com a página visível). Nada disto vai para a tela. */
let anterior = Date.now(), salvoEm = Date.now();
export function pulsar() {
  const agora = Date.now(), delta = Math.min(agora - anterior, 1000);
  anterior = agora;
  const p = S.est.passo;
  if (!p || p.fase !== 'resp' || document.hidden) return;
  p.ativoMs += delta;
  if (agora - salvoEm > 20000) { salvoEm = agora; salvar(); }
}
