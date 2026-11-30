// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Perguntas de reflexão depois de cada exercício. Não valem nota.
const SONDAS = [
  'O que mudaria na sua solução se a entrada viesse vazia?',
  'Qual entrada ou situação faria a sua solução falhar? Por quê?',
  'O que mudaria se o volume de dados fosse 100 vezes maior?',
  'Como você testaria se a sua resposta está certa, sem olhar gabarito?',
  'Se um dado chegasse com o tipo errado ou nulo, o que aconteceria?',
  'Explique o ponto mais delicado como se ensinasse a alguém que está começando.',
];
const SONDAS_SAIDA = [
  'Qual pequena mudança no código ou nos dados alteraria a saída? Como ela ficaria?',
  'Em qual linha é mais fácil se enganar? Por quê?',
  'O que mudaria na saída se a coleção ou a tabela viesse vazia?',
];
/** Pergunta estável por exercício e rodada: muda quando você refaz. */
export function sondaDe(ex, rodada) {
  const lista = ex.k === 'out' ? SONDAS_SAIDA : SONDAS;
  let s = 0; for (const c of ex.id) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return lista[(s + rodada) % lista.length];
}
export const perguntaExplique = ex => ex.k === 'mc'
  ? 'De memória, por que você escolheu essa alternativa e descartou as outras?'
  : ex.k === 'out' ? 'De memória, como você chegou a essa saída? Descreva o passo a passo.'
  : 'O que a sua solução faz e por que você escolheu esse caminho?';
export const MINIMO = 15;
