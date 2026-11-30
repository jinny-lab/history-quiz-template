import { limits, parseDeck } from './model.js';

const $ = id => document.getElementById(id);
const el = (tag, text = '') => {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
};
const button = (label, action) => {
  const node = el('button', label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
};
const defaultDeckTitle = '나의 퀴즈';
let published, active, draft = [], editing = -1, current = 0, correct = 0;

const fields = Array.from({ length: 5 }, (_, i) => {
  const radio = el('input');
  radio.type = 'radio';
  radio.name = 'answer';
  radio.setAttribute('aria-label', '선지 ' + (i + 1) + '을 정답으로 선택');
  const answerLabel = el('label');
  answerLabel.className = 'answer-target';
  answerLabel.append(radio);
  const text = el('input');
  text.maxLength = limits.choice;
  const label = el('label', '선지 ' + (i + 1));
  label.append(text);
  const row = el('div');
  row.className = 'option-row';
  row.append(answerLabel, label);
  $('option-fields').append(row);
  return { radio, text };
});

function showTab(tab) {
  for (const name of ['play', 'edit']) {
    $(name).hidden = name !== tab;
    $(name + '-tab').setAttribute('aria-pressed', String(name === tab));
  }
}

function renderQuestion(focus = true) {
  const item = active.questions[current];
  $('feedback').replaceChildren();
  $('choices').replaceChildren();
  $('reference').open = false;
  $('reference').hidden = !item?.source;
  $('reference-text').textContent = item?.source ?? '';
  $('next').hidden = true;
  $('restart').hidden = Boolean(item);
  $('progress').textContent = item ? (current + 1) + ' / ' + active.questions.length : '';
  $('question').textContent = item?.prompt ?? ('결과 · ' + correct + ' / ' + active.questions.length + ' 정답');
  if (item) {
    const choices = item.choices.map((text, i) => {
      const choice = button((i + 1) + '. ' + text, () => {
        const right = i === item.answer;
        if (right) correct++;
        for (const option of choices) option.disabled = true;
        $('feedback').append(
          el('strong', right ? '정답이야.' : '정답은 ' + (item.answer + 1) + '번이야.'),
          el('p', item.explanation),
        );
        $('next').textContent = current + 1 === active.questions.length ? '결과 보기' : '다음 문제';
        $('next').hidden = false;
        $('next').focus();
      });
      choice.className = 'choice';
      return choice;
    });
    $('choices').append(...choices);
  }
  if (focus) $('question').focus();
}

function start(deck, focus = true) {
  active = deck;
  current = 0;
  correct = 0;
  $('quiz-title').textContent = deck.title;
  $('load-status').textContent = '';
  $('game').hidden = false;
  showTab('play');
  renderQuestion(focus);
}

function resetForm(index = -1) {
  editing = index;
  const item = draft[index];
  $('prompt').value = item?.prompt ?? '';
  $('question-source').value = item?.source ?? '';
  $('explanation').value = item?.explanation ?? '';
  $('save-question').textContent = item ? '문항 수정 저장' : '문항 추가';
  fields.forEach(({ radio, text }, i) => {
    text.value = item?.choices[i] ?? '';
    radio.checked = item?.answer === i;
  });
}

function renderDraft() {
  $('draft-list').replaceChildren(...draft.map((item, index) => {
    const row = el('li');
    row.className = 'draft-row';
    row.append(
      el('span', (index + 1) + '. ' + item.prompt),
      button('수정', () => { resetForm(index); $('prompt').focus(); }),
      button('삭제', () => { draft.splice(index, 1); resetForm(); renderDraft(); }),
    );
    return row;
  }));
  $('preview').disabled = draft.length === 0;
  $('export').disabled = draft.length === 0;
}

function report(action) {
  $('editor-status').textContent = '';
  try { action(); } catch (error) { $('editor-status').textContent = error.message; }
}

function currentDeck() {
  return parseDeck({ version: 1, title: $('deck-title').value, questions: draft });
}

async function importFile(input, maxBytes, apply) {
  const [file] = input.files;
  if (!file) return;
  $('editor-status').textContent = '';
  try {
    if (file.size > maxBytes) throw new Error('파일이 너무 커. 나누어서 불러와 줘.');
    if (apply(await file.text()) !== false) {
      $(input.id + '-name').textContent = file.name;
    }
  } catch (error) {
    $('editor-status').textContent = error instanceof SyntaxError ? 'JSON 파일 형식을 확인해 줘.' : error.message;
  } finally {
    input.value = '';
  }
}

$('question-form').addEventListener('submit', event => {
  event.preventDefault();
  report(() => {
    const selected = fields.find(field => field.radio.checked);
    const options = fields.filter(field => field.text.value.trim());
    const [item] = parseDeck({
      version: 1,
      title: '문항 확인',
      questions: [{
        prompt: $('prompt').value,
        source: $('question-source').value,
        explanation: $('explanation').value,
        choices: options.map(field => field.text.value),
        answer: options.indexOf(selected),
      }],
    }).questions;
    if (editing >= 0) draft[editing] = item;
    else {
      if (draft.length >= limits.questions) throw new Error('문항은 300개까지 추가할 수 있어.');
      draft.push(item);
    }
    resetForm();
    renderDraft();
    $('editor-status').textContent = '문항을 저장했어.';
    $('prompt').focus();
  });
});
$('clear-question').addEventListener('click', () => { resetForm(); $('prompt').focus(); });
for (const id of ['source-file', 'import-deck']) {
  $(id + '-button').addEventListener('click', () => $(id).click());
}
$('source-file').addEventListener('change', () => importFile($('source-file'), 1024 ** 2, text => {
  $('source').value = text;
}));
$('import-deck').addEventListener('change', () => importFile($('import-deck'), 16 * 1024 ** 2, text => {
  const deck = parseDeck(JSON.parse(text));
  const hasUnsavedInput = $('deck-title').value !== defaultDeckTitle
    || ['prompt', 'question-source', 'explanation'].some(id => $(id).value !== '')
    || fields.some(({ radio, text }) => radio.checked || text.value !== '');
  if ((draft.length || hasUnsavedInput)
    && !window.confirm('현재 문항 목록과 편집 중인 내용을 이 파일로 교체할까?')) {
    return false;
  }
  draft = deck.questions;
  $('deck-title').value = deck.title;
  resetForm();
  renderDraft();
  $('editor-status').textContent = '문항 ' + draft.length + '개를 불러왔어.';
}));
$('copy-source').addEventListener('click', () => report(() => {
  const source = $('source');
  const selection = source.value.slice(source.selectionStart, source.selectionEnd);
  if (!selection.trim()) throw new Error('원문 또는 메모에서 넣을 부분을 먼저 선택해 줘.');
  if (selection.length > limits.source) throw new Error('문제 자료는 6,000자까지 넣을 수 있어.');
  $('question-source').value = selection;
  $('question-source').focus();
}));
$('preview').addEventListener('click', () => report(() => start(currentDeck())));
$('export').addEventListener('click', () => report(() => {
  const data = new Blob([JSON.stringify(currentDeck(), null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(data);
  const link = el('a');
  link.href = url;
  link.download = 'questions.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}));
$('play-tab').addEventListener('click', () => {
  if (published && active !== published) start(published);
  else showTab('play');
});
$('edit-tab').addEventListener('click', () => showTab('edit'));
$('next').addEventListener('click', () => { current++; renderQuestion(); });
$('restart').addEventListener('click', () => start(active));

$('deck-title').value = defaultDeckTitle;
resetForm();
renderDraft();
try {
  const response = await fetch('./questions.json');
  if (!response.ok) throw new Error();
  published = parseDeck(await response.json());
  if ($('edit').hidden && !active) start(published, false);
} catch {
  $('load-status').textContent = '기본 퀴즈를 열 수 없어. 웹 서버에서 실행 중인지 확인하거나 편집기에서 퀴즈 파일을 열어 줘.';
}
