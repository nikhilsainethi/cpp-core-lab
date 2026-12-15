"""Check both compiler launch paths without a server or an HTTP origin."""
import os
from pathlib import Path
import sys

from playwright.sync_api import sync_playwright


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.context.set_offline(True)
    # A fresh blank tab has an opaque origin, like a locally opened download.
    page.set_content(Path(sys.argv[1]).read_text(), timeout=150000)
    assert page.evaluate("typeof CoreOrbit.mount === 'function'")
    page.click("#open3d")
    page.wait_for_selector("#modelMount canvas")
    page.click("#modelNext")
    assert "main()" in page.inner_text("#modelLine")
    page.click("#close")
    page.click("#basicRun")
    page.wait_for_function("!document.querySelector('#cpp').readOnly", timeout=96000)
    output = page.inner_text("#output")
    assert output.startswith("Hello"), output
    page.click("#filesNav")
    page.click('[data-template="service"]')
    page.click("#buildProject")
    page.wait_for_function(
        "!document.querySelector('#restoreProject').disabled", timeout=185000
    )
    assert page.inner_text("#output").startswith("5"), page.inner_text("#buildLog")
    page.click('button[title*="Wait for lock"]')
    assert page.inner_text("#editorName") == "metrics.cpp"
    assert not errors, errors
    print("Offline beginner program and multi-file worker service passed.")
    browser.close()
