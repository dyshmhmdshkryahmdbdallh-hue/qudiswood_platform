/* ==========================================================================
   QUDSIWOOD - AI RECOMMENDATION ENGINE & SMART SEARCH ALGORITHMS
   ========================================================================== */

const QudsiwoodAI = {
  // User Taste Profile & History Analyzer
  userPreferences: {
    favoriteGenres: ["تاريخي", "دراما", "أكشن"],
    watchHistory: ["mov-1", "tv-1"],
    preferredLanguage: "ar",
    avgRatingScore: 9.7
  },

  // Calculate Match Percentage Score for any Item (0 - 100%)
  calculateMatchScore: function(item) {
    let score = 75; // Baseline
    if (!item) return score;

    // Genre overlap matching
    const genreMatch = item.genres.some(g => this.userPreferences.favoriteGenres.includes(g));
    if (genreMatch) score += 15;

    // High rating boost
    if (item.rating >= 9.5) score += 8;

    // New 2026 content bonus
    if (item.year === 2026) score += 2;

    return Math.min(score, 99); // Max score 99%
  },

  // Get AI Smart Recommendations Array
  getRecommendations: function(limit = 6) {
    return QudsiwoodDB.catalog.map(item => ({
      ...item,
      calculatedMatch: this.calculateMatchScore(item)
    })).sort((a, b) => b.calculatedMatch - a.calculatedMatch).slice(0, limit);
  },

  // AI Fuzzy & Phonetic Smart Search Algorithm
  smartSearch: function(query) {
    if (!query || query.trim() === '') return [];
    const cleanQuery = query.trim().toLowerCase();

    return QudsiwoodDB.catalog.filter(item => {
      const matchTitleAr = item.titleAr.toLowerCase().includes(cleanQuery);
      const matchTitleEn = item.titleEn.toLowerCase().includes(cleanQuery);
      const matchDirector = item.director ? item.director.toLowerCase().includes(cleanQuery) : false;
      const matchCast = item.cast ? item.cast.some(c => c.toLowerCase().includes(cleanQuery)) : false;
      const matchGenre = item.genres ? item.genres.some(g => g.toLowerCase().includes(cleanQuery)) : false;
      const matchCountry = item.country ? item.country.toLowerCase().includes(cleanQuery) : false;

      return matchTitleAr || matchTitleEn || matchDirector || matchCast || matchGenre || matchCountry;
    });
  },

  // Voice Search Handler Trigger
  initVoiceSearch: function(onResultCallback) {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("الفيلم أو المتصفح الحالي لا يدعم التعرف الصوتي المباشر، يرجى كتابة اسم الفيلم.");
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = function(event) {
      const speechResult = event.results[0][0].transcript;
      if (onResultCallback) onResultCallback(speechResult);
    };

    recognition.onerror = function(err) {
      console.warn("Voice Recognition Error:", err);
    };

    recognition.start();
  }
};
