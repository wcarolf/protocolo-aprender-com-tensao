# Segurança e privacidade

*Created By Ana Caroliny* · projeto em andamento

## O que a versão pública consegue fazer
É um site estático: HTML, CSS e JavaScript que rodam **no navegador de quem visita**, dentro das restrições do próprio navegador.

- **Não acessa o computador da autora.** Não existe servidor dela, conexão remota nem programa instalado.
- **Não acessa a conta do Claude da autora.** Não há chave, token, senha nem link da versão privada no repositório. Os dados da versão privada são protegidos por regra no servidor (somente a conta dona), e conhecer este código não muda essa regra.
- **Não tem cadastro e não coleta dados.** O código não faz chamadas de rede para enviar respostas.
- **Não pede** câmera, microfone, localização, leitura da área de transferência nem acesso a pastas. Um arquivo só é lido quando a própria pessoa o escolhe para restaurar um backup.
- Pede apenas **tela cheia**, depois de um clique.

## Proteções
| Proteção | Onde |
|---|---|
| Política de conteúdo: só roda o código do repositório; envio por script bloqueado | `index.html` |
| Textos digitados ou importados nunca viram HTML | `src/js/ui.js` |
| Backup tratado como não confiável: limite de tamanho e campos refeitos | `src/js/tela-hub.js` |
| YouTube só carrega após o clique, em player isolado, no domínio `youtube-nocookie.com` | `src/js/tela-videos.js` |
| Recusa abrir dentro de outro site | `src/js/main.js` |
| A Oficina analisa o código digitado só como texto: nunca o executa | `src/js/analise.js` |
| Verificações automáticas | `tests/teste_seguranca.py` |

## Serviços de terceiros
- **GitHub Pages** hospeda o site e pode registrar acessos, como o endereço IP, conforme a política do GitHub.
- **Google Fonts** é chamado ao abrir a página.
- **YouTube** é chamado quando alguém aperta "Assistir aqui" ou abre um link, e segue a política do Google.

## Limites honestos
- Nenhum software tem segurança garantida. Estas verificações **não são uma auditoria profissional**.
- O progresso fica no `localStorage`, sem criptografia. Quem usa o mesmo navegador pode ver e alterar. O mesmo vale para outras páginas publicadas no mesmo endereço `usuario.github.io`.
- O arquivo de backup contém as respostas da pessoa. **Não o publique** (o `.gitignore` já ignora backups, `.env`, PDF e DOCX, mas o envio manual pelo site do GitHub não passa por essa proteção).
- A segurança do repositório depende da conta do GitHub: use verificação em duas etapas.

## Encontrou um problema?
Abra uma [Issue](https://github.com/wcarolf/protocolo-aprender-com-tensao/issues) sem incluir dados pessoais.
