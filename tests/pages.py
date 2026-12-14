"""Exercise the static site under GitHub Pages' repository path, without server.py."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def verify(site):
    assert (site / ".nojekyll").is_file()
    with TemporaryDirectory() as root:
        (Path(root) / "cpp-core-lab").symlink_to(site, target_is_directory=True)
        handler = partial(StaticFiles, directory=root)
        with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                check_browser(f"http://127.0.0.1:{server.server_port}/cpp-core-lab/")
            finally:
                server.shutdown()


def check_browser(base):
    errors = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        page = browser.new_page()
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
        page.on("request", lambda r: errors.append((r.method, r.url))
                if r.method != "GET" or not r.url.startswith(base) else None)
        page.goto(base + "#basics")
        assert page.locator("html[data-static]").count() == 1
        assert page.inner_text("#basicsLab h1") == "What is C++?"
        page.click("#basicRun")
        page.wait_for_function("!document.querySelector('#cpp').readOnly", timeout=96000)
        assert page.inner_text("#output").startswith("Hello"), page.inner_text("#output")
        print("Basics compiled under /cpp-core-lab/.", flush=True)
        page.goto(base + "#playground")
        page.click("#run")
        assert "Expected output" in page.inner_text("#output")
        page.goto(base + "#service")
        page.click("#buildProject")
        page.wait_for_function("!document.querySelector('#restoreProject').disabled", timeout=185000)
        assert page.inner_text("#output").startswith("5"), page.inner_text("#buildLog")
        page.click('button[title*="Wait for lock"]')
        assert page.inner_text("#editorName") == "metrics.cpp"
        assert not errors, errors
        browser.close()
    print("Static missions, multi-file builds and the lock timeline passed.")


if __name__ == "__main__":
    verify(Path(__file__).resolve().parents[1] / "dist")
