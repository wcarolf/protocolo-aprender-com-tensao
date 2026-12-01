// Protocolo A.C.T — Aprender com Tensão · Created By Ana Caroliny
// Tela de acesso. Não existe cadastro de terceiros: só a credencial mestra da proprietária.
import { h, mostrar, tensao } from './ui.js';
import { S, carregar, sincronizar } from './dados.js';
import { criarCredencial, conferir } from './auth.js';
import { telaLeitura } from './leitura.js';
import { app, marca } from './contexto.js';

export function telaAcesso() {
  tensao(false);
  if (app.celular && !app.auth) return mostrar('semauth', [marca(), h('p', { class: 'modo-leitura' }, 'Modo Leitura — Acesse pelo PC para iniciar o Protocolo com Tensão'), h('p', null, 'A configuração inicial da credencial é feita no computador. Depois disso, entre aqui para usar o Treino de Interpretação e a Oficina de Código.')]);
  const campo = (id, rotulo, ac) => [h('label', { htmlFor: id }, rotulo), h('input', { type: 'password', id, autocomplete: ac })];
  mostrar('acesso', [marca(),
    h('p', { class: 'dim' }, app.auth ? 'Sistema travado. Acesso exclusivo da proprietária.' : 'Configuração única. Não existe cadastro de outras contas nem recuperação de senha na tela.'),
    h('form', { class: 'painel', id: 'form-acesso' },
      app.auth ? campo('pin1', 'PIN ou senha', 'current-password') : [campo('pin1', 'Defina a credencial mestra', 'new-password'), campo('pin2', 'Repita a credencial', 'new-password')],
      h('p', { class: 'erro', id: 'erro', role: 'alert' }),
      h('button', { type: 'submit', class: 'btn cheio' }, app.auth ? 'Destravar' : 'Travar o sistema com esta credencial'))],
    () => document.querySelector('#pin1')?.focus());
}

export function ligarAcesso() {
  document.addEventListener('submit', async ev => {
    ev.preventDefault();
    const b = ev.target.querySelector('[type=submit]'); if (b.disabled) return;
    b.disabled = true;
    const v = id => document.querySelector('#' + id)?.value ?? '', erro = document.querySelector('#erro');
    erro.textContent = '';
    try {
      if (!app.auth) { const r = await criarCredencial(S.db, v('pin1'), v('pin2')); app.auth = true; if (r.jaExistia) return telaAcesso(); }
      else await conferir(S.db, v('pin1'));
      if (app.celular) return telaLeitura(marca);        // celular: nunca carrega nem grava o progresso
      await carregar(); app.aberto = true; sincronizar(() => app.aberto && app.render()); app.render();
    } catch (e) {
      erro.textContent = typeof e === 'string' ? e : 'Não foi possível acessar o cofre. Verifique a conexão e tente de novo.';
      b.disabled = false;
    }
  });
}
