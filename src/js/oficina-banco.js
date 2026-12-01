// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Oficina de Código (celular): blocos curtos que misturam QUEBRAR (ler), PREVER (rastrear) e ESCREVER.
// Os ids são fixos: nunca renomeie, o rascunho salvo depende deles. Não há gabarito de escrita aqui.

const Q = (id, titulo, codigo, perguntas, pontos) => ({ id, tipo: 'quebrar', titulo, codigo, perguntas, pontos });
const V = (id, titulo, codigo, saida, olhar) => ({ id, tipo: 'prever', titulo, codigo, saida, olhar });
const E = (id, titulo, enunciado, exemplos, exige, pontos) => ({ id, tipo: 'escrever', lingua: 'py', titulo, enunciado, exemplos, exige, pontos });
const SQL = (id, titulo, enunciado, exemplos, exige, pontos) => ({ id, tipo: 'escrever', lingua: 'sql', titulo, enunciado, exemplos, exige, pontos });

const TRES = ['O que entra e o que sai?', 'Quebre em partes: o que cada bloco faz?', 'Escolha uma entrada e acompanhe as variáveis, linha por linha.'];

export const BLOCOS = [
  { id: 'i1', nivel: 'Iniciante', titulo: 'Decidir e contar', itens: [
    Q('i1-q', 'Quantos passaram', `notas = [8, 4, 7, 10, 5]
aprovados = 0
for nota in notas:
    if nota >= 7:
        aprovados += 1
print(aprovados)`, TRES,
    ['Disse o que a lista representa e o que é mostrado no final', 'Explicou por que o contador começa antes do laço', 'Acompanhou o contador volta a volta', 'Observou o que acontece com uma nota exatamente no limite']),
    V('i1-v', 'Troca de valores', `a = 3
b = 5
a = a + b
b = a - b
print(a, b)`, '8 3', 'Cada linha usa os valores que existem naquele momento. Anote a e b depois de cada atribuição.'),
    E('i1-e1', 'Par ou ímpar', 'Escreva a função paridade(numero) que devolve o texto "par" ou "ímpar".', 'paridade(4) → "par"   ·   paridade(7) → "ímpar"',
      { funcao: 'paridade', params: 1, retorna: true, condicional: true },
      ['Testei na cabeça um número par e um ímpar', 'Testei o zero', 'Testei um número negativo']),
    E('i1-e2', 'Somar os positivos', 'Escreva a função soma_positivos(numeros) que devolve a soma apenas dos valores maiores que zero. Use um laço e não use sum().', 'soma_positivos([3, -1, 4]) → 7   ·   soma_positivos([]) → 0',
      { funcao: 'soma_positivos', params: 1, retorna: true, laco: true, condicional: true, proibido: ['sum'] },
      ['Testei a lista vazia', 'Testei uma lista só com negativos', 'Conferi que o resultado sai depois de olhar todos os itens']),
  ] },
  { id: 'i2', nivel: 'Iniciante', titulo: 'Textos e listas', itens: [
    Q('i2-q', 'Iniciais do nome', `def iniciais(nome):
    partes = nome.split()
    letras = []
    for parte in partes:
        letras.append(parte[0].upper())
    return ".".join(letras)

print(iniciais("maria da silva"))`, TRES,
    ['Explicou o que split() devolve', 'Explicou o papel da lista letras', 'Explicou o que join faz com o ponto', 'Pensou no que acontece com um texto vazio']),
    V('i2-v', 'Pulos no laço', `total = 0
for i in range(1, 8):
    if i % 2 == 0:
        continue
    if i > 5:
        break
    total += i
print(total, i)`, '9 7', 'Separe o que continue faz do que break faz, e confira até onde i chegou.'),
    E('i2-e1', 'Contar vogais', 'Escreva a função contar_vogais(texto) que devolve quantas vogais sem acento existem no texto, sem diferenciar maiúsculas de minúsculas.', 'contar_vogais("Ana") → 2   ·   contar_vogais("xyz") → 0',
      { funcao: 'contar_vogais', params: 1, retorna: true, laco: true },
      ['Testei letras maiúsculas', 'Testei um texto vazio', 'Testei um texto sem nenhuma vogal']),
    E('i2-e2', 'Maior sem atalho', 'Escreva a função maior(numeros) que devolve o maior valor de uma lista com pelo menos um item. Não use max() nem ordenação.', 'maior([2, 9, 4]) → 9   ·   maior([-8, -3]) → -3',
      { funcao: 'maior', params: 1, retorna: true, laco: true, condicional: true, proibido: ['max', 'sorted', 'sort'] },
      ['Testei uma lista só com negativos', 'Testei lista com um único item', 'Testei o maior na primeira e na última posição']),
  ] },
  { id: 'm1', nivel: 'Intermediário', titulo: 'Dicionários e agrupamento', itens: [
    Q('m1-q', 'Agrupar por setor', `def agrupar(pessoas):
    grupos = {}
    for pessoa in pessoas:
        setor = pessoa["setor"]
        if setor not in grupos:
            grupos[setor] = []
        grupos[setor].append(pessoa["nome"])
    return grupos`, TRES,
    ['Descreveu o formato de cada item da entrada e o formato da saída', 'Explicou por que existe o if antes do append', 'Montou um exemplo com dois setores e acompanhou o dicionário', 'Disse o que acontece se faltar a chave "setor"']),
    V('m1-v', 'Duas referências', `original = [1, 2, 3]
copia = original
copia.append(4)
nova = original[:]
nova.append(5)
print(len(original), len(copia), len(nova))`, '4 4 5', 'Para cada nome, pergunte: ele criou uma lista nova ou aponta para uma que já existe?'),
    E('m1-e1', 'Frequência de palavras', 'Escreva a função frequencia(frase) que devolve um dicionário com cada palavra (em minúsculas) e quantas vezes aparece. Considere palavras separadas por espaço.', 'frequencia("Oi oi tchau") → {"oi": 2, "tchau": 1}',
      { funcao: 'frequencia', params: 1, retorna: true, laco: true, dicionario: true },
      ['Testei a mesma palavra com maiúscula e minúscula', 'Testei uma frase vazia', 'Conferi o que acontece na primeira vez que uma palavra aparece']),
    E('m1-e2', 'Sem repetidos, em ordem', 'Escreva a função unicos(itens) que devolve uma nova lista sem repetições, mantendo a ordem da primeira aparição. A lista original não pode mudar.', 'unicos([3, 1, 3, 2, 1]) → [3, 1, 2]',
      { funcao: 'unicos', params: 1, retorna: true, laco: true },
      ['Testei uma lista vazia', 'Conferi que a ordem se mantém', 'Conferi que a lista recebida continua igual']),
  ] },
  { id: 'm2', nivel: 'Intermediário', titulo: 'Erros e consultas', itens: [
    Q('m2-q', 'Converter com segurança', `def para_inteiros(textos):
    validos, rejeitados = [], []
    for texto in textos:
        try:
            validos.append(int(texto))
        except ValueError:
            rejeitados.append(texto)
    return validos, rejeitados`, TRES,
    ['Disse que a função devolve duas listas', 'Explicou quando o except é executado', 'Acompanhou uma entrada com um valor válido e um inválido', 'Observou por que o except nomeia o erro']),
    V('m2-v', 'Padrão que acumula', `def anotar(item, lista=[]):
    lista.append(item)
    return lista

anotar("a")
print(anotar("b"))`, "['a', 'b']", 'Pense em quando o valor padrão do parâmetro é criado: a cada chamada ou uma única vez?'),
    E('m2-e1', 'Média que não quebra', 'Escreva a função media(valores) que devolve a média da lista. Para lista vazia, devolva None.', 'media([2, 4]) → 3.0   ·   media([]) → None',
      { funcao: 'media', params: 1, retorna: true, condicional: true },
      ['Testei a lista vazia antes de qualquer divisão', 'Testei lista com um único item', 'Sei explicar a diferença entre devolver None e devolver 0']),
    SQL('m2-e2', 'Total por cliente', 'Tabela pedidos(id, cliente, valor, status). Liste cada cliente e a soma dos valores dos pedidos com status \'pago\', do maior total para o menor. Mostre só quem somou mais de 100.', 'Colunas esperadas: cliente e total.',
      { clausulas: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'] },
      ['Separei o filtro de linhas do filtro de grupos', 'Conferi a direção da ordenação', 'Dei um nome à coluna calculada']),
  ] },
  { id: 'a1', nivel: 'Avançado', titulo: 'Estado e algoritmo', itens: [
    Q('a1-q', 'Parênteses equilibrados', `def equilibrado(texto):
    pares = {")": "(", "]": "[", "}": "{"}
    pilha = []
    for c in texto:
        if c in pares.values():
            pilha.append(c)
        elif c in pares:
            if not pilha or pilha.pop() != pares[c]:
                return False
    return not pilha`, TRES,
    ['Explicou o que a pilha guarda', 'Explicou as duas situações que devolvem False dentro do laço', 'Explicou o que a última linha verifica', 'Acompanhou a pilha com uma entrada intercalada']),
    V('a1-v', 'Funções que lembram', `def criar_contador():
    total = 0
    def contar():
        nonlocal total
        total += 1
        return total
    return contar

a = criar_contador()
b = criar_contador()
print(a(), a(), b(), a())`, '1 2 1 3', 'Descubra quantas variáveis total existem e a qual delas cada chamada se refere.'),
    E('a1-e1', 'Dois que somam', 'Escreva a função par_soma(numeros, alvo) que devolve uma tupla com os índices de dois itens diferentes que somam o alvo, ou None. Percorra a lista uma única vez.', 'par_soma([2, 7, 11], 9) → (0, 1)   ·   par_soma([3], 6) → None',
      { funcao: 'par_soma', params: 2, retorna: true, laco: true, condicional: true, dicionario: true, umLaco: true },
      ['Testei se um item pode ser usado duas vezes', 'Testei valores repetidos na lista', 'Testei quando não existe par']),
    E('a1-e2', 'Fila com limite', 'Escreva a função ultimos(eventos, limite) que devolve os últimos "limite" eventos, na ordem original. Se o limite for zero ou negativo, devolva uma lista vazia.', 'ultimos([1, 2, 3, 4], 2) → [3, 4]   ·   ultimos([1], 0) → []',
      { funcao: 'ultimos', params: 2, retorna: true, condicional: true },
      ['Testei limite zero de verdade, não só por intuição', 'Testei limite maior que a lista', 'Testei lista vazia']),
  ] },
  { id: 'a2', nivel: 'Avançado', titulo: 'Agente, resiliência e dados', itens: [
    Q('a2-q', 'Loop de um agente', `def rodar(modelo, ferramentas, tarefa, max_passos=5):
    mensagens = [{"role": "user", "content": tarefa}]
    for passo in range(max_passos):
        saida = modelo(mensagens)
        if "ferramenta" not in saida:
            return saida["texto"]
        nome = saida["ferramenta"]
        try:
            resultado = ferramentas[nome](**saida["args"])
        except Exception as erro:
            resultado = f"erro: {erro}"
        mensagens.append({"role": "tool", "content": str(resultado)})
    return None`, TRES,
    ['Explicou as duas formas de a função terminar', 'Explicou o que volta para o modelo depois de uma ferramenta', 'Explicou para que serve o limite de passos', 'Apontou o que acontece com um nome de ferramenta que não existe', 'Notou o que este histórico simplificado não guarda']),
    V('a2-v', 'Tentativas', `tentativas = 0

def instavel():
    global tentativas
    tentativas += 1
    if tentativas < 3:
        raise TimeoutError
    return "ok"

for n in range(5):
    try:
        print(instavel(), n)
        break
    except TimeoutError:
        print("falhou", n)`, 'falhou 0\nfalhou 1\nok 2', 'Acompanhe tentativas e n separadamente, e veja o que o break interrompe.'),
    E('a2-e1', 'Repetir com limite', 'Escreva a função tentar(funcao, vezes) que chama funcao() até dar certo, no máximo "vezes" vezes. Só repita quando o erro for TimeoutError. Se todas falharem, o erro deve chegar a quem chamou.', 'Se funcao() funcionar na segunda chamada, devolva o resultado dela.',
      { funcao: 'tentar', params: 2, retorna: true, laco: true, trata: 'TimeoutError', relanca: true },
      ['Contei quantas chamadas acontecem no pior caso', 'Testei um erro diferente de TimeoutError', 'Testei o que sai quando todas as tentativas falham']),
    SQL('a2-e2', 'Clientes sem pedido', 'Tabelas clientes(id, nome) e pedidos(id, cliente_id, valor). Liste o nome dos clientes que nunca fizeram pedido, em ordem alfabética. Resolva usando uma junção.', 'Coluna esperada: nome.',
      { clausulas: ['LEFT JOIN', 'WHERE', 'ORDER BY'] },
      ['Imaginei como fica a linha de um cliente sem pedido depois da junção', 'Conferi como se testa a ausência de valor', 'Conferi que nenhum cliente com pedido aparece']),
  ] },
];
