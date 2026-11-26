// ═══════════════════════════════════════════════════════════════
//  MAIN.JS - Matrix background + QR Code + utilities
// ═══════════════════════════════════════════════════════════════

// ─── Matrix Rain Background ─────────────────────────────────────
(function initMatrix() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:<>?/~アイウエオカキクケコサシスセソ';
  const fontSize = 14;
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(10, 14, 23, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00e5ff';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ─── QR Code Generation ─────────────────────────────────────────
(function initQR() {
  const qrContainer = document.getElementById('qr-code');
  if (!qrContainer) return;

  // Wait for QRCode library to load
  function tryGenerateQR() {
    if (typeof QRCode !== 'undefined') {
      const siteURL = window.location.origin;
      new QRCode(qrContainer, {
        text: siteURL,
        width: 180,
        height: 180,
        colorDark: '#0a0e17',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      });
    } else {
      // Library not loaded yet, show placeholder
      qrContainer.innerHTML = `
        <div style="width:180px;height:180px;display:flex;align-items:center;justify-content:center;color:#666;font-size:0.8rem;text-align:center;">
          QR Code<br>(requires internet for library)
        </div>
      `;
    }
  }

  // Small delay to let CDN script load
  if (typeof QRCode !== 'undefined') {
    tryGenerateQR();
  } else {
    setTimeout(tryGenerateQR, 1000);
  }
})();
