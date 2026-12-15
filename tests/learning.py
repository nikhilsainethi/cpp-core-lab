"""Run with server.py on port 3000. Compile, zip and trace browser-local files."""
import io
import os
from pathlib import Path
import zipfile
from playwright.sync_api import sync_playwright

url='http://localhost:3000/'
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
    page=browser.new_page(viewport={"width":1380,"height":920})
    page.set_default_timeout(8000)
    errors=[]
    page.on("pageerror",lambda err: errors.append(str(err)))
    click=page.click
    def screenshot(name):
        if os.environ.get("CAPTURES"):
            page.screenshot(path=str(Path(os.environ["CAPTURES"])/(name+".png")),full_page=True)
        assert page.evaluate("document.body.scrollWidth <= innerWidth")
    def compiled():
        page.wait_for_function("!document.querySelector('#restoreProject').disabled && !document.querySelector('#cpp').readOnly",timeout=185000)
        print(page.inner_text('#buildLog') if page.is_visible('#filesLab') else page.inner_text('#output'),flush=True)
        assert not errors,errors
    def create(name,source):
        click('#newFile')
        page.fill('#filename', name)
        click('#fileForm .primary')
        page.fill('#projectCode',source)
    def select(name):
        click('.fileMenu [data-file="'+name+'"]')
    page.goto(url)
    page.evaluate('document.fonts.ready')
    screenshot('basics')
    assert page.inner_text('#basicsLab h1')=='What is C++?'
    click('#threadsNav')
    click('#toFiles')
    assert 'std::thread' in page.input_value('#projectCode')
    click('#restoreProject')
    click('#doReset')
    click('#basicsNav')
    click('#demoNext')
    assert 'CPU' in page.inner_text('.demoFlow')
    click('#demoNext')
    assert "Hello" in page.inner_text('.demoFlow')
    click('#basicAnswer button')
    assert 'Try again' in page.inner_text('#answerFeedback')
    for i,answer in enumerate(['Welcome','8080','12','6','5','1','3','7','99','9','42','8']):
        click('[data-unit="'+str(i)+'"]')
        assert not page.is_visible('#basicFixed')
        page.fill('#basicInput',answer)
        click('#basicAnswer button')
        assert page.is_visible('#answerFeedback.correct'),i
        click('#basicSolution summary')
        assert answer in page.inner_text('.basicDiff ins')
    assert '12 of 12' in page.inner_text('#basicCount')
    click('#basicFixed')
    compiled()
    assert page.inner_text('#output').startswith('8')
    page.goto(url+'#service')
    assert page.is_visible('#filesLab')
    screenshot('explorer')
    assert page.text_content('#projectHighlight').strip()==page.input_value('#projectCode').strip()
    click('#buildProject')
    compiled()
    assert page.inner_text('#output').startswith('5')
    assert page.inner_text('#editorName')=='main.cpp'
    for _ in range(4): click('#next')
    assert page.inner_text('#editorName')=='worker.cpp'
    click('#traceFiles [data-path="main.cpp"]')
    assert page.inner_text("#editorName")=="main.cpp"
    click('#traceFiles [data-path="worker.cpp"]')
    click('button[title*="Wait for lock"]')
    assert page.inner_text('#editorName')=='metrics.cpp'
    assert 'gate' in page.inner_text('#cores')
    screenshot('service-trace')
    click('#orbitLab')
    assert 'metrics.cpp' in page.inner_text('#modelPosition')
    assert 'gate' in page.inner_text('#modelState')
    assert 'Core' in page.inner_text('#modelState')
    click('#modelNext',timeout=30000)
    click('#modelBack',timeout=30000)
    assert 'Wait for lock' in page.inner_text('.viewExplain')
    click('#close')
    click('#explain')
    click('#close')
    page.set_viewport_size({'width':390,'height':844})
    screenshot('service-small')
    page.set_viewport_size({'width':1380,'height':920})
    click('#editCode')
    assert page.inner_text('#fileName')=='metrics.cpp'
    assert "lock_guard" in page.evaluate("()=>{const f=document.querySelector('#projectCode');return f.value.slice(f.selectionStart,f.selectionEnd)}")
    page.fill('#projectCode',page.input_value('#projectCode').replace('std::lock_guard lock(gate);',''))
    click('#buildProject')
    compiled()
    assert 'Data race' in page.inner_text('#output')
    click('.timeTitle button')
    assert 'metrics.cpp' in page.inner_text('#stepLabel')
    screenshot('service-race')
    click('#filesNav')
    click('[data-template="blank"]')
    click('#newFile')
    for name in ('../bad.cpp','main.cpp','bad.cc'):
        page.fill('#filename',name)
        click('#fileForm .primary')
        assert page.inner_text('#fileError')
    click('#close')
    create("jobs.hpp","#pragma once\nvoid work(int& value);\n")
    create("jobs.cpp",'#include "jobs.hpp"\nvoid work(int& value){\n  ++value;\n}\n')
    select('main.cpp')
    page.fill('#projectCode','#include "jobs.hpp"\n#include <iostream>\n#include <thread>\nint main(){\n  int jobs=8;\n  std::thread first(work,std::ref(jobs));\n  first.join();\n  std::cout<<jobs;\n}\n')
    select('jobs.hpp')
    click('#manageFile')
    page.fill('#filename','api.hpp')
    click('#fileForm .primary')
    select('jobs.cpp')
    assert 'api.hpp' in page.input_value('#projectCode')
    create("temp.hpp","")
    click('#manageFile')
    click('#deleteFile')
    click('#removeFile')
    with page.expect_download() as info: click('#exportProject')
    with zipfile.ZipFile(io.BytesIO(info.value.path().read_bytes())) as archive:
        assert sorted(archive.namelist())==['api.hpp','jobs.cpp','main.cpp']
        assert b'api.hpp' in archive.read('main.cpp')
    page.reload()
    click('#filesNav')
    click('[data-template="blank"]')
    assert 'api.hpp' in page.input_value('#projectCode')
    click('#buildProject')
    compiled()
    assert page.inner_text('#output').startswith('9')
    click('button[title*="jobs.cpp"]')
    assert page.inner_text('#editorName')=='jobs.cpp'
    assert not errors,errors
    print("Basics, project creation, export, multi-file thread and race checks passed.")
    browser.close()
