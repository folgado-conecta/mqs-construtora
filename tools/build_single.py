"""Gera mqs-site.html (tudo embutido, pra mandar pro cliente ver). Rodar: python3 tools/build_single.py"""
import base64, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
b64 = lambda p: base64.b64encode(open(os.path.join(ROOT, p), 'rb').read()).decode()
html = rd('index.html')
css = re.sub(r'url\((fonts/[^)]+)\)', lambda m: 'url(data:font/woff2;base64,%s)' % b64(m.group(1)), rd('style.css'))
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>')
for s in ['lib/three.min.js', 'logo.js', 'casa.js', 'app.js']:
    html = html.replace('<script src="%s"></script>' % s, '<script>\n' + rd(s).replace('</script>', '<\\/script>') + '\n</script>')
out = os.path.join(ROOT, 'mqs-site.html')
open(out, 'w', encoding='utf-8').write(html)
print('ok', round(os.path.getsize(out) / 1e6, 2), 'MB')
