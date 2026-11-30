# Protocolo A.C.T — Created By Ana Caroliny
# Verificações de segurança e privacidade.  Rodar:  python tests/teste_seguranca.py
# Não é uma auditoria profissional: confere automaticamente as proteções descritas em SECURITY.md.
import json, os, re
from playwright.sync_api import sync_playwright
from teste_publico_base import BASE, RAIZ, preparar

ok = lambda m: print('  ok ·', m)
TEXTO = ('.js', '.html', '.css', '.md', '.py', '.json', '.txt', '')
arquivos = [os.path.join(d, f) for d, _, fs in os.walk(RAIZ) if '.git' not in d.split(os.sep) and '__pycache__' not in d for f in fs]
fontes = {os.path.relpath(a, RAIZ): open(a, encoding='utf-8').read() for a in arquivos if os.path.splitext(a)[1] in TEXTO}
app = {k: v for k, v in fontes.items() if k.startswith('src') or k == 'index.html'}

# 1. nada sensível no repositório
PROIBIDO = {'chave de API': r'sk-[A-Za-z0-9_-]{16,}', 'token do GitHub': r'gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}',
  'chave privada': r'BEGIN [A-Z ]*PRIVATE KEY', 'link privado do Claude': r'claude\.ai/(artifact|code|chat|share)/[\w-]+',
  'e-mail pessoal': r'[\w.+-]+@(gmail|hotmail|outlook|yahoo|icloud)\.[a-z.]+', 'telefone': r'\(\d{2}\)\s?9\d{4}-?\d{4}'}
for nome, padrao in PROIBIDO.items():
    achados = [k for k, v in fontes.items() if re.search(padrao, v)]
    assert not achados, f'{nome}: {achados}'
assert not [a for a in arquivos if re.search(r'(\.env|\.pem|\.key|\.pdf|\.docx|backup.*\.json)$', a)]
ok('sem chaves, tokens, e-mail, telefone, links privados ou arquivos pessoais')

# 2. o código não tem como acessar o computador nem enviar dados
SINKS = r'innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function|\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|postMessage|window\.open|document\.cookie|serviceWorker|geolocation|mediaDevices|showOpenFilePicker|showDirectoryPicker|clipboard\.read|window\.claude\.use\([\'"]mcp'
for k, v in app.items():
    assert not re.search(SINKS, v), (k, re.search(SINKS, v).group())
assert not re.search(r"\.use\(\s*['\"](mcp|files|desktop)['\"]", ''.join(app.values()))
ok('sem execução de texto como código, sem chamadas de rede e sem acesso a arquivos, câmera ou área de transferência')
scripts = re.findall(r'<script[^>]*src="([^"]+)"', fontes['index.html'])
assert scripts == ['src/js/main.js'] and "script-src 'self';" in fontes['index.html'] and "connect-src 'none'" in fontes['index.html']
ok('nenhum script de terceiros na página; política de conteúdo presente')

with sync_playwright() as p:
    nav = p.chromium.launch(); erros = []
    ctx = nav.new_context(viewport={'width': 1100, 'height': 800}, reduced_motion='reduce')
    pg = preparar(ctx, erros); pedidos = []
    pg.on('request', lambda r: pedidos.append(r.url))
    pg.add_init_script("window.VIOL=[];document.addEventListener('securitypolicyviolation',e=>VIOL.push(e.violatedDirective))")
    pg.goto(BASE); pg.wait_for_selector('[data-modulo=logica]'); pg.wait_for_timeout(800)
    assert pg.evaluate('VIOL') == []; ok('o app funciona sob a política, sem violações')
    assert pg.evaluate("fetch('https://exemplo.invalid/roubo').then(()=>'saiu',()=>'bloqueado')") == 'bloqueado'
    pg.evaluate("()=>{const s=document.createElement('script');s.textContent='window.INJETADO=1';document.body.append(s)}"); pg.wait_for_timeout(300)
    assert pg.evaluate('window.INJETADO===undefined'); ok('a política bloqueia envio por script e script injetado')

    # 3. backup malicioso
    mau = '<img src=x onerror="window.XSS=1">'
    reg = lambda ex, rodada: {'ex': ex, 'rodada': rodada, 'resposta': mau, 'evoc': mau, 'teste': mau, 'pergunta': mau, 'atrito': 99, 'tempo': 'x'}
    backup = {'app': 'protocolo-act', 'versao': 3, 'rodada': 1e308,
      'respostas': {'r0_logica-01': reg('logica-01', 0), 'r0_constructor': reg('constructor', 0), 'r0/x_logica-02': reg('logica-02', '0/x'), '__proto__': reg('__proto__', 0)},
      'notas': {'r0_logica-01': {'score': 5000, 'comentario': {'a': mau}, 'metodo': mau, 'extra': mau, 'pontos': [mau]}, 'constructor': {'score': 1}}}
    pg.locator('summary', has_text='Backup').click()
    pg.set_input_files('#importar', files=[{'name': 'b.json', 'mimeType': 'application/json', 'buffer': json.dumps(backup).encode()}])
    pg.wait_for_selector('text=1 registro(s) acrescentado(s)'); pg.wait_for_timeout(500)
    guardado = pg.evaluate("Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('act-pub/')).map(k=>[k.slice(8),JSON.parse(localStorage.getItem(k))]))")
    assert sorted(k for k in guardado if k.startswith(('respostas/', 'notas/'))) == ['notas/r0_logica-01', 'respostas/r0_logica-01'], list(guardado)
    nota = guardado['notas/r0_logica-01']
    assert nota['score'] == 100 and 'extra' not in nota and nota['pontos'] == [False] and guardado['cofre/estado']['rodada'] == 0
    assert guardado['respostas/r0_logica-01']['atrito'] == 5 and pg.evaluate('window.XSS===undefined') and pg.locator('img').count() == 0
    ok('backup malicioso: entradas falsas descartadas, campos refeitos, nenhum código executado')

    # 4. player isolado e nada do YouTube antes do clique
    assert not [u for u in pedidos if 'youtube' in u]
    pg.get_by_role('button', name='Vídeos de estudo').click(); pg.wait_for_timeout(600)
    pg.locator('details[data-videos=python] summary').click(); pg.wait_for_timeout(400)
    assert not [u for u in pedidos if 'youtube' in u]; pg.get_by_role('button', name='Assistir aqui').first.click(); pg.wait_for_timeout(600)
    caixa = pg.get_attribute('.player iframe', 'sandbox'); assert caixa and 'allow-top-navigation' not in caixa and 'allow-downloads' not in caixa
    hosts = {re.match(r'https://([^/]+)', u).group(1) for u in pedidos if u.startswith('https://')} - {'exemplo.invalid'}
    assert hosts <= {'pub.test', 'fonts.googleapis.com', 'fonts.gstatic.com', 'www.youtube-nocookie.com'}, hosts
    ok('YouTube só é chamado após o clique, em player isolado')

    # 5. dentro de outro site o app não abre
    ctx.route('https://outro.test/**', lambda r: r.fulfill(body=f'<iframe src="{BASE}" width=900 height=600></iframe>', content_type='text/html'))
    pg2 = ctx.new_page(); pg2.goto('https://outro.test/')
    pg2.frame_locator('iframe').get_by_text('Abra direto no navegador').wait_for(); ok('recusa abrir dentro de outro site')
    assert not [e for e in erros if 'exemplo.invalid' not in e], erros
    print('VERIFICAÇÕES DE SEGURANÇA: TODAS PASSARAM')
