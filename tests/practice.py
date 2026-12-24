"""Browser checks for the local static site on port 8080."""
from shutil import which

from playwright.sync_api import sync_playwright

URL = "http://127.0.0.1:8080/"


def curriculum(page):
    lessons = page.evaluate("lessons")
    assert len(lessons) == 19
    known = {" "}
    for name, focus, sample in lessons[:10]:
        known.update(focus.lower())
        assert set(sample) <= known, name
        assert set(focus.lower()) <= set(sample), name
    assert known == set(" абвгдеёжзийклмнопрстуфхцчшщъыьэюя")
    assert page.evaluate("lessons.every(l => [...l[2]].every(c => targets.has(c)))")
    assert page.evaluate("""codes.map(row => row.split(' ').map(
        code => physical.get(code).base).join(''))""") == [
        "ё1234567890-=", "йцукенгшщзхъ\\", "фывапролджэ", "ячсмитьбю."]
    for char, code in zip("ЁЪЭЬЮ.,№?", ["Backquote", "BracketRight", "Quote",
                                      "KeyM", "Period", "Slash", "Slash", "Digit3", "Digit7"]):
        target = page.evaluate("ch => targets.get(ch)", char)
        assert target["code"] == code
        assert target.get("shift") == (
            None if char == "." else "ShiftRight" if char in "Ё№" else "ShiftLeft")


def desktop(page):
    page.goto(URL)
    curriculum(page)
    assert page.inner_text("#board .active") == "А"
    assert page.inner_text("#cue") == "Left index finger · QWERTY F"
    page.keyboard.press("a")
    assert page.locator(".current.error").count() == 1
    page.keyboard.press("f")
    assert page.inner_text("#accuracy") == "50%"
    assert page.inner_text("#board .active") == "О"
    page.keyboard.press("Escape")
    page.keyboard.press("x")
    page.keyboard.press("x")
    page.keyboard.press("x")
    sample = page.text_content("#words")
    page.keyboard.type(sample.translate(str.maketrans("аовлд", "fjdkl")))
    assert page.inner_text("#heading") == "Lesson complete"
    page.click("#review")
    assert page.inner_text("#title") == "Key review"
    assert all("а" in w for w in page.text_content("#words").split())
    page.click("#lessons")
    page.click('[data-index="13"]')
    assert page.locator("#board .active").all_inner_texts() == ["А", "Shift"]
    page.keyboard.press("Shift+f")
    assert page.evaluate("pos === 1 && errors === 0")
    page.click("#settings")
    page.uncheck("#simulate")
    page.select_option("#theme", "dark")
    page.click("#close")
    page.reload()
    assert page.evaluate("state.results.length === 1 && state.lesson === 13")
    assert page.evaluate("document.documentElement.style.colorScheme") == "dark"
    page.click("#typing")
    page.keyboard.insert_text("A")
    assert page.evaluate("pos === 0 && errors === 1")
    page.keyboard.insert_text("А")
    assert page.evaluate("pos === 1 && errors === 1")
    page.click("#progress")
    assert "1 run " in page.inner_text("#content")


def typing_sounds(page, touch):
    page.add_init_script("""
      window.tones = [];
      const originalStart = OscillatorNode.prototype.start;
      OscillatorNode.prototype.start = function(...args) {
        window.tones.push(this.frequency.value);
        return originalStart.apply(this, args);
      };
    """)
    page.goto(URL)
    page.click("#typing")
    page.keyboard.insert_text("а")
    assert page.evaluate("tones.length === 0 && !audio")
    page.click("#settings")
    assert page.locator("header #sound").count() == 0
    assert not page.is_checked("#sound")
    page.check("#sound")
    page.click("#close")
    page.select_option("#language", "uk")
    page.reload()
    if touch:
        page.tap("#typing")
        page.keyboard.insert_text("х")
        page.keyboard.insert_text("а")
    else:
        page.keyboard.press("x")
        page.keyboard.press("f")
    page.wait_for_function("audio?.state === 'running'", timeout=3000)
    assert page.evaluate("tones") == [180, 620]
    page.click("#settings")
    page.uncheck("#sound")
    page.click("#close")
    page.click("#typing")
    page.keyboard.insert_text("о")
    assert page.evaluate("pos === 2 && tones.length === 2")
    page.reload()
    page.click("#settings")
    assert not page.is_checked("#sound")


def review_schedule(page):
    page.goto(URL)
    page.evaluate("""() => {
        for (let i=0; i<6; i++) type("x");
        for (const ch of text) type(ch);
    }""")
    assert page.locator("#again.primary").is_visible()
    page.click("#next")
    for delay in range(1, 5):
        # Check that a missed А returns in a familiar word without adding
        # unintroduced letters. The intervening runs are accurate.
        sample = page.evaluate("lessons[state.lesson][2]")
        exercise = page.text_content("#words")
        if delay in (1, 3):
            assert len(exercise) > len(sample)
            assert "а" in next(w for w in exercise.split() if w not in sample.split())
            assert set(exercise) <= set("".join(page.evaluate(
                "lessons.slice(0,state.lesson+1).map(l=>l[2])")))
        else:
            assert exercise == sample
        page.evaluate("() => {for (const ch of text) type(ch);}")
        page.click("#next")


def mobile(page):
    page.goto(URL)
    assert page.locator("#keyboardGuide").is_hidden()
    assert page.evaluate("course.length === 17 && !course.some(l => /[0-9№]/.test(l.sample))")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    field = page.locator("#typing")
    for name, value in {
        "autocorrect": "off", "autocapitalize": "none",
        "autocomplete": "off", "spellcheck": "false",
    }.items():
        assert field.get_attribute(name) == value, name
    field.tap()
    # A keyboard may still send a word replacement despite the input hints.
    field.evaluate("""el => {
        el.value = "а";
        el.dispatchEvent(new InputEvent("input", {
            inputType: "insertReplacementText", data: "а", bubbles: true
        }));
    }""")
    assert field.input_value() == ""
    assert page.evaluate("pos === 0 && errors === 0")
    page.keyboard.insert_text("a")
    assert "Russian" in page.inner_text("#mobileCue")
    page.keyboard.insert_text("а")
    assert page.inner_text("#mobileCue").startswith("1 /")
    page.evaluate("""() => {
        input.dispatchEvent(new CompositionEvent('compositionstart'));
        input.value = 'о';
        input.dispatchEvent(new InputEvent('input', {isComposing:true, data:'о'}));
        input.dispatchEvent(new CompositionEvent('compositionend', {data:'о'}));
    }""")
    assert page.evaluate("pos === 2 && errors === 1")
    original = page.viewport_size
    page.set_viewport_size({"width": original["width"], "height": 180})
    page.wait_for_function("""() => {
        const r = document.querySelector('.card').getBoundingClientRect();
        return r.top >= 0 && r.bottom <= innerHeight;
    }""")
    assert page.evaluate("""() => {
        for (const ch of text.slice(pos, -1)) {
            type(ch);
            const r = chars[pos].getBoundingClientRect();
            const box = $("exercise").getBoundingClientRect();
            if (r.top < box.top - 1 || r.bottom > box.bottom + 1) return false;
        }
        return true;
    }""")
    page.set_viewport_size(original)
    page.tap("#restart")
    page.keyboard.insert_text("а")
    page.tap("#guide")
    page.wait_for_selector("#instructions")
    page.tap("#setup")
    assert page.locator("#simulate").count() == 0
    page.tap("#close")
    page.tap("#resume")
    assert page.evaluate("pos === 1")
    page.tap("#lessons")
    page.tap('[data-index="14"]')
    page.evaluate("() => { for (const ch of text) type(ch); }")
    page.tap("#next")
    assert page.inner_text("#title") == "Real text"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=which("chromium"))
    typing_sounds(browser.new_page(), False)
    typing_sounds(browser.new_page(is_mobile=True, has_touch=True), True)
    desktop(browser.new_page())
    review_schedule(browser.new_page())
    for width in (320, 390, 844):
        mobile(browser.new_page(is_mobile=True, has_touch=True,
                                viewport={"width": width, "height": 800}))
    browser.close()
    print("Russian curriculum, desktop, storage and mobile checks passed.")
