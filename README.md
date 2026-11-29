# ALL라 Quiz Template

Create multiple-choice quizzes from your own study materials and share them on GitHub Pages. This static web app includes three sample questions on Korean history.

## Create your own quiz

The button labels below match the Korean interface.

1. On the template repository page, select **Use this template → Create a new repository**.
2. In your new repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. Once the site is published, open its URL to try the sample quiz.
3. Open the quiz editor (**퀴즈 편집기**). Load a plain text (`.txt`) or Markdown (`.md`) file, or paste your notes into the editor. For a PDF, copy and paste the passage you want to use.
4. Write a question, add 2–5 answer choices, and select the correct answer. You can also add an explanation. To include a passage with the question, highlight it in your notes and select **선택한 부분을 문제 자료에 넣기** (Use selected text as the question passage). Then select **문항 추가** (Add question).
5. Select **미리 풀기** (Preview quiz) to try your questions, then select **questions.json 다운로드** (Download `questions.json`).
6. Replace `questions.json` in the root of your repository with the downloaded file and commit the change. Your questions will appear when GitHub Pages finishes redeploying. To edit them later, select **기존 퀴즈 열기** (Open existing quiz) in the editor and load your saved file.

## Publish this project as a GitHub template

If you are publishing the original template, upload the **contents** of the project folder to the root of a new repository. Make sure `index.html` is at the root, then open **Settings → General** and enable **Template repository**. Anyone who creates a repository from your template can enable GitHub Pages in their own copy.

## Run locally

Open a terminal in the project folder and run:

```bash
python3 -m http.server 8000
```

On Windows, you can use `py -m http.server 8000`. Then open <http://localhost:8000> in your browser.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Quiz and editor interface |
| `style.css` | Responsive layout and light and dark themes based on system preferences |
| `app.js` | Quiz navigation, grading, editing, file import, and export |
| `model.js` | Quiz JSON validation |
| `questions.json` | Sample quiz data; replace this file to publish your own questions |
| `.nojekyll` | Tells GitHub Pages to serve the static files without Jekyll processing |

## Quiz data

A quiz can contain up to 300 questions. The `answer` field uses a zero-based index. For example, if the second choice is correct, use `"answer": 1`. The `source` and `explanation` fields are optional.

## Saving and sharing

The editor reads your study files in your browser. Only the passages you add to questions are included in the exported quiz. Download `questions.json` before closing the page to keep a copy of your work.

Anyone can view the answers in a public repository’s `questions.json`, so use this template for practice quizzes. Only publish material you have permission to share.

This template is a standalone app, separate from the live ALL라 platform. You write the questions yourself in the editor.
