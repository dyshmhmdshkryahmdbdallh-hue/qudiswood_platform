/* ==========================================================================
   QUDSIWOOD - INTERACTIVE VIDEO PLAYER CONTROLLER & STREAM ENGINE
   ========================================================================== */

const QudsiwoodPlayer = {
  currentMedia: null,
  activeServerIndex: 0,
  activeQuality: "4K UHD",
  isPlaying: false,

  // Initialize Player View for Selected Item
  loadMedia: function(mediaId) {
    const item = QudsiwoodDB.catalog.find(x => x.id === mediaId) || QudsiwoodDB.catalog[0];
    this.currentMedia = item;
    this.activeServerIndex = 0;

    const videoElem = document.getElementById("main-video-player");
    const playerContainer = document.getElementById("watch-player-section");

    if (playerContainer) {
      playerContainer.scrollIntoView({ behavior: 'smooth' });
    }

    // Set Video Source
    if (videoElem) {
      videoElem.src = item.videoUrl;
      videoElem.load();
    }

    // Render Titles & Meta
    const titleElem = document.getElementById("player-media-title");
    if (titleElem) {
      const currentLang = localStorage.getItem("qudsiwood_lang") || "ar";
      titleElem.textContent = currentLang === "ar" ? item.titleAr : item.titleEn;
    }

    // Render Server Chips
    this.renderServerChips();

    // Render Seasons & Episodes if TV series
    this.renderEpisodesDrawer();

    // Save to Continue Watching
    this.saveContinueWatching(item.id);
  },

  renderServerChips: function() {
    const container = document.getElementById("server-chips-container");
    if (!container || !this.currentMedia || !this.currentMedia.servers) return;

    container.innerHTML = this.currentMedia.servers.map((srv, idx) => `
      <button class="server-chip ${idx === this.activeServerIndex ? 'active' : ''}" onclick="QudsiwoodPlayer.switchServer(${idx})">
        <i class="fas fa-server"></i> ${srv.name} (${srv.quality})
      </button>
    `).join('');
  },

  switchServer: function(idx) {
    if (!this.currentMedia || !this.currentMedia.servers[idx]) return;
    this.activeServerIndex = idx;
    const srv = this.currentMedia.servers[idx];

    const videoElem = document.getElementById("main-video-player");
    if (videoElem) {
      const currentTime = videoElem.currentTime;
      videoElem.src = srv.url;
      videoElem.currentTime = currentTime;
      videoElem.play();
      this.isPlaying = true;
    }

    this.renderServerChips();
    if (window.showToast) {
      window.showToast(`تم التبديل إلى ${srv.name}`);
    }
  },

  renderEpisodesDrawer: function() {
    const container = document.getElementById("episodes-drawer-container");
    if (!container) return;

    if (this.currentMedia && this.currentMedia.type === "tv" && this.currentMedia.seasons) {
      container.style.display = "block";
      const season = this.currentMedia.seasons[0];
      const lang = localStorage.getItem("qudsiwood_lang") || "ar";

      container.innerHTML = `
        <h4 style="margin-bottom: 0.75rem; color: var(--gold-primary);">
          <i class="fas fa-list-ol"></i> ${lang === 'ar' ? 'حلقات الموسم 1' : 'Season 1 Episodes'}
        </h4>
        <div class="episodes-drawer">
          ${season.episodes.map(ep => `
            <div class="episode-card" onclick="QudsiwoodPlayer.loadEpisode('${ep.videoUrl}', '${lang === 'ar' ? ep.titleAr : ep.titleEn}')">
              <i class="fas fa-play-circle" style="font-size: 1.2rem; margin-bottom: 0.3rem;"></i>
              <div style="font-weight: 700; font-size: 0.85rem;">${lang === 'ar' ? ep.titleAr : ep.titleEn}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      container.style.display = "none";
    }
  },

  loadEpisode: function(url, title) {
    const videoElem = document.getElementById("main-video-player");
    if (videoElem) {
      videoElem.src = url;
      videoElem.play();
    }
    const titleElem = document.getElementById("player-media-title");
    if (titleElem) titleElem.textContent = title;
    if (window.showToast) window.showToast(`جاري تشغيل: ${title}`);
  },

  togglePlay: function() {
    const videoElem = document.getElementById("main-video-player");
    const playBtn = document.getElementById("player-play-btn");

    if (!videoElem) return;

    if (videoElem.paused) {
      videoElem.play();
      this.isPlaying = true;
      if (playBtn) playBtn.innerHTML = `<i class="fas fa-pause"></i>`;
    } else {
      videoElem.pause();
      this.isPlaying = false;
      if (playBtn) playBtn.innerHTML = `<i class="fas fa-play"></i>`;
    }
  },

  toggleFullscreen: function() {
    const wrapper = document.getElementById("player-wrapper");
    if (!wrapper) return;

    if (!document.fullscreenElement) {
      wrapper.requestFullscreen().catch(err => console.log(err));
    } else {
      document.exitFullscreen();
    }
  },

  saveContinueWatching: function(id) {
    let list = JSON.parse(localStorage.getItem("qudsiwood_continue") || "[]");
    if (!list.includes(id)) {
      list.unshift(id);
      localStorage.setItem("qudsiwood_continue", JSON.stringify(list.slice(0, 10)));
    }
  }
};
