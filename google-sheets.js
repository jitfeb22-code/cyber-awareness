// ═══════════════════════════════════════════════════════════════
//  GOOGLE-SHEETS.JS - Send responses to Google Sheets
//
//  HOW TO SET UP:
//  1. Create a new Google Sheet
//  2. Go to Extensions → Apps Script
//  3. Paste the code from the setup guide (see below)
//  4. Deploy as Web App
//  5. Copy the Web App URL and paste it below
// ═══════════════════════════════════════════════════════════════

const GoogleSheets = {
  // ★★★ PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE ★★★
  SCRIPT_URL: '', // e.g., 'https://script.google.com/macros/s/ABCDEF.../exec'

  // Send a response to Google Sheets
  async sendToSheet(entry) {
    if (!this.SCRIPT_URL) {
      console.warn('Google Sheets URL not configured. Data saved locally only.');
      return false;
    }

    try {
      const response = await fetch(this.SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          visitorName: entry.visitorName || 'Anonymous',
          gameScore: entry.gameScore,
          quizScore: entry.quizScore,
          totalRounds: entry.totalRounds,
          totalQuestions: entry.totalQuestions,
          feedback: entry.feedback || '',
          rating: entry.rating || 0,
          timestamp: entry.timestamp || new Date().toISOString()
        })
      });
      
      console.log('✅ Data sent to Google Sheets!');
      return true;
    } catch (error) {
      console.error('❌ Failed to send to Google Sheets:', error);
      return false;
    }
  }
};
