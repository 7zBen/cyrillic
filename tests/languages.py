"""Check language switching and all exercises on desktop and touch."""
from shutil import which
from playwright.sync_api import sync_playwright

# Representative physical positions independent of the app's layout data.
KEYS = {
    "ru": ("Backquote", "ё"), "uk": ("Backslash", "ґ"),
    "be": ("KeyO", "ў"), "sr": ("BracketRight", "ђ"),
    "mk": ("KeyY", "ѕ"), "bg": ("KeyF", "о"),
    "kk": ("Digit0", "қ"), "ky": ("Equal", "ң"),
    "mn": ("KeyF", "ө"), "tg": ("KeyS", "ҷ"),
    "uz": ("KeyS", "қ"), "ba": ("Digit5", "ҫ"),
    "os": ("Quote", "ӕ"),
}


def check(page, touch):
    page.goto("http://127.0.0.1:8080/")
    assert set(page.evaluate("Object.keys(languages)")) == set(KEYS)
    count = 0
    for language, (code, letter) in KEYS.items():
        page.select_option("#language", language)
        assert page.get_attribute("#typing", "lang") == language
        assert page.evaluate("code => physical.get(code).base", code) == letter, language
        assert page.evaluate("state.results.length === 0 && state.lesson === 0")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.evaluate("course.every(l => [...l.sample].every(ch => targets.has(ch)))")
        if touch:
            assert page.locator("#keyboardGuide").is_hidden()
            page.tap("#typing")
            page.keyboard.insert_text(page.text_content("#words")[0])
        else:
            page.keyboard.press("f")
        assert page.evaluate("pos === 1 && errors === 0")
        for lesson in page.evaluate("course.map(l=>l.id)"):
            result = page.evaluate("""id => {
              select(id);
              for (const ch of text) {
                if (mobile) {
                  input.dispatchEvent(new InputEvent("input", {
                    inputType:"insertText", data:ch, bubbles:true
                  }));
                } else {
                  const {code,shift} = targets.get(ch);
                  input.dispatchEvent(new KeyboardEvent("keydown", {
                    key:physical.get(code)?.label ?? " ", code,
                    shiftKey:!!shift, bubbles:true
                  }));
                }
              }
              return [finished, errors, state.lesson];
            }""", lesson)
            assert result == [True, 0, lesson], (language, lesson, result)
            count += 1
        page.click("#next")
    page.reload()
    assert page.input_value("#language") == "os"
    page.select_option("#language", "uk")
    assert page.evaluate("state.results.length === course.length")
    page.select_option("#language", "ru")
    assert page.evaluate("state.results.length === course.length")
    print(count, "touch" if touch else "desktop", "exercises passed")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which("chromium"))
    check(browser.new_page(), False)
    check(browser.new_page(is_mobile=True, has_touch=True,
                           viewport={"width": 320, "height": 700}), True)
    browser.close()
