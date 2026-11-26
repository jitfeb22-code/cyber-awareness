// ═══════════════════════════════════════════════════════════════
//  ADMIN.JS - Team Dashboard logic
// ═══════════════════════════════════════════════════════════════

let adminPassword = '';

// ─── Login ───────────────────────────────────────────────────────
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const pwd = document.getElementById('admin-password').value;

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pwd })
    });

    if (res.ok) {
      adminPassword = pwd;
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('dashboard').style.display = 'block';
      loadData();
    } else {
      document.getElementById('login-error').style.display = 'block';
      document.getElementById('admin-password').value = '';
      document.getElementById('admin-password').focus();
    }
  } catch (err) {
    alert('Could not connect to server. Make sure the server is running.');
    console.error(err);
  }
});

// ─── Load Data ───────────────────────────────────────────────────
async function loadData() {
  try {
    const res = await fetch('/api/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPassword })
    });

    const result = await res.json();
    if (result.success) {
      renderDashboard(result.data);
    }
  } catch (err) {
    console.error('Failed to load data:', err);
  }
}

// ─── Render Dashboard ────────────────────────────────────────────
function renderDashboard(data) {
  // Stats
  const total = data.length;
  const avgGame = total > 0 ? Math.round(data.reduce((s, d) => s + (d.gameScore / d.totalRounds) * 100, 0) / total) : 0;
  const avgQuiz = total > 0 ? Math.round(data.reduce((s, d) => s + (d.quizScore / d.totalQuestions) * 100, 0) / total) : 0;
  const ratedEntries = data.filter(d => d.rating > 0);
  const avgRating = ratedEntries.length > 0 ? (ratedEntries.reduce((s, d) => s + d.rating, 0) / ratedEntries.length).toFixed(1) : '—';

  document.getElementById('stat-visitors').textContent = total;
  document.getElementById('stat-avg-game').textContent = avgGame + '%';
  document.getElementById('stat-avg-quiz').textContent = avgQuiz + '%';
  document.getElementById('stat-avg-rating').textContent = avgRating + (ratedEntries.length > 0 ? ' ★' : '');

  // Table
  const tbody = document.getElementById('table-body');
  tbody.innerHTML = '';

  if (data.length === 0) {
    document.getElementById('no-data').style.display = 'block';
    return;
  }
  document.getElementById('no-data').style.display = 'none';

  // Show newest first
  const sorted = [...data].reverse();

  sorted.forEach((entry, i) => {
    const tr = document.createElement('tr');
    
    const time = new Date(entry.timestamp);
    const timeStr = time.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) + ' ' +
                    time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

    const stars = entry.rating > 0 ? '★'.repeat(entry.rating) + '☆'.repeat(5 - entry.rating) : '—';

    tr.innerHTML = `
      <td>${sorted.length - i}</td>
      <td style="color:var(--text-primary)">${escapeHtml(entry.visitorName)}</td>
      <td>${entry.gameScore}/${entry.totalRounds}</td>
      <td>${entry.quizScore}/${entry.totalQuestions}</td>
      <td style="color:var(--accent-yellow)">${stars}</td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${escapeHtml(entry.feedback)}">${escapeHtml(entry.feedback) || '—'}</td>
      <td style="font-size:0.8rem">${timeStr}</td>
      <td><button class="delete-btn" onclick="deleteEntry('${entry.id}')">🗑️</button></td>
    `;
    tbody.appendChild(tr);
  });
}

// ─── Delete Entry ────────────────────────────────────────────────
async function deleteEntry(id) {
  if (!confirm('Delete this response?')) return;

  try {
    await fetch('/api/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPassword, id })
    });
    loadData();
  } catch (err) {
    console.error('Delete failed:', err);
  }
}

// ─── Export CSV ──────────────────────────────────────────────────
async function exportCSV() {
  try {
    const res = await fetch('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPassword })
    });

    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'responses.csv';
      a.click();
      URL.revokeObjectURL(url);
    }
  } catch (err) {
    console.error('Export failed:', err);
  }
}

// ─── Refresh ─────────────────────────────────────────────────────
function refreshData() {
  loadData();
}

// ─── Logout ──────────────────────────────────────────────────────
function logout() {
  adminPassword = '';
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('admin-password').value = '';
  document.getElementById('login-error').style.display = 'none';
}

// ─── Utility ─────────────────────────────────────────────────────
function escapeHtml(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
