# !PROTOCOLO A.C.T — !APRENDER COM TENSÃO!

**Created By Ana Caroliny** · *No more problems, I have the solution!*

🇧🇷 Português · 🇺🇸 [English](README.en.md)

> 🚧 **Projeto em andamento.** O Protocolo continua em desenvolvimento: regras, tempos, exercícios e vídeos ainda vão mudar conforme o uso. Pode haver falhas, e sugestões são bem-vindas em [Issues](https://github.com/wcarolf/protocolo-aprender-com-tensao/issues) (não inclua dados pessoais).

▶️ **[Usar agora no navegador](https://wcarolf.github.io/protocolo-aprender-com-tensao/)** · sem cadastro e sem senha

Meu sistema pessoal de estudo: prática ativa de lógica, Python, SQL, JSON, redes/APIs e Engenharia de IA. No computador eu resolvo sob tensão; no celular eu leio, quebro e escrevo código nas brechas do dia.

![Protocolo no PC e Oficina de Código no celular](docs/imagens/capa.png)

## A dor

Eu precisava praticar Python, SQL e o que mais fosse necessário para evoluir. Com a resposta sempre a um clique, é fácil confundir **reconhecer** uma solução com **saber construí-la**. Criei o Protocolo A.C.T para tentar antes de consultar. É o meu primeiro projeto de vibe coding e desenvolvimento web, construído junto com o Claude.

A outra parte da ideia: eu queria **estudar enquanto trabalhava**, aproveitando as brechas. Por isso o celular não é um enfeite.

🎬 [Assista à demonstração](docs/demo.mp4) (usa respostas de exemplo)

## Como funciona

1. **Etapas por módulo:** Iniciante → Intermediário → Avançado → **Aplicações do dia a dia**, com problemas que não indicam nível nem técnica.
2. **Tensão:** a tela vai do verde ao vermelho, em tela cheia, com colar desativado e sem cronômetro. Cada exercício informa o tempo de raciocínio previsto.
3. **Explique e teste:** depois de responder, explico o caminho e respondo a uma pergunta de cenário ("o que mudaria se a entrada viesse vazia?").
4. **Descanso obrigatório:** cada exercício tem o seu. O próximo só abre quando a contagem termina.
5. **"Estou travada":** registro o que tentei e a dúvida, e sigo sem ver a resposta.
6. **Caderno de Tensão:** no fim da etapa, o que enviei, o que era esperado, por que não passou e onde pesquisar, **sem a solução**.
7. **Tempos:** só no fim do módulo, com previsto contra usado.

| Em tensão | Descanso obrigatório |
|---|---|
| ![Exercício](docs/imagens/exercicio.png) | ![Descanso](docs/imagens/descanso.png) |
| **Caderno de Tensão** | **Vídeos de estudo** |
| ![Caderno](docs/imagens/caderno-de-tensao.png) | ![Vídeos](docs/imagens/videos.png) |

## Conteúdo

| Módulo | Exercícios |
|---|---|
| Lógica de Programação | 12 |
| Python & Engenharia de Software | 12 |
| SQL & Bancos de Dados | 12 |
| JSON & Contratos de Dados | 12 |
| Redes, APIs & Infraestrutura | 12 |
| Engenharia de IA em Produção (fase final) | 8 |
| **Total** | **68** |

Há ainda uma **aba de vídeos de estudo** em português do Brasil, por assunto (Curso em Vídeo, Eduardo Mendes, Código Fonte TV, entre outros), no computador e no celular. Na versão pública eles tocam dentro do app (player oficial do YouTube); na minha versão privada, abrem no YouTube. Pertencem aos seus autores.

## No celular: ler, quebrar e escrever

**Treino de Interpretação:** 24 problemas em três níveis, sem editor, com um roteiro para entender e planejar antes de codar, inspirado em [UMPIRE](https://github.com/codepath/compsci_guides/wiki/UMPIRE-Interview-Strategy), [PRIMM](https://static.teachcomputing.org/pedagogy/QR11-PRIMM.pdf) e [How to Design Programs](https://htdp.org/2019-02-24/part_preface.html).

**Oficina de Código:** 6 blocos curtos (Iniciante, Intermediário e Avançado), 24 atividades misturadas:

- **Quebrar:** ler um código e explicar por partes;
- **Prever:** dizer a saída sem executar;
- **Escrever:** criar funções em Python e consultas em SQL, digitando (colar é bloqueado), com uma barra de símbolos para o teclado do celular.

💡 **Balões de dica** em etapas: ajudam a pensar, sem entregar a resposta. O retorno mostra quantas foram abertas.

O rascunho fica salvo para pausar a qualquer momento, e o **retorno só aparece depois de enviar o bloco**: onde a estrutura do código errou (com a linha), onde pode melhorar e uma lista de verificação para o raciocínio.

> O analisador roda no próprio aparelho. Ele **lê a estrutura** do código, mas **não executa o programa** e não garante que a lógica está certa. Pode deixar passar erros. Na minha versão privada há ainda uma revisão por IA, opcional, instruída a não entregar a solução.

| Dica em balão | Escrevendo no celular | Retorno no fim |
|---|---|---|
| ![Dica](docs/imagens/oficina.png) | ![Editor](docs/imagens/oficina-editor.png) | ![Retorno](docs/imagens/oficina-retorno.png) |

A Oficina é um treino à parte: não conta para o progresso do Protocolo.

## Tempos

Os valores de raciocínio e descanso variam por nível e tipo de exercício e ficam em [`src/js/tempos.js`](src/js/tempos.js). O descanso é obrigatório; o raciocínio é uma referência. São valores iniciais de uso, **sem comprovação científica** de que sejam os ideais. A ideia de intercalar esforço e pausa é inspirada na ciência da aprendizagem.

## Tecnologias e qualidades

- HTML, CSS e JavaScript puro em módulos ES, sem framework (só Google Fonts)
- Regras separadas das telas; um arquivo para cada responsabilidade
- [Regras escritas](REGRAS.md) e teste de ponta a ponta com Playwright
- Fullscreen API, credencial com PBKDF2 (Web Crypto), eventos delegados e proteção contra duplo clique
- Layout responsivo e respeito a "reduzir movimento"
- Política de segurança de conteúdo, importação de backup validada e testes de segurança
- Runtime de Artifacts do Claude: banco de dados privado, identificação da dona, backup e correção das respostas abertas por IA

## Estrutura

```
src/
├── index.html · estilo.css
└── js/
    ├── main.js            roteamento e ações
    ├── protocolo.js       regras: etapas, trilha, descanso
    ├── tela-*.js          acesso, execução, hub, correção, vídeos
    ├── relatorios.js      etapa, módulo e relatório final
    ├── banco.js · caderno.js        exercícios e Caderno
    ├── tempos.js · reflexao.js · videos.js   o que se ajusta
    ├── guarda.js · leitura.js · treino.js
    ├── oficina.js         tela da Oficina de Código
    ├── oficina-banco.js · oficina-dicas.js   atividades e dicas
    ├── analise.js         analisador de estrutura (Python e SQL)
    ├── ambiente.js        versão pública (dados só no navegador)
    └── exercicios.js · dados.js · auth.js · contexto.js · ui.js
index.html   entrada da versão pública (GitHub Pages)
tests/       fluxo, versão pública, Oficina e segurança
```

## Duas formas de usar

| | Versão pública (GitHub Pages) | Versão privada (Artifact no Claude) |
|---|---|---|
| Quem usa | qualquer pessoa pelo [link](https://wcarolf.github.io/protocolo-aprender-com-tensao/) | somente eu |
| Acesso | sem cadastro e sem senha | conta dona + senha |
| Progresso | só no navegador de cada pessoa | meu banco privado, com sincronização |
| Respostas abertas | autocorreção por critérios | correção por IA |
| Vídeos | tocam dentro do app | links para o YouTube |

As duas são **separadas**: nada do que é feito na versão pública chega a mim, e ela não tem ligação com a minha conta, os meus dados ou o meu computador. Detalhes em [SECURITY.md](SECURITY.md).

Na versão pública, limpar os dados do navegador apaga o progresso. Use o **backup em JSON**. Em computador compartilhado, apague o progresso ao terminar.

### Rodar localmente

```bash
python -m http.server 8000     # na pasta do projeto, depois abra http://localhost:8000
```

Abrir o `index.html` com duplo clique não funciona, porque o app usa módulos JavaScript.

### Testes

Python com Playwright e Chromium:

```bash
python tests/teste_fluxo.py       # regras do protocolo (alguns minutos)
python tests/teste_publico.py     # versão pública
python tests/teste_oficina.py     # Oficina de Código no celular
python tests/teste_seguranca.py   # segurança e privacidade
```

## Limitações conhecidas

- Tela cheia e bloqueio de colar desestimulam a cola, mas não a impedem.
- Os gabaritos estão no código-fonte, visíveis para qualquer pessoa.
- Na versão pública não há sincronização, e os dados do navegador podem ser alterados por quem o usa.
- O PIN da versão privada é uma trava de tela. A proteção dos dados vem da regra de banco que libera acesso somente à dona.
- A correção por IA pode errar, e o app não executa o código escrito.
- O analisador da Oficina usa verificações simples: pode não perceber um erro ou apontar algo em um jeito de escrever pouco comum.
- Os blocos da Oficina ainda não entram no backup em JSON.
- Os testes usam banco, correção e player **simulados**; não substituem o uso real.
- Os testes de segurança não são uma auditoria profissional.

## Próximos passos

- Receber opiniões de quem usar a versão pública
- Executar Python e SQL na correção
- Ajustar os tempos com base no uso real
- Mais problemas do dia a dia

---

**Created By Ana Caroliny** · *No more problems, I have the solution!*

© 2026 Ana Caroliny. Usar o app pelo link é livre. Para copiar ou redistribuir o código, fale comigo.
