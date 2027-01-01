# Fabrique public/police.css. « Enseigne » : Shrikhand (titres, façon enseigne d'hôtel) + Lemonada (arabe). « Ballon » : Baloo Bhaijaan 2 (textes, latin et arabe).
# Avant : npm i @fontsource/shrikhand @fontsource/lemonada @fontsource/baloo-bhaijaan-2, puis python3 outils/polices.py <dossier node_modules>
import base64, subprocess, sys
from fontTools.ttLib import TTFont
d = sys.argv[1] + '/@fontsource/'; css = []; tot = 0
def face(src, fam, poids, plage, uni):
    global tot
    subprocess.run(['pyftsubset', d + src, '--flavor=woff2', '--layout-features=*', '--output-file=/tmp/f.woff2', '--unicodes=' + plage], check=True)
    f = TTFont('/tmp/f.woff2'); n = f.getBestCmap().get(0xA0)
    if n: f['hmtx'][n] = (round(f['head'].unitsPerEm * .15), 0); f.save('/tmp/f.woff2')  # l'espace insécable de Shrikhand est trois fois trop large
    b = open('/tmp/f.woff2', 'rb').read(); tot += len(b); print(src.split('/')[-1], len(b))
    css.append(f"@font-face{{font-family:'{fam}';font-weight:{poids};font-display:block;src:url(data:font/woff2;base64,{base64.b64encode(b).decode()}) format('woff2');unicode-range:{uni}}}")
L = 'U+0020-007E,U+00A0-00FF,U+0152,U+0153,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+20AC'; AR = 'U+0600-06FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFF'; CALC = 'U+00D7,U+00F7,U+2212'
LU = 'U+0000-00D6,U+00D8-00F6,U+00F8-024F,U+2000-200B,U+2010-20CF'; AU = 'U+0600-06FF,U+200C-200F,U+FB50-FEFF'
face('shrikhand/files/shrikhand-latin-400-normal.woff2', 'Enseigne', 400, L, LU)
face('lemonada/files/lemonada-arabic-700-normal.woff2', 'Enseigne', 400, AR, AU)
face('baloo-bhaijaan-2/files/baloo-bhaijaan-2-latin-800-normal.woff2', 'Ballon', 800, L + ',' + CALC, 'U+0000-024F,U+2000-200B,U+2010-20CF,U+2212')
face('baloo-bhaijaan-2/files/baloo-bhaijaan-2-arabic-800-normal.woff2', 'Ballon', 800, AR, AU)
open('public/police.css', 'w').write('\n'.join(css)); print('police.css', tot // 1024, 'Ko,', len(css), 'faces')
