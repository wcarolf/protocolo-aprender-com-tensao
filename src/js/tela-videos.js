// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Aba de vídeos de estudo, usada no computador e no celular.
// No computador ela não existe durante uma trilha: sem consulta no meio dos exercícios.
import { h, botao } from './ui.js';
import { app } from './contexto.js';
import { VIDEOS } from './videos.js';

/** Endereço do player oficial do YouTube para um vídeo ou uma playlist. */
function enderecoPlayer(url) {
  const u = new URL(url), lista = u.searchParams.get('list'), v = u.searchParams.get('v');
  return 'https://www.youtube-nocookie.com/embed/' + (v ? v : 'videoseries?list=' + lista);
}
const item = ([titulo, canal, tipo, serve, url]) => h('li', { class: 'video' },
  h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, titulo),
  h('span', { class: 'dim' }, canal + ' · ' + tipo), h('span', null, serve),
  // o player só existe fora do Claude, onde a página permite conteúdo do YouTube
  app.publico ? botao('Assistir aqui', 'assistir', { class: 'btn mini', 'data-player': enderecoPlayer(url), 'data-titulo': titulo }) : null);

/** Cria o player somente quando a pessoa pede para assistir. */
export function abrirPlayer(botaoClicado) {
  const aberto = botaoClicado.parentNode.querySelector('.player');
  document.querySelectorAll('.player').forEach(p => p.remove());      // um vídeo por vez
  document.querySelectorAll('[data-acao=assistir]').forEach(b => { b.textContent = 'Assistir aqui'; });
  if (aberto) return;
  botaoClicado.textContent = 'Fechar vídeo';
  const endereco = botaoClicado.dataset.player;
  if (!endereco.startsWith('https://www.youtube-nocookie.com/embed/')) return;   // só o player oficial
  botaoClicado.parentNode.append(h('div', { class: 'player' }, h('iframe', { sandbox: 'allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox', src: endereco, title: botaoClicado.dataset.titulo,
    allow: 'encrypted-media; picture-in-picture; fullscreen', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true }),
  h('p', { class: 'dim' }, 'Se o vídeo não tocar aqui, use o título para abrir no YouTube.')));
}

export const blocosDeVideos = () => [
  h('p', { class: 'dim' }, 'Vídeos em português do Brasil. ' + (app.publico ? 'Toque em "Assistir aqui".' : 'Nesta versão eles abrem no YouTube.') + ' Assista, feche o vídeo e explique com as suas palavras o que entendeu.'),
  VIDEOS.map(([chave, nome, lista]) => h('details', { 'data-videos': chave }, h('summary', null, nome + ' (' + lista.length + ')'),
    h('ul', { class: 'videos' }, lista.map(item)))),
];
