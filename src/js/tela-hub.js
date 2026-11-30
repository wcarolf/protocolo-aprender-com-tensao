// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Hub dos módulos e backup em JSON.
import { h, botao, mostrar, tensao } from './ui.js';
import { S, salvar, gravarRegistro, gravarNota } from './dados.js';
import * as P from './protocolo.js';
import { app, sync, marca, alerta } from './contexto.js';
import { regrasGuarda } from './tela-execucao.js';

function listaEtapas(m) {
  const aberta = P.proximaEtapa(m);
  return h('ul', { class: 'etapas' }, P.etapas(m).map(n => {
    const feita = P.etapaFeita(m, n);
    return h('li', null, h('span', { class: feita || n === aberta ? '' : 'dim' }, (feita ? '✓ ' : n === aberta ? '▶ ' : '🔒 ') + P.NIVEL[n] + ' (' + P.daEtapa(m, n).length + ')'),
      feita && !P.moduloFeito(m) ? botao('Ver Caderno', 'analise', { class: 'btn mini', 'data-mod': m, 'data-etapa': n }) : null);
  }));
}

function acoesModulo(m) {
  if (P.moduloFeito(m)) return botao('Ver análise', 'analise', { 'data-mod': m });
  if (!P.moduloLiberado(m)) return h('p', { class: 'dim' }, '🔒 Termine antes: ' + P.NOMES[P.moduloAberto()]);
  return botao((P.feitos(m) ? 'Continuar: ' : 'Iniciar: ') + P.NIVEL[P.proximaEtapa(m)], 'iniciar', { 'data-mod': m, 'data-confirmar': 'Confirmar: abrir em tela cheia' });
}

const cartao = ([m, nome, sigla, desc]) => h('div', { class: 'painel', 'data-modulo': m },
  h('h3', null, h('span', { class: 'num' }, sigla + ' // '), nome), h('p', { class: 'dim' }, desc),
  listaEtapas(m), h('p', { class: 'num' }, (P.moduloFeito(m) ? '✓ ' : '') + P.feitos(m) + '/' + P.LISTA[m].length), h('div', { class: 'acoes' }, acoesModulo(m)));

export function telaHub() {
  tensao(false);
  const n = P.modulosFeitos();
  mostrar('hub', [h('div', { class: 'linha entre' }, marca(), botao('Travar', 'travar')), h('p', null, sync()), alerta(),
    app.publico ? h('p', { class: 'painel dim', role: 'note' }, 'Versão pública · projeto em andamento. Seu progresso fica salvo só neste navegador, sem cadastro e sem sincronização. Respostas escritas são autocorrigidas por uma lista de critérios. Use o backup para não perder nada.') : null,
    h('div', { class: 'linha' }, botao('Vídeos de estudo', 'videos')),
    h('h2', null, 'Fase 1 · ' + n + '/5 módulos concluídos'),
    h('div', { class: 'grade' }, P.MODS.map(cartao)),
    h('h2', null, 'Fase 2 · Engenharia de IA em Produção'),
    h('div', { class: 'painel', 'data-modulo': 'ia' }, n < 5 ? h('p', null, '🔒 Bloqueada: ' + n + '/5 módulos concluídos.')
      : [h('p', null, 'Contexto, tools, RAG, agentes, evals, guardrails, FinOps e deploy em ' + P.LISTA.ia.length + ' cenários.'), h('div', null, acoesModulo('ia'))]),
    h('p', { class: 'dim' }, 'Cada exercício tem um tempo de raciocínio previsto e um descanso obrigatório depois. Nota e Caderno aparecem no fim de cada etapa; os tempos, no fim do módulo.'), regrasGuarda(),
    h('h2', null, 'Relatório definitivo'),
    P.tudoFeito() ? botao('Abrir relatório', 'final', { class: 'btn cheio' }) : h('p', null, '🔒 Liberado após as duas fases.'),
    h('p', null), painelBackup(),
    app.publico ? botao('Apagar meu progresso neste navegador', 'apagar', { 'data-confirmar': 'Confirmar: apagar tudo' }) : null]);
}

// ---------- backup ----------
export function painelBackup() {
  return h('details', null, h('summary', null, 'Backup em JSON'),
    h('p', { class: 'dim' }, 'A restauração só acrescenta registros que faltam: nunca sobrescreve nem reabre exercícios. A credencial não vai no arquivo.'),
    app.caps.downloads ? botao('Baixar backup', 'baixar') : h('p', null, 'Download indisponível nesta visualização.'),
    h('p', null, h('label', { htmlFor: 'importar' }, 'Restaurar: '), h('input', { type: 'file', id: 'importar', accept: '.json,application/json' })),
    h('p', { id: 'st-backup', class: 'erro', role: 'status' }));
}
const dizer = t => { const el = document.querySelector('#st-backup'); if (el) el.textContent = t; };

export async function importar(arquivo) {
  try {
    // o arquivo vem de fora: é tratado como não confiável e cada campo é refeito
    if (arquivo.size > 5e6) throw 0;
    const d = JSON.parse(await arquivo.text());
    if (d.app !== 'protocolo-act' || !d.respostas) throw 0;
    const tem = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
    const rodadaValida = v => Number.isInteger(v) && v >= 0 && v <= 9999;
    let n = 0;
    const texto = (v, max) => String(v || '').slice(0, max);
    for (const [k, r] of Object.entries(d.respostas)) {
      if (tem(S.regs, k) || !r || typeof r.ex !== 'string' || !tem(P.EX, r.ex) || !rodadaValida(r.rodada) || k !== P.chave(r.rodada, r.ex) || typeof r.resposta !== 'string') continue;
      gravarRegistro(k, { ex: r.ex, rodada: r.rodada, resposta: texto(r.resposta, 12000), tempo: +r.tempo || 0, fora: +r.fora || 0,
        evoc: texto(r.evoc, 3000), pergunta: texto(r.pergunta, 300), teste: texto(r.teste, 3000),
        ...(r.travada === true ? { travada: true, tentou: texto(r.tentou, 3000), duvida: texto(r.duvida, 3000) } : {}),
        atrito: Math.min(5, Math.max(1, +r.atrito || 3)), quando: texto(r.quando, 40) });
      n++;
    }
    for (const [k, v] of Object.entries(d.notas || {})) {
      if (!tem(S.regs, k) || tem(S.notas, k) || !Number.isFinite(v?.score)) continue;
      gravarNota(k, { score: Math.min(100, Math.max(0, Math.round(v.score))), comentario: texto(v.comentario, 1500), metodo: texto(v.metodo, 40),
        ...(Array.isArray(v.pontos) ? { pontos: v.pontos.slice(0, 20).map(x => x === true) } : {}) });
    }
    if (rodadaValida(d.rodada)) S.est.rodada = Math.max(S.est.rodada, d.rodada);
    salvar();
    app.aviso = 'Backup restaurado: ' + n + ' registro(s) acrescentado(s).'; app.render();
  } catch { dizer('Arquivo inválido. Use um backup gerado por este sistema.'); }
}

export async function baixarBackup() {
  try {
    await app.caps.downloads.save({ filename: 'protocolo-act-backup-' + new Date().toISOString().slice(0, 10) + '.json',
      data: JSON.stringify({ app: 'protocolo-act', autora: 'Ana Caroliny', versao: 3, rodada: S.est.rodada, respostas: S.regs, notas: S.notas }, null, 2) });
    dizer('Backup salvo.');
  } catch (e) { dizer(e.code === 'declined' ? 'Download cancelado.' : 'Não foi possível baixar aqui.'); }
}
