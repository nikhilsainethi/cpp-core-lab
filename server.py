"""Run only the course's fixed examples. There is no source upload endpoint."""
import functools
import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
import subprocess
import tempfile
import threading

ROOT = Path(__file__).resolve().parent
LOCK = threading.Lock()


@functools.lru_cache(maxsize=64)
def execute(number, variant, revision):
    source = ROOT / 'lessons' / number / (variant + '.cpp')
    with tempfile.TemporaryDirectory() as d:
        binary = Path(d) / 'example'
        subprocess.run([os.environ.get('CXX', 'g++'), '-std=c++20', '-pthread',
                        '-O2', '-Wall', '-Wextra', '-pedantic', source, '-o', binary],
                       cwd=d, check=True, capture_output=True, timeout=20)
        result = subprocess.run([binary], cwd=d, capture_output=True,
                                text=True, timeout=4)
        return {'output': result.stdout.strip(), 'exit': result.returncode}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT / 'web'), **kwargs)

    def do_POST(self):
        match = re.fullmatch(r'/run/([0-9]{2})/(main|solution)', self.path)
        if not match:
            self.send_error(404)
            return
        number, variant = match.groups()
        source = ROOT / 'lessons' / number / (variant + '.cpp')
        if not source.is_file():
            self.send_error(404)
            return
        try:
            with LOCK:
                data = execute(number, variant, source.stat().st_mtime_ns)
        except (OSError, subprocess.SubprocessError) as error:
            print('Could not execute', source, error, getattr(error, 'stderr', ''))
            self.send_error(503)
            return
        body = json.dumps(data).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == '__main__':
    address = (os.environ.get('HOST', '127.0.0.1'), int(os.environ.get('PORT', '3000')))
    print('Core Lab listening on', address, flush=True)
    ThreadingHTTPServer(address, Handler).serve_forever()
