"""Gera logo.js a partir de tools/logo-trace.json (vetor traçado do PDF da identidade visual).
Rodar: python3 tools/gerar_logo.py"""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
t = json.load(open(os.path.join(R, 'tools/logo-trace.json')))
# linhas-guia do símbolo (centro dos traços), usadas só pra revelar o desenho aos poucos
def m(x, y):  # coordenadas do print -> coordenadas do traçado
    return (1932 + (x - 1095) / 390 * 372, 600 + (y - 436) / 374 * 358)
L = [
 [(1148,436),(1417,436),(1417,705),(1148,705),(1148,436)],
 [(1095,645),(1095,480),(1195,480),(1195,745)],
 [(1484,465),(1237,465),(1237,618),(1330,618)],
 [(1195,522),(1330,522),(1330,810)],
 [(1330,618),(1467,618),(1467,770),(1280,770)],
 [(1347,634),(1438,736)],
]
guias = []
for l in L:
    pts = [m(*p) for p in l]
    guias.append('M' + ' L'.join('%.1f %.1f' % p for p in pts))
js = 'window.MQS_LOGO=' + json.dumps({'symO': t['sym_o'], 'symN': t['sym_n'], 'word': t['word'], 'tag': t['tag'], 'guias': guias}) + ';\n'
open(os.path.join(R, 'logo.js'), 'w').write(js)
print('ok', len(js))
