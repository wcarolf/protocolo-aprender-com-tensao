// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// VERSÃO PÚBLICA (GitHub Pages ou outro site estático), usada quando não existe window.claude.
// Não há servidor, cadastro nem senha: o progresso de cada pessoa fica só no navegador dela.
// Nada é enviado a ninguém. Respostas escritas são autocorrigidas por rubrica.
const PREFIXO = 'act-pub/';

function armazenamento() {
  try { localStorage.setItem(PREFIXO + 'teste', '1'); localStorage.removeItem(PREFIXO + 'teste'); return localStorage; }
  catch { return null; }
}

/** Banco com a mesma forma usada por dados.js, guardado no localStorage. */
function bancoLocal(loja) {
  const ler = caminho => { try { return JSON.parse(loja.getItem(PREFIXO + caminho)); } catch { return null; } };
  const foto = caminho => { const d = ler(caminho); return { id: caminho.split('/').pop(), exists: d !== null, data: () => d, metadata: { fromCache: false, hasPendingWrites: false } }; };
  return {
    doc: caminho => ({
      get: async () => foto(caminho),
      set: async dados => loja.setItem(PREFIXO + caminho, JSON.stringify(dados)),
      delete: async () => loja.removeItem(PREFIXO + caminho),
      onSnapshot() {},
    }),
    collection: nome => ({
      limit() { return this; },
      get: async () => ({ docs: Object.keys(loja).filter(k => k.startsWith(PREFIXO + nome + '/')).map(k => foto(k.slice(PREFIXO.length))) }),
      onSnapshot() {},
    }),
  };
}

const downloadsLocal = {
  async save({ filename, data }) {
    const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: filename });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  },
};

/** Devolve null se o navegador não permitir guardar o progresso. */
export function ambientePublico() {
  const loja = armazenamento();
  return loja && { db: bancoLocal(loja), downloads: downloadsLocal, sample: null };
}

export function apagarProgressoPublico() {
  Object.keys(localStorage).filter(k => k.startsWith(PREFIXO)).forEach(k => localStorage.removeItem(k));
}
