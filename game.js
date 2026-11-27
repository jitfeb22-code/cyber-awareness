// ═══════════════════════════════════════════════════════════════
//  GAME.JS - Real or Fake image game (High-Resolution Photos)
//  Shuffles round order AND swaps Image A/B randomly every play!
// ═══════════════════════════════════════════════════════════════

const roundBank = [
  {
    title: 'The Park Portrait',
    realImg: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Josh_Liljenquist_smiling_lakeside_portrait_at_Firemen%27s_Park.jpg?width=1200',
      fallbackBg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      overlay: '👤'
    },
    fakeImg: {
      src: 'round1-fake.jpg',
      fallbackBg: 'linear-gradient(135deg, #2d1b69 0%, #11998e 50%, #38ef7d 100%)',
      overlay: '👤'
    },
    explanation: 'AI-generated faces often have overly smooth, airbrushed skin, overly uniform lighting/teeth, and synthetic background bokeh. Real photos show natural skin texture and candid lighting.'
  },
  {
    title: 'The Mountain Lake',
    realImg: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Hood_reflected_in_Mirror_Lake,_Oregon.jpg?width=1200',
      fallbackBg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      overlay: '🏔️'
    },
    fakeImg: {
      src: 'round2-fake.jpg',
      fallbackBg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      overlay: '🏔️'
    },
    explanation: 'AI landscapes often look hyper-polished like an HDR painting, with exaggerated symmetry and overly dramatic colors. Real nature photos have natural atmospheric haze and imperfections.'
  },
  {
    title: 'The Pepperoni Pizza',
    realImg: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pepperoni_pizza.jpg?width=1200',
      fallbackBg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      overlay: '🍕'
    },
    fakeImg: {
      src: 'round3-fake.jpg',
      fallbackBg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      overlay: '🍕'
    },
    explanation: 'AI-generated food photos often look too glossy and studio-perfect, with weirdly uniform toppings or melted textures. Zoom in to inspect the crust and cheese!'
  },
  {
    title: 'The Orange Tabby Cat',
    realImg: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Orange_Tabby_Cat_sitting_on_a_couch.jpg?width=1200',
      fallbackBg: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
      overlay: '🐱'
    },
    fakeImg: {
      src: 'round4-fake.jpg',
      fallbackBg: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      overlay: '🐱'
    },
    explanation: 'AI animal photos often feature ultra-symmetrical eyes, idealized studio lighting, and fur or fabric patterns that blend unnaturally. Real pet photos have candid indoor lighting.'
  },
  {
    title: 'The Neon City Street',
    realImg: {
      src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neon-street-in-Tokyo-Japan.jpg?width=1200',
      fallbackBg: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      overlay: '🏙️'
    },
    fakeImg: {
      src: 'round5-fake.jpg',
      fallbackBg: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
      overlay: '🏙️'
    },
    explanation: 'Zoom into the signs and license plates! Real city photos have readable street signs, whereas AI cityscapes often turn small text into gibberish.'
  }
];

// ─── Shuffle & randomize A vs B every play ───────────────────────
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const rounds = shuffleArray(roundBank).map((item, idx) => {
  const realOnA = Math.random() < 0.5;
  return {
    title: `Round ${idx + 1}: ${item.title}`,
    imageA: realOnA ? item.realImg : item.fakeImg,
    imageB: realOnA ? item.fakeImg : item.realImg,
    real: realOnA ? 'A' : 'B',
    explanation: item.explanation
  };
});

// ─── Game State ──────────────────────────────────────────────────
let currentRound = 0;
let score = 0;
let isLocked = false;

// ─── Render single image card (high-res <img> + fallback) ────────
function renderImageSlot(containerEl, imgData, labelText) {
  containerEl.innerHTML = '';
  if (imgData.src) {
    containerEl.style.background = '#0a0e17';
    const img = document.createElement('img');
    img.src = imgData.src;
    img.alt = labelText;
    img.className = 'highres-game-img';
    img.loading = 'eager';
    img.onerror = () => {
      containerEl.style.background = imgData.fallbackBg;
      containerEl.innerHTML = `<span class="image-label" style="font-size:4rem">${imgData.overlay}</span>`;
    };
    containerEl.appendChild(img);

    const zoomBtn = document.createElement('button');
    zoomBtn.type = 'button';
    zoomBtn.className = 'zoom-btn';
    zoomBtn.textContent = '🔍 Zoom';
    zoomBtn.onclick = (e) => {
      e.stopPropagation();
      openZoomModal(imgData.src, labelText);
    };
    containerEl.appendChild(zoomBtn);
  } else {
    containerEl.style.background = imgData.fallbackBg;
    containerEl.innerHTML = `<span class="image-label" style="font-size:4rem">${imgData.overlay}</span>`;
  }
}

function openZoomModal(src, caption) {
  const modal = document.getElementById('zoom-modal');
  if (!modal) return;
  document.getElementById('zoom-modal-img').src = src;
  document.getElementById('zoom-modal-caption').textContent = caption;
  modal.style.display = 'flex';
}

function closeZoomModal() {
  const modal = document.getElementById('zoom-modal');
  if (modal) modal.style.display = 'none';
}

// ─── Initialize Round ────────────────────────────────────────────
function initRound() {
  const round = rounds[currentRound];

  const pct = (currentRound / rounds.length) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-text').textContent = `Round ${currentRound + 1} of ${rounds.length}`;
  document.getElementById('current-score').textContent = score;
  document.getElementById('total-rounds').textContent = rounds.length;

  document.getElementById('game-instruction').innerHTML =
    `<span style="color:var(--accent-purple)">${round.title}</span><br>Which image is <span class="highlight-cyan">REAL</span>?`;

  renderImageSlot(document.getElementById('placeholder-a'), round.imageA, 'Image A');
  renderImageSlot(document.getElementById('placeholder-b'), round.imageB, 'Image B');

  document.getElementById('image-a').className = 'image-card';
  document.getElementById('image-b').className = 'image-card';
  document.querySelector('#image-a .image-tag').textContent = 'Image A';
  document.querySelector('#image-b .image-tag').textContent = 'Image B';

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

  document.getElementById('current-score').textContent = score;

  const panel = document.getElementById('feedback-panel');
  panel.style.display = 'block';
  document.getElementById('feedback-icon').textContent = isCorrect ? '✅' : '❌';
  document.getElementById('feedback-title').textContent = isCorrect ? 'Correct! Great eye!' : 'Wrong! The AI fooled you!';
  document.getElementById('feedback-title').style.color = isCorrect ? 'var(--accent-green)' : 'var(--accent-red)';
  document.getElementById('feedback-explanation').textContent = round.explanation;

  const nextBtn = document.getElementById('next-btn');
  nextBtn.textContent = currentRound >= rounds.length - 1 ? 'See Your Score →' : 'Next Round →';
}

// ─── Next Round ──────────────────────────────────────────────────
function nextRound() {
  currentRound++;
  if (currentRound >= rounds.length) {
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

  const pct = (score / rounds.length) * 100;
  let msg = '';
  if (pct === 100) msg = '🏆 Perfect score! You have an incredible eye for detail!';
  else if (pct >= 80) msg = '🎯 Excellent! You can spot most fakes. Stay alert!';
  else if (pct >= 60) msg = '👍 Good job! But AI is getting better — keep practicing!';
  else if (pct >= 40) msg = '😐 Not bad, but deepfakes fooled you a few times.';
  else msg = '😬 AI technology has advanced a lot! Learn the signs in our quiz.';

  document.getElementById('score-message').textContent = msg;
  document.getElementById('progress-bar').style.width = '100%';

  sessionStorage.setItem('gameScore', score);
  sessionStorage.setItem('totalRounds', rounds.length);
}

// ─── Start! ──────────────────────────────────────────────────────
initRound();
