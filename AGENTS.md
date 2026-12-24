# Type Cyrillic contributor guide

Help English-speaking readers of Cyrillic build typing fluency. Keep the interface and coaching in English and exercises in the selected language. Teach standard PC finger positions and movement. Keep translation, vocabulary quizzes and transliteration out of the course.

## Run and test

The repository root is the static site. Keep paths relative for GitHub Pages under /cyrillic/. The empty .nojekyll file enables plain static hosting. No build, API or package install is required for the site. Keep the fonts bundled with their SIL licences.

- Run `node --check languages.js`, `node --check app.js` and `python3 -m http.server 8080 --bind 127.0.0.1` from the root.
- In another shell from the root, run `python3 tests/practice.py` and `python3 tests/languages.py` with Python 3.10+, Playwright and Chromium. The suite uses fresh browser contexts with desktop and emulated touch input.
- When changing input handling, also check a real phone keyboard if available. Try switching languages, growing composition prefixes, long-press ё and ъ, and rotating with the keyboard open. Each attempted character should score once.
- Check light and dark themes, a 320 px viewport and desktop. Try F J for а о, Escape to restart, native Russian input with simulation off, opposite Shift, the guide, repeat, missed-key review and reload.

## Code map

- index.html contains the trainer, transparent native input, shared dialog, #how-it-works guide and initial theme restoration. style.css handles wrapping, key colours, focus states and compact typing. Keep the lang attributes on the practice text and input aligned with the course. The bundled JetBrains Mono Cyrillic subset comes from @fontsource-variable/jetbrains-mono 5.3.1.
- languages.js stores the plain and Shift rows in physical key order for each xkeyboard-config layout. Verify new maps against XKB before adding them. Use ISO language codes for storage and separate XKB layout IDs. Add word lists, a passage and an independent physical key assertion in tests/languages.py for each new language. buildLessons combines index anchors, language-specific letter groups, common transitions and cumulative words. See TEACHING.md for the rationale and coverage figures. Include letters on the number row on mobile too.
- app.js contains the hand-written Russian curriculum and shared browser logic. Lesson array indices are persistent IDs. The first ten Russian drills introduce all 33 letters cumulatively. Keep Key review last. Migrate stored IDs when changing order. Use the filtered course for navigation and review so mobile never needs the desktop Numbers and Symbols lessons.
- configureLayout maps physical KeyboardEvent codes to plain and shifted Cyrillic characters, finger hints and targets. For Russian follow the PC layout including Ё on Backquote, № on Shift+3 and comma on Shift+Slash. The desktop diagram is a non-interactive guide. Highlight the opposite Shift for shifted targets. Simulation maps positions on hardware keyboards. Native input must distinguish Latin and Cyrillic lookalikes.
- Touch input uses the device keyboard. Preserve the simulation preference while ignoring it on mobile. Keep autocorrect, capitalisation, prediction and spellcheck off. Reject paste and replacement edits. Keep the scored text separate from the editable input and the cursor visible when visualViewport shrinks.
- type advances only on a correct attempt. A miss adds one to the expected key’s weight and a hit removes 0.25 down to zero. Review after completion uses that attempt’s misses and words. Progress uses cumulative weights. The first attempt starts timing. Dialogs, the guide and loss of focus pause it. WPM uses five correct characters per word. Best speed requires 95% accuracy.

## Browser storage

Store the selected language in cyrillic.language and keep cyrillic.<language>.v1 in sync with the theme script in index.html. Preserve cyrillic.ru.v1 for existing users. Display preferences and typing sounds carry across languages. Typing sounds default to off and are controlled only in Settings. Play one tone per scored attempt. Never merge scores or key weights. Store lesson, results (i, wpm, accuracy, date in milliseconds, version and up to five missed characters), misses, sound, simulate, hints, showKeyboard and theme (auto, light, dark). Version 2 results drive lesson checks and review after one and three runs. Preserve earlier scores as historical results. Reload restarts the selected exercise. Preserve the in-memory fallback when storage is blocked. Do not transmit practice data.
