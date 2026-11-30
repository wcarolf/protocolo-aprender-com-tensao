// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Correção: só acontece depois que a etapa (ou o relatório) está completa.
import { h, botao, mostrar, tensao } from './ui.js';
import { S, gravarNota } from './dados.js';
import { VALIDADORES, respostaLegivel } from './exercicios.js';
import * as P from './protocolo.js';
import { app } from './contexto.js';

export function idsDoDestino() {
  const d = app.destino;
  return d.tipo === 'final' ? Object.keys(P.EX) : d.etapa ? P.daEtapa(d.mod, d.etapa) : P.LISTA[d.mod];
}

let erro = '', manual = false, corrigindo = false;
export const limparErro = () => { erro = ''; };
export const voltarAoClaude = () => { manual = false; erro = ''; app.render(); };

export async function corrigir() {
  corrigindo = true; erro = ''; app.render();
  const lista = P.semNota(idsDoDestino());
  try {
    for (const [i, k] of lista.entries()) {
      const el = document.querySelector('#progresso'); if (el) el.textContent = 'Corrigindo ' + (i + 1) + ' de ' + lista.length + '…';
      if (S.notas[k]) continue;
      const r = S.regs[k], e = P.EX[r.ex];
      gravarNota(k, r.travada ? { score: 0, comentario: '', metodo: 'estou travada' } : await VALIDADORES[e.k](e, r.resposta, { sample: app.caps.sample }));
    }
  } catch (err) {
    if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(err.code)) { manual = true; erro = 'Correção pelo Claude indisponível. Use a autocorreção por rubrica.'; }
    else erro = err.code === 'rate_limited' ? 'Limite de uso do Claude atingido. O que já foi corrigido está salvo.' : 'A correção parou em um item. Tente de novo; o que já foi corrigido está salvo.';
  }
  corrigindo = false; app.render();
}

export function autocorrigir(el) {
  const pontos = [...document.querySelectorAll('[data-criterio]')].map(c => c.checked);
  gravarNota(el.dataset.k, { score: Math.round(100 * pontos.filter(Boolean).length / pontos.length), pontos, comentario: '', metodo: 'autocorreção' });
  app.render();
}

export function telaCorrecao(lista) {
  tensao(false);
  const d = app.destino, sample = app.caps.sample;
  const nos = [h('h1', null, d.tipo === 'final' ? 'Correção final' : d.etapa ? 'Etapa concluída' : 'Módulo concluído'),
    h('p', null, 'O resultado e o Caderno aparecem assim que ' + lista.length + ' resposta(s) forem corrigidas.' + (d.etapa ? ' Os tempos ficam guardados até o fim do módulo.' : '')),
    erro ? h('p', { class: 'erro' }, erro) : null];
  let chaveTela = 'correcao';
  if (!manual && sample) {
    nos.push(h('p', { class: 'dim' }, 'As respostas abertas são avaliadas pelo Claude contra uma rubrica e usam o limite da sua conta.'),
      botao(corrigindo ? 'Corrigindo…' : 'Corrigir e ver o resultado', 'corrigir', { class: 'btn cheio', disabled: corrigindo }),
      h('p', { id: 'progresso', role: 'status' }));
  } else {
    const k = lista.find(x => { const r = S.regs[x]; return !r.travada && P.EX[r.ex].k === 'open' && r.resposta.trim(); });
    if (!k) nos.push(botao('Calcular resultado', 'corrigir', { class: 'btn cheio' }));
    else {
      const r = S.regs[k], e = P.EX[r.ex];
      chaveTela += k;
      nos.push(h('div', { class: 'painel' }, h('h3', null, e.t), h('p', { class: 'texto' }, e.p), h('p', null, 'Sua resposta:'), h('pre', { class: 'texto' }, respostaLegivel(e, r.resposta)),
        h('p', null, (app.publico ? 'Autocorreção' : 'Correção reserva') + ': marque somente o que está escrito na sua resposta. Atenção: os critérios dão pistas da solução.'),
        e.r.map((x, i) => h('label', { class: 'opcao' }, h('input', { type: 'checkbox', 'data-criterio': String(i) }), h('span', null, x))),
        botao('Registrar autocorreção', 'autocorrigir', { class: 'btn cheio', 'data-k': k, 'data-confirmar': 'Confirmar' })));
    }
    if (sample) nos.push(botao('Tentar a correção pelo Claude', 'claude'));
  }
  nos.push(h('p', null), botao('Ir ao hub', 'hub', { disabled: corrigindo }));
  mostrar(chaveTela, nos);
}
