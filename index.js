
function checkQuiz() {

    // Starting score
    let score = 0;

    // Correct answers
    const answers = {
        q1: "a",
        q2: "b",
        q3: "b",
        q4: "c",
        q5: "c"
    };

    // Check each question
    for (let question in answers) {

        // Get selected option
        const selectedAnswer = document.querySelector(
            `input[name="${question}"]:checked`
        );

        // Check whether answer is selected
        if (selectedAnswer) {

            if (selectedAnswer.value === answers[question]) {
                score++;
            }
        }
    }

    // Display score
    const result = document.getElementById("result");

    result.innerHTML = `Your Score: ${score} / 5`;

    // Display message based on score
    if (score === 5) {
        result.innerHTML += "<br>🎉 Excellent! All answers are correct!";
    }
    else if (score >= 3) {
        result.innerHTML += "<br>👍 Good Job!";
    }
    else {
        result.innerHTML += "<br>📚 Keep practicing!";
    }
}