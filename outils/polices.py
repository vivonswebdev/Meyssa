# Fabrique public/police.css. « Carton » : Londrina Solid (titres et nombres) + Lalezar (arabe, × − ÷). « Feutre » : Andika (textes, pour lecteurs débutants) + Changa (arabe).
# Avant : npm i @fontsource/londrina-solid @fontsource/lalezar @fontsource/andika @fontsource/changa, puis python3 outils/polices.py <dossier node_modules>
import base64, subprocess, sys
d = sys.argv[1] + '/@fontsource/'; css = []; tot = 0
def face(src, fam, poids, plage, uni):
    global tot
    subprocess.run(['pyftsubset', d + src, '--flavor=woff2', '--layout-features=*', '--output-file=/tmp/f.woff2', '--unicodes=' + plage], check=True)
    b = open('/tmp/f.woff2', 'rb').read(); tot += len(b); print(src.split('/')[-1], len(b))
    css.append(f"@font-face{{font-family:'{fam}';font-weight:{poids};font-display:block;src:url(data:font/woff2;base64,{base64.b64encode(b).decode()}) format('woff2');unicode-range:{uni}}}")
L = 'U+0020-007E,U+00A0-00FF,U+0152,U+0153,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+20AC'; AR = 'U+0600-06FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFF'; CALC = 'U+00D7,U+00F7,U+2212'
LU = 'U+0000-00D6,U+00D8-00F6,U+00F8-024F,U+2000-200B,U+2010-20CF'; AU = 'U+0600-06FF,U+200C-200F,U+FB50-FEFF'
face('londrina-solid/files/londrina-solid-latin-900-normal.woff2', 'Carton', 400, L, LU)
face('lalezar/files/lalezar-latin-400-normal.woff2', 'Carton', 400, CALC, CALC)
face('lalezar/files/lalezar-arabic-400-normal.woff2', 'Carton', 400, AR, AU)
face('andika/files/andika-latin-700-normal.woff2', 'Feutre', 700, L + ',' + CALC, 'U+0000-024F,U+2000-200B,U+2010-20CF,U+2212')
for w in (600,): face(f'changa/files/changa-arabic-{w}-normal.woff2', 'Feutre', 700, AR, AU)
open('public/police.css', 'w').write('\n'.join(css)); print('police.css', tot // 1024, 'Ko,', len(css), 'faces')
