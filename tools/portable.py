"""Package the compiler and parser into the single-file course for offline use."""
import base64
import json
import sys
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
script = prefix+(runtime/'worker.js').read_text()
source = json.dumps(script).replace('<',r'\u003c')
embed = '<script>window.embeddedWorker=URL.createObjectURL(new Blob(['+source+'],{type:"text/javascript"}));</script>'
Path(sys.argv[1]).write_text(html.replace('</body>',embed+'</body>'))
