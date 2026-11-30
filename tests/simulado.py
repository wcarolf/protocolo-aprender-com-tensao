# Protocolo A.C.T — Created By Ana Caroliny
# Ambiente simulado dos testes: serve src/ em https e substitui o runtime do Claude.
# Nada aqui toca em dados reais. A "correção por IA" simulada aprova todos os critérios.
import os
RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
PAGINA = ('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1">'
          '<style>body{margin:0}[hidden]{display:none!important}</style></head><body>' + open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read() + '</body></html>')
MOCK = '''
const S=JSON.parse(localStorage.getItem('mock')||'{}');const sv=()=>localStorage.setItem('mock',JSON.stringify(S));
const snap=p=>({id:p.split('/').pop(),exists:p in S,data:()=>S[p],metadata:{fromCache:false,hasPendingWrites:false}});
const q=c=>({limit(){return this},get:async()=>({docs:Object.keys(S).filter(k=>k.startsWith(c+'/')).map(snap)}),onSnapshot(){}});
const db={doc:p=>({get:async()=>snap(p),set:async d=>{S[p]=JSON.parse(JSON.stringify(d));sv()},delete:async()=>{delete S[p];sv()},onSnapshot(){}}),collection:q};
window.OWNER=!location.search.includes('intruso');
window.claude={use:async n=>({db,user:{isOwner:async()=>OWNER},downloads:{save:async r=>{window.BK=r.data;return {status:'saved'}}},
 sample:{json:async p=>{const c=p.split('CRITÉRIOS:\\n')[1].split('\\n\\nREFERÊNCIA')[0].split('\\n').length;return {pontos:Array(c).fill(true),comentario:'ok'}}}})[n]};
'''
TIPOS = {'css': 'text/css', 'js': 'text/javascript'}

def servir(rota):
    caminho = rota.request.url.split('app.test/')[1].split('?')[0]
    if not caminho:
        return rota.fulfill(body=PAGINA, content_type='text/html')
    arquivo = os.path.join(RAIZ, caminho)
    if not os.path.isfile(arquivo):
        return rota.fulfill(status=404, body='')
    rota.fulfill(body=open(arquivo, encoding='utf-8').read(), content_type=TIPOS.get(caminho.rsplit('.', 1)[-1], 'text/plain'))

def preparar(contexto, fontes=False):
    contexto.route('https://app.test/**', servir)
    if not fontes:
        contexto.route('https://fonts.g*/**', lambda r: r.fulfill(body='', content_type='text/css'))
    contexto.add_init_script(MOCK)
