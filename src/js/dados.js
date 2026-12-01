// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Persistência. Para hospedar fora do Claude, reimplemente este arquivo mantendo as mesmas exportações.
export const S = { db: null, est: null, regs: {}, notas: {}, falhou: false, pendentes: 0 };
export const eu = Math.random().toString(36).slice(2, 10);
export const novoEstado = () => ({ v: 3, rev: 0, por: eu, trilha: null, passo: null, descanso: null, sessao: null, rodada: 0 });

export const textoSync = () => S.falhou ? (S.local ? '⚠ o navegador não está salvando. Não feche a página.' : '⚠ sem sincronizar, tentando de novo. Não feche a página.')
  : S.pendentes ? 'salvando…' : S.local ? '✓ salvo neste navegador' : '✓ salvo na nuvem';
const pintarSync = () => { const el = document.querySelector('#sync'); if (el) el.textContent = textoSync(); };

// Uma escrita por vez em cada documento; a versão mais recente vence.
const fila = {};
function gravar(caminho, dados) {
  const f = fila[caminho] ||= { prox: null, ativo: false };
  f.prox = { dados: dados === null ? null : JSON.parse(JSON.stringify(dados)) };   // null = apagar
  if (f.ativo) return;
  f.ativo = true; S.pendentes++; pintarSync();
  (async () => {
    let espera = 1000;
    while (f.prox) {
      const d = f.prox; f.prox = null;
      try { await (d.dados === null ? S.db.doc(caminho).delete() : S.db.doc(caminho).set(d.dados)); S.falhou = false; espera = 1000; }
      catch { S.falhou = true; pintarSync(); f.prox ||= d; await new Promise(r => setTimeout(r, espera)); espera = Math.min(espera * 2, 30000); }
    }
    f.ativo = false; S.pendentes--; pintarSync();
  })();
}
/** Documentos próprios de outras áreas (ex.: rascunhos da Oficina), na mesma fila segura. */
export const gravarDoc = gravar;
export function salvar() { S.est.rev++; S.est.por = eu; gravar('cofre/estado', S.est); }
/** Registro de uma tentativa: gravado uma vez, nunca alterado pelo sistema. */
export function gravarRegistro(k, r) { if (S.regs[k]) return; S.regs[k] = r; gravar('respostas/' + k, r); }
export function gravarNota(k, n) { S.notas[k] = n; gravar('notas/' + k, n); }
/** Usado somente pelo reinício de trilha ao sair da tela cheia. */
export function apagarTentativa(k) {
  delete S.regs[k]; delete S.notas[k];
  gravar('respostas/' + k, null); gravar('notas/' + k, null);
}
addEventListener('beforeunload', ev => { if (S.pendentes) { ev.preventDefault(); ev.returnValue = ''; } });

export async function carregar() {
  const [e, r, n] = await Promise.all([S.db.doc('cofre/estado').get(), S.db.collection('respostas').limit(1000).get(), S.db.collection('notas').limit(1000).get()]);
  // estado de versões anteriores é descartado (as respostas ficam em outra coleção)
  S.est = e.exists && e.data().v === 3 ? { ...novoEstado(), ...structuredClone(e.data()) } : { ...novoEstado(), rev: e.exists ? e.data().rev : 0 };
  S.regs = {}; r.docs.forEach(d => { S.regs[d.id] = structuredClone(d.data()); });
  S.notas = {}; n.docs.forEach(d => { S.notas[d.id] = structuredClone(d.data()); });
}

/** Sincronia ao vivo entre aparelhos. */
let ouvindo = false;
export function sincronizar(aoMudar) {
  if (ouvindo) return; ouvindo = true;
  S.db.doc('cofre/estado').onSnapshot(s => {
    if (!s.exists || s.metadata.hasPendingWrites || s.metadata.fromCache) return;
    const d = s.data();
    if (d.por !== eu && d.rev > S.est.rev) { S.est = structuredClone(d); aoMudar(); }
  }, () => {});
  for (const col of ['respostas', 'notas']) {
    S.db.collection(col).limit(1000).onSnapshot(q => {
      const alvo = col === 'respostas' ? S.regs : S.notas;
      q.docs.forEach(d => { if (!fila[col + '/' + d.id]?.ativo) alvo[d.id] ||= structuredClone(d.data()); });
      if (!q.metadata?.fromCache) q.docChanges?.().forEach(c => { if (c.type === 'removed' && !fila[col + '/' + c.doc.id]?.ativo) delete alvo[c.doc.id]; });
    }, () => {});
  }
}
