# History Quiz Template

A lightweight, customizable static web application for creating and sharing multiple-choice quizzes from your own study materials. Includes three Korean history sample questions and a Korean-language interface.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-555555?style=flat-square)

## Features

- Multiple-choice quizzes with immediate feedback and final scores
- Question editor with editing, deletion, and preview
- Source passages and optional explanations
- TXT and Markdown import, plus quiz JSON import and export
- Responsive layout and automatic light/dark themes based on system preferences
- Client-side data validation; no backend required

## Create your own quiz

The button labels below match the Korean interface.

1. On the template repository page, select **Use this template → Create a new repository** if the template option is enabled. Otherwise, copy the project files into a new repository.
2. In your new repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. Once the site is published, open its URL to try the sample quiz.
3. Open the quiz editor (**퀴즈 편집기**). Load a plain text (`.txt`) or Markdown (`.md`) file, or paste your notes into the editor. For a PDF, copy and paste the passage you want to use.
4. Write a question, add 2–5 answer choices, and select the correct answer. You can also add an explanation. To include a passage with the question, highlight it in your notes and select **선택한 부분을 문제 자료에 넣기** (Use selected text as the question passage). Then select **문항 추가** (Add question).
5. Select **미리 풀기** (Preview quiz) to try your questions, then select **questions.json 다운로드** (Download `questions.json`).
6. Replace `questions.json` in the root of your repository with the downloaded file and commit the change. Your questions will appear when GitHub Pages finishes redeploying. To edit them later, select **기존 퀴즈 열기** (Open existing quiz) in the editor and load your saved file.

## Publish this project as a GitHub template

If you are publishing the original template, upload the contents of the project folder to the root of a new repository. Make sure `index.html` is at the root, then open **Settings → General** and enable **Template repository**. Anyone who creates a repository from your template can enable GitHub Pages in their own copy.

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
└── README.md
```

| File | Purpose |
| --- | --- |
| `index.html` | Quiz and editor interface |
| `style.css` | Responsive layout and automatic light/dark themes |
| `app.js` | Quiz navigation, grading, editing, file import, and export |
| `model.js` | Quiz JSON validation |
| `questions.json` | Sample quiz data; replace this file to publish your own questions |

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
- Only publish material you have permission to share.

This template is a standalone app, separate from the ALL라 platform.
