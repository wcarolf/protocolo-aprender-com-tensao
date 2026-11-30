// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Tempo de raciocínio e de descanso de cada exercício, em MINUTOS. É o único lugar para ajustar.
// raciocinio: referência mostrada antes de responder. Não corta nem envia nada sozinho.
// descanso:   OBRIGATÓRIO depois do exercício. O próximo só abre quando a contagem termina.
// São valores iniciais de uso, não uma medida científica. Ajuste conforme seus próprios tempos.
const TABELA = {
  //      tipo mc (escolha)        tipo out (saída)          tipo open (escrita)
  I: { mc: [3, 1], out: [5, 1],  open: [12, 3] },
  M: { mc: [4, 2], out: [7, 2],  open: [18, 4] },
  A: { mc: [5, 3], out: [10, 3], open: [25, 5] },
  X: { mc: [5, 3], out: [10, 3], open: [20, 5] },
  F: { mc: [5, 3], out: [10, 3], open: [25, 5] },
};
/** Ajuste de um exercício específico. Ex.: 'logica-08': [30, 6] */
const AJUSTES = {};

export function tempoDe(ex) {
  const [raciocinio, descanso] = AJUSTES[ex.id] || TABELA[ex.n][ex.k];
  return { raciocinio, descanso };
}
/** Depois deste tempo estudando em sequência, o descanso traz também a pergunta sobre parar. */
export const FOCO_LONGO_MIN = 50;
