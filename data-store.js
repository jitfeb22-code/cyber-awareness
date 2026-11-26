// ═══════════════════════════════════════════════════════════════
//  DATA-STORE.JS - localStorage-based data storage
//  Stores all visitor responses so your team can view them
// ═══════════════════════════════════════════════════════════════

const DataStore = {
  STORAGE_KEY: 'cyber_awareness_responses',
  ADMIN_PASSWORD: 'awareness2026', // ← Change this to your team's password!

  // Get all stored entries
  getAll() {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  // Add a new entry
  addEntry(entry) {
    const data = this.getAll();
    data.push(entry);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    return entry;
  },

  // Delete an entry by ID
  deleteEntry(id) {
    let data = this.getAll();
    data = data.filter(e => e.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  },

  // Verify admin password
  verifyPassword(password) {
    return password === this.ADMIN_PASSWORD;
  },

  // Export data as CSV string
  exportCSV() {
    const data = this.getAll();
    const headers = 'ID,Name,Game Score,Quiz Score,Rating,Feedback,Timestamp\n';
    const csv = headers + data.map(d =>
      `${d.id},"${d.visitorName}",${d.gameScore}/${d.totalRounds},${d.quizScore}/${d.totalQuestions},${d.rating},"${(d.feedback || '').replace(/"/g, '""')}",${d.timestamp}`
    ).join('\n');
    return csv;
  },

  // Download CSV file
  downloadCSV() {
    const csv = this.exportCSV();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cyber_awareness_responses.csv';
    a.click();
    URL.revokeObjectURL(url);
  }
};
