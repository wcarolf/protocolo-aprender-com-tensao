// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Caderno de Tensão: o que era esperado, por que costuma falhar e onde pesquisar. NUNCA a resposta.
const PY = ['Tutorial oficial do Python (pt-BR)', 'https://docs.python.org/pt-br/3/tutorial/index.html'];
const ASY = ['Python: corrotinas e tarefas', 'https://docs.python.org/3/library/asyncio-task.html'];
const PYD = ['Pydantic: modelos', 'https://pydantic.dev/docs/validation/latest/concepts/models/'];
const PYV = ['Pydantic: validadores', 'https://pydantic.dev/docs/validation/dev/concepts/validators/'];
const HTX = ['HTTPX: timeouts', 'https://www.python-httpx.org/advanced/timeouts/'];
const PYT = ['Documentação do pytest (PDF)', 'https://docs.pytest.org/_/downloads/en/stable/pdf/'];
const GITA = ['Pro Git: gravando alterações', 'https://git-scm.com/book/pt-br/v2/Fundamentos-do-Git-Gravando-Altera%C3%A7%C3%B5es-no-Reposit%C3%B3rio'];
const GITR = ['Git: git-rebase', 'https://git-scm.com/docs/git-rebase/pt_BR'];
const PGT = ['PostgreSQL: expressões de tabela', 'https://www.postgresql.org/docs/current/queries-table-expressions.html'];
const PGA = ['PostgreSQL: funções de agregação', 'https://www.postgresql.org/docs/current/functions-aggregate.html'];
const PGW = ['PostgreSQL: funções de janela', 'https://www.postgresql.org/docs/current/functions-window.html'];
const PGE = ['PostgreSQL: expressões de valor', 'https://www.postgresql.org/docs/current/sql-expressions.html'];
const PGV = ['pgvector: README oficial', 'https://github.com/pgvector/pgvector/blob/master/README.md'];
const JSS = ['JSON Schema: objetos', 'https://json-schema.org/understanding-json-schema/reference/object'];
const MST = ['MDN: códigos de status HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status'];
const MHT = ['MDN: visão geral do HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview'];
const MSS = ['MDN: uma sessão HTTP típica', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Session'];
const FAB = ['FastAPI: corpo da requisição', 'https://fastapi.tiangolo.com/tutorial/body/'];
const FAE = ['FastAPI: tratamento de erros', 'https://fastapi.tiangolo.com/tutorial/handling-errors/'];
const DKR = ['Docker: referência do Dockerfile', 'https://docs.docker.com/reference/dockerfile/'];
const DKS = ['Docker: segredos em ARG ou ENV', 'https://docs.docker.com/reference/build-checks/secrets-used-in-arg-or-env/'];
const OPI = ['OWASP: prevenção de prompt injection', 'https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html'];
const OLG = ['OWASP: logging', 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html'];
const ORG = ['OWASP: segurança em RAG', 'https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html'];
const OAG = ['OWASP: segurança de agentes', 'https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html'];
const AAG = ['Anthropic: agentes eficazes', 'https://www.anthropic.com/research/building-effective-agents'];
const ATL = ['Anthropic: ferramentas para agentes', 'https://www.anthropic.com/engineering/writing-tools-for-agents'];
const AEV = ['Anthropic: evals de agentes', 'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents'];
const ARG_ = ['Claude Cookbook: RAG', 'https://platform.claude.com/cookbook/capabilities-retrieval-augmented-generation-guide'];
const OTL = ['OpenTelemetry: traces', 'https://opentelemetry.io/docs/concepts/signals/traces/'];

// id: [o que o enunciado esperava, por que costuma não passar, termos de busca, fontes]
export const CADERNO = {
'logica-01': ['A saída exata, obtida acompanhando as variáveis a cada volta.', 'Rastreamento costuma divergir quando o efeito de cada desvio dentro do laço não é anotado volta a volta.', 'python break continue range rastreamento', [PY]],
'logica-02': ['Identificar o único defeito que explica o comportamento descrito.', 'Defeitos assim aparecem quando as faixas da regra não são testadas com valores escolhidos de propósito.', 'análise de valor limite operadores relacionais', [PY]],
'logica-03': ['Uma lógica que funcione para qualquer valor, inclusive os destacados no enunciado.', 'A primeira estratégia intuitiva nem sempre cobre todos os casos. Teste a sua à mão com os valores do enunciado e com valores inválidos.', 'problema do troco algoritmo guloso contraexemplo', [PY]],
'logica-04': ['A saída exata das duas linhas impressas.', 'Vale investigar quando cada objeto é criado e onde cada nome vive.', 'python argumento padrão escopo de variáveis', [PY]],
'logica-05': ['Escolher a correção que ataca a causa da lentidão.', 'A causa está no custo de uma operação repetida muitas vezes. Compare quanto ela custa em cada estrutura de dados.', 'big o busca em lista, tupla, set e dict', [PY]],
'logica-06': ['Uma função recursiva que funcione em qualquer profundidade, com explicação.', 'Recursão falha quando algum tipo de entrada ou o fim da descida não é tratado, ou quando seus limites são ignorados.', 'python recursão caso base RecursionError', [PY]],
'logica-07': ['A saída exata ao final do laço.', 'Exige anotar o estado das duas estruturas a cada passo e a ordem em que cada uma entrega os itens.', 'fila FIFO pilha LIFO python deque', [PY]],
'logica-08': ['Um modelo em código que continue correto com eventos fora de ordem e repetidos.', 'Modelos frágeis descrevem só o caminho feliz.', 'máquina de estados finitos transições idempotência', [PY]],
'logica-09': ['Escolher a refatoração que resolve a perda silenciosa.', 'Observe o que o bloco captura e o que ele faz com a informação do erro.', 'python tratamento de exceções boas práticas', [PY]],
'python-01': ['A saída exata, no formato que o Python exibe.', 'Costuma falhar nos índices do fatiamento ou no que cada comprehension gera.', 'python slicing passo dict comprehension', [PY]],
'python-02': ['Decidir a primeira ação diante do risco descrito.', 'Pense no que continua verdadeiro depois que algo já foi publicado.', 'git segredo vazado histórico gitignore arquivo rastreado', [GITA]],
'python-03': ['Ambiente isolado, leitura eficiente do arquivo e carregamento seguro da chave.', 'Há três pedidos no enunciado, e é comum um deles ficar incompleto.', 'python venv uv with open iterar linhas variáveis de ambiente', [PY]],
'python-04': ['Escolher o desenho que atende aos três requisitos ao mesmo tempo.', 'Teste cada desenho contra o crescimento de combinações e a troca de peças em testes.', 'composição versus herança injeção de dependência', [PY]],
'python-05': ['Um contrato de dados e um plano de limpeza para os problemas citados.', 'Cada problema listado nos registros precisa de um tratamento visível, inclusive o destino do que for inválido.', 'pydantic field_validator pandas to_numeric drop_duplicates', [PYD, PYV]],
'python-06': ['Uma função que sobreviva a uma API instável sem piorar a situação.', 'Pergunte quais falhas merecem nova tentativa, quanto esperar, quando desistir e o que registrar.', 'retry exponential backoff jitter httpx logging estruturado', [HTX]],
'python-07': ['A saída exata, linha por linha.', 'É preciso separar quando cada tarefa começa, quando termina e como os resultados são devolvidos.', 'asyncio gather ordem de execução', [ASY]],
'python-08': ['Um gerador de eventos e testes que cubram sucesso e falha.', 'Revise o formato do protocolo, o encerramento do fluxo e o que o teste realmente verifica.', 'server-sent events formato async generator pytest asyncio', [ASY, PYT]],
'python-09': ['Escolher a sequência de comandos válida para a situação.', 'A operação em andamento define como se continua depois de resolver o conflito.', 'git rebase resolver conflito', [GITR]],
'sql-01': ['O número exato de linhas retornadas.', 'Revise como o SQL avalia comparações quando o valor é desconhecido.', 'sql lógica de três valores NULL', [PGE]],
'sql-02': ['Os quatro valores, na ordem pedida.', 'Cada função trata valores ausentes à sua maneira. Verifique uma por uma.', 'count avg coalesce null', [PGA]],
'sql-03': ['A modelagem com chaves e a consulta com todos os requisitos.', 'Releia o enunciado como uma lista de requisitos e confira cada um no que você escreveu.', 'create table primary key foreign key order by limit coalesce', [PGT]],
'sql-04': ['Escolher a mudança que preserva todos os clientes.', 'Investigue a ordem lógica em que a junção e os filtros são aplicados.', 'left join condição no on versus where', [PGT]],
'sql-05': ['Uma consulta agregada com os filtros em cada nível e a classificação em faixas.', 'Confira em que momento cada filtro atua e se a ordem das condições de classificação importa.', 'group by having case when filtro por intervalo de datas', [PGT, PGA]],
'sql-06': ['Remover duplicatas com segurança e impedir que voltem.', 'Além de escolher o que fica, pense no que depende das linhas removidas e no que acontece amanhã.', 'deduplicação row_number unique index integridade referencial', [PGW]],
'sql-07': ['Os valores produzidos pelas funções de janela.', 'Verifique como cada função se comporta em empates e para qual linha ela olha.', 'rank lag over order by', [PGW]],
'sql-08': ['Uma consulta mais eficiente, a forma de comprovar o ganho e a CTE pedida.', 'Pergunte se a forma do filtro permite usar índice e como você provaria isso.', 'índice composto sargable explain analyze cte', [PGT, PGW]],
'sql-09': ['Tabelas, índices e uma busca que una os dois tipos de correspondência com isolamento.', 'Projetos assim costumam esquecer um dos dois tipos de busca, a combinação deles ou a separação entre usuários.', 'pgvector hnsw busca híbrida full text search', [PGV]],
'json-01': ['Reconhecer o único texto aceito pela especificação.', 'A sintaxe de JSON difere da sintaxe de dicionários Python.', 'especificação JSON sintaxe válida', [PY]],
'json-02': ['A saída exata das duas linhas.', 'Nem todo tipo do Python sobrevive igual à ida e volta.', 'python json dumps loads conversão de tipos', [PY]],
'json-03': ['Um código que não quebre com nenhum dos formatos mostrados.', 'Ausência de chave e valor nulo são situações diferentes. Teste as duas.', 'python dict get valor None dados aninhados', [PY]],
'json-04': ['Três coleções que preservem as relações entre os dados.', 'Pense em como reconstruir quem pertence a quem e no que fazer com dados ausentes ou repetidos.', 'normalização de JSON aninhado chave estrangeira', [PY]],
'json-05': ['Escolher o schema que cumpre as três exigências.', 'Confira em que nível cada palavra-chave deve aparecer.', 'json schema required enum additionalProperties', [JSS]],
'json-06': ['Uma recuperação segura e a definição completa da ferramenta.', 'Considere segurança, o que acontece quando o reparo falha e se o contrato descreve cada parâmetro.', 'parsing de saída de LLM structured outputs function calling schema', [JSS, ATL]],
'json-07': ['Escolher a mudança que não quebra quem já consome.', 'Simule um consumidor antigo lendo o evento depois de cada mudança.', 'compatibilidade retroativa versionamento de schema', [JSS]],
'json-08': ['Processar pedaços arbitrários sem erro e comparar com a alternativa citada.', 'Um pedaço da rede não coincide com uma unidade de dados.', 'ndjson parser json incremental buffer streaming', [MSS]],
'json-09': ['Um desenho de auditoria útil para investigar e seguro para guardar.', 'Equilibre o que é preciso para investigar com o que não pode ser armazenado.', 'audit logging correlation id mascaramento retenção', [OLG]],
'redes-01': ['Escolher o status correto para o cenário.', 'Separe identidade, permissão, limite e disponibilidade.', 'códigos HTTP 4xx autenticação e autorização', [MST]],
'redes-02': ['Localizar a etapa que falhou.', 'Reveja a ordem das etapas de uma requisição.', 'dns tcp tls http etapas de uma requisição', [MSS]],
'redes-03': ['Explicar os dois tipos de espera, o envio do token e a proteção do HTTPS.', 'Há vários pedidos no enunciado. Pense também no que um estouro de tempo não garante.', 'connect timeout read timeout bearer token https', [HTX, MHT]],
'redes-04': ['Uma rota que cumpra todos os requisitos listados.', 'Confira cada requisito, incluindo o que acontece sob concorrência.', 'fastapi pydantic status_code HTTPException', [FAB, FAE]],
'redes-05': ['Identificar a causa da lentidão.', 'Investigue o que uma chamada comum faz dentro de uma função assíncrona.', 'asyncio event loop chamada bloqueante', [ASY]],
'redes-06': ['Uma correção para cada um dos problemas citados.', 'Trate os problemas um a um e pergunte o que um atacante ganharia com cada um.', 'gestão de segredos tratamento de erro seguro logs cors', [OLG, FAE]],
'redes-07': ['Um Dockerfile e um comando de execução adequados à produção.', 'Revise tamanho e reprodutibilidade, cache, privilégios, rede e o momento em que o segredo entra.', 'dockerfile boas práticas usuário não root segredos', [DKR, DKS]],
'redes-08': ['Uma arquitetura que aguente o pico respeitando o limite do provedor.', 'Faça as contas de vazão e pense no que o usuário recebe enquanto espera.', 'fila workers token bucket backpressure 429', [MST]],
'redes-09': ['Identificar a causa mais provável do comportamento atrás do proxy.', 'Compare o que existe entre cliente e servidor nos dois ambientes.', 'server-sent events proxy reverso streaming', [MSS]],
'ia-01': ['Um system prompt e defesas que resistam ao ataque descrito.', 'Pergunte o que continua protegido se o modelo obedecer ao atacante.', 'prompt injection privilégio mínimo few-shot', [OPI]],
'ia-02': ['Um contrato estrito e um laço de ferramentas seguro.', 'Revise o que é validado antes e depois de cada chamada e como o laço termina.', 'tool use loop pydantic structured outputs', [ATL, PYD]],
'ia-03': ['Um pipeline completo, da ingestão à citação verificável.', 'Percorra cada etapa pedida e considere os tipos de documento citados.', 'rag chunking busca híbrida bm25 reranking citações', [ARG_, ORG]],
'ia-04': ['Escolha justificada de padrões, memória e freios.', 'Pense nos riscos das ações e em como o agente poderia não parar.', 'react planner executor human in the loop limites de agente', [AAG, OAG]],
'ia-05': ['Uma avaliação capaz de aprovar ou barrar o deploy.', 'Pergunte o que é medido em cada etapa, contra o que se compara e qual é o critério de decisão.', 'golden dataset llm as a judge recall@k teste de regressão', [AEV]],
'ia-06': ['Proteções de entrada, saída e governança para dados sensíveis.', 'Siga o dado do início ao fim e veja em quais pontos ele pode escapar.', 'pii mascaramento guardrails lgpd dados sensíveis', [OPI, OLG]],
'ia-07': ['Instrumentação para achar a causa e medidas de economia que preservem a qualidade.', 'Não dá para otimizar o que não é medido por etapa. Pense também nos riscos de cada economia.', 'llm tracing custo por token cache semântico roteamento de modelos', [OTL]],
'ia-08': ['Um esqueleto integrado e o necessário para operá-lo.', 'Integrações falham nas bordas: erros no meio do fluxo, cliente que sai, segurança e retorno à versão anterior.', 'fastapi sse docker produção rollback healthcheck', [FAE, DKR]],
// Aplicações do dia a dia
'logica-d1': ['Um algoritmo que devolve a ordem de chamada respeitando as duas regras.', '', 'filas duas filas intercalar com limite simulação', [PY]],
'logica-d2': ['A saída exata do cálculo.', 'Acompanhe o subtotal de cada item e depois veja quais condições finais realmente são avaliadas.', 'teste de mesa python if elif acumulador', [PY]],
'logica-d3': ['Um algoritmo que devolve todos os intervalos livres, mesmo com reservas bagunçadas.', '', 'merge intervals sobreposição de intervalos', [PY]],
'python-d1': ['Um script seguro, que pode ser conferido antes de agir.', '', 'python pathlib organizar arquivos sem sobrescrever dry run', [PY]],
'python-d2': ['A saída exata das duas linhas.', 'Monte o dicionário passo a passo e observe o que a ordenação usa como critério e em que sentido.', 'python dict get sorted key lambda reverse', [PY]],
'python-d3': ['Um código de limpeza que não perde informação sem avisar.', '', 'python csv normalizar email remover duplicatas', [PY]],
'sql-d1': ['Uma consulta que lista todos os clientes inativos, com os dois dados pedidos.', '', 'sql left join group by having max data coalesce', [PGT, PGA]],
'sql-d2': ['O número que o banco devolve.', 'Antes de somar, escreva todas as linhas que a junção produz.', 'sql join fan out soma duplicada', [PGT]],
'sql-d3': ['Tabelas com proteção no banco e a consulta de reposição.', '', 'sql modelagem estoque movimentações check constraint having', [PGT, PGA]],
'json-d1': ['Uma função que sempre devolve preferências válidas e não esconde problemas.', '', 'python json decode error valores padrão validação de tipos', [PY, JSS]],
'json-d2': ['A saída exata das duas linhas.', 'Compare os tipos das chaves antes e depois de o dado virar texto.', 'python json dumps chaves inteiras viram string', [PY]],
'json-d3': ['Uma regra de junção sem perda silenciosa de dados.', '', 'merge de registros conflito updated_at null vs ausente tombstone', [PY, JSS]],
'redes-d1': ['A explicação da falha e um desenho de API que cobra uma única vez.', '', 'idempotência api pagamento idempotency key restrição única', [MHT, MST]],
'redes-d2': ['Identificar por que o mesmo endereço funciona em um aparelho e não no outro.', 'Pergunte a que máquina cada endereço se refere, do ponto de vista de quem faz a chamada.', 'localhost ip da rede local api cors host 0.0.0.0', [MHT, MSS]],
'redes-d3': ['Um receptor de avisos que resiste aos quatro problemas citados.', '', 'webhook assinatura hmac idempotência fila retries', [MHT, FAB]],
};
