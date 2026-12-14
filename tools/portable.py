"""Package the compiler and parser into the single-file course for offline use."""
import base64
import json
import re
import sys
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
runtime = root / 'web' / 'runtime'
html = (root / 'corelab.html').read_text()
assets = {p.relative_to(runtime).as_posix(): base64.b64encode(p.read_bytes()).decode()
          for p in sorted(runtime.rglob('*')) if p.is_file() and p.suffix != '.js'}
prefix = """self.corelabBase='https://corelab.invalid/';
const embeddedAssets=ASSETS;
self.fetch=async function(input) {
  const path=new URL(input.url || input).pathname.slice(1);
  if(!Object.hasOwn(embeddedAssets,path))throw new Error('Missing asset '+path);
  const buf=atob(embeddedAssets[path]);
  const bytes=new Uint8Array(buf.length);
  for(let i=0;i<buf.length;i++)bytes[i]=buf.charCodeAt(i);
  return new Response(bytes,{headers:{'Content-Type':path.endsWith('.wasm')?'application/wasm':'application/octet-stream'}});
};
""".replace('ASSETS', json.dumps(assets))
# Chromium can reject module workers created from a blob in a document
# with an opaque origin. The compiler bundle is self-contained. Run it as
# a classic worker in the download and preserve the hosted module worker.
html, count = re.subn(
    r'(new Worker\(window\.embeddedWorker.*?\{\s*type:\s*)"module"',
    r'\1"classic"', html, flags=re.S)
if count != 2:
    raise RuntimeError("Expected the editor and project worker launch sites")
hash_bundle = subprocess.check_output([
    str(root / 'node_modules/.bin/esbuild'), 'tools/offline.mjs',
    '--bundle', '--platform=browser', '--format=iife', '--minify'
], text=True, cwd=root)
license_text = (root / 'node_modules/@noble/hashes/LICENSE').read_text()
script = "/* @noble/hashes\n" + license_text + "*/\n" + hash_bundle + prefix
script += (runtime/'worker.js').read_text().replace(
    'import.meta.url', 'self.location.href')
source = json.dumps(script).replace('<',r'\u003c')
embed = '<script>window.embeddedWorker=URL.createObjectURL(new Blob(['+source+'],{type:"text/javascript"}));</script>'
Path(sys.argv[1]).write_text(html.replace('</body>',embed+'</body>'))
