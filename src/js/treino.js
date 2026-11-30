// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Treino de Interpretação (celular, somente leitura). Problemas originais de lógica geral.
export const ROTEIRO = [
  ['Reformule', 'Conte o problema com suas palavras, em uma ou duas frases.'],
  ['Entradas e saídas', 'O que chega, em que formato? O que precisa sair?'],
  ['Regras', 'Liste cada regra e restrição. Marque palavras como "pelo menos", "no máximo", "somente", "cada" e "primeiro".'],
  ['Exemplos', 'Resolva à mão um caso comum e um caso de borda (vazio, repetido, no limite).'],
  ['Ambiguidades', 'O que o enunciado não disse? Que pergunta você faria a quem pediu?'],
  ['Padrão', 'Parece contagem, busca, filtro, agrupamento, ordenação, simulação ou outra coisa?'],
  ['Plano mental', 'Descreva os passos sem usar código e simule-os com um dos seus exemplos.'],
];
export const METODOS = [
  ['UMPIRE (CodePath)', 'https://github.com/codepath/compsci_guides/wiki/UMPIRE-Interview-Strategy'],
  ['PRIMM', 'https://static.teachcomputing.org/pedagogy/QR11-PRIMM.pdf'],
  ['How to Design Programs', 'https://htdp.org/2019-02-24/part_preface.html'],
];
// [título, enunciado, pontos de atenção em forma de pergunta]
export const TREINO = {
  Iniciante: [
    ['Ingresso do cinema', 'Um cinema cobra R$ 30 pelo ingresso. Menores de 12 anos pagam metade. Pessoas com 60 anos ou mais também pagam metade. Às quartas-feiras todos pagam metade, mas os descontos não se acumulam. Dada a idade e o dia, informe o preço.', ['Quanto paga quem tem exatamente 12 anos?', 'O que "não se acumulam" proíbe?']],
    ['Caixa d\'água', 'Um sensor envia o nível de uma caixa d\'água de 0 a 100. A bomba deve ligar quando o nível ficar abaixo de 30 e desligar quando passar de 90. Entre esses valores, ela mantém o que já estava fazendo.', ['Que informação, além do nível atual, é necessária?', 'O que ocorre exatamente em 30 e em 90?']],
    ['Maior sequência de presença', 'Você recebe a lista de presença de um aluno em ordem de data, com P para presente e F para falta. Descubra a maior quantidade de presenças seguidas.', ['E se a lista estiver vazia?', 'A maior sequência pode estar no final?']],
    ['Troca de turno', 'Uma loja abre às 8h e fecha às 22h. O turno da manhã vai das 8h às 15h e o da noite das 15h às 22h. Dado um horário cheio, informe qual turno atende.', ['A quem pertencem as 15h? O texto decide isso?', 'E um horário fora do funcionamento?']],
    ['Carrinho de compras', 'Cada item tem preço e quantidade. Compras acima de R$ 200 ganham frete grátis; as demais pagam R$ 18. Cupons reduzem 10% do valor dos produtos. Calcule o total.', ['O limite do frete considera o valor antes ou depois do cupom?', 'Uma compra de exatamente R$ 200 paga frete?']],
    ['Nomes repetidos', 'Uma lista de convidados foi montada por várias pessoas e tem nomes repetidos. Gere a lista final sem repetições, mantendo a ordem em que cada nome apareceu pela primeira vez.', ['"Ana" e "ana " são a mesma pessoa?', 'Qual das duas exigências é fácil de esquecer?']],
    ['Senha da portaria', 'A portaria permite até três tentativas de senha. Ao acertar, libera a entrada. Depois do terceiro erro, bloqueia e avisa o responsável.', ['O contador volta a zero em algum momento?', 'O que acontece em uma quarta tentativa?']],
    ['Média da semana', 'Um aplicativo registra os passos de cada dia. Calcule a média dos dias em que houve registro. Dias sem registro não são o mesmo que dias com zero passos.', ['Como você representaria "sem registro"?', 'E se nenhum dia tiver registro?']],
  ],
  'Intermediário': [
    ['Reservas de sala', 'Cada reserva tem horário de início e de fim. Uma nova reserva só pode ser aceita se não houver conflito com as existentes. Uma reunião pode começar no instante em que outra termina.', ['Desenhe as formas possíveis de dois intervalos se cruzarem.', 'Uma reserva pode terminar antes de começar?']],
    ['Ranking com empates', 'Um campeonato ordena jogadores por pontos. Em caso de empate, vence quem tem mais vitórias; persistindo o empate, os dois dividem a posição e a posição seguinte é pulada.', ['Quantos níveis de comparação existem?', 'Que posição vem depois de dois segundos lugares?']],
    ['Extrato com limite', 'Processe em ordem uma lista de depósitos e saques. Um saque que deixaria o saldo abaixo de -100 deve ser recusado, e o processamento continua. Informe o saldo final e as operações recusadas.', ['Um saldo de exatamente -100 é permitido?', 'A ordem das operações muda o resultado?']],
    ['Estoque por lotes', 'Um mercado vende primeiro os lotes que vencem antes. Dado um pedido de várias unidades, indique de quais lotes sairão. Lotes vencidos não podem ser vendidos.', ['E se um lote não bastar para o pedido?', 'E se o estoque total válido for insuficiente: atende parte ou nada?']],
    ['Mensagens agrupadas', 'Em um chat, mensagens seguidas da mesma pessoa, com menos de 2 minutos entre uma e a próxima, aparecem em um único bloco.', ['O intervalo se mede em relação à primeira ou à anterior?', 'O que encerra um bloco?']],
    ['Palavras mais usadas', 'Dado um texto, liste as três palavras mais frequentes, ignorando maiúsculas e pontuação. Em empates, vale a ordem alfabética.', ['O que conta como palavra?', 'E se houver menos de três palavras diferentes?']],
    ['Fila preferencial', 'Um banco chama dois clientes preferenciais para cada cliente comum. Dentro de cada grupo, vale a ordem de chegada. Se um grupo estiver vazio, o outro continua sendo atendido.', ['O que precisa ser lembrado entre uma chamada e outra?', 'Simule com apenas um preferencial e três comuns.']],
    ['Assinatura proporcional', 'Um plano é cobrado por mês. Quem muda de plano no meio do mês paga proporcionalmente aos dias em cada um.', ['O dia da troca pertence a qual plano?', 'Meses têm tamanhos diferentes: que efeito isso tem?']],
  ],
  'Avançado': [
    ['Eventos fora de ordem', 'Um sistema recebe atualizações de entrega com horário de origem. Elas podem chegar atrasadas ou repetidas. A tela deve mostrar sempre a situação mais recente de cada pacote.', ['"Mais recente" se refere à chegada ou à origem?', 'Como reconhecer uma repetição?']],
    ['Limite de requisições', 'Cada cliente pode fazer no máximo 5 requisições em qualquer janela de 60 segundos. Para cada nova requisição, decida se é aceita. Requisições recusadas não contam.', ['O que "qualquer janela" tem de diferente de "cada minuto do relógio"?', 'Que dados podem ser descartados com segurança?']],
    ['Ordem de instalação', 'Pacotes dependem de outros pacotes. Produza uma ordem de instalação em que toda dependência venha antes. Se isso for impossível, explique quais pacotes causam o problema.', ['Em que situação não existe ordem válida?', 'Pode haver mais de uma resposta correta?']],
    ['Rota com pedágios', 'Cidades são ligadas por estradas com custos. Encontre a viagem mais barata entre duas cidades usando no máximo três estradas.', ['Menor custo e menor número de estradas são a mesma coisa?', 'Como a restrição de três muda o problema?']],
    ['Edição simultânea', 'Duas pessoas editam o mesmo cadastro sem conexão e depois sincronizam. Mudanças em campos diferentes devem ser mantidas. Mudanças diferentes no mesmo campo precisam de revisão humana.', ['Que versão de referência é necessária para saber quem mudou o quê?', 'E se as duas fizeram a mesma mudança?']],
    ['Cache com capacidade', 'Um cache guarda no máximo N respostas. Quando está cheio, remove a usada há mais tempo. Consultar uma resposta conta como uso.', ['Quais operações alteram a ordem de uso?', 'Simule com N igual a 2.']],
    ['Escala de plantão', 'Monte uma escala de 30 dias para cinco pessoas: ninguém faz dois dias seguidos, cada pessoa pode indicar datas em que não pode, e a diferença de plantões entre elas deve ser a menor possível.', ['Quais regras são obrigatórias e qual é um objetivo?', 'O que fazer se não houver solução?']],
    ['Cobrança sem duplicidade', 'Um serviço de pagamento pode receber o mesmo pedido várias vezes por falhas de rede, inclusive ao mesmo tempo. O cliente deve ser cobrado uma única vez e sempre receber a mesma resposta.', ['O que identifica dois envios como o mesmo pedido?', 'O que acontece se o serviço cair logo depois de cobrar?']],
  ],
};
