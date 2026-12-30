/*
Bible Plus (Bible+) by JovoL Studio. Copyright (c) 2026 JovoL Studio (its contributions).
AGPL-3.0-only with Section 7(b) attribution term; see NOTICE.md and LICENSE.
Original source: https://github.com/jovol-studio/bible-plus
*/
'use strict';
const $ = id => document.getElementById(id);
const cache = new Map();
const bibleVersions = [['cuv', '和合本'], ['rcuv', '和修本'], ['cnv', '新譯本']];
let preferredBibleVersion = 'cuv';
function syncVersionOptions(book) {
  if (bibleVersions.some(([id]) => id === $('version').value)) preferredBibleVersion = $('version').value;
  const isBible = book.index !== undefined;
  const englishOnly = isBible && $('language').value === 'en';
  $('version').replaceChildren(...(englishOnly ? [['web', 'WEB']] : isBible ? bibleVersions : [['web', book.available === false ? '尚未備妥' : '網路本']]).map(([id, label]) => option(id, label)));
  $('version').value = isBible && !englishOnly ? preferredBibleVersion : 'web';
  $('version').disabled = !isBible || englishOnly;
}
window.bible = {};
let chapters = [], english = null, chinese = null, current = 0, selected = 0, request = 0, ready = false;
const activeBook = () => books.find(book => book.id === $('book').value);
const option = (value, text) => { const el = document.createElement('option'); el.value = value; el.textContent = text; return el; };
const categoryEnglish = {
  '舊約正典：摩西五經': 'Old Testament: Pentateuch',
  '舊約正典：歷史書': 'Old Testament: Historical Books',
  '舊約正典：詩歌智慧書': 'Old Testament: Poetry and Wisdom',
  '舊約正典：大先知書': 'Old Testament: Major Prophets',
  '舊約正典：小先知書': 'Old Testament: Minor Prophets',
  '新約正典：福音書': 'New Testament: Gospels',
  '新約正典：歷史書': 'New Testament: History',
  '新約正典：保羅書信': 'New Testament: Pauline Epistles',
  '新約正典：希伯來書': 'New Testament: Hebrews',
  '新約正典：普通書信': 'New Testament: General Epistles',
  '新約正典：啟示文學': 'New Testament: Apocalypse',
  '天主教增收書卷': 'Additional Catholic Books',
  '東正教增收書卷': 'Additional Orthodox Books',
  '埃塞俄比亞正教會增收書卷': 'Additional Ethiopian Orthodox Books',
  '舊約次經／偽經': 'Old Testament Apocrypha / Pseudepigrapha',
  '新約次經／偽經': 'New Testament Apocrypha / Pseudepigrapha',
  '使徒教父文獻': 'Apostolic Fathers',
  '典外書卷': 'Extra-canonical Books',
  '歷史參考書': 'Historical References'
};
// Category definitions also specify the menu order. Gather books before rendering
// so reference editions inserted elsewhere cannot create duplicate groups.
for (const [category, englishLabel] of Object.entries(categoryEnglish)) {
  const members = books.filter(book => book.category === category);
  if (!members.length) continue;
  const group = document.createElement('optgroup');
  group.label = `${category} · ${englishLabel}`;
  for (const book of members) {
    group.append(option(book.id, `${book.name} · ${book.english}`));
  }
  $('book').append(group);
}
async function fetchData(key, optional = false) {
  if (!cache.has(key)) {
    const response = await fetch(`static/data/${key}.json`);
    if (response.status === 404 && optional) return null;
    if (!response.ok) throw new Error(`${key}: HTTP ${response.status}`);
    cache.set(key, await response.json());
  }
  return cache.get(key);
}
function fetchBible(version) {
  const key = `bible-${version}`;
  if (!cache.has(key)) cache.set(key, new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `static/data/${version}.json`;
    script.onload = () => { script.remove(); resolve(window.bible[version]); };
    script.onerror = () => { script.remove(); cache.delete(key); reject(new Error(`無法載入 ${version}`)); };
    document.head.append(script);
  }));
  return cache.get(key);
}
function setBusy(busy) {
  ready = !busy;
  for (const id of ['chapter', 'verse', 'go', 'previous', 'next']) $(id).disabled = busy;
}
function mergeBibleChapters(zh, en) {
  const ids = [...new Set([...zh.chapters, ...(en?.chapters || [])].map(c => c.id))].sort((a, b) => Number(a) - Number(b));
  return ids.map(id => {
    const z = zh.chapters.find(c => c.id === id), e = en?.chapters.find(c => c.id === id);
    const numbers = [...new Set([...(z?.verses || []), ...(e?.verses || [])].map(v => v.number))].sort((a, b) => Number(a) - Number(b));
    return {id, label: z?.label || e.label, section: '', verses: numbers.map(number => ({number}))};
  });
}
async function loadBook(chapterId, verseNumber) {
  const ticket = ++request, book = activeBook();
  syncVersionOptions(book);
  const version = preferredBibleVersion;
  setBusy(true); chapters = []; english = chinese = null;
  $('passages').replaceChildren(); $('heading').textContent = book.name;
  $('section').textContent = ''; $('position').textContent = '';
  $('status').textContent = '載入中…'; $('source-details').replaceChildren();
  if (book.available === false) {
    current = selected = 0;
    for (const id of ['chapter', 'verse']) {
      $(id).value = '';
      $(id).setCustomValidity('');
      $(`${id}-options`).replaceChildren();
    }
    $('section').textContent = book.english;
    $('status').textContent = '內容尚未備妥。 Content not ready yet.';
    document.title = `${book.name} · Bible+`;
    renderSources(); persist();
    window.scrollTo({top: 0, behavior: 'instant'});
    return;
  }
  for (const id of ['chapter', 'verse']) {
    $(id).type = id === 'chapter' || book.index !== undefined ? 'number' : 'text';
    $(id).min = '1'; $(id).step = '1';
  }
  try {
    if (book.index !== undefined) {
      const results = await Promise.allSettled([fetchBible(version), fetchData(`web/${book.id}.en`), fetchData('chapter-labels.zh-Hant', true)]);
      if (ticket !== request) return;
      if (results[0].status === 'rejected') throw results[0].reason;
      const data = results[0].value;
      english = results[1].status === 'fulfilled' ? results[1].value : null;
      const labels = results[2].status === 'fulfilled' ? results[2].value?.books?.[book.id] : null;
      chinese = { chapters: data[book.index].map((verses, i) => ({id: String(i + 1), label: `第${i + 1}章`, section: '', shortSection: labels?.[String(i + 1)] || '', verses: verses.map((text, j) => ({number: String(j + 1), text}))})) };
      chapters = mergeBibleChapters(chinese, english);
    } else {
      const results = await Promise.allSettled([fetchData(`${book.id}.en`), fetchData(`${book.id}.zh-Hant`, true)]);
      if (ticket !== request) return;
      if (results[0].status === 'rejected') throw results[0].reason;
      english = results[0].value;
      // A missing optional translation must not block the available source text.
      // Hosts may return HTML or network errors instead of a plain 404.
      chinese = results[1].status === 'fulfilled' ? results[1].value : null;
      chapters = english.chapters;
    }
    current = Math.max(0, chapters.findIndex(c => c.id === chapterId));
    selected = Math.max(0, chapters[current].verses.findIndex(v => v.number === verseNumber));
    const usesReaderPositions = book.index === undefined && chapters.some(c => chapterValue(c) !== chapterLabel(c));
    $('chapter-options').replaceChildren(...chapters.map(c => {
      const translated = chinese?.chapters.find(z => z.id === c.id);
      const section = (translated?.shortSection || translated?.section || c.shortSection || c.section || '').trim().replace(/。+$/, '');
      const label = `第 ${chapterValue(c)} 章`;
      const sourceLabel = (translated?.label || c.label.replace(/^Chapter\s+(.+)$/i, '第$1章')).replace(/^第\s*(.*?)\s*章$/, '第$1章');
      const description = usesReaderPositions && !book.chapterTitlesStandalone ? `${section}${sourceLabel}` : section;
      const choice = option(chapterValue(c), [label, description].filter(Boolean).join(' '));
      choice.dataset.chapterLabel = label;
      choice.dataset.section = description;
      return choice;
    }));
    setBusy(false); render();
    window.scrollTo({top: 0, behavior: 'instant'});
  } catch (error) {
    if (ticket !== request) return;
    setBusy(true);
    $('status').textContent = '無法載入書卷。請重新整理或重新選取書卷後再試，並透過本機伺服器或網站開啟此頁。';
    console.error(error);
  }
}
const readingStateKey = 'bible-plus.reading-state';
function savedReadingState() {
  try {
    const saved = JSON.parse(localStorage.getItem(readingStateKey));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch { return {}; }
}
function restoreParams() {
  const saved = savedReadingState();
  const params = new URLSearchParams(location.hash.slice(1));
  // Explicit passage links take priority; never borrow a chapter from another book.
  const hasPassage = ['book', 'chapter', 'verse'].some(key => params.has(key));
  for (const key of ['book', 'chapter', 'verse', 'version', 'language', 'size']) {
    if (hasPassage && ['book', 'chapter', 'verse'].includes(key)) continue;
    if (!params.has(key) && typeof saved[key] === 'string') params.set(key, saved[key]);
  }
  if (bibleVersions.some(([id]) => id === saved.preferredBibleVersion)) preferredBibleVersion = saved.preferredBibleVersion;
  return params;
}
function persist() {
  const unavailable = activeBook().available === false;
  if (!unavailable && !ready) return;
  const state = {book: $('book').value, language: $('language').value, size: $('size').value};
  if (!unavailable) Object.assign(state, {
    chapter: chapters[current].id,
    verse: chapters[current].verses[selected].number,
    version: activeBook().index !== undefined ? preferredBibleVersion : 'web'
  });
  history.replaceState(null, '', '#' + new URLSearchParams(state));
  // Storage may be unavailable in private browsing or under browser restrictions.
  try { localStorage.setItem(readingStateKey, JSON.stringify({...state, preferredBibleVersion})); } catch {}
}
function chapterLabel(chapter) {
  return chapter.label.replace(/^Chapter\s+/i, '');
}
function chapterValue(chapter) {
  if (activeBook().index !== undefined) return chapter.id;
  const labels = chapters.map(chapterLabel);
  const numbered = labels.every(label => /^[1-9]\d*$/.test(label)) && new Set(labels).size === labels.length;
  // Collections with repeated/lettered chapters use numeric reader positions.
  // Source labels and stable URL IDs remain unchanged.
  return numbered ? chapterLabel(chapter) : String(chapters.indexOf(chapter) + 1);
}
function inputChapter() {
  return chapters.find(c => chapterValue(c) === $('chapter').value.trim());
}
function verseValue(verse) {
  return ['preface', 'paragraph'].includes(verse.number) ? '1' : verse.number;
}
function updateVerseOptions() {
  $('chapter').setCustomValidity(''); $('verse').setCustomValidity('');
  const chapter = inputChapter();
  const chapterNumbers = chapters.map(c => Number(chapterValue(c)));
  $('chapter').min = String(Math.min(...chapterNumbers));
  $('chapter').max = String(Math.max(...chapterNumbers));
  $('verse').max = String(Math.max(1, ...(chapter?.verses || []).map(v => Number(v.number)).filter(Number.isFinite)));
  $('verse-options').replaceChildren(...(chapter?.verses || []).filter(v => v.number !== 'preface').map(v => option(verseValue(v), v.editorial ? '來源編輯註' : v.number === 'paragraph' ? '正文' : v.number)));
}
function render() {
  if (activeBook().available === false) { persist(); return; }
  if (!ready) return;
  syncVersionOptions(activeBook());
  const book = activeBook(), base = chapters[current], en = english?.chapters.find(c => c.id === base.id), zh = chinese?.chapters.find(c => c.id === base.id), mode = $('language').value;
  $('status').textContent = !en && mode !== 'zh-Hant' ? '英文尚未備妥；目前顯示中文。 English is unavailable; showing Chinese.' : !zh && mode !== 'en' ? '此章中文尚未備妥；目前顯示英文。 Chinese is unavailable for this chapter; showing English.' : '';
  if (book.partial || book.sourceIncomplete || book.englishReviewPending) $('status').textContent = [book.availabilityNote, $('status').textContent].filter(Boolean).join(' ');
  $('heading').textContent = `${book.name} · ${zh?.label || base.label}`;
  $('section').textContent = book.index !== undefined
    ? mode === 'both' && en ? `${$('version').selectedOptions[0].textContent} · WEB（英式英文）`
      : mode === 'en' && en ? 'WEB · World English Bible British Edition' : $('version').selectedOptions[0].textContent
    : '網路本';
  $('chapter').value = chapterValue(base);
  $('previous').disabled = current === 0; $('next').disabled = current === chapters.length - 1;
  $('position').textContent = `${current + 1} / ${chapters.length}`;
  updateVerseOptions();
  const fragment = document.createDocumentFragment();
  base.verses.forEach((verse, i) => {
    const row = document.createElement('article'); row.className = 'passage'; row.id = `passage-${i}`;
    const ref = document.createElement('span'); ref.className = 'ref';
    ref.textContent = verse.editorial ? '註（來源編輯說明，非經文）' : verse.number === 'preface' ? '序' : verse.number === 'paragraph' ? '文' : `${activeBook().index !== undefined ? base.id : chapterLabel(base)}:${verse.number}`;
    row.append(ref);
    const add = (v, lang) => {
      const p = document.createElement('p'); p.className = 'text'; p.lang = lang;
      if (v?.text?.trim()) p.textContent = v.text;
      else {
        p.classList.add('missing-text');
        p.textContent = lang === 'en' ? 'No text at this reference in the supplied English edition.' : '所選中文版本未提供此節經文。';
      }
      row.append(p);
    };
    if (mode !== 'en' || !en) add(zh?.verses.find(v => v.number === verse.number), 'zh-Hant');
    if (mode !== 'zh-Hant' || !zh) add(en?.verses.find(v => v.number === verse.number), 'en');
    if (row.children.length === 2) row.classList.add('single');
    row.addEventListener('click', () => selectPassage(i, $('size').value === 'presentation'));
    fragment.append(row);
  });
  $('passages').replaceChildren(fragment);
  selectPassage(Math.min(selected, base.verses.length - 1), false);
  renderSources();
}
function selectPassage(index, scroll = true) {
  if (!ready) return;
  selected = index;
  document.querySelector('.passage.selected')?.classList.remove('selected');
  const row = $(`passage-${index}`); row?.classList.add('selected');
  $('verse').value = verseValue(chapters[current].verses[index]);
  document.title = `${activeBook().name} ${activeBook().index !== undefined ? chapters[current].id : chapterLabel(chapters[current])}:${$('verse').value} · Bible+`;
  if (scroll) row?.scrollIntoView({block: $('size').value === 'presentation' ? 'start' : 'center', behavior: 'instant'});
  persist();
}
function renderSources() {
  const container = $('source-details'); container.replaceChildren();
  const paragraph = text => { const p = document.createElement('p'); p.textContent = text; container.append(p); };
  const sourceLink = (label, url) => {
    if (!url || !/^https?:\/\//.test(url)) return;
    const p = document.createElement('p'), a = document.createElement('a');
    a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener noreferrer'; p.append(a); container.append(p);
  };
  if (activeBook().available === false) {
    paragraph('此書目前僅列入書目，內容尚未備妥。');
    paragraph('尚未選定或收錄文本版本，因此未指定經文授權；書名列入目錄不代表已取得內容使用權。');
    if (activeBook().catalogNote) paragraph(activeBook().catalogNote);
    sourceLink('英文文本參考（外部網站）', activeBook().referenceUrl);
    return;
  }
  if (activeBook().index !== undefined) {
    paragraph(`中文版本：${bibleVersions.find(([id]) => id === preferredBibleVersion)[1]}`);
    paragraph('譯本及版權資料參考 eBible.org、香港聖經公會、環球聖經公會及出版版本聲明核對；相關網站列於各譯本說明下方。');
    paragraph('以下版權說明適用於本書及其餘原有66卷的相應譯本；經文不因收錄於本應用而改採 AGPL 授權。');
    for (const id of ['cuv', 'rcuv', 'cnv', 'web']) {
      const rights = bibleContentRights[id];
      paragraph(rights.notice); paragraph(rights.scope);
      for (const [label, url] of rights.links) sourceLink(label, url);
    }
    paragraph('WEB 是獨立英譯本，並非所選中文版本的英文翻譯。');
    if (english) paragraph(english.source.editionNote);
    const link = document.createElement('a');
    link.href = 'https://ebible.org/find/show.php?id=engwebpb'; link.textContent = 'WEB 原始來源與公版說明'; link.target = '_blank'; link.rel = 'noopener noreferrer';
    container.append(link);
    return;
  }
  paragraph('網路本：典外書卷的閱讀分類名稱，包含不同英文版本、中文舊譯本及既有 AI 中文翻譯初稿，並非單一出版譯本。');
  for (const [data, label] of [[english, '英文'], [chinese, '中文']]) {
    if (!data) continue;
    paragraph(`${label}：${data.source.credit}`);
    paragraph(`${label}授權說明：${data.source.rightsNotice || '尚未記錄此版本的內容授權，請向權利人確認。'}`);
    for (const field of ['translationNote', 'editionNote', 'navigationNote']) if (data.source[field]) paragraph(data.source[field]);
    for (const [field, title] of [['url', `${label}原始來源`], ['editionCheckUrl', '版本核對來源'], ['rightsUrl', `${label}權利說明來源`]]) {
      sourceLink(title, data.source[field]);
    }
  }
}
function move(delta) {
  if (!ready || current + delta < 0 || current + delta >= chapters.length) return;
  current += delta; selected = 0; render();
  if ($('size').value === 'presentation') selectPassage(0); else window.scrollTo({top:0, behavior:'instant'});
}
$('navigation').addEventListener('submit', event => {
  event.preventDefault(); if (!ready) return;
  const next = chapters.indexOf(inputChapter());
  if (next < 0) { $('chapter').setCustomValidity('請選取有效章號。'); $('chapter').reportValidity(); return; }
  const verse = chapters[next].verses.findIndex(v => v.number !== 'preface' && verseValue(v) === $('verse').value.trim());
  if (verse < 0) { $('verse').setCustomValidity('請輸入此章的原有節號，或從選項選取。'); $('verse').reportValidity(); return; }
  current = next; selected = verse; render(); selectPassage(verse); $('go').blur();
});
$('chapter').addEventListener('input', updateVerseOptions);
$('chapter').addEventListener('change', () => {
  updateVerseOptions();
  const c = inputChapter();
  if (c && !c.verses.some(v => v.number !== 'preface' && verseValue(v) === $('verse').value)) $('verse').value = verseValue(c.verses[0]);
});
$('verse').addEventListener('input', () => $('verse').setCustomValidity(''));
// Fix the reader in place while a modal is open, including on mobile Safari.
let modalScroll = null;
function showDialog(dialog) {
  if (dialog.open) return;
  modalScroll = {x: window.scrollX, y: window.scrollY};
  document.body.style.setProperty('--modal-scroll-top', `-${modalScroll.y}px`);
  document.body.classList.add('modal-open');
  dialog.showModal();
}
function restoreModalScroll() {
  if (!modalScroll || document.querySelector('dialog[open]')) return;
  const {x, y} = modalScroll;
  modalScroll = null;
  document.body.classList.remove('modal-open');
  document.body.style.removeProperty('--modal-scroll-top');
  window.scrollTo({left: x, top: y, behavior: 'instant'});
}
function closeDialog(dialog) {
  dialog.close();
  // Restore before a picker selection navigates to its new passage.
  restoreModalScroll();
}
for (const dialog of [$('about'), $('reference-picker')]) {
  dialog.addEventListener('close', restoreModalScroll);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeDialog(dialog);
  });
}
const mobileReferences = window.matchMedia('(max-width: 760px), (pointer: coarse)');
function syncReferenceControls() {
  for (const id of ['chapter', 'verse']) {
    const input = $(id);
    input.readOnly = mobileReferences.matches;
    input.inputMode = mobileReferences.matches ? 'none' : 'numeric';
    input.title = mobileReferences.matches ? `點選選取${id === 'chapter' ? '章' : '節'}` : `輸入${id === 'chapter' ? '章' : '節'}號，或按兩下選取`;
  }
}
mobileReferences.addEventListener('change', syncReferenceControls);
syncReferenceControls();
let pickerInput = null;
function openReferencePicker(id) {
  if (!ready || $('reference-picker').open) return;
  pickerInput = $(id);
  $('reference-picker').dataset.selection = id;
  updateVerseOptions();
  $('picker-title').textContent = id === 'chapter' ? '選取章' : '選取節';
  const choices = [...$(`${id}-options`).options];
  const buttons = choices.map(choice => {
    const button = document.createElement('button');
    button.type = 'button';
    if (id === 'chapter') {
      button.classList.add('chapter-choice');
      const label = document.createElement('span');
      label.className = 'chapter-choice-label';
      label.textContent = choice.dataset.chapterLabel;
      button.append(label);
      if (choice.dataset.section) {
        const section = document.createElement('span');
        section.textContent = choice.dataset.section;
        button.append(section);
      }
    } else {
      button.textContent = choice.textContent === choice.value ? choice.value : `${choice.value} · ${choice.textContent}`;
    }
    if (choice.value === pickerInput.value) button.setAttribute('aria-current', 'true');
    button.addEventListener('click', () => {
      pickerInput.value = choice.value;
      pickerInput.dispatchEvent(new Event('input', {bubbles: true}));
      pickerInput.dispatchEvent(new Event('change', {bubbles: true}));
      closeDialog($('reference-picker'));
      $('navigation').requestSubmit();
    });
    return button;
  });
  $('picker-options').replaceChildren(...buttons);
  if (!buttons.length) $('picker-options').textContent = '請先輸入有效章號。';
  showDialog($('reference-picker'));
  const chosen = buttons.find(button => button.hasAttribute('aria-current')) || buttons[0];
  chosen?.focus();
  chosen?.scrollIntoView({block: 'nearest'});
}
for (const id of ['chapter', 'verse']) {
  $(id).addEventListener('click', () => {
    if (mobileReferences.matches) openReferencePicker(id);
  });
  $(id).addEventListener('dblclick', () => openReferencePicker(id));
  $(id).addEventListener('keydown', event => {
    if ((mobileReferences.matches && ['Enter', ' '].includes(event.key)) || event.key === 'F4' || (event.altKey && event.key === 'ArrowDown')) {
      event.preventDefault(); openReferencePicker(id);
    }
  });
}
$('close-picker').addEventListener('click', () => closeDialog($('reference-picker')));
$('reference-picker').addEventListener('close', () => pickerInput?.focus({preventScroll: true}));
$('reference-picker').addEventListener('click', event => {
  if (event.target !== $('reference-picker')) return;
  const rect = event.target.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(event.target);
});
$('picker-options').addEventListener('keydown', event => {
  const buttons = [...$('picker-options').querySelectorAll('button')];
  const index = buttons.indexOf(document.activeElement);
  const isVerse = $('reference-picker').dataset.selection === 'verse';
  const keys = ['ArrowUp', 'ArrowDown', 'Home', 'End', ...(isVerse ? ['ArrowLeft', 'ArrowRight'] : [])];
  if (index < 0 || !keys.includes(event.key)) return;
  event.preventDefault();
  const columns = isVerse ? getComputedStyle($('picker-options')).gridTemplateColumns.split(' ').length : 1;
  const step = {ArrowUp: -columns, ArrowDown: columns, ArrowLeft: -1, ArrowRight: 1}[event.key] || 0;
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : Math.max(0, Math.min(buttons.length - 1, index + step));
  buttons[next].focus();
});

$('book').addEventListener('change', () => loadBook());
$('version').addEventListener('change', () => loadBook(chapters[current]?.id, chapters[current]?.verses[selected]?.number));
$('language').addEventListener('change', render);
$('size').addEventListener('change', () => { document.body.dataset.size = $('size').value; persist(); if (ready) selectPassage(selected); });
$('previous').addEventListener('click', () => move(-1)); $('next').addEventListener('click', () => move(1));
// Info tabs keep status detail out of the reading selector.
const aboutTabIds = ['guide', 'sources'];
function selectAboutTab(name, focus = false) {
  for (const id of aboutTabIds) {
    const tab = $(`about-tab-${id}`), active = id === name;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    $(`about-panel-${id}`).hidden = !active;
    if (active && focus) tab.focus();
  }
  if (name === 'sources') renderBookAudit();
}
for (const [index, name] of aboutTabIds.entries()) {
  const tab = $(`about-tab-${name}`);
  tab.addEventListener('click', () => selectAboutTab(name));
  tab.addEventListener('keydown', event => {
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : event.key === 'ArrowRight' ? (index + 1) % 2 : event.key === 'ArrowLeft' ? (index + 1) % 2 : null;
    if (next === null) return;
    event.preventDefault(); event.stopPropagation();
    selectAboutTab(aboutTabIds[next], true);
  });
}
let bookAuditLoading = false, bookAuditReady = false;
function auditText(parent, text, tag = 'p') {
  const node = document.createElement(tag); node.textContent = text; parent.append(node); return node;
}
function auditLink(parent, label, url) {
  if (!/^https?:\/\//.test(url || '')) return;
  const a = auditText(parent, label, 'a'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
}
function auditReview(book, editions) {
  if (book.index !== undefined) return '沿用出版譯本；電子版本及收錄權利核對詳見授權說明。';
  if (!editions.length) return '內容尚未備妥；來源待核對。';
  return editions.map(e => {
    const s = e.source, label = e.language === 'en' ? '英文' : '中文';
    const note = [s.credit, s.translationNote, s.editionNote].filter(Boolean).join(' ');
    const checked = s.reviewedChapterIds?.length;
    const pending = s.reviewPending || (e.language === 'en' && book.englishReviewPending) || (e.language !== 'en' && book.chineseDraft) || /待.*審校|未經.*審校|AI.*初稿|AI draft/i.test(note);
    return `${label}：${checked ? `${checked} 章已有掃描校對稿；` : ''}${pending ? '待審校' : '未有獨立審校完成紀錄'}。`;
  }).join('\n');
}
async function renderBookAudit() {
  if (bookAuditReady || bookAuditLoading) return;
  bookAuditLoading = true; $('book-audit-status').textContent = '載入書卷資料…';
  try {
    const data = await fetchData('book-info');
    const metadata = new Map(data.books.map(b => [b.id, b]));
    const rows = [];
    for (const category of Object.keys(categoryEnglish)) {
      for (const book of books.filter(b => b.category === category)) {
        const editions = metadata.get(book.id)?.editions || [];
        const tr = document.createElement('tr'), name = document.createElement('th');
        name.scope = 'row'; auditText(name, book.name, 'strong'); auditText(name, book.english); auditText(name, category, 'small'); tr.append(name);
        const progress = document.createElement('td');
        if (book.index !== undefined) auditText(progress, '和合本・和修本・新譯本\n英文 WEB 英式版');
        else {
          for (const e of editions) auditText(progress, `${e.language === 'en' ? '英文' : '中文'}：${e.chapters} 個閱讀單元／${e.paragraphs} 段`);
          if (!editions.some(e => e.language === 'zh-Hant')) auditText(progress, '中文後補');
          if (book.availabilityNote) auditText(progress, book.availabilityNote);
          if (book.sourceIncomplete) auditText(progress, '底本有缺文');
          if (book.sourceNumberingGaps) auditText(progress, '來源有跳號');
        }
        tr.append(progress);
        const review = document.createElement('td'); review.className = 'audit-review'; auditText(review, auditReview(book, editions)); tr.append(review);
        const source = document.createElement('td'), detail = document.createElement('details');
        auditText(detail, '查看版本、來源與授權', 'summary');
        if (book.index !== undefined) {
          for (const id of ['cuv', 'rcuv', 'cnv', 'web']) {
            const rights = bibleContentRights[id]; auditText(detail, rights.notice); auditText(detail, rights.scope);
            for (const [label, url] of rights.links) auditLink(detail, label, url);
          }
        } else {
          for (const e of editions) {
            const s = e.source; auditText(detail, e.language === 'en' ? '英文版本' : '中文版本', 'strong');
            for (const field of ['credit', 'rightsNotice', 'translationNote', 'editionNote']) if (s[field]) auditText(detail, s[field]);
            if (!s.rightsNotice) auditText(detail, '未記錄內容授權，待核對。');
            auditLink(detail, '原始來源', s.url); auditLink(detail, '權利說明', s.rightsUrl);
          }
          if (!editions.length) { auditText(detail, book.catalogNote || '版本與授權尚未確認。'); auditLink(detail, '參考來源', book.referenceUrl); }
        }
        source.append(detail); tr.append(source); rows.push(tr);
      }
    }
    $('book-audit-rows').replaceChildren(...rows);
    $('book-audit-status').textContent = `共 ${rows.length} 個書目／版本。`; bookAuditReady = true;
  } catch (error) {
    $('book-audit-status').textContent = '書卷資料載入失敗，請切換分頁後重試。';
  } finally { bookAuditLoading = false; }
}

let shareResetTimer;
function resetShareLabel() {
  clearTimeout(shareResetTimer);
  $('share-label').textContent = '分享此應用程式';
}
$('info').addEventListener('click', () => {
  resetShareLabel();
  $('share-status').textContent = '';
  $('share-url').hidden = true;
  showDialog($('about'));
});
$('share-link').addEventListener('click', async () => {
  const url = location.href;
  resetShareLabel();
  $('share-link').disabled = true;
  $('share-status').textContent = '';
  $('share-url').hidden = true;
  try {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isMobile && navigator.share) {
      try {
        await navigator.share({ title: 'Bible+', url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
        // Fall back to copying when native sharing is unavailable or fails.
      }
    }
    await navigator.clipboard.writeText(url);
    $('share-label').textContent = '已複製連結';
    shareResetTimer = setTimeout(resetShareLabel, 1000);
  } catch {
    $('share-status').textContent = '請複製下方連結。';
    $('share-url').value = url;
    $('share-url').hidden = false;
    $('share-url').focus();
    $('share-url').select();
  } finally {
    $('share-link').disabled = false;
  }
});
$('close-info').addEventListener('click', () => closeDialog($('about')));
$('about').addEventListener('click', event => {
  if (event.target !== $('about')) return;
  const rect = event.target.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDialog(event.target);
});
document.addEventListener('keydown', event => {
  if ($('about').open || $('reference-picker').open || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'Escape' && $('size').value === 'presentation') { $('size').value = 'normal'; $('size').dispatchEvent(new Event('change')); return; }
  if (!ready || /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(event.target.tagName)) return;
  if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  if (event.key === 'ArrowLeft') move(-1);
  if (event.key === 'ArrowRight') move(1);
  if (event.key === 'ArrowUp') selectPassage(Math.max(0, selected - 1));
  if (event.key === 'ArrowDown') selectPassage(Math.min(chapters[current].verses.length - 1, selected + 1));
});
async function restore() {
  const params = restoreParams();
  const legacyEzraStart = {'4-ezra': '3', '5-ezra': '1', '6-ezra': '15'}[params.get('book')];
  if (legacyEzraStart) {
    params.set('book', '2-esdras');
    if (!params.has('chapter')) params.set('chapter', legacyEzraStart);
  }
  $('book').value = books.some(b => b.id === params.get('book')) ? params.get('book') : books[0].id;
  preferredBibleVersion = bibleVersions.some(([id]) => id === params.get('version')) ? params.get('version') : preferredBibleVersion;
  $('version').value = '';
  syncVersionOptions(activeBook());
  for (const [id, fallback] of [['language','both'], ['size','normal']]) $(id).value = [...$(id).options].some(o => o.value === params.get(id)) ? params.get(id) : fallback;
  document.body.dataset.size = $('size').value;
  await loadBook(params.get('chapter'), params.get('verse'));
  if (ready && (params.has('verse') || $('size').value === 'presentation')) selectPassage(selected);
}
new ResizeObserver(() => document.documentElement.style.setProperty('--controls-height', `${$('controls').offsetHeight}px`)).observe($('controls'));
new ResizeObserver(() => document.documentElement.style.setProperty('--reading-header-height', `${$('reading-header').offsetHeight}px`)).observe($('reading-header'));
window.addEventListener('hashchange', restore);
restore();
