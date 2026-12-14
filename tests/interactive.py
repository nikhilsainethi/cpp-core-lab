"""Check the thread scheduler and multi-file lab in the project browser."""
from playwright.sync_api import sync_playwright
import os
from pathlib import Path

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    page = browser.new_page(viewport={'width': 1400, 'height': 980})
    page.set_default_timeout(60000)
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.goto('http://localhost:3000')
    click = page.click

    def shot(name):
        folder = os.environ.get('CAPTURES')
        if folder:
            page.screenshot(path=str(Path(folder)/(name+'.png')),full_page=True)
        assert page.evaluate("document.body.scrollWidth <= innerWidth"), name

    def trace():
        page.wait_for_function("!document.querySelector('#cpp').readOnly")
        result=page.inner_text('#output')
        print(result, flush=True)
        assert '0 / 0' not in page.inner_text('#step'),result

    click('#threadsNav')
    shot('starter')
    click('#run')
    trace()
    assert 'Data race' in page.inner_text('#output')
    click('.timeTitle button')
    assert 'undefined' in page.inner_text('#explanation')
    shot('race')
    page.select_option('#schedule','1')
    trace()
    assert 'output 2' in page.inner_text('#output')
    click('#presets button:nth-child(2)')
    page.select_option('#schedule','0')
    click('#run')
    trace()
    assert page.inner_text('#output').startswith('2')
    click('button[title*="Wait for lock"]')
    assert 'gate' in page.inner_text('#explanation')
    shot('lock')
    page.set_viewport_size({'width':390,'height':844})
    shot('locksmall')
    click('#filesNav')
    shot('filessmall')
    click('#buildProject')
    page.wait_for_function("!document.querySelector('#restoreProject').disabled")
    result = page.inner_text('#buildLog')
    print(result,flush=True)
    assert '42' in result and 'counter.o' in result
    page.set_viewport_size({'width':1400,'height':920})
    click('#nextCall')
    click('#nextCall')
    assert page.inner_text('#fileName') == 'counter.cpp'
    assert 'current = 41' in page.inner_text('#calls')
    shot('files')
    page.fill('#projectCode','int record_hit(int n) { return n + 6; }')
    click('#buildProject')
    page.wait_for_function("!document.querySelector('#restoreProject').disabled")
    assert 'Output  47' in page.inner_text('#buildLog')
    click('#labNav')
    shot('playground')
    assert not errors,errors
    print('All interactive checks passed.')
    browser.close()
