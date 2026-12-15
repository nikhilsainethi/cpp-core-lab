"""Interactive model, lesson state, minigame, XP, and WebGL fallback."""

import os
from pathlib import Path

from playwright.sync_api import sync_playwright

url = os.environ.get("CORELAB_URL", "http://localhost:3000/")
captures = os.environ.get("CAPTURES")


def hunt(page):
    for i in range(4):
        prompt = page.inner_text("#viewHint")
        key = next(
            value
            for hint, value in (
                ("main()", "chip"),
                ("memory sticks", "ram"),
                ("std::cin", "keys"),
                ("std::cout", "monitor"),
            )
            if hint in prompt
        )
        if i == 0:
            page.click('[data-pick="deck"]')
            assert page.is_visible(".hitMiss") and not page.is_visible("#keepPlaying")
        page.click(f'[data-pick="{key}"]')
        assert page.is_visible(".hitGood")
        page.click("#keepPlaying")
    page.wait_for_selector("dialog", state="hidden")


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
    page = browser.new_page(
        viewport={"width": 1440, "height": 980}, reduced_motion="reduce"
    )
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(45000)
    page.goto(url + "#basics")
    page.evaluate("document.fonts.ready")
    click = page.click
    for width in [
        320,
        375,
        390,
        540,
        640,
        780,
        821,
        900,
        995,
        1024,
        1180,
        1250,
        1366,
        1440,
    ]:
        page.set_viewport_size({"width": width, "height": 980})
        assert page.evaluate("document.body.scrollWidth <= innerWidth"), width
    click("#demoPlay")
    page.wait_for_function(
        'document.querySelector("#demoIndex").textContent.includes("Step 2")'
    )
    click("#demoPlay")
    click("#open3d")
    canvas = page.wait_for_selector("#modelMount canvas")
    size = canvas.bounding_box()
    canvas.click(position={"x": size["width"] * 0.4, "y": size["height"] * 0.37})
    assert page.inner_text(".viewExplain h3") == "Display"
    assert "main()" in page.inner_text("#modelLine")
    click("#modelNext")
    assert "Hello" in page.inner_text("#modelState")
    assert "Hello" in page.text_content(".machineDiagram .crtOutput")
    click("#modelBack")
    assert "main()" in page.inner_text("#modelLine")
    click("#modelNext")
    click("#separate")
    assert "Assemble" in page.inner_text("#separate")
    if captures:
        page.locator("dialog").screenshot(path=str(Path(captures) / "inside.png"))
    click("#spinRight")
    click("#homeView")
    assert "Explode" in page.inner_text("#separate")
    click('[data-pick="ram"]')
    assert "RAM" in page.inner_text(".viewExplain")
    click("#switchGame")
    hunt(page)
    assert page.inner_text("#xp span") == "30 XP"
    page.fill("#basicInput", "Welcome")
    click("#basicAnswer button")
    assert page.inner_text("#xp span") == "40 XP"
    click("#demoBack")
    click("#seeEdit")
    assert "Welcome" in page.text_content(".machineDiagram .crtOutput")
    page.reload()
    assert page.inner_text("#xp span") == "40 XP"
    print(
        "WebGL, live code steps, exercise replay, scaling and saved XP passed.",
        flush=True,
    )
    # Make the graphics API unavailable to test the interactive image path.
    page.add_init_script("""const original=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return type.startsWith('webgl') ? null : original.call(this,type,...args)
    }""")
    page.set_viewport_size({"width": 375, "height": 812})
    page.reload()
    click("#open3d")
    page.wait_for_function(
        'document.querySelector("#viewHint").textContent.includes("2D view")'
    )
    assert page.evaluate(
        "document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth"
    )
    click(".flatStage .pin-chip")
    assert "CPU" in page.inner_text(".viewExplain p")
    click("#switchGame")
    hunt(page)
    assert page.inner_text("#xp span") == "40 XP"
    click("#labNav")
    click("#orbitLab")
    click("#modelNext")
    assert "worker" in page.inner_text("#modelState")
    click("#close")
    assert page.inner_text("#value-stack") == "worker → A"
    assert not errors, errors
    print("Narrow screen, fallback controls, replay rewards and mission sync passed.")
    browser.close()
