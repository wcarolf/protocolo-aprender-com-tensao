// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Ponto de entrada: roteamento, ações dos botões e inicialização.
import { h, botao, mostrar, ligarAcoes, tensao } from './ui.js';
import { S, salvar, carregar } from './dados.js';
import * as P from './protocolo.js';
import { analiseEtapa, analiseModulo, relatorioFinal } from './relatorios.js';
import { APARELHO, emTelaCheia, pedirTelaCheia, sairTelaCheia, aoSairDaTelaCheia, bloquearColagem } from './guarda.js';
import { acoesLeitura, telaLeitura } from './leitura.js';
import { ligarOficina } from './oficina.js';
import { app, marca, mensagem, alerta } from './contexto.js';
import { ambientePublico, apagarProgressoPublico } from './ambiente.js';
import { telaAcesso, ligarAcesso } from './tela-acesso.js';
import { telaExercicio, telaDescanso, telaRetomar, telaOutroComputador, regrasGuarda, ligarCampos, cancelarSalvamento } from './tela-execucao.js';
import { telaHub, painelBackup, importar, baixarBackup } from './tela-hub.js';
import { blocosDeVideos, abrirPlayer } from './tela-videos.js';
import { telaCorrecao, idsDoDestino, corrigir, autocorrigir, voltarAoClaude, limparErro } from './tela-correcao.js';

function render() {
  if (!app.aberto) return telaAcesso();
  const est = S.est;
  if (est.passo && est.trilha) {
    if (!S.regs[P.chave(est.trilha.rodada, est.passo.id)]) {
      if (est.trilha.aparelho !== APARELHO) return telaOutroComputador();
      if (emTelaCheia()) return telaExercicio();
      P.reiniciarTrilha();                       // recarregou, travou ou saiu da tela cheia
    } else est.passo = null;
  }
  if (est.trilha && !P.pendente()) return P.concluirTrilha();
  if (P.descansando()) return telaDescanso();    // descanso obrigatório antes de qualquer outra tela
  est.descanso = null;
  if (est.trilha) return telaRetomar();
  const d = app.destino;
  if (d.tipo === 'videos') {
    tensao(false);
    return mostrar('videos', [botao('Voltar ao hub', 'hub'), h('h1', null, 'Vídeos de estudo'), ...blocosDeVideos(), h('p', null), botao('Travar', 'travar')]);
  }
  if (d.tipo !== 'hub') {
    const liberado = d.tipo === 'final' ? P.tudoFeito() : d.etapa ? P.etapaFeita(d.mod, d.etapa) : P.moduloFeito(d.mod);
    if (liberado) {
      const falta = P.semNota(idsDoDestino());
      if (falta.length) return telaCorrecao(falta);
      tensao(false);
      if (d.tipo === 'modulo') return mostrar('analise' + d.mod + (d.etapa || ''), [alerta(), ...(d.etapa ? analiseEtapa(d.mod, d.etapa) : analiseModulo(d.mod))]);
      const rel = relatorioFinal();
      return mostrar('final', [alerta(), ...rel.nos, painelBackup()], () => {
        if (rel.crit.length) document.querySelector('#area-reforco')?.append(regrasGuarda(), botao('Gerar rodada de reforço', 'reforco', { class: 'btn cheio', 'data-confirmar': 'Confirmar: abrir em tela cheia' }));
      });
    }
  }
  telaHub();
}
app.render = render;

/** Entra em tela cheia (dentro do clique) e só então executa a ação. */
async function comTelaCheia(acao) {
  if (!await pedirTelaCheia()) { app.aviso = 'Não foi possível entrar em tela cheia, então nada foi iniciado. Abra o link em um navegador no computador e permita a tela cheia.'; return render(); }
  app.aviso = ''; acao(); render();
}
const ir = d => { app.destino = d; app.aviso = ''; limparErro(); render(); };
// Enquanto o módulo não termina, a análise é a da etapa (sem tempos).
const destinoDe = (mod, etapa) => ({ tipo: 'modulo', mod, etapa: P.moduloFeito(mod) ? null : etapa });

aoSairDaTelaCheia(() => {
  if (!app.aberto || !S.est?.passo || S.est.trilha?.aparelho !== APARELHO) return;
  cancelarSalvamento(); P.reiniciarTrilha(); render();
});
P.quandoConcluir(t => {
  if (t) sairTelaCheia();
  app.destino = !t ? { tipo: 'hub' } : t.tipo === 'reforco' ? { tipo: 'final' } : destinoDe(t.mod, t.etapa);
  render();
});

ligarAcesso();
ligarCampos();
bloquearColagem();
ligarOficina();
document.addEventListener('change', ev => { if (ev.target.id === 'importar') importar(ev.target.files[0]); });

ligarAcoes({
  travar: () => { app.aberto = false; app.destino = { tipo: 'hub' }; telaAcesso(); },
  hub: () => ir({ tipo: 'hub' }),
  final: () => ir({ tipo: 'final' }),
  videos: () => ir({ tipo: 'videos' }),
  analise: el => ir(destinoDe(el.dataset.mod, el.dataset.etapa || null)),
  iniciar: el => comTelaCheia(() => P.iniciarEtapa(el.dataset.mod)),
  refazer: el => {
    const { mod, etapa } = el.dataset;
    return comTelaCheia(() => P.iniciarTrilha('refazer', mod, P.falhas(etapa ? P.daEtapa(mod, etapa) : P.LISTA[mod]), etapa || null));
  },
  reforco: () => comTelaCheia(() => P.iniciarTrilha('reforco', null, P.criticos())),
  continuar: () => comTelaCheia(() => P.abrirProximo()),
  assumir: () => { P.reiniciarTrilha(); render(); },
  ...acoesLeitura(marca),
  enviar: () => { cancelarSalvamento(); P.enviarResposta(); render(); },
  travada: () => { S.est.passo.travando = true; salvar(); render(); },
  destravar: () => { S.est.passo.travando = false; salvar(); render(); },
  'registrar-trava': () => { cancelarSalvamento(); P.registrarTrava(); render(); },
  selar: () => { cancelarSalvamento(); P.selar(); render(); },
  pausar: () => { P.responderPergunta(true); sairTelaCheia(); render(); },
  'seguir-bloco': () => { P.responderPergunta(false); render(); },
  corrigir,
  claude: voltarAoClaude,
  autocorrigir,
  baixar: baixarBackup,
  assistir: abrirPlayer,
  apagar: () => { apagarProgressoPublico(); location.reload(); },
});

// ---------- inicialização ----------
/** Fora do Claude: sem credencial, progresso só neste navegador. */
async function iniciarPublico() {
  // não deixa outro site exibir o app dentro de uma moldura para capturar cliques
  if (window.top !== window.self) return mensagem('Abra direto no navegador', 'Por segurança, o Protocolo não funciona dentro de outro site.');
  const amb = ambientePublico();
  if (!amb) return mensagem('Armazenamento bloqueado', 'Este navegador não permite guardar o progresso. Saia da janela anônima ou libere os dados do site.', recarregar());
  app.publico = true; document.documentElement.classList.add('publico');
  S.local = true; S.db = amb.db; app.caps = { downloads: amb.downloads, sample: amb.sample };
  if (app.celular) return telaLeitura(marca);
  await carregar(); app.aberto = true; render();
}
const recarregar = () => botao('Tentar de novo', 'recarregar');
document.addEventListener('click', ev => { if (ev.target.closest('[data-acao=recarregar]')) location.reload(); });
(async () => {
  try {
    if (!window.claude) return await iniciarPublico();
    const [db, userCap, downloads, sample] = await Promise.all(['db', 'user', 'downloads', 'sample'].map(n => window.claude.use(n)));
    S.db = db; app.caps = { downloads, sample };
    if (!userCap || !(await userCap.isOwner())) return mensagem('Acesso negado', 'Uso exclusivo da proprietária. Se for você, entre no claude.ai com a sua conta e abra o link novamente.');
    if (!S.db) return mensagem('Cofre indisponível', 'O banco de dados privado não carregou. Nada foi apagado.', recarregar());
    app.auth = (await S.db.doc('cofre/auth').get()).exists;
    telaAcesso();
  } catch { mensagem('Falha de conexão', 'Não foi possível ler o cofre. Nada foi alterado.', recarregar()); }
})();
