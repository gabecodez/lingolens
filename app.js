import { languages, scenes } from "./lessons.js";

const byId = (id) => document.getElementById(id);
const languagePicker = byId("language");
const sentence = byId("sentence");
const modes = byId("modes");
const options = byId("options");
const definition = byId("definition");
const translation = byId("translation");
const translationToggle = byId("translation-toggle");
const sceneList = byId("scene-list");
const params = new URLSearchParams(location.search);
let language = Object.hasOwn(languages, params.get("lang")) ? params.get("lang") : "zh-Hans";
let sceneIndex = Math.max(0, scenes.findIndex((scene) => scene.id === params.get("scene")));
let mode = "words";
let pinnedEntry;
let shownEntry;
let lastPointerType;

const button = (label, className) => {
  const element = document.createElement("button");
  element.type = "button";
  element.className = className;
  element.textContent = label;
  return element;
};

function showEntry(entry) {
  if (entry === shownEntry) return;
  shownEntry = entry;
  const [text, meaning, reading, note] = entry.data;
  byId("entry").textContent = text;
  byId("entry").lang = language;
  byId("entry-reading").textContent = reading ?? "";
  byId("entry-reading").hidden = !reading;
  byId("entry-kind").textContent = entry.kind;
  byId("meaning").textContent = meaning;
  byId("note").textContent = note ?? "";
  byId("note").hidden = !note;
  for (const element of definitionButtons) {
    const active = element.entry === entry;
    element.classList.toggle("is-active", active);
    element.setAttribute("aria-pressed", String(element.entry === pinnedEntry));
  }
}

const definitionButtons = [];

function entryButton(entry, className) {
  const element = button(entry.data[0], className);
  element.entry = entry;
  element.lang = language;
  element.setAttribute("aria-controls", "definition");
  element.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && matchMedia("(any-hover: hover)").matches) showEntry(entry);
  });
  element.addEventListener("pointerleave", () => {
    if (!element.matches(":focus-visible")) showEntry(pinnedEntry);
  });
  element.addEventListener("focus", () => {
    if (element.matches(":focus-visible")) showEntry(entry);
  });
  element.addEventListener("blur", () => showEntry(pinnedEntry));
  element.addEventListener("pointerdown", (event) => {
    lastPointerType = event.pointerType;
  });
  element.addEventListener("click", (event) => {
    pinnedEntry = entry;
    showEntry(entry);
    for (const item of definitionButtons) {
      item.setAttribute("aria-pressed", String(item.entry === pinnedEntry));
    }
    if (event.detail > 0 && lastPointerType === "touch") {
      const bounds = definition.getBoundingClientRect();
      if (bounds.bottom > window.innerHeight || bounds.top < 0) {
        definition.scrollIntoView({ block: "nearest" });
      }
    }
  });
  definitionButtons.push(element);
  return element;
}

function setTranslation(visible) {
  translation.hidden = !visible;
  translationToggle.setAttribute("aria-expanded", String(visible));
  translationToggle.textContent = visible ? "Hide translation" : "Show translation";
}

function renderLookup() {
  const lesson = scenes[sceneIndex].lessons[language];
  const { script, spaced } = languages[language];
  const wordEntries = lesson.words.map((data) => ({ data, kind: "Word" }));
  const characters = new Map((lesson.characters ?? []).map((data) => [data[0], { data, kind: script }]));
  const phrases = lesson.phrases.map(([start, end, meaning, note]) => {
    const group = lesson.words.slice(start, end);
    const text = group.map((word) => word[0]).join(spaced ? " " : "");
    const reading = group.map((word) => word[2]).join(" ").trim();
    return { data: [text, meaning, reading, note], kind: "Phrase" };
  });

  sentence.replaceChildren();
  sentence.lang = language;
  sentence.classList.toggle("unspaced", !spaced);
  options.replaceChildren();
  options.lang = language;
  options.hidden = mode !== "phrases";
  definitionButtons.length = 0;
  shownEntry = undefined;

  for (const entry of wordEntries) {
    if (mode !== "characters") {
      sentence.append(entryButton(entry, "token"));
      continue;
    }
    const word = document.createElement("span");
    word.className = "character-group";
    for (const character of entry.data[0]) {
      const match = characters.get(character);
      word.append(match ? entryButton(match, "token character") : character);
    }
    sentence.append(word);
  }
  const period = document.createElement("span");
  period.className = "period";
  period.textContent = spaced ? "." : "。";
  sentence.lastElementChild.after(period);

  if (mode === "phrases") {
    options.append(...phrases.map((entry) => entryButton(entry, "phrase-option")));
  }
  const defaultWord = wordEntries[lesson.focus ?? 0];
  pinnedEntry = mode === "phrases" ? phrases[0] : defaultWord;
  if (mode === "characters") {
    pinnedEntry = characters.get([...defaultWord.data[0]][0]) ?? characters.values().next().value;
  }
  showEntry(pinnedEntry);
}

function renderModes() {
  const { script } = languages[language];
  const labels = { words: "Words", ...(script && { characters: script }), phrases: "Phrases" };
  modes.replaceChildren(...Object.entries(labels).map(([value, label]) => {
    const element = button(label, "mode");
    element.dataset.mode = value;
    element.setAttribute("aria-pressed", String(value === mode));
    return element;
  }));
}

function renderScene() {
  const scene = scenes[sceneIndex];
  const lesson = scene.lessons[language];
  const picture = byId("picture");
  picture.src = `assets/${scene.id}.webp`;
  picture.alt = scene.alt;
  picture.dataset.scene = scene.id;
  byId("scene-name").textContent = scene.title;
  byId("scene-count").textContent = `${sceneIndex + 1} / ${scenes.length}`;
  const sentenceReading = byId("sentence-reading");
  sentenceReading.textContent = lesson.words.map((word) => word[2]).join(" ").trim();
  sentenceReading.hidden = languages[language].spaced;
  translation.textContent = scene.translation;
  setTranslation(false);
  renderModes();
  renderLookup();

  [...sceneList.children].forEach((element, index) => {
    element.setAttribute("aria-pressed", String(index === sceneIndex));
  });
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  url.searchParams.set("scene", scene.id);
  history.replaceState(null, "", url);
}

function selectScene(index, fromLibrary = false) {
  if (index === sceneIndex) return;
  sceneIndex = index;
  renderScene();
  if (fromLibrary) {
    const heading = byId("scene-name");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.closest(".reader").scrollIntoView({ block: "nearest" });
  }
}

for (const [code, { name }] of Object.entries(languages)) {
  languagePicker.add(new Option(name, code));
}
languagePicker.value = language;
languagePicker.addEventListener("change", () => {
  language = languagePicker.value;
  if (mode === "characters" && !languages[language].script) mode = "words";
  renderScene();
});

scenes.forEach((scene, index) => {
  const element = button(scene.title, "scene-button");
  const thumbnail = document.createElement("img");
  thumbnail.src = `assets/${scene.id}-thumb.webp`;
  thumbnail.alt = "";
  thumbnail.width = 64;
  thumbnail.height = 50;
  element.prepend(thumbnail);
  element.addEventListener("click", () => selectScene(index, true));
  sceneList.append(element);
});

translationToggle.addEventListener("click", () => setTranslation(translation.hidden));
modes.addEventListener("click", (event) => {
  const nextMode = event.target.dataset.mode;
  if (!nextMode || nextMode === mode) return;
  mode = nextMode;
  for (const element of modes.children) {
    element.setAttribute("aria-pressed", String(element.dataset.mode === mode));
  }
  renderLookup();
});

byId("previous").addEventListener("click", () => selectScene((sceneIndex - 1 + scenes.length) % scenes.length, true));
byId("next").addEventListener("click", () => selectScene((sceneIndex + 1) % scenes.length, true));
renderScene();
