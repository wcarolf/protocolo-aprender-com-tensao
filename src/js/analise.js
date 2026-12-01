// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Analisador de ESTRUTURA para Python e SQL, feito para rodar no próprio celular.
// Ele só LÊ o texto: nunca executa o código e não prova que a lógica está certa.
// Cada apontamento diz a linha, o problema e o caminho; nunca escreve a solução.

/** Troca o conteúdo de textos e comentários por espaços, para a análise não se confundir. */
function limpar(codigo, sql) {
  let saida = '', aspas = '', linha = 1, abriu = 0;
  const erros = [];
  for (let i = 0; i < codigo.length; i++) {
    const c = codigo[i];
    if (aspas) {
      if (c === '\\' && !sql) { saida += '  '; i++; continue; }
      if (codigo.startsWith(aspas, i)) { saida += aspas; i += aspas.length - 1; aspas = ''; continue; }
      if (c === '\n') {
        linha++;
        if (!sql && aspas.length === 1) { erros.push([abriu, 'Texto aberto com aspas e não fechado nesta linha.']); aspas = ''; }
        saida += '\n'; continue;
      }
      saida += '_'; continue;
    }
    if (sql ? codigo.startsWith('--', i) : c === '#') { while (i + 1 < codigo.length && codigo[i + 1] !== '\n') i++; continue; }
    if (c === '"' || c === "'") {
      aspas = !sql && codigo.startsWith(c.repeat(3), i) ? c.repeat(3) : c;
      abriu = linha; saida += aspas; i += aspas.length - 1; continue;
    }
    if (c === '\n') linha++;
    saida += c;
  }
  if (aspas) erros.push([abriu, 'Há um texto aberto com aspas que nunca foi fechado.']);
  return { texto: saida, erros };
}

/** Confere () [] {} e devolve em que linha o par quebrou. */
function pares(texto, erros) {
  const abre = { ')': '(', ']': '[', '}': '{' }, pilha = [];
  let linha = 1;
  for (const c of texto) {
    if (c === '\n') linha++;
    else if ('([{'.includes(c)) pilha.push([c, linha]);
    else if (abre[c]) {
      if (pilha.at(-1)?.[0] !== abre[c]) { erros.push([linha, 'O "' + c + '" não combina com o que está aberto. Confira os pares de dentro para fora.']); return false; }
      pilha.pop();
    }
  }
  if (pilha.length) erros.push([pilha.at(-1)[1], 'O "' + pilha.at(-1)[0] + '" aberto aqui não foi fechado.']);
  return !pilha.length;
}

/** Junta linhas que continuam dentro de parênteses, colchetes ou chaves. */
function linhasLogicas(texto) {
  const saida = [];
  let aberto = 0, atual = null;
  texto.split('\n').forEach((bruta, i) => {
    if (!atual) {
      if (!bruta.trim()) return;
      atual = { n: i + 1, indent: bruta.match(/^[ \t]*/)[0], codigo: '' };
    }
    atual.codigo += (atual.codigo ? ' ' : '') + bruta.trim().replace(/\\$/, '');
    for (const c of bruta) aberto += '([{'.includes(c) ? 1 : ')]}'.includes(c) ? -1 : 0;
    if (aberto <= 0 && !bruta.trimEnd().endsWith('\\')) { saida.push(atual); atual = null; aberto = 0; }
  });
  if (atual) saida.push(atual);
  return saida;
}

/** O que sobra da linha fora de parênteses, colchetes e chaves. */
function nivelZero(s) {
  let n = 0, r = '';
  for (const c of s) {
    if ('([{'.includes(c)) { if (!n) r += c; n++; }
    else if (')]}'.includes(c)) { n--; if (!n) r += c; }
    else if (!n) r += c;
  }
  return r;
}

const ABRE_BLOCO = /^(if|elif|else|for|while|def|class|try|except|finally|with|async)\b/;
const NATIVOS = 'list|dict|set|str|int|float|sum|max|min|len|input|type|id|sorted|print';

export function analisarPython(codigo, exige = {}) {
  const erros = [], melhorias = [], bons = [];
  const erro = (n, t) => erros.push([n, t]), dica = (n, t) => { if (!melhorias.some(m => m[1] === t)) melhorias.push([n, t]); };
  if (!codigo.trim()) return { erros: [[0, 'Nada foi escrito neste exercício.']], melhorias, bons };
  if (/[‘’“”]/.test(codigo)) erro(0, 'Há aspas curvas, comuns no teclado do celular. O Python só aceita aspas retas.');
  const limpo = limpar(codigo, false);
  erros.push(...limpo.erros);
  const paresOk = pares(limpo.texto, erros);
  const L = linhasLogicas(limpo.texto);

  // ---------- indentação e blocos ----------
  if (paresOk) {
    if (/^\t/m.test(codigo) && /^ /m.test(codigo)) erro(0, 'O código mistura Tab e espaços no começo das linhas. Use só um deles (o padrão é 4 espaços).');
    const pilha = [{ col: 0, cabeca: '' }];
    let esperaBloco = null;
    L.forEach((l, i) => {
      const col = l.indent.replace(/\t/g, '    ').length, s = l.codigo;
      if (col % 4) dica(l.n, 'Indentação fora do padrão de 4 espaços por nível.');
      if (esperaBloco) {
        if (col <= pilha.at(-1).col) erro(l.n, 'A linha ' + esperaBloco.n + ' abre um bloco, mas esta linha não está mais para dentro.');
        else pilha.push({ col, cabeca: esperaBloco.codigo });
        esperaBloco = null;
      } else if (col > pilha.at(-1).col) {
        erro(l.n, 'Esta linha entrou um nível sem que a anterior abrisse um bloco.');
        pilha.push({ col, cabeca: pilha.at(-1).cabeca });
      }
      while (col < pilha.at(-1).col) pilha.pop();
      if (col !== pilha.at(-1).col) { erro(l.n, 'O recuo desta linha não bate com nenhum nível anterior.'); pilha.push({ col, cabeca: '' }); }
      l.col = col; l.dentro = pilha.map(p => p.cabeca);

      const zero = nivelZero(s);
      if (ABRE_BLOCO.test(s)) {
        if (!zero.includes(':')) erro(l.n, 'Linha que abre bloco precisa de ":" para marcar onde o bloco começa.');
        else if (s.endsWith(':')) esperaBloco = l;
      } else if (s.endsWith(':')) { erro(l.n, 'Esta linha termina em ":" mas não começa com um comando de bloco. Confira a palavra inicial.'); esperaBloco = l; }

      if (/^(elif|else)\b/.test(s)) {
        let j = i - 1;
        while (j >= 0 && L[j].col > col) j--;
        const ok = L[j]?.col === col && (s.startsWith('elif') ? /^(if|elif)\b/ : /^(if|elif|for|while|except|try)\b/).test(L[j].codigo);
        if (!ok) erro(l.n, 'Este elif/else não está alinhado com um bloco que o aceite.');
      }
      if (/^else\s+if\b/.test(s)) erro(l.n, 'O Python não usa "else if". Há uma palavra única para isso.');
      const condicao = s.match(/^(?:if|elif|while)\b(.*?):/);
      if (condicao && /(^|[^=!<>:+\-*/%])=(?!=)/.test(nivelZero(condicao[1]))) erro(l.n, 'Na condição há um "=" sozinho, que guarda valor. Para comparar, o operador é outro.');
      if (/&&|\|\||!(?!=)/.test(s)) erro(l.n, 'Operador de outra linguagem. No Python os operadores lógicos são palavras.');
      if (/\+\+|--(?=\s*$)/.test(s)) erro(l.n, 'O Python não tem "++" nem "--". Escreva a atualização de outra forma.');
      if (/\b(true|false|null|undefined)\b/.test(s)) erro(l.n, 'Confira a grafia de verdadeiro, falso e vazio no Python: maiúsculas importam e "null" não existe.');
      if (/^print\s+[^(=\s]/.test(s)) erro(l.n, 'print é uma função e precisa de parênteses.');
      if (/\b(function|var|let|const)\s+\w/.test(s)) erro(l.n, 'Há uma palavra de outra linguagem nesta linha.');
      if (/^return\b/.test(s) && !l.dentro.some(c => /^(async )?def\b/.test(c))) erro(l.n, 'return fora de uma função. Confira o recuo.');
      if (/^(break|continue)\b/.test(s) && !l.dentro.some(c => /^(for|while)\b/.test(c))) erro(l.n, 'break/continue fora de um laço. Confira o recuo.');

      if (/;$/.test(s)) dica(l.n, 'O ";" no fim da linha é desnecessário em Python.');
      if (/[=!]=\s*(True|False)\b/.test(s)) dica(l.n, 'Comparar com True ou False é redundante: a própria condição já vale verdadeiro ou falso.');
      if (/[=!]=\s*None\b/.test(s)) dica(l.n, 'Para testar None, o estilo recomendado usa comparação de identidade.');
      if (/range\(\s*len\(/.test(s)) dica(l.n, 'range(len(...)) funciona, mas pergunte se você precisa do índice ou só do item.');
      if (/^except\s*:/.test(s)) dica(l.n, 'except sem nome captura qualquer erro e esconde defeitos. Diga qual erro você espera.');
      const sombra = zero.match(new RegExp('^(' + NATIVOS + ')\\s*=(?!=)'));
      if (sombra) dica(l.n, '"' + sombra[1] + '" já é um nome do Python. Escolha outro para a sua variável.');
      const curta = zero.match(/^([a-hlm-wyzA-Z])\s*=(?!=)/);
      if (curta) dica(l.n, 'O nome "' + curta[1] + '" não conta o que guarda. Um nome descritivo ajuda a reler o código.');
    });
    if (esperaBloco) erro(esperaBloco.n, 'O bloco aberto nesta linha ficou vazio.');

    // ---------- erros clássicos de laço ----------
    L.forEach((l, i) => {
      if (!/^(for|while)\b.*:$/.test(l.codigo)) return;
      const corpo = [];
      for (let j = i + 1; j < L.length && L[j].col > l.col; j++) corpo.push(L[j]);
      if (!corpo.length) return;
      const direto = corpo.filter(c => c.col === corpo[0].col);
      const volta = direto.find(c => /^return\b/.test(c.codigo));
      if (volta) erro(volta.n, 'Este return está direto no corpo do laço: a função sai já na primeira volta. É isso que você quer?');
      for (const c of direto) {
        const m = c.codigo.match(/^(\w+)\s*=\s*(0|0\.0|\[\]|\{\}|""|''|dict\(\)|set\(\)|list\(\))$/);
        if (m && corpo.some(x => new RegExp('^' + m[1] + '\\s*(\\+=|\\.(append|add)\\()').test(x.codigo))) erro(c.n, '"' + m[1] + '" volta ao valor inicial em todas as voltas. Pense em onde esse começo deve ficar.');
      }
      if (/^while\s+True\s*:/.test(l.codigo) && !corpo.some(c => /^(break|return|raise)\b|:\s*(break|return|raise)\b/.test(c.codigo))) erro(l.n, 'Este laço não tem nenhuma saída.');
    });
  }

  // ---------- o que o enunciado pediu ----------
  const todo = L.map(l => l.codigo).join('\n');
  const tem = re => new RegExp(re, 'm').test(todo);
  if (exige.funcao) {
    const def = todo.match(new RegExp('^(?:async )?def\\s+' + exige.funcao + '\\s*\\(([^)]*)\\)', 'm'));
    if (!def) erro(0, 'O enunciado pede uma função chamada ' + exige.funcao + '. Confira nome, "def" e parênteses.');
    else {
      bons.push('A função foi declarada com o nome pedido.');
      const params = def[1].split(',').map(p => p.split(/[:=]/)[0].trim()).filter(Boolean);
      if (exige.params !== undefined && params.length !== exige.params) erro(0, 'A quantidade de parâmetros não bate com o enunciado (esperados: ' + exige.params + ').');
      const resto = todo.replace(def[0], '');
      for (const p of params) if (!new RegExp('\\b' + p + '\\b').test(resto)) dica(0, 'O parâmetro "' + p + '" é recebido e nunca usado.');
    }
  }
  if (exige.retorna) {
    if (!tem('(^|:\\s*)return\\b')) erro(0, tem('\\bprint\\(') ? 'A função mostra o valor na tela, mas o enunciado pede que ela o devolva a quem chamou.' : 'A função não devolve nenhum valor.');
    else { bons.push('Há devolução de valor.'); if (tem('\\bprint\\(')) dica(0, 'Há um print dentro da solução. Se era só para conferir, remova ao terminar.'); }
  }
  const lacos = (todo.match(/(^|[\s([{])(for|while)\s/g) || []).length;
  if (exige.laco) { if (!lacos && !(exige.trata && tem('\\b' + exige.funcao + '\\(.*-\\s*1'))) erro(0, 'O enunciado envolve repetição e não encontrei um laço.'); else bons.push('Há uma estrutura de repetição.'); }
  if (exige.umLaco && lacos > 1) erro(0, 'O enunciado pede uma única passagem pela lista, e há mais de um laço.');
  if (exige.condicional) { if (!tem('(^|[\\s:])if\\b')) erro(0, 'Há uma decisão no enunciado e não encontrei nenhuma condição.'); else bons.push('Há uma decisão no código.'); }
  if (exige.dicionario && !tem('\\{|\\bdict\\(|Counter\\(')) erro(0, 'A estrutura que o problema pede (chave ligada a valor) não aparece.');
  for (const nome of exige.proibido || []) if (tem('(^|[^\\w])' + nome + '\\(')) erro(0, 'O enunciado pediu para resolver sem ' + nome + '().');
  if (exige.trata) {
    if (!tem('^try\\s*:') || !tem('^except\\b')) erro(0, 'O enunciado fala em erro e falta a estrutura que captura erros.');
    else if (!tem('^except\\b.*\\b' + exige.trata + '\\b')) erro(0, 'A captura precisa mirar o erro citado no enunciado.');
  }
  if (exige.relanca && tem('^try\\s*:') && !tem('(^|:\\s*)raise\\b')) dica(0, 'Releia o que o enunciado pede quando todas as tentativas falham e confira se o erro chega a quem chamou.');
  if (!erros.length) bons.unshift('Não encontrei erro de estrutura nas verificações feitas.');
  return { erros: erros.sort((a, b) => a[0] - b[0]), melhorias, bons };
}

export function analisarSQL(codigo, exige = {}) {
  const erros = [], melhorias = [], bons = [];
  if (!codigo.trim()) return { erros: [[0, 'Nada foi escrito neste exercício.']], melhorias, bons };
  if (/[‘’“”]/.test(codigo)) erros.push([0, 'Há aspas curvas, comuns no teclado do celular. Use aspas retas.']);
  const limpo = limpar(codigo, true);
  erros.push(...limpo.erros);
  pares(limpo.texto, erros);
  const t = limpo.texto.toUpperCase().replace(/\s+/g, ' ').trim();
  const fora = nivelZero(t);
  if (!/^(SELECT|WITH)\b/.test(t)) erros.push([0, 'Uma consulta começa por SELECT (ou WITH). Confira o início.']);
  if (!/\bFROM\b/.test(t)) erros.push([0, 'Não encontrei de qual tabela os dados vêm.']);
  if (/,\s*FROM\b/.test(t)) erros.push([0, 'Sobrou uma vírgula antes do FROM.']);
  const ordem = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT'];
  const achadas = ordem.map(c => [c, fora.search(new RegExp('\\b' + c + '\\b'))]).filter(x => x[1] >= 0);
  if (achadas.some((x, i) => i && x[1] < achadas[i - 1][1])) erros.push([0, 'As cláusulas estão fora da ordem que o SQL exige.']);
  if (/(=|<>|!=)\s*NULL\b/.test(t)) erros.push([0, 'NULL não se compara com sinais. Há uma forma própria de testar ausência de valor.']);
  const where = fora.match(/\bWHERE\b(.*?)(\bGROUP BY\b|\bHAVING\b|\bORDER BY\b|\bLIMIT\b|$)/)?.[1] || '';
  if (/\b(SUM|COUNT|AVG|MIN|MAX)\b/.test(where)) erros.push([0, 'Há uma função de agregação no WHERE, que filtra linha por linha, antes de existir grupo.']);
  const colunas = t.match(/^SELECT (.*?) FROM\b/)?.[1] || '';
  if (/\b(SUM|COUNT|AVG|MIN|MAX)\s*\(/.test(colunas) && colunas.split(',').some(c => !/\(/.test(c)) && !/\bGROUP BY\b/.test(t)) erros.push([0, 'O SELECT mistura coluna comum com total, mas não diz como agrupar.']);
  const juncoes = (t.match(/\bJOIN\b/g) || []).length;
  if (juncoes > (t.match(/\b(ON|USING)\b/g) || []).length && !/\bCROSS JOIN\b/.test(t)) erros.push([0, 'Há junção sem a condição que liga as tabelas.']);
  for (const c of exige.clausulas || []) {
    const re = new RegExp('\\b' + c.replace(' ', c === 'LEFT JOIN' ? ' (OUTER )?' : ' ') + '\\b');
    if (!re.test(t)) erros.push([0, 'Pelo que o enunciado pede, falta uma parte da consulta (' + c + ').']);
    else bons.push('A cláusula ' + c + ' está presente.');
  }
  if (/\bSELECT \*/.test(t)) melhorias.push([0, 'SELECT * traz colunas que você não pediu. Liste o que precisa.']);
  if (/\b(select|from|where|join|group by|order by|having)\b/.test(limpo.texto)) melhorias.push([0, 'Escrever as palavras-chave em maiúsculas facilita a leitura.']);
  if (!/;\s*$/.test(limpo.texto)) melhorias.push([0, 'Termine a consulta com ";" para marcar o fim.']);
  if (!erros.length) bons.unshift('Não encontrei erro de estrutura nas verificações feitas.');
  return { erros, melhorias, bons };
}

export const analisar = (item, codigo) => item.lingua === 'sql' ? analisarSQL(codigo, item.exige) : analisarPython(codigo, item.exige);
