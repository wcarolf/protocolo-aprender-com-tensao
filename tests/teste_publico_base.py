# Protocolo A.C.T — Created By Ana Caroliny
# Base dos testes da versão pública: serve a raiz do repositório numa subpasta falsa, como no GitHub Pages.
import os

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BASE = 'https://pub.test/protocolo/'
TIPOS = {'html': 'text/html', 'css': 'text/css', 'js': 'text/javascript'}

def servir(rota):
    caminho = rota.request.url.split(BASE)[1].split('?')[0] or 'index.html'
    arquivo = os.path.join(RAIZ, caminho)
    if not os.path.isfile(arquivo):
        return rota.fulfill(status=404, body='')
    rota.fulfill(body=open(arquivo, encoding='utf-8').read(), content_type=TIPOS.get(caminho.rsplit('.', 1)[-1], 'text/plain'))

def preparar(ctx, erros):
    ctx.route(BASE + '**', servir)
    for padrao in ['https://fonts.g*/**', 'https://www.youtube-nocookie.com/**']:
        ctx.route(padrao, lambda r: r.fulfill(body='', content_type='text/html' if 'youtube' in r.request.url else 'text/css'))
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: erros.append(str(e)))
    pg.on('response', lambda r: r.status >= 400 and erros.append(f'{r.status} {r.url}'))
    return pg

