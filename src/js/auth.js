// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Trava de tela da proprietária. A proteção dos dados em si vem das regras do banco (somente a dona).
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
async function derivar(pin, sal) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(sal), iterations: 210000 }, k, 256));
}
export const credencialForte = p => /^\d+$/.test(p)
  ? p.length >= 6 && !/^(\d)\1+$/.test(p) && !'01234567890'.includes(p) && !'09876543210'.includes(p)
  : p.length >= 8;

/** Configuração única. Devolve o documento vigente. */
export async function criarCredencial(db, p1, p2) {
  if (!credencialForte(p1)) throw 'Use um PIN com 6+ dígitos (sem sequência ou repetição) ou uma senha com 8+ caracteres.';
  if (p1 !== p2) throw 'As duas digitações não conferem.';
  const atual = await db.doc('cofre/auth').get();
  if (atual.exists) return { auth: { ...atual.data() }, jaExistia: true };   // nunca sobrescreve
  const sal = hex(crypto.getRandomValues(new Uint8Array(16)));
  const auth = { sal, hash: await derivar(p1, sal), falhas: 0, ate: 0 };
  await db.doc('cofre/auth').set(auth);
  return { auth };
}
/** Confere a credencial, com espera crescente após 5 erros. */
export async function conferir(db, p) {
  const s = await db.doc('cofre/auth').get();
  if (!s.exists) throw 'Credencial não encontrada. Recarregue a página.';
  const auth = { ...s.data() };
  if (Date.now() < auth.ate) throw 'Muitas tentativas. Aguarde ' + Math.ceil((auth.ate - Date.now()) / 1000) + ' s.';
  if (await derivar(p, auth.sal) !== auth.hash) {
    auth.falhas++;
    if (auth.falhas >= 5) auth.ate = Date.now() + Math.min(15 * 60e3, 30e3 * 2 ** (auth.falhas - 5));
    await db.doc('cofre/auth').set(auth);
    throw 'Credencial incorreta.';
  }
  if (auth.falhas) await db.doc('cofre/auth').set({ ...auth, falhas: 0, ate: 0 });
}
