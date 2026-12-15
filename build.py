"""Bundle the trusted course data and make a self-contained offline page."""
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WEB = ROOT / 'web'


def course():
    result = []
    for folder in sorted((ROOT / 'lessons').glob('[0-9][0-9]')):
        item = json.loads((folder / 'lesson.json').read_text())
        item['src'] = (folder / 'main.cpp').read_text().rstrip()
        item['fixed'] = (folder / 'solution.cpp').read_text().rstrip()
        assert item['src'].replace(item['old'], item['options'][item['correct']]) == item['fixed']
        assert int(folder.name) == len(result) + 1
        result.append(item)
    return result


def bundle():
    service = ROOT / "examples" / "service"
    sample = {name: (service / name).read_text() for name in
              ("main.cpp", "service.hpp", "worker.cpp", "metrics.cpp")}
    (WEB / "examples.js").write_text("const serviceExample = " + json.dumps(sample, indent=2) + ";\n")
    data = json.dumps(course(), ensure_ascii=False, indent=2)
    (WEB / 'course.js').write_text('const course = ' + data + ';\n')
    html = (WEB / 'index.html').read_text()
    css = (WEB / 'style.css').read_text()
    def font(match):
        data = base64.b64encode((WEB / match[1]).read_bytes()).decode()
        return f'url(data:font/woff2;base64,{data})'
    css = re.sub(r'url\(["\']?(fonts/[^"\')]+)["\']?\)', font, css)
    html = html.replace('<html lang="en">', '<html lang="en" data-offline>')
    html = html.replace('<link rel="stylesheet" href="style.css" />', '<style>' + css + '</style>')
    html = re.sub(r'<script src="([\w.]+)"></script>',
                  lambda m: '<script>' + (WEB / m[1]).read_text() + '</script>', html)
    def as_data(path):
        return base64.b64encode((WEB / path).read_bytes()).decode()
    artwork = 'data:image/webp;base64,' + as_data('machine/desk.webp')
    html = html.replace('machine/desk.webp', artwork)
    viewer = WEB / 'machine/orbit.js'
    if viewer.exists():
        source = 'data:application/octet-stream;base64,' + as_data('machine/corelab.glb.gz')
        script = viewer.read_text().replace('</script', r'<\/script')
        embed = '<script>window.embeddedMachine=' + json.dumps(source) + ';\n' + script + '</script>'
        html = html.replace('</body>', embed + '</body>')
    licenses = '\n'.join(p.read_text() for p in WEB.rglob('*LICENSE'))
    (ROOT / 'corelab.html').write_text(html.replace('</body>', '<!--' + licenses + '--></body>'))


if __name__ == '__main__':
    bundle()
