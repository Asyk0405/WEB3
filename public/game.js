const questions = [
    {
        question: "What is the hottest temperature ever recorded on Earth?",
        options: ["56.7°C (134°F)", "50.0°C (122°F)", "60.5°C (141°F)", "45.2°C (113°F)"],
        correct: 0
    },
    {
        question: "Which cloud type is associated with thunderstorms?",
        options: ["Cirrus", "Stratus", "Cumulonimbus", "Cumulus"],
        correct: 2
    },
    {
        question: "What causes the Northern Lights (Aurora Borealis)?",
        options: ["Ice crystals", "Solar wind particles", "Lightning", "Moonlight reflection"],
        correct: 1
    },
    {
        question: "What is the name of the scale used to measure tornado intensity?",
        options: ["Richter Scale", "Saffir-Simpson Scale", "Enhanced Fujita Scale", "Beaufort Scale"],
        correct: 2
    },
    {
        question: "Which type of precipitation forms when raindrops freeze before hitting the ground?",
        options: ["Snow", "Hail", "Sleet", "Freezing rain"],
        correct: 2
    },
    {
        question: "What is the driest place on Earth?",
        options: ["Sahara Desert", "Death Valley", "Atacama Desert", "Antarctic Dry Valleys"],
        correct: 3
    },
    {
        question: "At what wind speed does a tropical storm become a hurricane?",
        options: ["64 km/h", "96 km/h", "119 km/h", "150 km/h"],
        correct: 2
    },
    {
        question: "What weather phenomenon is measured by the Beaufort Scale?",
        options: ["Temperature", "Humidity", "Wind speed", "Precipitation"],
        correct: 2
    },
    {
        question: "Which gas makes up about 78% of Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
        correct: 2
    },
    {
        question: "What is a 'derecho'?",
        options: ["A type of cloud", "A widespread windstorm", "A snow formation", "A weather instrument"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function renderQuestion() {
    const quizContent = document.getElementById('quizContent');
    const question = questions[currentQuestion];

    quizContent.innerHTML = `
        <div class="question-card">
            <div style="text-align: center; color: var(--text-muted); margin-bottom: 1rem;">
                Question ${currentQuestion + 1} of ${questions.length}
            </div>
            <div class="question-text">${question.question}</div>
            <div class="options">
                ${question.options.map((option, index) => `
                    <div class="option" onclick="selectAnswer(${index})">
                        ${option}
                    </div>
                `).join('')}
            </div>
            <div style="text-align: center; margin-top: 2rem;">
                <button class="btn-primary" id="submitBtn" onclick="submitAnswer()" disabled>
                    ${currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                </button>
            </div>
        </div>
    `;

    updateProgress();
}

function selectAnswer(index) {
    selectedAnswer = index;

    // Remove previous selection
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });

    // Add selection to clicked option
    document.querySelectorAll('.option')[index].classList.add('selected');

    // Enable submit button
    document.getElementById('submitBtn').disabled = false;
}

function submitAnswer() {
    const question = questions[currentQuestion];
    const options = document.querySelectorAll('.option');

    // Disable all options
    options.forEach((opt, index) => {
        opt.style.pointerEvents = 'none';
        if (index === question.correct) {
            opt.classList.add('correct');
        } else if (index === selectedAnswer && index !== question.correct) {
            opt.classList.add('incorrect');
        }
    });

    // Check if answer is correct
    if (selectedAnswer === question.correct) {
        score++;
    }

    // Move to next question after delay
    setTimeout(() => {
        currentQuestion++;
        selectedAnswer = null;

        if (currentQuestion < questions.length) {
            renderQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function updateProgress() {
    const progress = ((currentQuestion) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

function showResults() {
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';
    document.getElementById('progressBar').style.width = '100%';

    const percentage = (score / questions.length) * 100;
    document.getElementById('finalScore').textContent = `${score} / ${questions.length}`;

    let message = '';
    if (percentage === 100) {
        message = '🏆 Perfect! You\'re a weather expert!';
    } else if (percentage >= 70) {
        message = '🌟 Great job! You know your weather!';
    } else if (percentage >= 50) {
        message = '☀️ Not bad! Keep learning!';
    } else {
        message = '🌧️ Keep studying! Weather is fascinating!';
    }

    document.getElementById('scoreMessage').textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('resultScreen').style.display = 'none';
    renderQuestion();
}

// Start the quiz
document.addEventListener('DOMContentLoaded', () => {
    renderQuestion();
});
