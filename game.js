// ═══════════════════════════════════════════════════════════════
//  GAME.JS - Real or Fake image game logic
// ═══════════════════════════════════════════════════════════════

/*
  ╔══════════════════════════════════════════════════════════════╗
  ║  HOW TO ADD YOUR OWN IMAGES:                                ║
  ║                                                              ║
  ║  1. Put your images in the public/images/ folder             ║
  ║  2. In each round below, change:                             ║
  ║     imageA.style  →  imageA.src = '/images/your-image.jpg'  ║
  ║     imageB.style  →  imageB.src = '/images/your-image.jpg'  ║
  ║                                                              ║
  ║  3. Set 'real' to 'A' or 'B' (whichever is the real image) ║
  ╚══════════════════════════════════════════════════════════════╝
*/

// ─── Game Data: 5 Rounds ────────────────────────────────────────
// Each round has two images, which one is "real", and an explanation.
// Images use CSS gradients as placeholders — replace with actual image paths!

const rounds = [
  {
    title: 'Round 1: The Portrait',
    imageA: {
      // Replace gradient with: background: "url('/images/round1-a.jpg') center/cover"
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      overlay: '👤',
      label: 'Portrait A'
    },
    imageB: {
      background: 'linear-gradient(135deg, #2d1b69 0%, #11998e 50%, #38ef7d 100%)',
      overlay: '👤',
      label: 'Portrait B'
    },
    real: 'A',   // ← 'A' or 'B' — which image is real?
    explanation: 'AI-generated faces often have subtle flaws: asymmetric ears, blurry backgrounds, weird teeth, or unusual skin textures. Look closely at details that AI tends to get wrong!'
  },
  {
    title: 'Round 2: The Landscape',
    imageA: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      overlay: '🏔️',
      label: 'Landscape A'
    },
    imageB: {
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      overlay: '🏔️',
      label: 'Landscape B'
    },
    real: 'B',
    explanation: 'AI landscapes may have impossible physics — water flowing uphill, trees with no shadows, or structures that defy gravity. Check for logical consistency!'
  },
  {
    title: 'Round 3: The Food',
    imageA: {
      background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      overlay: '🍕',
      label: 'Food Photo A'
    },
    imageB: {
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      overlay: '🍕',
      label: 'Food Photo B'
    },
    real: 'A',
    explanation: 'AI-generated food images often have melting utensils, extra fingers holding items, or text on labels that makes no sense. Zoom into small details!'
  },
  {
    title: 'Round 4: The Animal',
    imageA: {
      background: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
      overlay: '🐱',
      label: 'Animal A'
    },
    imageB: {
      background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      overlay: '🐱',
      label: 'Animal B'
    },
    real: 'B',
    explanation: 'AI animals may have the wrong number of legs, distorted paws, or fur patterns that blend unnaturally into the background. Nature has consistent patterns!'
  },
  {
    title: 'Round 5: The City',
    imageA: {
      background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      overlay: '🏙️',
      label: 'City A'
    },
    imageB: {
      background: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
      overlay: '🏙️',
      label: 'City B'
    },
    real: 'A',
    explanation: 'AI cityscapes often have buildings with impossible architecture, signs with gibberish text, and cars that morph into each other. Look for readable text and structural logic!'
  }
];

// ─── Game State ──────────────────────────────────────────────────
let currentRound = 0;
let score = 0;
let isLocked = false;

// ─── Initialize ──────────────────────────────────────────────────
function initRound() {
  const round = rounds[currentRound];
  
  // Update progress
  const pct = ((currentRound) / rounds.length) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-text').textContent = `Round ${currentRound + 1} of ${rounds.length}`;
  document.getElementById('current-score').textContent = score;
  document.getElementById('total-rounds').textContent = rounds.length;

  // Update instruction
  document.getElementById('game-instruction').innerHTML = 
    `<span style="color:var(--accent-purple)">${round.title}</span><br>Which image is <span class="highlight-cyan">REAL</span>?`;

  // Set images
  const placeholderA = document.getElementById('placeholder-a');
  const placeholderB = document.getElementById('placeholder-b');
  
  placeholderA.style.background = round.imageA.background;
  placeholderA.innerHTML = `<span class="image-label" style="font-size:4rem">${round.imageA.overlay}</span>`;
  
  placeholderB.style.background = round.imageB.background;
  placeholderB.innerHTML = `<span class="image-label" style="font-size:4rem">${round.imageB.overlay}</span>`;

  // Reset card styles
  document.getElementById('image-a').className = 'image-card';
  document.getElementById('image-b').className = 'image-card';
  document.querySelector('.image-card:first-child .image-tag').textContent = round.imageA.label;
  document.querySelector('.image-card:last-child .image-tag').textContent = round.imageB.label;

  // Hide feedback
  document.getElementById('feedback-panel').style.display = 'none';
  document.getElementById('images-container').style.display = 'flex';

  isLocked = false;
}

// ─── Handle Selection ────────────────────────────────────────────
function selectImage(choice) {
  if (isLocked) return;
  isLocked = true;

  const round = rounds[currentRound];
  const isCorrect = choice === round.real;

  if (isCorrect) score++;

  // Visual feedback on cards
  const cardA = document.getElementById('image-a');
  const cardB = document.getElementById('image-b');
  
  cardA.classList.add('disabled');
  cardB.classList.add('disabled');

  if (choice === 'A') {
    cardA.classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');
    if (!isCorrect) cardB.classList.add('correct-answer');
  } else {
    cardB.classList.add(isCorrect ? 'selected-correct' : 'selected-wrong');
    if (!isCorrect) cardA.classList.add('correct-answer');
  }

  // Update score display
  document.getElementById('current-score').textContent = score;

  // Show feedback
  const panel = document.getElementById('feedback-panel');
  panel.style.display = 'block';
  document.getElementById('feedback-icon').textContent = isCorrect ? '✅' : '❌';
  document.getElementById('feedback-title').textContent = isCorrect ? 'Correct! Great eye!' : 'Wrong! The AI fooled you!';
  document.getElementById('feedback-title').style.color = isCorrect ? 'var(--accent-green)' : 'var(--accent-red)';
  document.getElementById('feedback-explanation').textContent = round.explanation;

  // Update button text
  const nextBtn = document.getElementById('next-btn');
  if (currentRound >= rounds.length - 1) {
    nextBtn.textContent = 'See Your Score →';
  } else {
    nextBtn.textContent = 'Next Round →';
  }
}

// ─── Next Round ──────────────────────────────────────────────────
function nextRound() {
  currentRound++;

  if (currentRound >= rounds.length) {
    // Game over
    showGameOver();
  } else {
    initRound();
  }
}

// ─── Game Over ───────────────────────────────────────────────────
function showGameOver() {
  document.getElementById('game-area').style.display = 'none';
  document.querySelector('.progress-bar-container').style.display = 'none';

  const gameOver = document.getElementById('game-over');
  gameOver.style.display = 'block';
  document.getElementById('final-score').textContent = score;

  // Score message
  const pct = (score / rounds.length) * 100;
  let msg = '';
  if (pct === 100) msg = '🏆 Perfect score! You have an incredible eye for detail!';
  else if (pct >= 80) msg = '🎯 Excellent! You can spot most fakes. Stay alert!';
  else if (pct >= 60) msg = '👍 Good job! But AI is getting better — keep practicing!';
  else if (pct >= 40) msg = '😐 Not bad, but deepfakes fooled you a few times.';
  else msg = '😬 AI technology has advanced a lot! Learn the signs in our quiz.';
  
  document.getElementById('score-message').textContent = msg;

  // Update progress bar to 100%
  document.getElementById('progress-bar').style.width = '100%';

  // Save game score for the awareness page
  sessionStorage.setItem('gameScore', score);
  sessionStorage.setItem('totalRounds', rounds.length);
}

// ─── Start! ──────────────────────────────────────────────────────
initRound();
