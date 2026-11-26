// ═══════════════════════════════════════════════════════════════
//  QUIZ.JS - Cyber Security Quiz logic
// ═══════════════════════════════════════════════════════════════

const questions = [
  {
    question: 'You receive an email from your "bank" saying your account is compromised and you need to click a link immediately. What should you do?',
    options: [
      'Click the link quickly to secure your account',
      'Reply to the email with your password to verify',
      'Ignore the email and contact your bank directly through their official website or phone number',
      'Forward the email to all your friends to warn them'
    ],
    correct: 2,
    explanation: 'Never click links in suspicious emails. Contact your bank directly through their official channels. This is a classic phishing attack that creates urgency to trick you.'
  },
  {
    question: 'What is a "deepfake"?',
    options: [
      'A very deep swimming pool that looks fake',
      'AI-generated realistic fake images, videos, or audio of real people',
      'A deep discount that is actually fake',
      'A type of computer virus that hides deep in your files'
    ],
    correct: 1,
    explanation: 'Deepfakes use AI to create convincing fake media of real people. They can be used to spread misinformation, commit fraud, or damage reputations. Always verify shocking content from multiple sources.'
  },
  {
    question: 'Which of these is the STRONGEST password?',
    options: [
      'password123',
      'MyName2007',
      'P@$$w0rd',
      'Tr33_H0use!Mango#42x'
    ],
    correct: 3,
    explanation: 'Strong passwords are long, unique, and combine uppercase, lowercase, numbers, and symbols. Avoid common words, personal info, or simple substitutions. Use a password manager to remember complex passwords!'
  },
  {
    question: 'You\'re at a café and want to check your bank balance. What\'s the safest approach?',
    options: [
      'Connect to the café\'s free Wi-Fi and log in normally',
      'Ask someone nearby to log in for you',
      'Use your mobile data instead of public Wi-Fi, or use a VPN',
      'Shout your password to a friend so they can check for you'
    ],
    correct: 2,
    explanation: 'Public Wi-Fi is not secure — hackers can intercept your data. Use mobile data or a VPN for sensitive tasks. Never share your login credentials with anyone.'
  },
  {
    question: 'A stranger on social media sends you a message saying you\'ve won a free iPhone. You just need to click a link and enter your details. What do you do?',
    options: [
      'Click the link — free iPhone! 🎉',
      'Share it with friends so they can win too',
      'Enter fake details to see if it\'s real',
      'Ignore and block — it\'s almost certainly a scam'
    ],
    correct: 3,
    explanation: 'If it sounds too good to be true, it probably is! Scammers use fake giveaways to steal personal information. Never click links from unknown senders or enter your details on suspicious sites.'
  }
];

// ─── Quiz State ──────────────────────────────────────────────────
let currentQuestion = 0;
let quizScore = 0;
let isQuizLocked = false;

// ─── Initialize Question ─────────────────────────────────────────
function initQuestion() {
  const q = questions[currentQuestion];

  // Update progress
  const pct = (currentQuestion / questions.length) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-text').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById('quiz-score').textContent = quizScore;
  document.getElementById('quiz-total').textContent = questions.length;

  // Set question
  document.getElementById('question-number').textContent = `Question ${currentQuestion + 1}`;
  document.getElementById('question-text').textContent = q.question;

  // Set options
  const container = document.getElementById('options-container');
  container.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => selectOption(i);
    container.appendChild(btn);
  });

  // Hide feedback
  document.getElementById('quiz-feedback').style.display = 'none';
  isQuizLocked = false;
}

// ─── Handle Option Selection ─────────────────────────────────────
function selectOption(index) {
  if (isQuizLocked) return;
  isQuizLocked = true;

  const q = questions[currentQuestion];
  const isCorrect = index === q.correct;

  if (isCorrect) quizScore++;

  // Highlight options
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach((btn, i) => {
    btn.classList.add('disabled');
    if (i === q.correct) btn.classList.add('correct');
    if (i === index && !isCorrect) btn.classList.add('wrong');
  });

  // Update score
  document.getElementById('quiz-score').textContent = quizScore;

  // Show feedback
  const fb = document.getElementById('quiz-feedback');
  fb.style.display = 'block';
  document.getElementById('quiz-feedback-icon').textContent = isCorrect ? '✅' : '❌';
  document.getElementById('quiz-feedback-text').textContent = q.explanation;
  document.getElementById('quiz-feedback-text').style.color = isCorrect ? 'var(--accent-green)' : 'var(--accent-red)';

  // Update button
  const nextBtn = document.getElementById('quiz-next-btn');
  if (currentQuestion >= questions.length - 1) {
    nextBtn.textContent = 'See Your Results →';
  } else {
    nextBtn.textContent = 'Next Question →';
  }
}

// ─── Next Question ───────────────────────────────────────────────
function nextQuestion() {
  currentQuestion++;

  if (currentQuestion >= questions.length) {
    showQuizOver();
  } else {
    initQuestion();
  }
}

// ─── Quiz Over ───────────────────────────────────────────────────
function showQuizOver() {
  document.getElementById('quiz-area').style.display = 'none';
  document.querySelector('.progress-bar-container').style.display = 'none';

  const quizOver = document.getElementById('quiz-over');
  quizOver.style.display = 'block';
  document.getElementById('final-quiz-score').textContent = quizScore;

  const pct = (quizScore / questions.length) * 100;
  let msg = '';
  if (pct === 100) msg = '🏆 Perfect! You\'re a cyber security expert!';
  else if (pct >= 80) msg = '🎯 Excellent! You know your stuff!';
  else if (pct >= 60) msg = '👍 Good knowledge! Read the tips to learn more.';
  else if (pct >= 40) msg = '😐 You should brush up on cyber safety.';
  else msg = '😬 Cyber threats are real — check out the awareness tips!';

  document.getElementById('quiz-score-message').textContent = msg;

  // Save quiz score
  sessionStorage.setItem('quizScore', quizScore);
  sessionStorage.setItem('totalQuestions', questions.length);
}

// ─── Start! ──────────────────────────────────────────────────────
initQuestion();
