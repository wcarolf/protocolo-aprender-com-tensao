// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Utilitários de interface: criação de DOM, transições, eventos delegados.
const app = document.querySelector('#app');
const semMovimento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Cria um elemento. Textos entram como nós de texto (nunca como HTML). */
export function h(tag, attrs, ...filhos) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('data-') || k.startsWith('aria-') || !(k in el)) el.setAttribute(k, v === true ? '' : v);
    else el[k] = v;
  }
  el.append(...filhos.flat(Infinity).filter(f => f != null && f !== false));
  return el;
}

/** Botão ligado a uma ação registrada. `confirmar` exige um segundo clique. */
export const botao = (rotulo, acao, extra = {}) =>
  h('button', { type: 'button', class: 'btn', 'data-acao': acao, ...extra }, rotulo);

let chaveAtual = null, proxima = null, ocupado = false;

/** Troca de tela. Mesma chave = atualização no lugar; chave nova = transição e rolagem ao topo. */
export function mostrar(chave, nos, aoMontar) {
  const montar = () => {
    const p = proxima; proxima = null;
    const assinatura = h('footer', { class: 'assinatura' }, h('b', null, 'Created By Ana Caroliny'), 'No more problems, I have the solution!');
    const palco = h('div', { class: 'palco' }, p.nos, assinatura);
    const nova = p.chave !== chaveAtual;
    chaveAtual = p.chave;
    if (nova && !semMovimento()) palco.classList.add('entrando');
    app.replaceChildren(palco);
    if (nova) {
      scrollTo({ top: 0, behavior: semMovimento() ? 'auto' : 'smooth' });
      void palco.offsetWidth; // força o estado inicial antes da transição
      palco.classList.remove('entrando');
      setTimeout(() => { ocupado = false; }, semMovimento() ? 0 : 300);
    } else ocupado = false;
    p.aoMontar?.();
  };
  const jaSaindo = proxima !== null;
  proxima = { chave, nos, aoMontar };
  if (jaSaindo) return;              // a troca pendente passa a usar o conteúdo mais recente
  if (chave === chaveAtual || semMovimento()) return montar();
  ocupado = true;
  app.firstElementChild?.classList.add('saindo');
  setTimeout(montar, 160);
}

/** Um único ouvinte de clique para todos os [data-acao]. Bloqueia duplo clique e cliques em transição. */
export function ligarAcoes(acoes) {
  const emCurso = new Set();
  let ultimo = 0;
  document.addEventListener('click', async ev => {
    const el = ev.target.closest('[data-acao]');
    if (!el || el.disabled) return;
    ev.preventDefault();
    const nome = el.dataset.acao, agora = performance.now();
    if (ocupado || emCurso.has(nome) || agora - ultimo < 350) return;
    ultimo = agora;
    if (el.dataset.confirmar && !el.dataset.armado) {  // 1º clique: arma
      const original = el.textContent;
      el.dataset.armado = '1'; el.textContent = el.dataset.confirmar;
      setTimeout(() => { if (el.isConnected) { delete el.dataset.armado; el.textContent = original; } }, 5000);
      return;
    }
    emCurso.add(nome);
    try { await acoes[nome]?.(el); } finally { emCurso.delete(nome); }
  });
}

export const fmt = s => {
  s = Math.max(0, Math.round(s));
  const h_ = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
  return (h_ ? h_ + ':' : '') + String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
};
export const tensao = ligada => document.documentElement.classList.toggle('tensao', ligada);

// Sinal sonoro suave (o áudio só é liberado após o primeiro toque do usuário).
let audio;
document.addEventListener('pointerdown', () => { try { audio ||= new AudioContext(); audio.resume(); } catch {} });
export function bip(freq) {
  try {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.frequency.value = freq;
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(.1, t + .1);
    g.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
    o.connect(g).connect(audio.destination); o.start(); o.stop(t + 1.2);
  } catch {}
}
