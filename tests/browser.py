"""Playwright smoke test. Run with the server already listening on port 3000."""
from pathlib import Path
import os
import sys

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from build import course

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    page = browser.new_page(viewport={'width': 1366, 'height': 875})
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.set_default_timeout(5000)
    page.goto('http://localhost:3000/#playground')
    page.evaluate('document.fonts.ready')
    click = page.click
    click('#play')
    click('#next')
    assert page.text_content('#value-stack') == 'worker → A'
    click('#expand')
    click('.label.heap')
    click('#advance')
    click('#resume')
    click('#expand')
    click('#explain')
    click('#walk')
    click('#close')
    # Validate the editor against the project server, including real WASM.
    click('#editCode')
    page.fill('#cpp', '#include <iostream>\nint main() {\n int a=0;\n std::cin>>a;\n a*=3;\n std::cout<<a;\n}')
    page.fill('#stdin','8')
    click('#run')
    page.wait_for_function("() => !document.querySelector('#cpp').readOnly",timeout=95000)
    assert '24' in page.inner_text('#output'), page.inner_text('#output')
    for _ in range(3):
        click('#next')
    assert '24' in page.inner_text('#watch')
    assert page.text_content('#value-stack') == 'a = 24'
    click('#editCode')
    click('#newProgram')
    for number, lesson in enumerate(course()):
        print('Mission', number+1, flush=True)
        if number == 6:
            page.set_viewport_size({'width': 375, 'height': 780})
        click('#missions')
        click(f'[data-id="{number}"]')
        assert page.inner_text('h1') == lesson['title']
        assert page.locator('.statement').all_text_contents() == lesson['src'].splitlines()
        click('#run')
        page.wait_for_selector('#output b')
        assert 'offline' not in page.inner_text('#output')
        for s in lesson['steps'][1:]:
            click('#next')
            assert page.inner_text('#caption') == s[2]
        click('#challenge')
        region = ['stack', 'cpu', 'heap', 'io'].index(lesson['answer'])
        page.locator('.choice').nth((region+1)%4).click()
        assert page.is_disabled('#proceed')
        page.locator('.choice').nth(region).click()
        click('#proceed')
        page.locator('.choice').nth(lesson['correct']).click()
        click('#proceed')
        click('#review')
        click('#nextFrame')
        click('#nextFrame')
        assert page.is_disabled('#nextFrame')
        click('summary')
        click('#runFix')
        page.wait_for_selector('#fixedOut b')
        assert page.inner_text('#fixedOut b') == lesson['solout']
        assert page.evaluate('document.querySelector("dialog").scrollWidth <= document.querySelector("dialog").clientWidth')
        click('#close')
        assert page.evaluate('document.body.scrollWidth <= window.innerWidth')
    page.reload()
    assert page.inner_text('#xp span') == '1200 XP'
    click('#progress')
    assert '12 of 12' in page.inner_text('#modalTitle')
    # Load the standalone document with networking disabled.
    page = browser.new_page()
    click = page.click
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.context.set_offline(True)
    page.set_content((ROOT/'corelab.html').read_text())
    page.evaluate('document.fonts.ready')
    assert page.evaluate('document.fonts.check("14px Mono")')
    if page.is_visible('#basicsLab'): click('#labNav')
    click('#direct')
    click('#nextFrame')
    click('#close')
    click('#run')
    assert 'offline' in page.inner_text('#output')
    assert not errors, errors
    browser.close()
    print('All checks passed')
