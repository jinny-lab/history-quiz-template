# History Quiz Template

A lightweight, customizable static web application for creating multiple-choice quizzes for personal study from your own study materials. Includes three Korean history sample questions and a Korean-language interface.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-555555?style=flat-square)

## Live Demo

[Open History Quiz Template](https://jinny-lab.github.io/history-quiz-template/)

The official demo is hosted by the project owner. Use it for personal, noncommercial learning under the license below.

## Features

- Multiple-choice quizzes with immediate feedback and final scores
- Question editor with editing, deletion, and preview
- Source passages and optional explanations
- TXT and Markdown import, plus quiz JSON import and export
- Responsive layout and automatic light/dark themes based on system preferences
- Client-side data validation; no backend required

## Create your own quiz

The button labels below match the Korean interface.

1. Download the repository files for personal, noncommercial study.
2. Run the application locally using the instructions below.
3. Open the quiz editor (**퀴즈 편집기**). Load a plain text (`.txt`) or Markdown (`.md`) file, or paste your notes into the editor. For a PDF, copy and paste the passage you want to use.
4. Write a question, add 2–5 answer choices, and select the correct answer. You can also add an explanation. To include a passage with the question, highlight it in your notes and select **선택한 부분을 문제 자료에 넣기** (Use selected text as the question passage). Then select **문항 추가** (Add question).
5. Select **미리 풀기** (Preview quiz) to try your questions, then select **questions.json 다운로드** (Download `questions.json`).
6. Replace `questions.json` in your local project folder with the downloaded file and reload the application. To edit them later, select **기존 퀴즈 열기** (Open existing quiz) in the editor and load your saved file.

## Run locally

Open a terminal in the project folder and run:

```bash
python3 -m http.server 8000
```

On Windows, you can use `py -m http.server 8000`. Then open <http://localhost:8000> in your browser. Use a modern browser that supports JavaScript modules and CSS light-dark().

## Project structure

```text
history-quiz-template/
├── index.html
├── style.css
├── app.js
├── model.js
├── questions.json
├── README.md
└── LICENSE
```

| File | Purpose |
| --- | --- |
| `index.html` | Quiz and editor interface |
| `style.css` | Responsive layout and automatic light/dark themes |
| `app.js` | Quiz navigation, grading, editing, file import, and export |
| `model.js` | Quiz JSON validation |
| `questions.json` | Sample quiz data; replace this file to load your own questions locally |

## Quiz data

```json
{
  "version": 1,
  "title": "History Quiz",
  "questions": [
    {
      "prompt": "In which year was the Korean Constitution first promulgated?",
      "choices": ["1945", "1948", "1950"],
      "answer": 1,
      "explanation": "The Constitution was promulgated on July 17, 1948."
    }
  ]
}
```

A quiz must contain 1–300 questions, each with 2–5 distinct answer choices. The `answer` field uses a zero-based index. The `source` and `explanation` fields are optional.

| Field | Maximum length |
| --- | ---: |
| Quiz title | 100 characters |
| Question prompt | 1,000 characters |
| Source passage | 6,000 characters |
| Each answer choice | 300 characters |
| Explanation | 3,000 characters |

## Limitations and saving

- Questions are authored manually. PDF parsing and automatic question generation are not supported.
- The editor reads TXT and Markdown files in your browser (up to 1 MiB). Quiz JSON imports are limited to 16 MiB.
- Only passages added to questions are included in the exported quiz. Download `questions.json` before closing the page to keep a copy of your work.
- Answers are visible in a public repository's `questions.json`. Use this template for practice quizzes rather than secure assessments.
- Respect the rights of third-party study materials.

This template is a standalone app, separate from the ALL라 platform.

## License

Copyright (c) 2026 jinny-lab.

This project is source-available under the [Personal Noncommercial Educational Use License](./LICENSE). Viewing, downloading, running, and private modification for personal, noncommercial learning are permitted. Commercial use and redistribution or public hosting of original or modified software require prior written permission from the copyright holder. GitHub Terms of Service and applicable legal rights remain unaffected. Independently authored quiz content is not restricted merely because it was created with this software.
