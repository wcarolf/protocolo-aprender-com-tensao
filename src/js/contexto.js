// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Estado compartilhado entre as telas. main.js define `render`.
import { h, mostrar, tensao } from './ui.js';
import { textoSync } from './dados.js';
import { ehCelular } from './guarda.js';

export const app = {
  celular: ehCelular(), auth: false, aberto: false,
  publico: false,                 // true fora do Claude (GitHub Pages)
  destino: { tipo: 'hub' },       // hub | modulo (com etapa opcional) | final
  aviso: '', caps: {},            // downloads e sample
  render: () => {},
};
export const sync = () => h('span', { id: 'sync', class: 'sync', role: 'status' }, textoSync());
export const marca = () => h('h1', { class: 'marca' }, h('span', null, '!PROTOCOLO A.C.T'), ' ', h('span', null, '!APRENDER COM TENSÃO!'));
export function mensagem(titulo, texto, ...extra) { tensao(false); mostrar('msg' + titulo, [h('h1', null, titulo), h('p', null, texto), ...extra]); }
export const alerta = () => app.aviso ? h('p', { class: 'painel erro', role: 'alert' }, app.aviso) : null;
