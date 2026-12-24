const $ = (id) => document.getElementById(id);
const paths = {
  keyboard:
    "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  chart: "M5 20V11M12 20V4M19 20V8",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01",
  gear: "M10 2h4l.7 2.5 2 .9 2.5-.8 2.1 3.6-1.8 2v3.6l1.8 2-2.1 3.6-2.5-.8-2 .9L14 22h-4l-.7-2.5-2-.9-2.5.8-2.1-3.6 1.8-2v-3.6l-1.8-2 2.1-3.6 2.5.8 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
  down: "M6 9l6 6 6-6",
  speed: "M3 18a10 10 0 1 1 18 0zM12 14l5-6",
  target:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.01",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  hand: "M6 13V6a1.75 1.75 0 0 1 3.5 0v5-7a1.75 1.75 0 0 1 3.5 0v7-5a1.75 1.75 0 0 1 3.5 0v6-3a1.75 1.75 0 0 1 3.5 0v6a7 7 0 0 1-13 4l-5-7q-.5-3 2-2z",
  restart: "M3 11a9 9 0 1 1 2 7M3 5v6h6",
  bulb: "M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  close: "M6 6l12 12M6 18 18 6",
};
const icon = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
document
  .querySelectorAll("[data-i]")
  .forEach((i) => (i.innerHTML = icon(i.dataset.i)));

// Keep IDs stable for saved results. The first ten lessons build cumulatively.
const russianLessons = [
  [
    "Home row",
    "А О В Л Д",
    "ао оа ав ол да лад вал вол вода дала два овал лава овод олово вол вода два вала дала лад лава овал два вола вол лава лад вода овод олово",
  ],
  [
    "Index reach",
    "П Р",
    "ап ор па ро пар пора пара право опора повар провод двор правда ров пара дрова под пол плов повар лапа пропал двор",
  ],
  [
    "Outer keys",
    "Ф Ы Ж Э",
    "фа вы ож дэ вы жар рыж лыжа дрова фара фары эра жало фарфор плоды проводы выводы флора фары дары плов жар плоды дрова",
  ],
  [
    "Upper row",
    "К Е Н Г",
    "ка ак не он го где год нога окно гора река поле дело город дорога волна папка дерево экран океан погода легко двор город",
  ],
  [
    "Left reaches",
    "У Ц Й",
    "ук ку ау ца ай ой лук край рука цена урок курок круг друг овца угол окно новый целый первый",
  ],
  [
    "Right reaches",
    "Ш Щ З Х Ъ",
    "ша ща за ах ъ лук край школа щука зал ход ухо холод плащ поезд подъезд въезд выход урожай хорошо щедрый звук",
  ],
  [
    "Lower row",
    "М И Т Ь",
    "ам ми ти оль мир дом мать март идти тихо помидор метро думать подойти открыть идти дождь играть твой утро путь",
  ],
  [
    "Lower left",
    "Я Ч С",
    "ая ча си я час сейчас слово часть часто ящик чай часы семья счастье встреча солнце читать сегодня тысяча рассказ сначала ясный вечер",
  ],
  [
    "Lower right",
    "Б Ю",
    "об лю бо юг люблю буду бабушка библиотека яблоко рядом работа люди любой блюдо больше улыбка объявление объект берег пою знаю",
  ],
  [
    "Е and Ё",
    "Е Ё",
    "е ё ёлка всё все ещё её лёд мёд ёж ёжик полёт зелёный жёлтый берёза идёт идём живёт тёплый звёзды самолёт подъём объём съёмка",
  ],
  [
    "Lookalikes",
    "В Н Р С У Х",
    "ва на ра со ус ха вода весна небо ночь рука работа свет сахар улица утро хлеб холод север рост воздух характер хороший русский слух",
  ],
  [
    "Common pairs",
    "СТ НО ЕН ТО НА",
    "ст сто место часто просто но окно снова давно ен день лента время то кто потом только на наша страна начало она он они это здесь когда уже",
  ],
  [
    "Word endings",
    "ЫЙ ОЙ АЯ ИЕ ТЬ",
    "новый старый родной большой синяя новая тихая добрые летние читать писать смотреть говорить учиться встретиться вернуться улыбаться",
  ],
  [
    "Capitals",
    "Shift",
    "Анна Иван Ольга Юлия Пётр Борис Яна Москва Казань Сочи Россия Волга Байкал Урал Омск Самара Тула Ярославль",
  ],
  [
    "Punctuation",
    ". , ! ?",
    "Привет! Как дела? Всё хорошо, спасибо. Где ты? Я уже дома. Хочешь чаю? Да, с лимоном. Давай встретимся завтра, если будет время.",
  ],
  [
    "Numbers",
    "0–9",
    "1 день 2 часа 3 минуты 4 шага 5 книг 6 окон 7 дней 8 утра 9 вечера 10 лет 25 мая 36 домов 47 страниц 58 минут 69 метров 2026 год",
  ],
  [
    "Symbols",
    '№ : ; " - ( )',
    'Заказ №15: кофе, чай и сок. Поезд №38 (Москва - Казань). Начало в 18:30; вход в 18:00. Книга "Война и мир". Кто-то ждёт у входа.',
  ],
  [
    "Real text",
    "Sentences",
    "Утром мы вышли из дома и пошли к реке. На воде качалась маленькая лодка, а над лесом уже вставало солнце. Вдруг за спиной раздался шорох. Кто там? Из травы выглянул ёж, посмотрел на нас и побежал под ёлку.",
  ],
  ["Key review", "Your weak keys", ""],
];
const mobile =
  matchMedia("(pointer: coarse)").matches ||
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
let language = "ru",
  lessons,
  course,
  state;
let persistent = true;
const profiles = new Map();
const languagePicker = $("language");
for (const [id, data] of Object.entries(languages).sort((a, b) =>
  a[1].name.localeCompare(b[1].name),
)) {
  languagePicker.add(new Option(data.name, id));
}
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    persistent = false;
    return null;
  }
}
const profileKey = (id) => "cyrillic." + id + ".v1";
function save() {
  try {
    localStorage.setItem(profileKey(language), JSON.stringify(state));
    localStorage.setItem("cyrillic.language", JSON.stringify(language));
  } catch {
    persistent = false;
  }
}
function chooseLanguage(id) {
  if (state) save();
  const previous = state;
  language = id;
  languagePicker.value = id;
  lessons = id === "ru" ? russianLessons : buildLessons(languages[id]);
  course = lessons
    .map(([name, focus, sample], index) => ({ id: index, name, focus, sample }))
    .filter(({ name }) => !mobile || !["Numbers", "Symbols"].includes(name));
  state = profiles.get(id) || {
    lesson: 0,
    results: [],
    misses: {},
    simulate: true,
    hints: true,
    showKeyboard: true,
    theme: "auto",
    ...read(profileKey(id)),
  };
  // Carry display preferences across languages, keeping all practice data separate.
  if (previous) {
    for (const key of ["simulate", "hints", "showKeyboard", "theme"])
      state[key] = previous[key];
  }
  profiles.set(id, state);
  $("words").lang = input.lang = id;
  configureLayout();
  start();
}
const dialog = document.querySelector("dialog");
const codes = [
  "Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal",
  "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash",
  "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote",
  "KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash",
];
const input = $("typing");
const fingers = ["pinky", "ring", "middle", "index", "index"];
const physical = new Map();
const hints = new Map();
const targets = new Map();
function configureLayout() {
  physical.clear();
  hints.clear();
  targets.clear();
  const rows = languages[language].rows;
  function register(code, base, upper, n) {
    const hand = n < 5 ? "Left" : "Right";
    const finger = fingers[Math.max(0, Math.min(n, 9 - n))];
    physical.set(code, { base, upper, finger });
    targets.set(base, { code });
    const hint = hand + " " + finger + " finger";
    hints.set(base, hint);
    if (upper === base) return;
    targets.set(upper, { code, shift: n < 5 ? "ShiftRight" : "ShiftLeft" });
    hints.set(
      upper,
      (n < 5 ? "Right" : "Left") + " Shift + " + hint.toLowerCase(),
    );
  }
  rows.forEach(([base, upper], r) => {
    codes[r]
      .split(" ")
      .forEach((code, i) =>
        register(code, base[i], upper[i], r === 0 ? i - 1 : i),
      );
  });
  hints.set(" ", "Either thumb");
  targets.set(" ", { code: "Space" });
  buildKeyboard();
}

// The reference uses the same physical codes as simulation. It never emits input.
const keycaps = new Map();
function buildKeyboard() {
  const guide = $("keyboardGuide");
  guide.hidden = mobile || !state.showKeyboard;
  keycaps.clear();
  $("board").replaceChildren();
  const { name, rows: layoutRows } = languages[language];
  $("layoutName").textContent =
    name +
    " · " +
    (!mobile && state.simulate
      ? "QWERTY simulation"
      : layoutRows[1][0].slice(0, 6).toUpperCase());
  const qwerty = [
    "`1234567890-=",
    "qwertyuiop[]\\",
    "asdfghjkl;'",
    "zxcvbnm,./",
  ];

  const rows = codes.map((row, i) => {
    const keys = row.split(" ");
    keys.forEach((code, j) => {
      physical.get(code).label = qwerty[i][j].toUpperCase();
    });
    return keys;
  });

  if (guide.hidden) return;
  function row() {
    const el = document.createElement("div");
    el.className = "row";
    $("board").append(el);
    return el;
  }
  const pinkyKeys = new Set([
    "CapsLock",
    "Tab",
    "ShiftLeft",
    "ShiftRight",
    "Backspace",
    "Enter",
  ]);
  function cap(parent, code, width = 1, label = code) {
    const el = document.createElement("span");
    const key = physical.get(code);
    el.className = "key " + (key ? key.finger : "mod");
    if (pinkyKeys.has(code)) el.classList.add("pinky");
    if (code === "Space") el.classList.add("thumb");
    el.style.flex = width + " 1 0";
    el.textContent = key ? key.base.toUpperCase() : label;
    if (key && state.simulate && key.label !== key.base)
      el.dataset.qwerty = key.label;
    if (code === "KeyF" || code === "KeyJ") el.classList.add("bump");
    parent.append(el);
    keycaps.set(code, el);
  }
  const numbers = row();
  rows[0].forEach((code) => cap(numbers, code));
  cap(numbers, "Backspace", 2, "⌫");
  const top = row();
  cap(top, "Tab", 1.5);
  rows[1].forEach((code) => cap(top, code, code === "Backslash" ? 1.5 : 1));
  const home = row();
  cap(home, "CapsLock", 1.75, "Caps");
  rows[2].forEach((code) => cap(home, code));
  cap(home, "Enter", 2.25);
  const lower = row();
  cap(lower, "ShiftLeft", 2.25, "Shift");
  rows[3].forEach((code) => cap(lower, code));
  cap(lower, "ShiftRight", 2.75, "Shift");
  const bottom = row();
  for (const label of ["Ctrl", "Fn", "Alt", "Space", "Alt", "Menu", "Ctrl"]) {
    cap(bottom, label, label === "Space" ? 7.5 : 1.25);
  }
}
function highlightKey(ch) {
  if (!keycaps.size) return;
  for (const cap of $("board").querySelectorAll(".active")) {
    cap.classList.remove("active");
    if (cap.dataset.base) cap.textContent = cap.dataset.base;
  }
  const target = targets.get(ch);
  if (!target) return;
  const cap = keycaps.get(target.code);
  cap.classList.add("active");
  if (target.shift) {
    keycaps.get(target.shift).classList.add("active");
    cap.dataset.base = cap.textContent;
    cap.textContent = ch;
  }
}
function updateTip() {
  if (language !== "ru") {
    const { name, rows } = languages[language];
    const home = rows[2][1];
    $("tip").textContent = mobile
      ? "Switch to " + name + " on your keyboard."
      : state.lesson === 0
        ? "Rest your index fingers on " +
          home[3] +
          " and " +
          home[6] +
          " (F and J)."
        : "Return to " + home[3] + " and " + home[6] + " after each reach.";
    return;
  }
  const tips = {
    "Home row": "Rest your index fingers on А and О (F and J).",
    "Index reach": "Reach inward for П and Р, then return to А and О.",
    "Outer keys": "Reach past Ж with your right pinky for Э.",
    "Upper row": "Use your index fingers for К Е and Н Г.",
    "Right reaches": "Use your right pinky for З, Х and Ъ.",
    "Lower row": "Curl your index fingers down to М И and Т Ь.",
    "Е and Ё": "Find Ё above Tab and Е on the top letter row.",
    Lookalikes: "Follow the position, even when the letter looks familiar.",
    Capitals: "Hold Shift with the opposite pinky.",
    Punctuation: "Hold Shift on the full stop key to type a comma.",
  };
  const name = lessons[state.lesson][0];
  $("tip").textContent = mobile
    ? ["Е and Ё", "Right reaches"].includes(name)
      ? "Try holding е for ё or ь for ъ."
      : "Switch to Russian on your keyboard."
    : (tips[name] ??
      (state.simulate
        ? "Use the English keys to type Russian."
        : "Switch to Russian input on your computer."));
}
let text, chars, pos, errors, elapsed, last, finished, sessionMisses;
const pad = (n) => String(n).padStart(2, "0");
function weakKeys() {
  const available = new Set(course.map(({ sample }) => sample).join(" "));
  return Object.keys(state.misses)
    .filter((k) => state.misses[k] > 0 && available.has(k))
    .sort((a, b) => state.misses[b] - state.misses[a])
    .slice(0, 5);
}
function review(weak = weakKeys(), source) {
  if (!weak.length) return lessons[0][2];
  const pool = (source || course.map(({ sample }) => sample).join(" ")).split(
    " ",
  );
  return Array.from({ length: 25 }, (_, i) => {
    const ch = weak[i % weak.length];
    const choices = pool.filter((w) =>
      ch === " " ? w.length > 1 : w.includes(ch),
    );
    return choices[Math.floor(Math.random() * choices.length)] || ch;
  }).join(" ");
}
function start(index = state.lesson, exercise) {
  // A saved Numbers or Symbols session resumes at Real text on mobile.
  const lesson = course.find(({ id }) => id >= index) ?? course[0];
  state.lesson = lesson.id;
  save();
  $("title").textContent = lesson.name;
  $("label").textContent =
    "Lesson " + pad(course.indexOf(lesson) + 1) + " / " + course.length;
  $("focus").textContent = lesson.focus;
  updateTip();
  text = exercise || lesson.sample || review();
  pos = errors = elapsed = last = 0;
  finished = false;
  sessionMisses = {};
  input.value = "";
  chars = [...text].map((ch) => {
    const span = document.createElement("span");
    span.textContent = ch;
    return span;
  });
  $("words").replaceChildren(...chars);
  $("exercise").scrollTop = 0;
  refresh();
  stats();
}
function refresh(wrong = false) {
  $("meter").style.width = (pos / text.length) * 100 + "%";
  highlightKey(text[pos]);
  if (pos === text.length) return;
  chars[pos].className = wrong ? "current error" : "current";
  const ch = text[pos];
  const box = $("exercise");
  const y =
    chars[pos].getBoundingClientRect().top - box.getBoundingClientRect().top;
  const line = parseFloat(getComputedStyle(box).lineHeight);
  if (y < 0 || y + chars[pos].offsetHeight > box.clientHeight + 1) {
    box.scrollTop += Math.round(y - line * 1.15);
  }
  const target = ch === " " ? "Space" : ch;
  $("mobileCue").textContent = wrong
    ? "Try " + target + " again"
    : pos + " / " + text.length + " characters";
  if (
    wrong &&
    chars[pos].hasAttribute("data-latin") &&
    (mobile || !state.simulate)
  ) {
    $("mobileCue").textContent =
      "Switch to " + languages[language].name + " · " + target;
    $("cue").textContent =
      "Switch to " +
      languages[language].name +
      " input or enable simulation in Settings.";
    return;
  }
  const hint = state.hints
    ? hints.get(ch) || "Use your device keyboard"
    : "Keep a steady rhythm";
  const qwerty =
    !mobile && state.simulate && physical.get(targets.get(ch)?.code)?.label;
  $("cue").textContent =
    (wrong ? "Try " + target + " again · " : "") +
    hint +
    (qwerty && state.hints ? " · QWERTY " + qwerty : "");
}
function stats() {
  const sec = Math.floor(elapsed / 1000);
  $("time").textContent = Math.floor(sec / 60) + ":" + pad(sec % 60);
  $("wpm").textContent =
    elapsed >= 1000 ? Math.round((pos * 12000) / elapsed) : 0;
  $("accuracy").textContent =
    (pos + errors ? Math.round((100 * pos) / (pos + errors)) : 100) + "%";
}
function tick() {
  if (!last) return;
  const now = performance.now();
  elapsed += now - last;
  last = now;
  stats();
}
setInterval(tick, 250);
function pause() {
  tick();
  last = 0;
}
window.addEventListener("blur", pause);
document.addEventListener("visibilitychange", pause);
// iOS can shrink only the visual viewport when the native keyboard opens.
const viewport = window.visualViewport;
const card = document.querySelector(".card");
function fitPractice() {
  const height = viewport?.height ?? innerHeight;
  const focused = document.activeElement === input;
  // Leave room to scroll when the keyboard overlays the layout viewport.
  $("trainer").style.paddingBottom =
    focused && height < innerHeight ? innerHeight - height + "px" : "";
  document.body.classList.toggle("compactTyping", focused && height < 420);
  if ($("trainer").hidden || finished) return;
  refresh(chars[pos].classList.contains("error"));
  if (!focused || (viewport && viewport.scale > 1)) return;
  const top = viewport?.offsetTop ?? 0;
  const rect = card.getBoundingClientRect();
  const bottom = top + height - 12;
  if (rect.bottom > bottom || rect.top < top) {
    window.scrollBy(
      0,
      rect.top - top - Math.max(0, (height - rect.height) / 2),
    );
  }
}
function scheduleFit() {
  requestAnimationFrame(fitPractice);
}
window.addEventListener("resize", scheduleFit);
viewport?.addEventListener("resize", scheduleFit);
input.addEventListener("focus", scheduleFit);
input.addEventListener("blur", scheduleFit);
function type(ch) {
  if (dialog.open || finished) return;
  tick();
  last = performance.now();
  if (language === "os") ch = ch.replace("æ", "ӕ").replace("Æ", "Ӕ");
  if (ch === "’" || ch === "ʼ") ch = "'";
  const expected = text[pos],
    ok = expected === ch;
  if (ok) {
    chars[pos++].className = "done";
    if (state.misses[ch])
      state.misses[ch] = Math.max(0, state.misses[ch] - 0.25);
  } else {
    errors++;
    sessionMisses[expected] = (sessionMisses[expected] || 0) + 1;
    state.misses[expected] = (state.misses[expected] || 0) + 1;
  }
  stats();
  chars[pos]?.toggleAttribute(
    "data-latin",
    !ok && /[a-z]/i.test(ch) && /\p{Script=Cyrillic}/u.test(expected),
  );
  refresh(!ok);
  if (pos === text.length) complete();
}
document.addEventListener("keydown", (e) => {
  if (
    e.target === languagePicker ||
    $("trainer").hidden ||
    dialog.open ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.isComposing
  )
    return;
  if (e.key === "Escape") {
    restart();
    return;
  }
  if (e.key.length !== 1) return;
  // Soft keyboards may send a placeholder keydown before the actual input.
  if (e.target === input && (!e.code || e.keyCode === 229)) return;
  if (
    e.key === " " &&
    e.target.matches("button:focus-visible,a:focus-visible") &&
    !last
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  const key = !mobile && state.simulate && physical.get(e.code);
  type(key ? (e.shiftKey ? key.upper : key.base) : e.key);
});

// Never let the device edit the scored text. Only accept individual keystrokes.
function acceptCharacter(value) {
  if (value.length === 1) type(value);
}
// Some Android keyboards compose a whole word, reporting each growing prefix.
let composition = "";
function updateComposition(value) {
  const previous = composition;
  composition = value;
  if (value.startsWith(previous)) acceptCharacter(value.slice(previous.length));
}
input.addEventListener("compositionstart", () => {
  composition = "";
});
input.addEventListener("beforeinput", (e) => {
  if (e.cancelable && e.inputType !== "insertText" && !e.isComposing)
    e.preventDefault();
});
input.addEventListener("input", (e) => {
  if (e.isComposing) {
    updateComposition(input.value);
    return;
  }
  const value = input.value;
  input.value = "";
  if (e.inputType === "insertText") acceptCharacter(e.data ?? value);
});
input.addEventListener("compositionend", (e) => {
  input.value = "";
  updateComposition(e.data || "");
  composition = "";
});
input.addEventListener("blur", pause);
$("begin").onclick = () => input.focus();
function show(title, html) {
  pause();
  $("heading").textContent = title;
  $("content").innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function select(index, exercise) {
  dialog.close();
  returnToPractice();
  start(index, exercise);
  input.focus({ preventScroll: true });
}
function restart() {
  start(state.lesson, text);
  input.focus({ preventScroll: true });
}
$("restart").onclick = restart;
$("practice").onclick = () => {
  returnToPractice();
  if (finished) restart();
  input.focus();
};
$("close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target !== dialog) return;
  const b = dialog.getBoundingClientRect();
  if (
    e.clientX < b.left ||
    e.clientX > b.right ||
    e.clientY < b.top ||
    e.clientY > b.bottom
  )
    dialog.close();
});
dialog.onclose = () => {
  if (finished && !dialog.open) restart();
};
function complete() {
  pause();
  finished = true;
  const i = state.lesson;
  const result = {
    i,
    wpm: Number($("wpm").textContent),
    accuracy: parseInt($("accuracy").textContent),
    date: Date.now(),
  };
  state.results.push(result);
  save();
  const next = course.find(({ id }) => id > i) ?? course[0];
  const missed = Object.keys(sessionMisses)
    .sort((a, b) => sessionMisses[b] - sessionMisses[a])
    .slice(0, 5);
  show(
    "Lesson complete",
    `<h3>${lessons[i][0]}</h3>
    <p>${result.wpm} WPM · ${result.accuracy}% accuracy · ${$("time").textContent}</p>
    <p>${result.accuracy >= 95 ? "Great accuracy. Try keeping that rhythm in the next lesson." : "Slow down and aim for 95% accuracy before moving on."}</p>
    <p id="missed"></p><button class="primary" id="next">Next · ${next.name}</button>
    <button class="secondary" id="again">Repeat</button>${missed.length ? '<button class="secondary" id="review">Review keys</button>' : ""}`,
  );
  $("missed").textContent = missed.length
    ? "Practice these keys again — " +
      missed.map((c) => (c === " " ? "Space" : c)).join("  ")
    : "Perfect run!";
  $("next").onclick = () => select(next.id);
  $("again").onclick = () => dialog.close();
  if (missed.length)
    $("review").onclick = () =>
      select(lessons.length - 1, review(missed, text));
}
$("lessons").onclick = $("choose").onclick = () => {
  show(
    "Lessons",
    "<p>Start on the home row. Aim for 95% accuracy twice in a row before adding speed.</p>" +
      course
        .map(
          ({ name, focus, id }, i) =>
            `<button class="item" data-index="${id}"><span>${pad(i + 1)} &nbsp; ${name} ${state.results.some((r) => r.i === id && r.accuracy >= 95) ? "✓" : ""}</span><small>${focus}</small></button>`,
        )
        .join(""),
  );
  dialog
    .querySelectorAll(".item")
    .forEach((b) => (b.onclick = () => select(+b.dataset.index)));
};
$("progress").onclick = () => {
  const results = state.results;
  const best = results.reduce(
    (best, r) => (r.accuracy >= 95 ? Math.max(best, r.wpm) : best),
    0,
  );
  show(
    "Progress",
    `<p>${persistent ? "Your lesson, results and settings are saved in this browser. Clearing site data erases them." : "Storage unavailable. Results last for this visit only."}</p>
    <h3>${results.length} run${results.length === 1 ? "" : "s"} · ${best} best WPM</h3><p>Best speed counts runs with at least 95% accuracy.</p>
    <p id="weak"></p><button class="primary" id="train">${weakKeys().length ? "Review weak keys" : "Continue practice"}</button>
    <h3>Recent runs</h3>${
      results
        .slice(-10)
        .reverse()
        .map(
          (r) =>
            `<div class="item"><span>${lessons[r.i][0]}<br><small>${new Date(r.date).toLocaleDateString()}</small></span>${r.wpm} WPM · ${r.accuracy}%</div>`,
        )
        .join("") || "<p>Finish a lesson to see your results here.</p>"
    }`,
  );
  $("weak").textContent = weakKeys().length
    ? "Focus keys — " +
      weakKeys()
        .map((c) => (c === " " ? "Space" : c))
        .join("  ")
    : "";
  $("train").onclick = () => {
    if (weakKeys().length) return select(lessons.length - 1);
    dialog.close();
    $("practice").click();
  };
};
$("settings").onclick = () => {
  show(
    "Settings",
    `<h3>${languages[language].name} keyboard</h3>
  <p>Choose a language at the top of the page. Each language has its own lessons and progress. ${mobile ? "Switch your device keyboard with the globe key or space bar." : "The diagram follows the standard PC layout. Use simulation if your device differs."}</p>
  <label>Theme
    <select id="theme">
      <option value="auto">Automatic (device)</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  </label>
  ${
    mobile
      ? ""
      : `<label>Simulate ${languages[language].name} on QWERTY<input type="checkbox" id="simulate"></label>
  <p>Press F for ${physical.get("KeyF").upper} and J for ${physical.get("KeyJ").upper}. Small labels show the English keys. Turn this off when using native input.</p>
  <label>Show keyboard guide<input type="checkbox" id="showKeyboard"></label>`
  }
  <label class="desktopHint">Show finger hints<input type="checkbox" id="hints"></label>
  `,
  );
  $("theme").value = state.theme;
  $("theme").onchange = () => {
    state.theme = $("theme").value;
    document.documentElement.style.colorScheme =
      state.theme === "auto" ? "" : state.theme;
    save();
  };
  for (const [id, field] of [
    ["simulate", "simulate"],
    ["showKeyboard", "showKeyboard"],
    ["hints", "hints"],
  ]) {
    if (!$(id)) continue;
    $(id).checked = state[field];
    $(id).onchange = () => {
      state[field] = $(id).checked;
      if (id === "simulate" || id === "showKeyboard") {
        buildKeyboard();
        updateTip();
      }
      save();
      refresh();
    };
  }
};
$("layout").onclick = $("settings").onclick;
$("setup").onclick = $("settings").onclick;
$("resume").onclick = $("practice").onclick;

function renderPage() {
  const reading = location.hash === "#how-it-works";
  if (dialog.open) dialog.close();
  pause();
  $("trainer").hidden = reading;
  $("instructions").hidden = !reading;
  $("guide").removeAttribute("aria-current");
  $("practice").removeAttribute("aria-current");
  $(reading ? "guide" : "practice").setAttribute("aria-current", "page");
  document.title = reading
    ? "How it works — Type Cyrillic"
    : "Type Cyrillic — Touch typing practice";
  if (reading) $("guideTitle").focus({ preventScroll: true });
  else refresh(chars[pos]?.classList.contains("error"));
  window.scrollTo(0, 0);
}
function returnToPractice() {
  if (!$("trainer").hidden) return;
  history.pushState(null, "", location.pathname + location.search);
  renderPage();
}
window.addEventListener("hashchange", renderPage);
const savedLanguage = read("cyrillic.language");
chooseLanguage(Object.hasOwn(languages, savedLanguage) ? savedLanguage : "ru");
languagePicker.onchange = () => {
  chooseLanguage(languagePicker.value);
  languagePicker.blur();
  returnToPractice();
};
renderPage();
