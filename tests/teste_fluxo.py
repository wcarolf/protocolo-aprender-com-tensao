# Protocolo A.C.T — Created By Ana Caroliny
# Teste de ponta a ponta das regras de REGRAS.md.  Rodar:  python tests/teste_fluxo.py
import json, re
from playwright.sync_api import sync_playwright
from simulado import preparar

TEMPO = re.compile(r'\b\d\d:\d\d\b')
ok = lambda m: print('  ok ·', m)

with sync_playwright() as p:
    nav = p.chromium.launch()
    ctx = nav.new_context(viewport={'width': 1100, 'height': 800}, reduced_motion='reduce'); preparar(ctx)
    pg = ctx.new_page(); erros = []
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.clock.install()
    tick = lambda ms=500: pg.clock.run_for(ms)
    banco = lambda: json.loads(pg.evaluate("localStorage.getItem('mock')"))
    texto = lambda: pg.inner_text('#app')

    def clicar(nome):
        tick(500); pg.get_by_role('button', name=nome).first.click(); tick(500)
        armado = pg.locator('button[data-armado]')
        if armado.count():
            armado.click(); tick(500)
    def entrar():
        pg.fill('#pin1', 'Senha-forte-9')
        if pg.locator('#pin2').count(): pg.fill('#pin2', 'Senha-forte-9')
        pg.click('[type=submit]'); pg.wait_for_selector('#form-acesso', state='detached'); tick()
    def sem_vazamento():
        t = texto(); assert not TEMPO.search(t), t; assert 'passou' not in t, t
    def refletir():
        sem_vazamento()
        pg.fill('#explica', 'expliquei o caminho passo a passo')
        if pg.locator('#teste').count(): pg.fill('#teste', 'com a entrada vazia eu trataria antes')
        pg.locator('input[name=atrito]').nth(1).check(); clicar('Selar e descansar')
    def responder():
        if pg.locator('input[name=op]').count(): pg.locator('input[name=op][value="0"]').check()
        elif not pg.input_value('#resp'): pg.fill('#resp', 'resposta de teste')
        clicar('Concluir exercício')
    def descansar():
        pg.clock.run_for(6 * 60000); tick()
    def avancar():
        """Responde tudo até a trilha terminar e o último descanso passar."""
        for _ in range(200):
            tick()
            if pg.locator('#explica').count(): refletir()
            elif pg.locator('#restante').count(): descansar()
            elif pg.locator('#resp, input[name=op]').count(): sem_vazamento(); responder()
            elif pg.locator('[data-acao=continuar]').count(): clicar('Abrir EX')
            else: return
        raise AssertionError('a trilha não terminou')
    def corrigir():
        clicar('Corrigir e ver'); pg.wait_for_selector('#app h1'); tick(1000)

    # acesso
    pg.goto('https://app.test/?intruso'); pg.wait_for_selector('text=Acesso negado'); ok('quem não é a proprietária é barrado')
    pg.goto('https://app.test/'); pg.wait_for_selector('#pin1'); entrar()
    assert '!APRENDER COM TENSÃO!' in texto()
    assert pg.locator('[data-modulo=logica] .etapas li').count() == 4; ok('hub mostra as 4 etapas por módulo')

    # vídeos no computador
    clicar('Vídeos de estudo'); assert pg.locator('details[data-videos]').count() == 6
    assert pg.locator('.video a[href^="https://www.youtube.com/"]').count() >= 15; clicar('Voltar ao hub'); ok('aba de vídeos no computador')

    # tela cheia e colar
    clicar('Iniciar: Iniciante'); pg.wait_for_selector('#resp')
    assert pg.evaluate('!!document.fullscreenElement')
    assert 'Raciocínio previsto: 5 min · Descanso obrigatório depois: 1 min' in texto(), texto()
    assert pg.locator('.aba').count() == 3; ok('etapa com 3 exercícios em tela cheia, com os dois tempos definidos')
    assert pg.get_by_role('button', name='Vídeos de estudo').count() == 0; ok('sem vídeos durante a trilha')
    ctx.grant_permissions(['clipboard-read', 'clipboard-write'], origin='https://app.test')
    pg.evaluate("navigator.clipboard.writeText('COLADO')"); pg.focus('#resp'); pg.keyboard.press('Control+V'); pg.keyboard.press('Shift+Insert'); tick()
    assert pg.input_value('#resp') == '' and 'desativado' in pg.inner_text('#aviso-colar'); ok('colar desativado')
    pg.fill('#resp', 'x'); pg.evaluate('document.exitFullscreen()'); pg.wait_for_selector('text=reiniciado'); tick()
    clicar('Abrir EX-01'); assert pg.input_value('#resp') == ''; ok('sair da tela cheia reinicia a trilha')
    pg.get_by_role('button', name='Concluir exercício').dblclick(); tick(); assert pg.locator('#explica').count() == 0; ok('duplo clique não envia')
    tick(6000)

    # reflexão + descanso obrigatório
    pg.fill('#resp', '19 9'); clicar('Concluir exercício'); sem_vazamento()
    assert pg.locator('#selar').is_disabled(); pg.fill('#explica', 'expliquei o caminho passo a passo'); pg.locator('input[name=atrito]').nth(1).check(); tick()
    assert pg.locator('#selar').is_disabled(), 'faltou o campo Teste seu entendimento'; ok('reflexão exige explicar e testar o entendimento')
    refletir(); pg.wait_for_selector('#restante')
    assert pg.inner_text('#restante') in ('01:00', '00:59'), pg.inner_text('#restante'); ok('descanso de 1 min começa ao selar')
    assert pg.locator('[data-acao=continuar], [data-acao=iniciar], #resp').count() == 0
    pg.clock.run_for(40000); assert pg.locator('#restante').count() == 1 and pg.locator('[data-acao=continuar]').count() == 0
    ate = banco()['cofre/estado']['descanso']['ate']
    pg.reload(); pg.wait_for_selector('#pin1'); entrar(); pg.wait_for_selector('#restante')
    assert banco()['cofre/estado']['descanso']['ate'] == ate; ok('recarregar não encurta o descanso')
    pg.clock.run_for(25000); tick(); pg.wait_for_selector('[data-acao=continuar]'); ok('próximo exercício só libera quando o descanso termina')
    assert 'respostas/r0_logica-01' in banco(); ok('recarregar durante o descanso não apaga o que foi selado')

    # estou travada
    clicar('Abrir EX-02'); clicar('Estou travada'); assert pg.locator('#registrar-trava').is_disabled()
    clicar('Continuar tentando'); pg.wait_for_selector('input[name=op]'); clicar('Estou travada')
    pg.fill('#tentou', 'tentei seguir as condições na ordem'); pg.fill('#duvida', 'não entendi o limite exato do intervalo'); tick()
    clicar('Registrar e seguir'); pg.wait_for_selector('#restante')
    assert banco()['respostas/r0_logica-02']['travada'] is True; ok('"Estou travada" registra, segue sem resposta e também exige descanso')
    avancar(); pg.wait_for_selector('text=Etapa concluída'); sem_vazamento(); corrigir()
    t = texto()
    for x in ['Etapa concluída', 'Caderno de Tensão', 'ESTOU TRAVADA: O QUE VOCÊ TENTOU', 'SUA DÚVIDA', 'O QUE ERA ESPERADO', 'ONDE PESQUISAR', 'Os tempos aparecem somente quando o módulo inteiro terminar']:
        assert x in t, x
    assert not TEMPO.search(t); assert 'um erro de fronteira' not in t
    assert banco()['notas/r0_logica-02']['score'] == 0; ok('fim da etapa: Caderno sem tempos e sem gabarito')
    clicar('Ir ao hub')
    assert pg.get_by_role('button', name='Continuar: Intermediário').count() == 1
    assert pg.locator('[data-modulo=python] [data-acao=iniciar]').count() == 0; ok('módulo aberto trava os outros')

    # refazer os que falharam
    clicar('Ver Caderno'); clicar('Refazer só os'); falhas = pg.locator('.aba').count(); avancar()
    if pg.get_by_role('button', name='Corrigir e ver').count(): corrigir()
    ok(f'refazer apenas os que falharam ({falhas})'); clicar('Ir ao hub')

    for proxima in ['Intermediário', 'Avançado', 'Aplicações do dia a dia']:
        clicar('Continuar: ' + proxima); pg.wait_for_selector('#resp, input[name=op]')
        if proxima == 'Aplicações do dia a dia':
            assert 'Aplicações do dia a dia' in texto() and 'Iniciante' not in texto() and 'Avançado' not in texto()
        avancar(); corrigir(); 
        if proxima != 'Aplicações do dia a dia': assert not TEMPO.search(texto()); clicar('Ir ao hub')
    t = texto(); assert 'Análise do módulo' in t and TEMPO.search(t) and 'Previsto' in t, t[:300]; ok('tempos aparecem só com o módulo completo')
    assert 'Resposta esperada' not in t
    clicar('Ir ao hub')

    for m in ['python', 'sql', 'json', 'redes']:
        for _ in range(4):
            pg.locator(f'[data-modulo={m}] [data-acao=iniciar]').click(); tick(); pg.locator('button[data-armado]').click(); tick()
            avancar(); corrigir(); clicar('Ir ao hub')
    pg.locator('[data-modulo=ia] [data-acao=iniciar]').click(); tick(); pg.locator('button[data-armado]').click(); tick()
    avancar(); corrigir(); clicar('Ir ao hub'); ok('5 módulos e a fase de IA concluídos')
    clicar('Abrir relatório'); pg.wait_for_selector('text=Relatório definitivo')
    pg.locator('summary', has_text='Backup').click(); clicar('Baixar backup')
    bk = json.loads(pg.evaluate('window.BK')); assert bk['versao'] == 3 and len([k for k in bk['respostas'] if k.startswith('r0_')]) == 68; ok('relatório e backup com 68 exercícios')
    if pg.get_by_role('button', name='Gerar rodada').count():
        clicar('Gerar rodada'); pg.wait_for_selector('.aba'); assert pg.locator('.aba').count() >= 1; avancar(); ok('rodada de reforço')

    # foco longo: a pergunta aparece no descanso e não o encurta
    pg.evaluate("()=>{const m=JSON.parse(localStorage.getItem('mock'));for(const k in m)if(/^(respostas|notas)/.test(k))delete m[k];Object.assign(m['cofre/estado'],{trilha:null,passo:null,descanso:null,sessao:null});localStorage.setItem('mock',JSON.stringify(m))}")
    pg.reload(); pg.wait_for_selector('#pin1'); entrar(); clicar('Iniciar: Iniciante'); pg.wait_for_selector('#resp')
    pg.clock.run_for(52 * 60000); responder(); refletir(); pg.wait_for_selector('text=Terminar este bloco')
    assert 'minutos estudando' in texto() and pg.locator('#restante').count() == 1
    clicar('Terminar este bloco'); assert pg.locator('#restante').count() == 1 and pg.locator('[data-acao=continuar]').count() == 0; ok('pergunta de foco longo não pula o descanso')

    # celular: leitura e vídeos, sem gravar nada
    cel = nav.new_context(viewport={'width': 390, 'height': 800}, is_mobile=True, has_touch=True); preparar(cel); q = cel.new_page()
    q.on('pageerror', lambda e: erros.append(str(e)))
    q.goto('https://app.test/'); q.wait_for_selector('text=configuração inicial'); assert q.locator('input').count() == 0
    q.evaluate("s=>localStorage.setItem('mock',s)", pg.evaluate("localStorage.getItem('mock')")); q.reload(); q.fill('#pin1', 'Senha-forte-9')
    antes = q.evaluate("localStorage.getItem('mock')"); q.click('[type=submit]'); q.wait_for_selector('text=Treino de Interpretação'); q.wait_for_timeout(700)
    for n in ['Iniciante', 'Intermediário', 'Avançado']:
        q.get_by_role('button', name=n, exact=True).click(); q.wait_for_timeout(700); assert q.locator('.btn.item').count() == 8
    q.get_by_role('button', name='Vídeos', exact=True).click(); q.wait_for_timeout(700)
    assert q.locator('details[data-videos]').count() == 6
    q.locator('details[data-videos=python] summary').click(); q.wait_for_timeout(300)
    assert q.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0
    assert q.locator('textarea, input, [data-acao=iniciar], [data-acao=continuar]').count() == 0
    assert q.evaluate("localStorage.getItem('mock')") == antes; ok('celular: leitura e vídeos, sem editor e sem gravações')
    assert not erros, erros
    print('TODOS OS TESTES PASSARAM')
