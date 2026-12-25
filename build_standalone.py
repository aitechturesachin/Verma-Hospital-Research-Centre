"""Build a completely offline single-file demo from the editable source."""
from pathlib import Path
import base64
import re
import sys

ROOT = Path(__file__).resolve().parent
OUTPUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / 'Verma_Hospital_With_Doctor_Portraits.html'
html = (ROOT / 'index.html').read_text(encoding='utf-8')
css = (ROOT / 'style.css').read_text(encoding='utf-8')
js = (ROOT / 'app.js').read_text(encoding='utf-8')

def embed(match):
    asset = ROOT / match.group(0)
    encoded = base64.b64encode(asset.read_bytes()).decode('ascii')
    return 'data:image/webp;base64,' + encoded

js, count = re.subn(r'assets/(?:concept-[a-z]+|doctor-d[1-8])\.webp', embed, js)
assert count == 13, f'Expected thirteen image references, found {count}'
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>')
html = html.replace('<script src="app.js"></script>', '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>')
OUTPUT.write_text(html, encoding='utf-8')
print(f'Created {OUTPUT} ({OUTPUT.stat().st_size:,} bytes)')
