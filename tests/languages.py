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
    "uz": ("KeyS", "қ"),
}



def check_fingers(page):
    # Independent standard US physical zones, including the staggered digit row.
    zones = {
        "Left pinky": "Backquote Digit1 KeyQ KeyA KeyZ",
        "Left ring": "Digit2 KeyW KeyS KeyX",
        "Left middle": "Digit3 KeyE KeyD KeyC",
        "Left index": "Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB",
        "Right index": "Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM",
        "Right middle": "Digit8 KeyI KeyK Comma",
        "Right ring": "Digit9 KeyO KeyL Period",
        "Right pinky": "Digit0 Minus Equal KeyP BracketLeft BracketRight Backslash Semicolon Quote Slash",
    }
    keys = page.evaluate("Object.fromEntries(physical)")
    hints = page.evaluate("Object.fromEntries(hints)")
    targets = page.evaluate("Object.fromEntries(targets)")
    assert hints[" "] == "Either thumb"
    assert targets[" "] == {"code": "Space"}
    assert set(keys) == set(" ".join(zones.values()).split())
    for zone, codes in zones.items():
        shift = "Right" if zone.startswith("Left") else "Left"
        for code in codes.split():
            key = keys[code]
            assert key["finger"] == zone.split()[1], code
            for layer in ("base", "upper"):
                ch = key[layer]
                # Serbian Ж has two valid positions. The diagram chooses Z.
                if targets[ch]["code"] != code:
                    assert code == "Backslash" and ch in "жЖ" and targets[ch]["code"] == "KeyZ"
                    continue
                shifted = layer == "upper" and key["base"] != ch
                assert targets[ch].get("shift") == ("Shift" + shift if shifted else None)
                expected = (shift + " Shift + " + zone.lower() if shifted else zone) + " finger"
                assert hints[ch] == expected, (code, ch, hints[ch])


def check_drills(page, language):
    groups = page.evaluate("language === 'ru' ? 10 : languages[language].groups.split(' ').length")
    known = {" "}
    for name, focus, sample in page.evaluate("n => lessons.slice(0,n)", groups):
        known.update(focus.lower())
        assert set(sample) <= known, (language, name, set(sample) - known)
        assert set(focus.lower()) <= set(sample), (language, name)
    expected = set(page.evaluate("languages[language].rows.map(row => row[0]).join('')"))
    expected = {ch for ch in expected if ch.isalpha()}
    if language == "bg":
        expected.remove("э")  # Available on BDS but outside the Bulgarian alphabet.
    assert known == expected | {" "}, (language, expected - known)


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
        check_drills(page, language)
        check_fingers(page)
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
    assert page.input_value("#language") == "uz"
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
