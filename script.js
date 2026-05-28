// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Scroll to introduction section on homepage
function scrollToIntro() {
    const introSection = document.querySelector('.intro');
    if (introSection) {
        introSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Flip card functionality
function flipCard(card) {
    card.classList.toggle('flipped');
}

// Add scroll effect to navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.function-card, .stat-card, .division-card, .fact-card');
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Initialize quiz if on quiz page
    if (document.getElementById('quiz-container')) {
        initQuiz();
    }
});

// Add active state to navigation links
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.opacity = '0.7';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.opacity = '1';
        }
    });
});

// QUIZ FUNCTIONALITY

const quizQuestions = [
    {
        question: "How many bones are in an adult human body?",
        options: ["186", "206", "216", "226"],
        correct: 1
    },
    {
        question: "What is the longest and strongest bone in the human body?",
        options: ["Humerus", "Tibia", "Femur", "Radius"],
        correct: 2
    },
    {
        question: "Which bone protects the brain?",
        options: ["Skull", "Vertebrae", "Sternum", "Ribs"],
        correct: 0
    },
    {
        question: "How many bones does a newborn baby have?",
        options: ["206", "250", "270", "300"],
        correct: 2
    },
    {
        question: "What is the smallest bone in the human body?",
        options: ["Stapes", "Incus", "Malleus", "Phalanges"],
        correct: 0
    },
    {
        question: "Which skeletal division contains the skull and rib cage?",
        options: ["Appendicular skeleton", "Axial skeleton", "Pelvic skeleton", "Central skeleton"],
        correct: 1
    },
    {
        question: "What substance is produced in the bone marrow?",
        options: ["Calcium", "Blood cells", "Collagen", "Cartilage"],
        correct: 1
    },
    {
        question: "How many bones are in the human hand?",
        options: ["21", "23", "27", "30"],
        correct: 2
    },
    {
        question: "Approximately how often does your skeleton completely replace itself?",
        options: ["Every 5 years", "Every 10 years", "Every 15 years", "Every 20 years"],
        correct: 1
    },
    {
        question: "What percentage of bones in your body are in your hands and feet?",
        options: ["30%", "40%", "50%", "60%"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function initQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    displayQuestion();
}

function displayQuestion() {
    const questionCard = document.getElementById('question-card');
    const resultsCard = document.getElementById('results-card');
    
    questionCard.classList.remove('hidden');
    resultsCard.classList.add('hidden');
    
    const question = quizQuestions[currentQuestion];
    
    document.getElementById('question-number').textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    const nextButton = document.getElementById('next-button');
    nextButton.disabled = true;
    nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? 'See Results' : 'Next Question';
    
    selectedAnswer = null;
}

function selectAnswer(index) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = index;
    const question = quizQuestions[currentQuestion];
    const options = document.querySelectorAll('.option');
    
    options.forEach((option, i) => {
        option.classList.add('disabled');
        if (i === question.correct) {
            option.classList.add('correct');
        } else if (i === selectedAnswer) {
            option.classList.add('incorrect');
        }
    });
    
    if (selectedAnswer === question.correct) {
        score++;
    }
    
    document.getElementById('next-button').disabled = false;
}

function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizQuestions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const questionCard = document.getElementById('question-card');
    const resultsCard = document.getElementById('results-card');
    
    questionCard.classList.add('hidden');
    resultsCard.classList.remove('hidden');
    
    const percentage = Math.round((score / quizQuestions.length) * 100);
    
    document.getElementById('score-percentage').textContent = percentage + '%';
    document.getElementById('score-number').textContent = score;
    document.getElementById('total-questions').textContent = quizQuestions.length;
    
    let message = '';
    if (percentage === 100) {
        message = 'Perfect score! You have excellent knowledge of the skeletal system!';
    } else if (percentage >= 80) {
        message = 'Great job! You have a strong understanding of the skeletal system.';
    } else if (percentage >= 60) {
        message = 'Good effort! Keep learning to improve your knowledge.';
    } else {
        message = 'Keep studying! Review the content and try again.';
    }
    
    document.getElementById('score-message').textContent = message;
}

function restartQuiz() {
    initQuiz();
}