// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Telas pós-sessão: correção, análise do módulo e relatório definitivo.
import { h, botao, fmt } from './ui.js';
import { S } from './dados.js';
import { respostaLegivel } from './exercicios.js';
import { CADERNO } from './caderno.js';
import { tempoDe } from './tempos.js';
import * as P from './protocolo.js';

const media = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
const soma = a => a.reduce((x, y) => x + y, 0);
const nomeEx = e => 'EX-' + String(e.num).padStart(2, '0') + ' · ' + e.t;
const selo = nota => h('span', { class: 'selo ' + (nota.score >= P.PASSOU ? 'ok' : 'nao') }, nota.score >= P.PASSOU ? 'passou' : 'não passou');
const tabela = (cab, linhas) => h('div', { class: 'rolar' }, h('table', null,
  h('thead', null, h('tr', null, cab.map(c => h('th', null, c)))), h('tbody', null, linhas)));
const td = (...c) => h('td', null, c);
const tdn = (...c) => h('td', { class: 'num' }, c);
const bloco = (rotulo, ...c) => [h('p', { class: 'rotulo' }, rotulo), ...c];
const PADRAO_ABERTA = 'Parte do que o enunciado pedia não ficou demonstrada no que você escreveu.';

/**
 * Entrada do Caderno de Tensão para uma tentativa que não passou:
 * o que você enviou x o que era esperado, o motivo e onde pesquisar. Sem resposta pronta.
 */
function entradaCaderno(k) {
  const r = S.regs[k], e = P.EX[r.ex], n = S.notas[k];
  const [esperado, porque, busca, fontes] = CADERNO[e.id];
  // Em respostas abertas o motivo vem da correção; nas demais, do próprio caderno.
  const motivo = r.travada ? 'Você registrou que travou. Use a dúvida que escreveu como ponto de partida da pesquisa.'
    : e.k !== 'open' ? porque : !r.resposta.trim() ? 'O exercício foi enviado sem resposta.' : (n.comentario || porque || PADRAO_ABERTA);
  return h('div', { class: 'painel' }, h('h3', null, nomeEx(e)), h('p', { class: 'texto' }, e.p), e.c ? h('pre', null, e.c) : null,
    h('div', { class: 'comparacao' },
      h('div', null, bloco('O QUE VOCÊ ENVIOU', h('pre', { class: 'texto' }, respostaLegivel(e, r.resposta) || '(sem resposta)')), reflexao(r)),
      h('div', null, bloco('O QUE ERA ESPERADO', h('p', null, esperado)), bloco('POR QUE NÃO PASSOU', h('p', null, motivo)),
        bloco('ONDE PESQUISAR', h('ul', null, fontes.map(([nome, url]) => h('li', null, h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, nome)))),
          h('p', { class: 'dim' }, 'Busque por: ' + busca)))));
}

/** O que ela registrou depois de responder (ou ao travar). */
const reflexao = r => r.travada
  ? [bloco('ESTOU TRAVADA: O QUE VOCÊ TENTOU', h('p', { class: 'texto' }, r.tentou)), bloco('SUA DÚVIDA', h('p', { class: 'texto' }, r.duvida))]
  : [bloco('SUA EXPLICAÇÃO', h('p', { class: 'texto' }, r.evoc)),
    r.teste ? bloco('TESTE SEU ENTENDIMENTO', h('p', { class: 'dim' }, r.pergunta), h('p', { class: 'texto' }, r.teste)) : null,
    h('p', { class: 'dim' }, 'Atrito ' + r.atrito + ' de 5')];

function caderno(ids, mod, etapa) {
  const falhou = P.falhas(ids);
  return [h('h2', null, 'Caderno de Tensão'),
    falhou.length ? falhou.map(id => entradaCaderno(P.ultima(id))) : h('p', null, 'Tudo passou aqui.'),
    falhou.length ? [h('p', { class: 'dim' }, 'A solução não é mostrada. Pesquise, reconstrua com as suas palavras e, se puder, espere um dia antes de refazer.'),
      botao('Refazer só os ' + falhou.length + ' que não passaram', 'refazer', { class: 'btn cheio', 'data-mod': mod, 'data-etapa': etapa || false, 'data-confirmar': 'Confirmar: abrir em tela cheia' })] : null];
}

/** Fim de uma etapa, com o módulo ainda em andamento: resultado e Caderno, SEM tempos. */
export function analiseEtapa(m, n) {
  const ids = P.daEtapa(m, n), seguinte = P.proximaEtapa(m);
  return [
    h('h1', null, 'Etapa concluída'), h('p', null, P.NOMES[m] + ' · ' + P.NIVEL[n]),
    h('div', { class: 'painel' }, h('p', null, (ids.length - P.falhas(ids).length) + ' de ' + ids.length + ' exercícios passaram.'),
      tabela(['Exercício', 'Resultado'], ids.map(id => h('tr', null, td(nomeEx(P.EX[id])), td(selo(S.notas[P.ultima(id)]))))),
      h('p', { class: 'dim' }, 'Os tempos aparecem somente quando o módulo inteiro terminar.')),
    caderno(ids, m, n),
    h('p', null), seguinte ? botao('Iniciar próxima etapa: ' + P.NIVEL[seguinte], 'iniciar', { 'data-mod': m, 'data-confirmar': 'Confirmar: abrir em tela cheia' }) : null,
    ' ', botao('Ir ao hub', 'hub')];
}

/** Análise do módulo completo: tempos previstos e usados, resultado e o que não passou (sem gabarito). */
export function analiseModulo(m) {
  const ids = P.LISTA[m];
  const primeiras = ids.map(id => S.regs[P.chave(0, id)]);
  const maior = Math.max(1, ...primeiras.map(r => r.tempo));
  const falhou = P.falhas(ids);
  const linhas = ids.map((id, i) => {
    const r = primeiras[i], ts = P.tentativas(id);
    return h('tr', null,
      td(nomeEx(P.EX[id]), h('div', { class: 'ritmo', 'aria-hidden': 'true' }, h('i', { style: 'width:' + Math.round(100 * r.tempo / maior) + '%' }))),
      tdn(tempoDe(P.EX[id]).raciocinio + ' min'),
      tdn(fmt(r.tempo)),
      tdn(ts.length > 1 ? ts.slice(1).map(k => fmt(S.regs[k].tempo)).join(' → ') : '–'),
      td(selo(S.notas[ts.at(-1)])));
  });
  const previsto = soma(ids.map(id => tempoDe(P.EX[id]).raciocinio));
  const refeitos = ids.flatMap(id => P.tentativas(id).slice(1));
  const fora = soma(ids.flatMap(P.tentativas).map(k => S.regs[k].fora));
  return [
    h('h1', null, 'Análise do módulo'), h('p', null, P.NOMES[m]),
    h('div', { class: 'painel' },
      h('p', { class: 'dim' }, 'Tempo ativo de raciocínio na primeira passagem (previsto: ' + previsto + ' min)'), h('p', { class: 'contagem' }, fmt(soma(primeiras.map(r => r.tempo)))),
      h('p', null, (ids.length - falhou.length) + ' de ' + ids.length + ' exercícios passaram.' + (refeitos.length ? ' Tempo somado nas repetições: ' + fmt(soma(refeitos.map(k => S.regs[k].tempo))) + '.' : ''))),
    h('div', { class: 'painel' }, h('h2', null, 'Ritmo por exercício'), tabela(['Exercício', 'Previsto', '1ª vez', 'Repetições', 'Resultado'], linhas),
      h('p', { class: 'dim' }, 'O previsto é uma referência de uso. Levar mais ou menos tempo não muda a nota. Tempo com a página fora da tela: ' + fmt(fora) + '.')),
    caderno(ids, m, null),
    h('p', null), botao('Ir ao hub', 'hub')];
}

/** Relatório definitivo: só após as duas fases. */
export function relatorioFinal() {
  const base = Object.keys(P.EX).map(id => P.chave(0, id));
  const pilares = P.PILARES.map(m => {
    const ks = P.LISTA[m].map(id => P.chave(0, id));
    return h('tr', null, td(P.NOMES[m]), tdn(media(ks.map(k => S.notas[k].score)) + '/100'),
      tdn((soma(ks.map(k => S.regs[k].atrito)) / ks.length).toFixed(1)), tdn(fmt(soma(ks.map(k => S.regs[k].tempo)))));
  });
  const diagnostico = P.PILARES.map(m => {
    const ruins = P.LISTA[m].map(id => P.chave(0, id)).filter(k => S.notas[k].score < P.PASSOU || S.regs[k].atrito >= 4);
    if (!ruins.length) return h('p', null, h('b', null, P.NOMES[m] + ': '), 'sem pontos críticos.');
    return h('div', null, h('h3', null, P.NOMES[m]), h('ul', null, ruins.map(k => {
      const r = S.regs[k], e = P.EX[r.ex], n = S.notas[k];
      const motivo = [n.score < P.PASSOU && 'nota ' + n.score, r.atrito >= 4 && 'atrito ' + r.atrito,
        n.score >= P.PASSOU && r.atrito >= 4 && 'acertou com esforço alto', n.score < P.PASSOU && r.atrito <= 2 && 'pareceu fácil, mas houve erro'].filter(Boolean).join(', ');
      return h('li', null, e.t + ' (' + motivo + '). Estudar: ' + CADERNO[e.id][2]);
    })));
  });
  // A resposta esperada só aparece para exercícios já superados (última tentativa aprovada).
  const superados = Object.keys(P.EX).filter(id => S.notas[P.ultima(id)]?.score >= P.PASSOU);
  const abertos = Object.keys(P.EX).filter(id => !superados.includes(id));
  const detalhe = id => {
    const k = P.ultima(id), r = S.regs[k], e = P.EX[id], n = S.notas[k];
    return h('details', null, h('summary', null, '[' + n.score + '] ' + P.NOMES[e.mod] + ' · ' + nomeEx(e)),
      h('p', { class: 'texto' }, e.p), e.c ? h('pre', null, e.c) : null,
      h('h3', null, 'O que você escreveu'), h('pre', { class: 'texto' }, respostaLegivel(e, r.resposta)),
      h('h3', null, 'Resposta esperada'), e.k === 'mc' ? h('p', null, e.o[0]) : null, e.k === 'out' ? h('pre', null, e.a[0]) : null, h('p', null, e.g),
      e.k === 'open' ? h('ul', null, e.r.map((x, i) => h('li', null, (n.pontos?.[i] ? '✓ ' : '✗ ') + x))) : null,
      reflexao(r),
      h('p', { class: 'dim' }, 'Atrito ' + r.atrito + '/5 · tempo ' + fmt(r.tempo) + ' · correção ' + n.metodo));
  };
  const crit = P.criticos();
  return { crit, nos: [
    h('h1', null, 'Relatório definitivo'),
    h('div', { class: 'painel' }, h('p', { class: 'contagem' }, media(base.map(k => S.notas[k].score)) + '/100'),
      h('p', null, 'Primeira passagem: ' + soma(base.map(k => S.notas[k].score)) + ' de ' + base.length * 100 + ' pontos em ' + fmt(soma(base.map(k => S.regs[k].tempo))) + ' de tempo ativo.'),
      tabela(['Pilar', 'Nota', 'Atrito médio', 'Tempo'], pilares)),
    h('h2', null, 'Diagnóstico de melhoria'), h('div', { class: 'painel' }, diagnostico),
    h('h2', null, 'Reforço cirúrgico'),
    h('p', null, crit.length ? crit.length + ' exercício(s) com a última tentativa abaixo de 70 ou com atrito 4 ou 5.' : 'Todos os pontos críticos foram superados.'),
    h('div', { id: 'area-reforco' }),
    abertos.length ? [h('h2', null, 'Caderno de Tensão: ainda em aberto'), abertos.map(id => entradaCaderno(P.ultima(id)))] : null,
    h('h2', null, 'Gabarito comentado dos superados'), superados.length ? superados.map(detalhe) : h('p', null, 'Nenhum exercício superado ainda.'),
    h('p', null), botao('Ir ao hub', 'hub')] };
}
