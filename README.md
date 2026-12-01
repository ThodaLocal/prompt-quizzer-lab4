# Console Quiz Game

A simple JavaScript quiz game that runs entirely in the **browser console** — no HTML and no DOM manipulation. It asks questions with `prompt()`, gives instant feedback with `alert()`, and shows the final score at the end.

## Features

- Questions and answers stored in a `quizQuestions` array of objects
- A `runQuiz()` function that holds all the quiz logic
- A `for` loop that asks one question at a time
- Answer checking that ignores capital letters and extra spaces (`toLowerCase()` + `trim()`)
- Instant feedback after every answer, showing the correct answer when you get it wrong
- Score tracking with a final "score out of total" message plus a short result message
- Pressing **Cancel** ends the quiz cleanly instead of causing an error

## How to run

1. Open any browser tab (a blank tab is fine).
2. Open the developer console and select the **Console** tab:
   - Windows / Linux: press `F12` (or `Ctrl + Shift + J` in Chrome/Edge, `Ctrl + Shift + K` in Firefox)
   - Mac: press `Cmd + Option + J` in Chrome (`Cmd + Option + K` in Firefox)
3. Copy the full contents of `quiz.js`, paste it into the console, and press **Enter**.
4. Type your answer in each prompt box and click **OK**, then click **OK** on the feedback alert to move on.
5. After the last question, an alert shows your final score.

> **Note:** The first time you paste into the console, Chrome, Edge and Firefox may ask you to type `allow pasting` and press Enter. This is a normal browser safety feature.

## Questions

| # | Question | Answer |
|---|----------|--------|
| 1 | What does ML stand for in AIML? | Machine Learning |
| 2 | Which JavaScript array method adds an item to the END of an array? (method name only) | push |
| 3 | Which keyword declares a variable that cannot be reassigned in JavaScript? | const |
| 4 | Which language is used to style web pages? (3 letters) | CSS |
| 5 | What is 7 multiplied by 8? | 56 |
| 6 | Which snake-named language is the most popular choice for AI and ML? | Python |

## Example run

```
Question 1 of 6:
What does ML stand for in AIML?
> you type:  "  machine LEARNING "
✅ Correct!

Question 2 of 6:
Which JavaScript array method adds an item to the END of an array? (method name only)
> you type:  "pop"
❌ Wrong! The correct answer is: push

...

Quiz over!

Final score: 5 out of 6
Nice work! Keep it up.
```

## How the code works

| Concept | Where it is used |
|---------|------------------|
| Array of objects | `quizQuestions` stores each `question` and its `answer` |
| Functions | `runQuiz()` runs the game; `getScoreMessage()` picks the closing message |
| `for` loop | Goes through every question using the index `i` |
| `prompt()` | Shows the question and collects the participant's answer |
| `toLowerCase()` + `trim()` | Makes the comparison case-insensitive and ignores extra spaces |
| `if / else` | Checks each answer, chooses the feedback, and chooses the final message |
| `score` variable | Starts at `0` and goes up by 1 for every correct answer |
| `alert()` | Gives feedback after each question and shows the final score |

## Troubleshooting

- **Nothing happens when pasting:** type `allow pasting` in the console, press Enter, then paste again.
- **`Identifier 'quizQuestions' has already been declared`:** you ran the code twice in the same tab. Refresh the page and paste it again.
- **No pop-ups appear:** if you ticked "Prevent this page from creating additional dialogs", refresh the page, or make sure the tab is in the foreground.

## Ideas for improvement

- Add more questions, or turn them into multiple-choice options
- Add a timer for each question
- Give a hint when an answer is wrong
- Save the high score with `localStorage`
- Add a "play again?" option

---

**Submitted by:** Mehul Rao (Roll No. 2601730096) · B.Tech AIML, Section E
