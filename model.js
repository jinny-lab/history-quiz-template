export const limits = {
  title: 100, prompt: 1000, source: 6000, choice: 300, explanation: 3000, questions: 300,
};

function readText(value, field, maxLength, required = true) {
  if (typeof value !== 'string' || value.trim().length > maxLength ||
      (required && !value.trim())) {
    throw new Error(field + '의 내용을 확인해 줘. 최대 ' + maxLength + '자야.');
  }
  return value.trim();
}

export function parseDeck(raw) {
  if (!raw || raw.version !== 1 || !Array.isArray(raw.questions) ||
      raw.questions.length < 1 || raw.questions.length > limits.questions) {
    throw new Error('퀴즈 파일에서 version: 1과 문항 1~300개를 확인해 줘.');
  }
  return {
    version: 1,
    title: readText(raw.title, '퀴즈 제목', limits.title),
    questions: raw.questions.map((item, index) => {
      const label = (index + 1) + '번 문항';
      if (!item || !Array.isArray(item.choices) || item.choices.length < 2 ||
          item.choices.length > 5 || !Number.isInteger(item.answer) ||
          item.answer < 0 || item.answer >= item.choices.length) {
        throw new Error(label + '의 선지 수와 정답 번호를 확인해 줘.');
      }
      const choices = item.choices.map(value => readText(value, label + ' 선지', limits.choice));
      if (new Set(choices).size !== choices.length) {
        throw new Error(label + '에 같은 선지가 두 번 있어.');
      }
      return {
        prompt: readText(item.prompt, label + ' 질문', limits.prompt),
        source: readText(item.source ?? '', label + ' 자료', limits.source, false),
        choices,
        answer: item.answer,
        explanation: readText(item.explanation ?? '', label + ' 해설', limits.explanation, false),
      };
    }),
  };
}
