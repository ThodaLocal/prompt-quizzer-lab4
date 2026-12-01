/*
  Console Quiz Game
  -----------------
  How to run: open the browser console (F12 -> Console tab), paste this whole
  file, and press Enter. Answer each prompt() and read the alert() feedback.
*/

// Step 1: Quiz questions and their correct answers (an array of objects)
const quizQuestions = [
  { question: "What does ML stand for in AIML?", answer: "Machine Learning" },
  { question: "Which JavaScript array method adds an item to the END of an array? (method name only)", answer: "push" },
  { question: "Which keyword declares a variable that cannot be reassigned in JavaScript?", answer: "const" },
  { question: "Which language is used to style web pages? (3 letters)", answer: "CSS" },
  { question: "What is 7 multiplied by 8?", answer: "56" },
  { question: "Which snake-named language is the most popular choice for AI and ML?", answer: "Python" },
];

// Helper: picks a closing message based on the final score
function getScoreMessage(score, total) {
  if (score === total) {
    return "Perfect score! 🎉";
  } else if (score >= total / 2) {
    return "Nice work! Keep it up.";
  } else {
    return "Good try! Review the answers and play again.";
  }
}

// Step 2: Function that runs the whole quiz
function runQuiz() {
  // Step 3: The score starts at zero
  let score = 0;
  const total = quizQuestions.length;

  // Step 4: Loop through every question (i is the current index)
  for (let i = 0; i < total; i++) {
    const current = quizQuestions[i];

    // Step 5: Show the question and store the participant's response
    const response = prompt(`Question ${i + 1} of ${total}:\n\n${current.question}`);

    // Clicking Cancel makes prompt() return null (which has no trim()),
    // so stop the quiz cleanly instead of crashing
    if (response === null) {
      alert("Quiz stopped early.");
      break;
    }

    // Step 6: Normalize both answers (ignore capital letters and extra spaces)
    const userAnswer = response.toLowerCase().trim();
    const correctAnswer = current.answer.toLowerCase().trim();

    // Steps 7 and 8: Check the answer, update the score, give instant feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("✅ Correct!");
    } else {
      alert(`❌ Wrong! The correct answer is: ${current.answer}`);
    }
  }

  // Step 9: Show the final score (out of the total number of questions)
  alert(
    `Quiz over!\n\nFinal score: ${score} out of ${total}\n${getScoreMessage(score, total)}`
  );
}

// Step 10: Start the quiz
runQuiz();
