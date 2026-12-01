# Protocolo A.C.T — Created By Ana Caroliny
# Teste da Oficina de Código no celular.  Rodar:  python tests/teste_oficina.py
# Celular emulado no Chromium: não substitui o teste em um aparelho de verdade.
import json, os, sys
from playwright.sync_api import sync_playwright
from teste_publico_base import BASE, preparar

ok = lambda m: print('  ok ·', m)
FOTOS = os.environ.get('FOTOS')   # pasta opcional para capturas de tela

with sync_playwright() as p:
    nav = p.chromium.launch(); erros = []
    ctx = nav.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2 if FOTOS else 1)
    q = preparar(ctx, erros); q.goto(BASE); q.wait_for_selector('text=Treino de Interpretação'); q.wait_for_timeout(700)
    texto = lambda: q.inner_text('#app')
    def clicar(nome, exato=False):
        q.get_by_role('button', name=nome, exact=exato).first.click(); q.wait_for_timeout(600)
        if q.locator('button[data-armado]').count():
            q.locator('button[data-armado]').click(); q.wait_for_timeout(600)
    def foto(nome):
        if FOTOS: q.screenshot(path=os.path.join(FOTOS, nome + '.png'))
    def sem_rolagem(): assert q.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0, 'rolagem horizontal'
    chaves = lambda: q.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('act-pub/')).map(k=>k.slice(8)).sort()")
    SEM_RETORNO = ['Retorno:', 'Onde olhar', 'onde errou', 'Onde pode melhorar', 'confere com a saída', 'Confira a sua explicação']
    def sem_retorno():
        t = texto(); assert not [s for s in SEM_RETORNO if s.lower() in t.lower()], t[:500]

    clicar('Oficina de Código'); q.wait_for_selector('[data-b=i1]'); assert q.locator('[data-b]').count() == 6
    sem_rolagem(); foto('oficina-blocos'); ok('aba Oficina com 6 blocos')

    q.locator('[data-b=i1]').click(); q.wait_for_timeout(600)
    q.fill('#of-p0', 'entra uma lista de notas e sai quantos passaram'); sem_retorno()
    # balões de dica: em etapas, e só o número de aberturas é guardado
    assert q.locator('#balao').is_hidden()
    clicar('Dica'); assert q.locator('#balao').is_visible() and 'Dica 1 de 3' in texto() and '1 de 3 abertas' in texto()
    clicar('Mais uma dica'); assert 'Dica 2 de 3' in texto() and '2 de 3 abertas' in texto()
    sem_rolagem(); q.locator('#balao').scroll_into_view_if_needed(); foto('oficina-dica')
    clicar('Fechar', True); assert q.locator('#balao').is_hidden()
    assert q.input_value('#of-p0').startswith('entra uma lista'); ok('balão de dica abre em etapas, fecha e não apaga o texto')

    clicar('Próximo'); q.fill('#of-saida', '1 2'); sem_retorno()
    clicar('Próximo'); editor = q.locator('#of-codigo'); editor.click()
    q.keyboard.type('def paridade(numero):'); q.keyboard.press('Enter'); clicar_tecla = lambda r: (q.locator('.tecla', has_text=r).first.click(), q.wait_for_timeout(120))
    clicar_tecla('⇥ recuo'); q.keyboard.type('if numero % 2 = 0'); q.keyboard.press('Enter')
    assert q.input_value('#of-codigo').endswith('\n    '), repr(q.input_value('#of-codigo'))
    clicar_tecla('⇥ recuo'); q.keyboard.type('print '); clicar_tecla('" "'); q.keyboard.type('par')
    assert q.input_value('#of-codigo') == 'def paridade(numero):\n    if numero % 2 = 0\n        print "par"', repr(q.input_value('#of-codigo'))
    q.evaluate("()=>{const t=document.querySelector('#of-codigo');t.setRangeText(' # “aspas”',t.value.length,t.value.length,'end');t.dispatchEvent(new Event('input',{bubbles:true}))}")
    assert '“' not in q.input_value('#of-codigo')
    barrado = q.evaluate("()=>{const e=new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:new DataTransfer()});return !document.querySelector('#of-codigo').dispatchEvent(e)}")
    assert barrado and 'Colar está desativado' in texto(); sem_retorno(); sem_rolagem(); foto('oficina-editor')
    ok('teclas de símbolos, recuo mantido no Enter, aspas retas e colagem bloqueada')

    guardado = q.input_value('#of-codigo'); q.wait_for_timeout(900)
    q.reload(); q.wait_for_selector('text=Treino de Interpretação'); q.wait_for_timeout(500); clicar('Oficina de Código')
    assert 'rascunho 3 de 4' in texto(); q.locator('[data-b=i1]').click(); q.wait_for_timeout(600)
    assert '4 de 4' in texto()  # abre no primeiro item sem resposta
    clicar('Anterior'); assert q.input_value('#of-codigo') == guardado; sem_retorno(); ok('rascunho continua depois de recarregar, ainda sem retorno')

    clicar('Próximo'); assert q.get_by_role('button', name='Enviar bloco').count() == 1
    q.get_by_role('button', name='Enviar bloco').click(); q.wait_for_timeout(600); sem_retorno()
    q.locator('button[data-armado]').click(); q.wait_for_timeout(900)
    t = texto()
    for esperado in ['Retorno:', 'Sua previsão não confere', 'Onde olhar', 'Linha 2:', 'precisa de ":"', 'print é uma função', 'Nada foi escrito', 'Dicas abertas: 2 de 3', 'não executa o programa']:
        assert esperado in t, (esperado, t[:1500])
    assert '8 3' not in t and q.locator('textarea').count() == 0
    sem_rolagem(); foto('oficina-retorno')
    q.locator('.lista-erros').first.scroll_into_view_if_needed(); foto('oficina-retorno-codigo')
    ok('retorno só após o envio: linha e motivo do erro, sem mostrar a resposta')

    q.locator('[data-marca]').first.check(); q.wait_for_timeout(300)
    q.reload(); q.wait_for_selector('text=Treino de Interpretação'); q.wait_for_timeout(500); clicar('Oficina de Código')
    assert 'enviado · ver retorno' in texto(); q.locator('[data-b=i1]').click(); q.wait_for_timeout(600)
    assert q.locator('[data-marca]').first.is_checked(); ok('retorno e marcações continuam salvos')
    clicar('Refazer bloco'); assert q.locator('#of-p0').input_value() == ''; ok('refazer pede confirmação e limpa só o bloco')

    # todos os 24 itens abrem sem estourar a largura, e cada um tem dicas
    clicar('Blocos')
    for b in ['i1', 'i2', 'm1', 'm2', 'a1', 'a2']:
        q.locator(f'[data-b={b}]').click(); q.wait_for_timeout(500)
        for i in range(4):
            sem_rolagem(); assert q.locator('.dica-botao').count() == 1
            clicar('Dica'); sem_rolagem(); assert 'Dica 1 de' in texto()
            if i < 3: clicar('Próximo')
        clicar('Blocos')
    assert chaves() and all(k.startswith('oficina/') for k in chaves()), chaves()
    ok('24 itens com dica, sem rolagem lateral; só rascunhos da Oficina são gravados')
    assert not erros, erros
    print('OFICINA DE CÓDIGO: TODOS OS TESTES PASSARAM')
