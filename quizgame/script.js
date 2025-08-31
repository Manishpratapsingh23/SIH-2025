let questions = [
    {
        scenarioImage: "assests/image1.jpeg",
        animationTime: 3000,
        question: "What is the best action to take during an earthquake indoors?",
        options: [
            { text: "Run to the nearest exit.", points: 0 },
            { text: "Stand under a door frame.", points: 1 },
            { text: "Drop to the ground, take cover under sturdy furniture, and hold on.", points: 4 },
            { text: "Position yourself next to a wall away from windows.", points: 2 }
        ]
    },
    {
        scenarioImage: "assests/image2.jpeg",
        animationTime: 3000,
        question: "What should you do if you encounter smoke in a building fire?",
        options: [
            { text: "Stay low to the ground and crawl to the nearest exit.", points: 4 },
            { text: "Feel the door for heat before opening it and proceed carefully.", points: 2 },
            { text: "Call for help and wait for rescuers to arrive.", points: 1 },
            { text: "Run upright through the smoke to get out as fast as possible.", points: 0 }
        ]
    },
    {
        scenarioImage: "assests/image3.jpeg",
        animationTime: 3000,
        question: "What is the best action during a flash flood while outdoors?",
        options: [
            { text: "Climb to higher ground immediately.", points: 4 },
            { text: "Stay where you are and wait for water to recede.", points: 0 },
            { text: "Try to swim to safety.", points: 1 },
            { text: "Find a sturdy tree to hold onto.", points: 2 }
        ]
    },
    {
        scenarioImage: "assests/image4.jpeg",
        animationTime: 3000,
        question: "What should you do if you encounter a tornado warning while at home?",
        options: [
            { text: "Go to a basement or an interior room on the lowest floor.", points: 4 },
            { text: "Open all windows to equalize pressure.", points: 0 },
            { text: "Stand near a window to observe the tornado.", points: 1 },
            { text: "Hide under a heavy piece of furniture in any room.", points: 2 }
        ]
    },
    {
        scenarioImage: "assests/image5.jpeg",
        animationTime: 3000,
        question: "What is the best response during a power outage in a winter storm?",
        options: [
            { text: "Use a gas stove to heat the house.", points: 0 },
            { text: "Stay warm with blankets and move to a single room.", points: 4 },
            { text: "Light candles throughout the house for warmth.", points: 1 },
            { text: "Go outside to stay warm by moving around.", points: 2 }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let email = '';

function startQuiz() {
    email = document.getElementById('email').value;
    if (!email) {
        alert('Please enter your Gmail.');
        return;
    }
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    selectedOption = null;
    const q = questions[currentQuestionIndex];
    const scenarioImg = document.getElementById('scenario');
    const questionDiv = document.getElementById('question');
    const optionsDiv = document.getElementById('options');
    const timerDiv = document.getElementById('timer');

    scenarioImg.src = q.scenarioImage;
    scenarioImg.style.display = 'block';
    questionDiv.style.display = 'none';
    optionsDiv.style.display = 'none';
    timerDiv.textContent = '10';

    setTimeout(() => {
        scenarioImg.style.display = 'none';
        questionDiv.textContent = q.question;
        questionDiv.style.display = 'block';

        optionsDiv.innerHTML = '';
        q.options.forEach((opt, i) => {
            const optionBtn = document.createElement('div');
            optionBtn.className = 'option';
            optionBtn.textContent = `${String.fromCharCode(65 + i)}: ${opt.text}`;
            optionBtn.onclick = () => {
                if (selectedOption !== null) return;
                selectedOption = opt.points;
                Array.from(optionsDiv.children).forEach(btn => btn.style.opacity = 0.5);
                optionBtn.style.opacity = 1;
            };
            optionsDiv.appendChild(optionBtn);
        });
        optionsDiv.style.display = 'block';

        startTimer();
    }, q.animationTime);
}

function startTimer() {
    let timeLeft = 10;
    const timerDiv = document.getElementById('timer');
    timerDiv.textContent = timeLeft;

    const interval = setInterval(() => {
        timeLeft--;
        timerDiv.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(interval);
            if (selectedOption !== null) {
                score += selectedOption;
            }
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                loadQuestion();
            } else {
                endQuiz();
            }
        }
    }, 1000);
}

function endQuiz() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';
    document.getElementById('score').textContent = score;
    downloadJSON();
}

function downloadJSON() {
    const data = {
        email: email,
        score: score,
        date: new Date().toISOString()
    };
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quiz_results.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}