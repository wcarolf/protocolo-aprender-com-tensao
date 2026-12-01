# Protocolo A.C.T: código-fonte e integração

*Created By Ana Caroliny*

Em `src/`: index.html, estilo.css e js/ (módulos ES). Sem bibliotecas externas; só as fontes do Google.

| Arquivo | Função |
|---|---|
| js/main.js | roteamento, ações e inicialização |
| js/protocolo.js | etapas, trilha sem volta, descanso, tempo |
| js/tela-*.js e js/contexto.js | telas e estado compartilhado |
| js/exercicios.js | **ponto de integração**: renderização e validação |
| js/banco.js e js/caderno.js | exercícios, gabaritos e Caderno de Tensão |
| js/tempos.js, js/reflexao.js, js/videos.js | tempos, perguntas e vídeos |
| js/relatorios.js | etapa, módulo e relatório final |
| js/dados.js e js/auth.js | persistência e credencial |
| js/ambiente.js | versão pública |
| js/guarda.js | celular, tela cheia, bloqueio de colar |
| js/leitura.js e js/treino.js | leitura no celular |
| js/oficina.js, js/oficina-banco.js, js/oficina-dicas.js | Oficina de Código e balões de dica |
| js/analise.js | analisador de estrutura (não executa código) |
| js/ui.js | DOM, transições, ações data-acao |

## Conectar as suas funções (js/exercicios.js)

Renderização: `RENDERIZADORES[tipo](ex, { valor, semente })` devolve um elemento (ou lista).
Marque o campo da resposta com `data-resposta`: o `.value` dele é salvo sozinho. `valor` é o rascunho a restaurar.
O valor precisa ser texto (use JSON.stringify para respostas compostas). Use um único campo ou um grupo de radios.
Não mostre acerto, erro nem tempo aqui. Se a sua função devolver HTML em texto, escape tudo que vier de dados.

    import { meuEditorSQL } from './meu-editor.js';
    RENDERIZADORES.sql = (ex, { valor }) => meuEditorSQL(ex, valor); // textarea com data-resposta

Validação: `async VALIDADORES[tipo](ex, resposta, { sample })` devolve
`{ score: 0..100, pontos?: boolean[], comentario?: string, metodo: string }`.
Passa com score >= 70. Lance um erro se não conseguir corrigir. Só roda depois que a etapa termina.

    VALIDADORES.sql = async (ex, resposta) => {
      const ok = await meuValidadorSQL(ex.id, resposta);
      return { score: ok ? 100 : 0, metodo: 'meu validador' };
    };

Novo tipo: use `k: 'sql'` no exercício em banco.js e registre as duas funções.
O relatório só mostra a resposta de exercícios já superados. Mostra a resposta esperada de `mc` (o[0]) e `out` (a[0]), a explicação `g` e, para `open`, a rubrica `r`.
Para outro tipo, inclua `g` e ajuste relatorios.js se quiser exibir mais.
A autocorreção manual e o filtro de respostas pendentes dela são exclusivos do tipo `open`.
Cada exercício precisa de uma entrada em caderno.js.
Cada exercício tem um código fixo no primeiro campo (ex.: sql-03, sql-d4). Nunca renomeie nem reaproveite. O campo `n` define a etapa (I, M, A, X ou F). O tempo vem de tempos.js e depende de `n` e `k`: um tipo novo precisa de linha na tabela.
Acrescentar exercícios a um módulo concluído faz ele voltar a ficar incompleto.

## Fora do Claude (versão pública)
Sem `window.claude`, o `main.js` usa `js/ambiente.js`: um banco local no `localStorage`, com a mesma forma usada por `dados.js`, e download comum.
Não há credencial nem correção por IA; respostas abertas usam a autocorreção por rubrica.
O `index.html` da raiz é a entrada do GitHub Pages. `src/index.html` é a entrada usada no Artifact do Claude.
Para ter contas e sincronização em outro servidor seria preciso um backend com autenticação de verdade. Nunca coloque chave de API neste código.
