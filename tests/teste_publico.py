# Protocolo A.C.T — Created By Ana Caroliny
# Teste da versão pública (GitHub Pages): sem window.claude.  Rodar:  python tests/teste_publico.py
# Serve a raiz do repositório num endereço falso, dentro de uma subpasta, como no GitHub Pages.
# O player do YouTube é substituído por uma página vazia: o teste confere o player criado, não a reprodução.
import re
from playwright.sync_api import sync_playwright
from teste_publico_base import BASE, preparar

ok = lambda m: print('  ok ·', m)

with sync_playwright() as p:
    nav = p.chromium.launch(); erros = []
    ctx = nav.new_context(viewport={'width': 1100, 'height': 800}, reduced_motion='reduce', accept_downloads=True)
    pg = preparar(ctx, erros); pg.clock.install()
    tick = lambda ms=500: pg.clock.run_for(ms)
    texto = lambda: pg.inner_text('#app')
    def clicar(nome):
        tick(500); pg.get_by_role('button', name=nome).first.click(); tick(500)
        if pg.locator('button[data-armado]').count():
            pg.locator('button[data-armado]').click(); tick(500)

    pg.goto(BASE); pg.wait_for_selector('[data-modulo=logica]'); tick(1000)
    assert pg.locator('input[type=password]').count() == 0 and 'Acesso negado' not in texto()
    assert 'Versão pública · projeto em andamento' in texto() and 'salvo na nuvem' not in texto()
    assert not pg.locator('[data-acao=travar]').first.is_visible(); ok('abre direto, sem cadastro nem senha')

    clicar('Vídeos de estudo'); pg.locator('details[data-videos=python] summary').click(); tick()
    clicar('Assistir aqui')
    src = pg.get_attribute('.player iframe', 'src'); assert re.match(r'https://www\.youtube-nocookie\.com/embed/(videoseries\?list=)?[\w-]+$', src), src
    pg.get_by_role('button', name='Assistir aqui').first.click(); tick()
    assert pg.locator('.player iframe').count() == 1; clicar('Fechar vídeo'); assert pg.locator('.player').count() == 0
    clicar('Voltar ao hub'); ok('player dentro do app, um por vez, com botão de fechar')

    clicar('Iniciar: Iniciante'); pg.wait_for_selector('#resp')
    assert pg.evaluate('!!document.fullscreenElement') and pg.locator('iframe').count() == 0
    for _ in range(60):
        tick()
        if pg.locator('#explica').count():
            pg.fill('#explica', 'expliquei o caminho passo a passo')
            if pg.locator('#teste').count(): pg.fill('#teste', 'com a entrada vazia eu trataria antes')
            pg.locator('input[name=atrito]').nth(1).check(); clicar('Selar e descansar')
        elif pg.locator('#restante').count():
            pg.clock.run_for(6 * 60000); tick()
        elif pg.locator('#resp, input[name=op]').count():
            if pg.locator('input[name=op]').count(): pg.locator('input[name=op][value="0"]').check()
            else: pg.fill('#resp', 'resposta de teste')
            clicar('Concluir exercício')
        elif pg.locator('[data-acao=continuar]').count(): clicar('Abrir EX')
        else: break
    for _ in range(12):
        tick(1000)
        if 'Etapa concluída' in texto(): break
        if pg.get_by_role('button', name='Corrigir e ver').count(): clicar('Corrigir e ver')
        elif pg.locator('[data-acao=autocorrigir]').count():
            assert 'Autocorreção:' in texto(); clicar(pg.locator('[data-acao=autocorrigir]').first.inner_text())
    assert 'Etapa concluída' in texto(), texto()[:600]; ok('etapa completa com autocorreção das respostas escritas')

    pg.reload(); pg.wait_for_selector('[data-modulo=logica]'); tick(1000)
    assert pg.get_by_role('button', name='Continuar: Intermediário').count() == 1; ok('progresso continua após recarregar')
    pg.locator('summary', has_text='Backup').click(); tick()
    with pg.expect_download() as d: clicar('Baixar backup')
    assert d.value.suggested_filename.endswith('.json'); ok('backup JSON é baixado')
    clicar('Apagar meu progresso'); pg.wait_for_selector('text=Iniciar: Iniciante'); ok('apagar progresso pede confirmação e zera')

    cel = nav.new_context(viewport={'width': 390, 'height': 800}, is_mobile=True, has_touch=True)
    q = preparar(cel, erros); q.goto(BASE); q.wait_for_selector('text=Treino de Interpretação'); q.wait_for_timeout(700)
    assert q.locator('input').count() == 0
    q.get_by_role('button', name='Vídeos', exact=True).click(); q.wait_for_timeout(700)
    q.locator('details[data-videos=sql] summary').click(); q.wait_for_timeout(400)
    q.get_by_role('button', name='Assistir aqui').first.click(); q.wait_for_timeout(700)
    assert q.locator('.player iframe').count() == 1
    assert q.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0
    assert not q.evaluate("Object.keys(localStorage).some(k=>k.startsWith('act-pub/'))"); ok('celular: leitura e vídeos, sem gravar progresso')
    assert not erros, erros
    print('VERSÃO PÚBLICA: TODOS OS TESTES PASSARAM')
