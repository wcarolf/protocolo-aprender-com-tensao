# Regras do Protocolo A.C.T
**Created By Ana Caroliny**

Leia antes de pedir qualquer mudança no código (inclusive a uma IA). Uma mudança só está pronta quando os testes da pasta `tests/` passam.

## Regras que não podem mudar sem querer
1. **Sem cadastro.** Não existe tela de "criar conta". A versão privada é de uma única dona, sem acesso de terceiros.
2. **Sem volta.** Exercício selado não reabre.
3. **Ordem das etapas:** Iniciante → Intermediário → Avançado → Aplicações do dia a dia.
4. **Um módulo por vez.** Módulo começado trava os outros.
5. **Descanso obrigatório** depois de cada exercício. Não há botão para pular, e recarregar não encurta.
6. **Sem cronômetro e sem feedback** durante os exercícios.
7. **Resultado e Caderno** no fim de cada etapa. **Tempos usados** somente no fim do módulo.
8. **Sem resposta pronta** no Caderno, no "Estou travada" ou na análise.
9. **Tela cheia:** sair no meio de um exercício reinicia a trilha em andamento.
10. **Colar desativado** nos campos de resposta.
11. **Celular não mexe no Protocolo:** treino, Oficina e vídeos. Não lê nem grava o progresso do Protocolo.
12. **Sem vídeos durante uma trilha** no computador.

## Oficina de Código (celular)
- Mistura quebrar, prever e escrever. Pode pausar: o rascunho fica salvo só em `oficina/…`.
- **Retorno somente depois de enviar o bloco.** Antes disso, nada de acerto ou erro.
- **Balões de dica existem só na Oficina.** No Protocolo do PC não há dica.
- Dica nunca traz a linha de código, a saída ou a solução. O retorno também não.
- Não guardar gabarito de escrita no repositório. Colar continua desativado.
- O analisador nunca executa o código e a tela precisa dizer isso.
- Ids das atividades (`i1-q`, `a2-e2`) são fixos.

## Versão pública
- Sem contas, senha, servidor ou coleta de dados: o progresso fica no navegador de quem usa.
- Nunca liga com a versão privada, nem com o computador ou a conta da dona.
- Nenhuma chave de API, token ou dado pessoal no repositório.
- Nenhum script de terceiros. Antes de afrouxar a política em `index.html`, leia `SECURITY.md`.
- O YouTube só é chamado depois que a pessoa pede para assistir.

## Cuidados de manutenção
- O código de cada exercício (`logica-01`, `sql-d2`) é **fixo**. Nunca renomeie nem reaproveite: as respostas salvas dependem dele.
- Exercício novo precisa de entrada no `caderno.js`. Se for de saída, execute o código e confira a resposta.
- Atividade nova da Oficina precisa de dicas em `oficina-dicas.js`. Saída de “prever” deve ser conferida executando o código.
- Tempos ficam só em `tempos.js`. Vídeos ficam só em `videos.js`.
- Uma mudança por vez, um commit por mudança, com o teste passando antes.
