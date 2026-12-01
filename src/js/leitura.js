// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Modo Leitura (celular): Treino de Interpretação, Oficina de Código e vídeos. Nunca toca no progresso do Protocolo.
import { h, botao, mostrar, tensao } from './ui.js';
import { TREINO, ROTEIRO, METODOS } from './treino.js';
import { MODS } from './protocolo.js';
import { blocosDeVideos } from './tela-videos.js';
import { telaOficina, acoesOficina } from './oficina.js';

const vista = { aba: 'treino', nivel: 'Iniciante', item: null };
const abasLeitura = () => h('div', { class: 'niveis', role: 'group', 'aria-label': 'Área' }, [['treino', 'Treino de leitura'], ['oficina', 'Oficina de Código'], ['videos', 'Vídeos']].map(([v, r]) =>
  botao(r, 'tr-aba', { 'data-v': v, 'aria-pressed': String(v === vista.aba), class: 'btn' + (v === vista.aba ? ' cheio' : '') })));
const aviso = () => h('p', { class: 'modo-leitura', role: 'note' }, 'Modo Leitura — Acesse pelo PC para iniciar o Protocolo com Tensão');
const link = ([nome, url]) => h('li', null, h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, nome));

export function telaLeitura(marca) {
  tensao(false);
  const lista = TREINO[vista.nivel];
  if (vista.item !== null) {
    const [titulo, enunciado, atencao] = lista[vista.item];
    return mostrar('treino' + vista.nivel + vista.item, [aviso(),
      botao('Voltar à lista', 'tr-lista'),
      h('article', { class: 'painel' }, h('p', { class: 'dim' }, vista.nivel + ' · ' + (vista.item + 1) + ' de ' + lista.length), h('h2', null, titulo), h('p', { class: 'enunciado' }, enunciado)),
      h('section', { class: 'painel' }, h('h2', null, 'Leia com calma, só na cabeça'), h('ol', null, ROTEIRO.map(([n, t]) => h('li', null, h('b', null, n + '. '), t)))),
      h('section', { class: 'painel' }, h('h2', null, 'Antes de seguir, pergunte-se'), h('ul', null, atencao.map(a => h('li', null, a)))),
      h('div', { class: 'linha entre' }, botao('Anterior', 'tr-abrir', { 'data-i': vista.item - 1, disabled: vista.item === 0 }),
        botao('Próximo', 'tr-abrir', { 'data-i': vista.item + 1, disabled: vista.item === lista.length - 1 }))]);
  }
  if (vista.aba === 'oficina') return telaOficina([marca(), aviso(), abasLeitura()], () => telaLeitura(marca));
  if (vista.aba === 'videos') return mostrar('leitura-videos', [marca(), aviso(), abasLeitura(), h('h2', null, 'Vídeos de estudo'), ...blocosDeVideos(), h('p', null), botao('Travar', 'travar')]);
  mostrar('treino-lista' + vista.nivel, [marca(), aviso(), abasLeitura(),
    h('h2', null, 'Treino de Interpretação'), h('p', { class: 'dim' }, 'Lógica de programação geral. Leia o problema e monte a solução mentalmente. Neste treino não há resposta, nota nem editor. Para escrever código, abra a Oficina de Código.'),
    h('div', { class: 'niveis', role: 'group', 'aria-label': 'Nível' }, Object.keys(TREINO).map(n => botao(n, 'tr-nivel', { 'data-n': n, 'aria-pressed': String(n === vista.nivel), class: 'btn' + (n === vista.nivel ? ' cheio' : '') }))),
    lista.map(([titulo], i) => botao((i + 1) + '. ' + titulo, 'tr-abrir', { 'data-i': i, class: 'btn item' })),
    h('h2', null, 'Exercícios do Protocolo'),
    h('div', { class: 'painel' }, h('p', null, '🔒 Bloqueados no celular.'), h('ul', null, [...MODS.map(m => m[1]), 'Engenharia de IA em Produção'].map(n => h('li', { class: 'dim' }, '🔒 ' + n)))),
    h('details', null, h('summary', null, 'Métodos que inspiraram o roteiro'), h('ul', null, METODOS.map(link))),
    h('p', null), botao('Travar', 'travar')]);
}
export const acoesLeitura = marca => ({
  ...acoesOficina,
  'tr-aba': el => { vista.aba = el.dataset.v; vista.item = null; telaLeitura(marca); },
  'tr-nivel': el => { vista.nivel = el.dataset.n; vista.item = null; telaLeitura(marca); },
  'tr-abrir': el => { vista.item = +el.dataset.i; telaLeitura(marca); },
  'tr-lista': () => { vista.item = null; telaLeitura(marca); },
});
