// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Guarda do Protocolo: detecção de celular, tela cheia obrigatória e bloqueio de colar.
export function ehCelular() {
  const ua = navigator.userAgent;
  return /Android|iPhone|iPad|iPod|Mobi/i.test(ua)
    || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)          // iPad que se apresenta como Mac
    || matchMedia('(hover: none) and (pointer: coarse)').matches;      // "site para computador" no celular
}
// Identifica este computador, para não reiniciar uma trilha aberta em outro.
export const APARELHO = (() => {
  const novo = Math.random().toString(36).slice(2, 12);
  try { const id = localStorage.getItem('act-aparelho') || novo; localStorage.setItem('act-aparelho', id); return id; }
  catch { return novo; }
})();

export const emTelaCheia = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
/** Precisa ser chamada diretamente dentro de um clique. Devolve true se entrou em tela cheia. */
export async function pedirTelaCheia() {
  if (emTelaCheia()) return true;
  try {
    const el = document.documentElement;
    await (el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen());
    return true;
  } catch { return false; }
}
export function sairTelaCheia() { try { if (emTelaCheia()) (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {}); } catch {} }
export function aoSairDaTelaCheia(fn) {
  for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, () => { if (!emTelaCheia()) fn(); });
}

/** Bloqueia colar e arrastar texto em todos os campos de resposta (a senha fica de fora). */
export function bloquearColagem() {
  let timer;
  const barrar = ev => {
    if (!ev.target.closest?.('textarea')) return;
    ev.preventDefault(); ev.stopPropagation();
    const el = document.querySelector('#aviso-colar');
    if (el) { el.textContent = 'Colar está desativado. Digite para treinar a sintaxe.'; clearTimeout(timer); timer = setTimeout(() => { el.textContent = ''; }, 3500); }
  };
  document.addEventListener('paste', barrar, true);
  document.addEventListener('drop', barrar, true);
  document.addEventListener('beforeinput', ev => { if (/^insert(FromPaste|FromDrop|FromYank|ReplacementText)/.test(ev.inputType)) barrar(ev); }, true);
}
