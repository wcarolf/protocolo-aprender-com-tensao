// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Telas de execução: exercício, "Estou travada", reflexão, descanso obrigatório e retomada.
import { h, botao, mostrar, tensao, fmt, bip } from './ui.js';
import { S, salvar } from './dados.js';
import { RENDERIZADORES } from './exercicios.js';
import { tempoDe } from './tempos.js';
import { sondaDe, perguntaExplique, MINIMO } from './reflexao.js';
import * as P from './protocolo.js';
import { app, sync, alerta } from './contexto.js';

const numero = i => 'EX-' + String(i + 1).padStart(2, '0');

function abas() {
  const t = S.est.trilha;
  return h('div', { class: 'abas', 'aria-label': 'Sequência de exercícios' }, t.fila.map(id => {
    const feito = !!S.regs[P.chave(t.rodada, id)], atual = S.est.passo?.id === id;
    return h('span', { class: 'aba' + (atual ? ' atual' : feito ? ' feita' : '') }, (feito ? '✓ ' : atual ? '▶ ' : '🔒 ') + numero(P.EX[id].num - 1));
  }));
}

const area = (id, rotulo, atributo, valor, extra = {}) => [h('label', { htmlFor: id }, rotulo),
  h('textarea', { id, class: 'curto', maxLength: 3000, value: valor, autocomplete: 'off', spellcheck: false, [atributo]: true, ...extra })];

function corpoReflexao(p, e) {
  const t = S.est.trilha;
  return [h('h2', null, 'Resposta gravada.'), h('p', { class: 'dim' }, 'Cada campo escrito precisa de pelo menos ' + MINIMO + ' caracteres. Nada aqui vale nota.'),
    area('explica', 'Explique. ' + perguntaExplique(e), 'data-explica', p.explica),
    e.k === 'mc' ? null : area('teste', 'Teste seu entendimento. ' + sondaDe(e, t.rodada), 'data-teste', p.teste),
    h('p', { id: 'aviso-colar', role: 'status' }),
    h('p', null, 'Nível de atrito (1 = fluiu, 5 = travou)'),
    h('div', { class: 'linha', role: 'radiogroup', 'aria-label': 'Atrito' }, [1, 2, 3, 4, 5].map(n => h('label', { class: 'opcao' },
      h('input', { type: 'radio', name: 'atrito', value: String(n), checked: p.atrito === n, 'data-atrito': true }), String(n)))),
    botao('Selar e descansar', 'selar', { id: 'selar', class: 'btn cheio', disabled: !P.reflexaoValida(p), 'data-confirmar': 'Clique de novo: não há volta' })];
}

function corpoTrava(p) {
  return [h('h2', null, 'Estou travada'),
    h('p', null, 'Registre onde parou. Você segue sem ver a resposta, este exercício conta como não passou e vai para o Caderno de Tensão.'),
    area('tentou', 'O que você tentou?', 'data-tentou', p.tentou),
    area('duvida', 'Qual é a sua dúvida agora?', 'data-duvida', p.duvida),
    h('p', { id: 'aviso-colar', role: 'status' }),
    h('div', { class: 'linha' },
      botao('Continuar tentando', 'destravar'),
      botao('Registrar e seguir', 'registrar-trava', { id: 'registrar-trava', class: 'btn cheio', disabled: !P.travaValida(p), 'data-confirmar': 'Clique de novo: não há volta' }))];
}

function corpoResposta(p, e) {
  const t = S.est.trilha, tm = tempoDe(e);
  return [h('h2', null, e.t),
    h('p', { class: 'dim tempos' }, 'Raciocínio previsto: ' + tm.raciocinio + ' min · Descanso obrigatório depois: ' + tm.descanso + ' min'),
    h('p', { class: 'texto' }, e.p), e.c ? h('pre', null, e.c) : null,
    h('div', null, RENDERIZADORES[e.k](e, { valor: p.rascunho, semente: p.id + t.rodada })),
    h('p', { id: 'aviso-colar', role: 'status' }),
    botao('Concluir exercício', 'enviar', { class: 'btn cheio', 'data-confirmar': 'Clique de novo: não há volta' }),
    h('p', null), botao('Estou travada', 'travada')];
}

export function telaExercicio() {
  const p = S.est.passo, e = P.EX[p.id], t = S.est.trilha;
  tensao(true);
  const modo = p.fase === 'evoc' ? 'evoc' : p.travando ? 'trava' : 'resp';
  const cab = [h('div', { class: 'topo' }, h('div', { class: 'linha entre' }, h('span', null, h('span', { class: 'ponto' }), modo === 'evoc' ? 'EVOCAÇÃO ATIVA' : 'TENSÃO ATIVA'), sync())),
    abas(), h('p', { id: 'aquec', class: 'aquec', hidden: true }, 'Aquecimento: desconforto no começo é esperado. Leia devagar e dê o primeiro passo.')];
  const sobre = h('p', { class: 'dim' }, (t.rodada ? 'Repetição · ' : '') + P.NOMES[e.mod] + ' · ' + P.NIVEL[e.n] + ' · ' + (t.fila.indexOf(p.id) + 1) + ' de ' + t.fila.length);
  const corpo = modo === 'evoc' ? corpoReflexao(p, e) : modo === 'trava' ? corpoTrava(p) : corpoResposta(p, e);
  mostrar('ex' + t.rodada + p.id + modo, [...cab, h('section', { class: 'painel' }, sobre, corpo)], () => {
    aquecimento();
    const a = document.querySelector('.aba.atual'); if (a) a.parentNode.scrollLeft = a.offsetLeft - a.parentNode.offsetLeft - 40;
  });
}
function aquecimento() { const el = document.querySelector('#aquec'); if (el && S.est.sessao) el.hidden = Date.now() - S.est.sessao.inicio >= 4 * 60e3; }

// Campos: um ouvinte delegado para rascunho, reflexão, trava e atrito.
let espera;
const salvarDepois = () => { clearTimeout(espera); espera = setTimeout(salvar, 800); };
export const cancelarSalvamento = () => clearTimeout(espera);
const CAMPOS = [['data-resposta', 'rascunho'], ['data-explica', 'explica'], ['data-teste', 'teste'], ['data-tentou', 'tentou'], ['data-duvida', 'duvida']];
export function ligarCampos() {
  document.addEventListener('input', ev => {
    const p = S.est?.passo, el = ev.target; if (!p) return;
    const campo = CAMPOS.find(([a]) => el.hasAttribute(a));
    if (campo) p[campo[1]] = el.value;
    else if (el.matches('[data-atrito]')) p.atrito = +el.value;
    else return;
    const s = document.querySelector('#selar'); if (s) s.disabled = !P.reflexaoValida(p);
    const tr = document.querySelector('#registrar-trava'); if (tr) tr.disabled = !P.travaValida(p);
    salvarDepois();
  });
  document.addEventListener('keydown', ev => {
    const el = ev.target;
    if (ev.key !== 'Tab' || ev.shiftKey || !el.matches('textarea[data-resposta]:not(.curto)')) return;
    ev.preventDefault();
    el.setRangeText('    ', el.selectionStart, el.selectionEnd, 'end');
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

export const regrasGuarda = () => h('p', { class: 'dim' }, 'Tela cheia obrigatória durante os exercícios: sair (Esc), recarregar ou fechar no meio de um exercício reinicia a trilha em andamento desde o começo. Etapas já concluídas são preservadas. Colar está desativado.');

export function telaOutroComputador() {
  tensao(false);
  mostrar('outro', [h('h1', null, 'Trilha ativa em outro computador'), h('p', null, 'Continue lá. Se aquele computador não estiver mais disponível, você pode assumir aqui, e a trilha recomeça do início.'),
    botao('Assumir aqui e reiniciar', 'assumir', { 'data-confirmar': 'Confirmar reinício' }), botao('Travar', 'travar')]);
}

/** Descanso obrigatório depois de cada exercício. Não há botão para pular. */
export function telaDescanso() {
  tensao(false);
  const d = S.est.descanso;
  mostrar('descanso' + (d.pergunta ? 'p' : ''), [h('h1', null, 'Descanso obrigatório'), h('div', { class: 'painel' },
    h('p', { id: 'restante', class: 'contagem', role: 'timer' }, fmt(Math.ceil((d.ate - Date.now()) / 1000))),
    h('p', null, 'Tire os olhos do problema: levante, beba água, respire, olhe para longe.'),
    h('p', { class: 'dim' }, (S.est.trilha ? 'O próximo exercício' : 'A correção e o Caderno') + ' só abre quando a contagem terminar. Fechar a página não encurta o descanso.'), sync()),
    d.pergunta ? h('div', { class: 'painel', role: 'status' },
      h('p', null, 'Você está há ' + d.pergunta + ' minutos estudando. Uma pausa maior pode ajudar a voltar com mais atenção. Como está o seu raciocínio?'),
      h('div', { class: 'linha' }, botao('Pausar', 'pausar'), botao('Terminar este bloco', 'seguir-bloco'))) : null,
    d.pausa ? h('p', { class: 'painel', role: 'status' }, 'Pausa sem prazo: volte quando quiser. Seu lugar está salvo e você já pode sair da tela cheia.') : null,
    botao('Travar', 'travar')]);
}
/** Atualiza a contagem; devolve true quando o descanso acabou. */
export function relogioDescanso() {
  const d = S.est.descanso;
  const el = document.querySelector('#restante'); if (el) el.textContent = fmt(Math.ceil((d.ate - Date.now()) / 1000));
  if (Date.now() < d.ate) return false;
  S.est.descanso = null; bip(660); salvar(); return true;
}

export function telaRetomar() {
  tensao(false);
  const t = S.est.trilha, prox = P.EX[P.pendente()];
  mostrar('retomar', [h('h1', null, 'Trilha em andamento'),
    h('p', null, P.NOMES[prox.mod] + (t.etapa ? ' · ' + P.NIVEL[t.etapa] : '')),
    t.reiniciada ? h('p', { class: 'painel erro', role: 'alert' }, 'A tela cheia foi encerrada. Tudo o que foi feito nesta trilha foi reiniciado.') : null,
    h('p', null, 'A trilha segue travada até o último exercício.'), regrasGuarda(), alerta(), abas(),
    botao('Abrir ' + numero(prox.num - 1), 'continuar', { class: 'btn cheio' }), ' ', botao('Travar', 'travar'), h('p', null, sync())]);
}

setInterval(() => {
  if (!app.aberto || !S.est) return;
  if (S.est.descanso) { if (relogioDescanso()) app.render(); return; }
  P.pulsar();
  aquecimento();
}, 250);
