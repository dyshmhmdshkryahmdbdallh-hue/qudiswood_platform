/* ==========================================================================
   QUDSIWOOD - APPLICATION CORE ROUTER & UI STATE MANAGER
   ========================================================================== */

const QudsiwoodApp = {
  currentLang: "ar",
  currentTheme: "dark",
  currentView: "home",
  activeCategory: "all",
  favoritesList: [],
  watchLaterList: [],

  init: function() {
    // Load Saved State
    this.currentLang = localStorage.getItem("qudsiwood_lang") || "ar";
    this.currentTheme = localStorage.getItem("qudsiwood_theme") || "dark";
    this.favoritesList = JSON.parse(localStorage.getItem("qudsiwood_favs") || "[]");
    this.watchLaterList = JSON.parse(localStorage.getItem("qudsiwood_later") || "[]");

    // Apply Lang & Dir
    this.applyLanguage(this.currentLang);
    this.applyTheme(this.currentTheme);

    // Render Home View
    this.renderView("home");

    // Navbar Scroll Listener
    window.addEventListener("scroll", () => {
      const nav = document.getElementById("main-navbar");
      if (nav) {
        nav.classList.toggle("scrolled", window.scrollY > 50);
      }
    });

    // PWA Service Worker Registration
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js')
        .then(() => console.log("Qudsiwood ServiceWorker Registered"))
        .catch(err => console.warn("SW Error:", err));
    }
  },

  // Toggle Language between Arabic (RTL) & English (LTR)
  toggleLanguage: function() {
    this.currentLang = this.currentLang === "ar" ? "en" : "ar";
    localStorage.setItem("qudsiwood_lang", this.currentLang);
    this.applyLanguage(this.currentLang);
    this.renderView(this.currentView);
    window.showToast(this.currentLang === "ar" ? "تم التحويل إلى اللغة العربية" : "Switched to English");
  },

  applyLanguage: function(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Update static DOM elements with data-i18n
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    const searchInput = document.getElementById("global-search-input");
    if (searchInput) {
      searchInput.placeholder = translations[lang].searchPlaceholder;
    }
  },

  // Toggle Theme Dark / Light
  toggleTheme: function() {
    this.currentTheme = this.currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("qudsiwood_theme", this.currentTheme);
    this.applyTheme(this.currentTheme);
  },

  applyTheme: function(theme) {
    if (theme === "light") {
      document.body.classList.add("light-mode");
    } else {
      document.body.classList.remove("light-mode");
    }
  },

  // View Router (40+ pages handled dynamically)
  renderView: function(viewName, filterType = null) {
    this.currentView = viewName;
    const appContainer = document.getElementById("app-main-content");
    if (!appContainer) return;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Update active navbar links
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link.getAttribute("data-view") === viewName);
    });

    const lang = this.currentLang;

    if (viewName === "home") {
      this.renderHomeView(appContainer);
    } else if (["movies", "tv", "anime", "doc", "program"].includes(viewName)) {
      this.renderCatalogView(appContainer, viewName);
    } else if (viewName === "watch") {
      this.renderWatchView(appContainer, filterType); // filterType is media ID
    } else if (viewName === "favorites") {
      this.renderSavedView(appContainer, "favorites");
    } else if (viewName === "watchLater") {
      this.renderSavedView(appContainer, "watchLater");
    } else if (viewName === "admin") {
      this.renderAdminView(appContainer);
    } else if (viewName === "about") {
      this.renderAboutView(appContainer);
    } else if (viewName === "contact") {
      this.renderContactView(appContainer);
    } else if (viewName === "pricing") {
      this.renderPricingView(appContainer);
    } else {
      this.renderCatalogView(appContainer, "all");
    }
  },

  renderHomeView: function(container) {
    const lang = this.currentLang;
    const heroMedia = QudsiwoodDB.catalog[0];
    const recs = QudsiwoodAI.getRecommendations(6);

    container.innerHTML = `
      <!-- Hero Banner -->
      <section class="hero-banner">
        <div class="hero-backdrop" style="background-image: url('${heroMedia.backdrop}');"></div>
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <div class="vip-tag"><i class="fas fa-crown"></i> ${translations[lang].vipBadge}</div>
          <h1 class="hero-title gold-gradient-text">${lang === 'ar' ? heroMedia.titleAr : heroMedia.titleEn}</h1>
          <div class="hero-meta">
            <span class="meta-match"><i class="fas fa-magic"></i> ${heroMedia.match}% ${translations[lang].matchScore}</span>
            <span class="meta-badge">${heroMedia.year}</span>
            <span class="meta-badge" style="border-color: var(--gold-primary); color: var(--gold-primary);">${heroMedia.quality}</span>
            <span class="meta-badge">${heroMedia.duration}</span>
            <span style="color: var(--gold-primary); font-weight:700;">★ ${heroMedia.rating}</span>
          </div>
          <p class="hero-desc">${lang === 'ar' ? heroMedia.descAr : heroMedia.descEn}</p>
          <div class="hero-buttons">
            <button class="gold-btn" onclick="QudsiwoodApp.renderView('watch', '${heroMedia.id}')">
              <i class="fas fa-play"></i> ${translations[lang].watchNow}
            </button>
            <button class="outline-btn" onclick="QudsiwoodApp.toggleFavorite('${heroMedia.id}')">
              <i class="fas fa-heart"></i> ${translations[lang].addFavorite}
            </button>
          </div>
        </div>
      </section>

      <!-- Category Filter Pills -->
      <div class="container" style="margin-top: 2rem;">
        <div class="category-pills">
          <button class="category-pill active" onclick="QudsiwoodApp.filterGenre('all', this)">${lang === 'ar' ? 'الكل' : 'All'}</button>
          ${QudsiwoodDB.genres.map(g => `<button class="category-pill" onclick="QudsiwoodApp.filterGenre('${g}', this)">${g}</button>`).join('')}
        </div>
      </div>

      <!-- AI Smart Recommendations Row -->
      <section class="container section-padding">
        <div class="section-header">
          <h2 class="section-title">
            <span class="gold-gradient-text">${translations[lang].aiRecommendedTitle}</span>
          </h2>
          <span style="color: var(--accent-green); font-size: 0.9rem; font-weight:700;">
            <i class="fas fa-brain"></i> AI Precision Match
          </span>
        </div>
        <div class="cards-grid" id="catalog-grid">
          ${recs.map(item => this.createCardHTML(item)).join('')}
        </div>
      </section>
    `;
  },

  renderCatalogView: function(container, type) {
    const lang = this.currentLang;
    const items = type === "all" ? QudsiwoodDB.catalog : QudsiwoodDB.catalog.filter(x => x.type === type);

    const titleMap = {
      movies: translations[lang].movies,
      tv: translations[lang].tvShows,
      anime: translations[lang].anime,
      doc: translations[lang].docs,
      program: translations[lang].programs
    };

    container.innerHTML = `
      <section class="container section-padding" style="padding-top: 7rem;">
        <div class="section-header">
          <h2 class="section-title">${titleMap[type] || translations[lang].movies}</h2>
        </div>
        <div class="cards-grid">
          ${items.map(item => this.createCardHTML(item)).join('')}
        </div>
      </section>
    `;
  },

  renderWatchView: function(container, mediaId) {
    container.innerHTML = `
      <div class="container watch-page-container" id="watch-player-section">
        <div class="player-main-wrapper" id="player-wrapper">
          <video id="main-video-player" class="custom-video-element" controls poster="${QudsiwoodDB.catalog[0].backdrop}">
            <source src="${QudsiwoodDB.catalog[0].videoUrl}" type="video/mp4">
          </video>
          <div class="player-overlay-controls">
            <div class="player-top-bar">
              <h3 class="player-title" id="player-media-title">Qudsiwood Stream</h3>
              <div class="vip-tag" style="margin:0;"><i class="fas fa-crown"></i> 4K VIP</div>
            </div>
            <div class="player-center-play" onclick="QudsiwoodPlayer.togglePlay()">
              <i class="fas fa-play"></i>
            </div>
            <div class="player-bottom-bar">
              <div class="player-progress-container">
                <div class="player-progress-bar"></div>
              </div>
              <div class="player-control-row">
                <div class="player-left-controls">
                  <button class="icon-btn" onclick="QudsiwoodPlayer.togglePlay()"><i class="fas fa-play" id="player-play-btn"></i></button>
                  <span class="time-display">00:00 / 02:15:00</span>
                </div>
                <div class="player-right-controls">
                  <button class="icon-btn" onclick="QudsiwoodPlayer.toggleFullscreen()"><i class="fas fa-expand"></i></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="server-selector-bar">
          <strong style="color: var(--gold-primary);"><i class="fas fa-server"></i> ${translations[this.currentLang].server}:</strong>
          <div id="server-chips-container" style="display:flex; gap:0.5rem; flex-wrap:wrap;"></div>
        </div>

        <div id="episodes-drawer-container"></div>
      </div>
    `;

    setTimeout(() => {
      QudsiwoodPlayer.loadMedia(mediaId);
    }, 100);
  },

  renderSavedView: function(container, type) {
    const lang = this.currentLang;
    const listIds = type === "favorites" ? this.favoritesList : this.watchLaterList;
    const items = QudsiwoodDB.catalog.filter(x => listIds.includes(x.id));

    container.innerHTML = `
      <section class="container section-padding" style="padding-top: 7rem;">
        <div class="section-header">
          <h2 class="section-title">${type === 'favorites' ? translations[lang].favorites : translations[lang].watchLater}</h2>
        </div>
        ${items.length === 0 ? `
          <div style="text-align: center; padding: 4rem 0; color: var(--text-muted);">
            <i class="fas fa-folder-open" style="font-size: 3rem; margin-bottom: 1rem; color: var(--gold-primary);"></i>
            <p>${lang === 'ar' ? 'لا توجد عناصر محفوظة حالياً' : 'No saved items found'}</p>
          </div>
        ` : `
          <div class="cards-grid">
            ${items.map(item => this.createCardHTML(item)).join('')}
          </div>
        `}
      </section>
    `;
  },

  renderAdminView: function(container) {
    container.innerHTML = `
      <div class="admin-wrapper">
        <div class="admin-sidebar">
          <div class="admin-menu-item active" data-tab="overview" onclick="QudsiwoodAdmin.switchTab('overview')">
            <i class="fas fa-chart-line"></i> <span>نظرة عامة والتحليلات</span>
          </div>
          <div class="admin-menu-item" data-tab="users" onclick="QudsiwoodAdmin.switchTab('users')">
            <i class="fas fa-users-cog"></i> <span>إدارة المستخدمين</span>
          </div>
          <div class="admin-menu-item" data-tab="content" onclick="QudsiwoodAdmin.switchTab('content')">
            <i class="fas fa-film"></i> <span>إدارة الأفلام والمحتوى</span>
          </div>
          <div class="admin-menu-item" data-tab="logs" onclick="QudsiwoodAdmin.switchTab('logs')">
            <i class="fas fa-shield-alt"></i> <span>سجلات الأمان Security Logs</span>
          </div>
        </div>
        <div class="admin-content">
          <div id="admin-metrics-row" class="metrics-grid"></div>
          <div id="admin-main-view"></div>
        </div>
      </div>
    `;

    setTimeout(() => {
      QudsiwoodAdmin.init();
    }, 100);
  },

  renderAboutView: function(container) {
    const lang = this.currentLang;
    container.innerHTML = `
      <section class="container section-padding" style="padding-top: 7rem;">
        <div class="glass-panel" style="padding: 3rem; text-align: center; max-width: 900px; margin: 0 auto;">
          <h1 class="gold-gradient-text" style="font-size: 2.5rem; font-weight: 900; margin-bottom: 1rem;">
            Q U D S I W O O D
          </h1>
          <p style="font-size: 1.2rem; color: var(--gold-light); font-weight: 700; margin-bottom: 2rem;">
            ⋆｡°✩ سينما القدسي ✩°｡⋆
          </p>
          <p style="font-size: 1.1rem; line-height: 1.8; color: var(--text-muted); margin-bottom: 2rem;">
            ${translations[lang].siteSubTitle} - تأسست عام 2026 على يد <strong>م. محمد شكري أحمد عبدالله القدسي</strong> لتكون الوجهة الأولى والتجربة السينمائية الفاخرة لعشاق السينما والفن العربي والعالمي.
          </p>
          <div style="display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap;">
            <div><i class="fas fa-envelope" style="color: var(--gold-primary);"></i> ${translations[lang].email}</div>
            <div><i class="fas fa-phone" style="color: var(--gold-primary);"></i> ${translations[lang].phone}</div>
            <div><i class="fab fa-instagram" style="color: var(--gold-primary);"></i> ${translations[lang].instagram}</div>
          </div>
        </div>
      </section>
    `;
  },

  renderContactView: function(container) {
    const lang = this.currentLang;
    container.innerHTML = `
      <section class="container section-padding" style="padding-top: 7rem;">
        <div class="glass-panel" style="padding: 3rem; max-width: 700px; margin: 0 auto;">
          <h2 class="gold-gradient-text" style="font-size: 2rem; font-weight: 800; margin-bottom: 1.5rem; text-align: center;">
            ${translations[lang].contactUs}
          </h2>
          <form onsubmit="event.preventDefault(); window.showToast('تم إرسال رسالتكم بنجاح إلى م. محمد القدسي');">
            <div style="margin-bottom: 1.25rem;">
              <label style="display:block; margin-bottom:0.5rem; font-weight:600;">الاسم الكامل</label>
              <input type="text" required style="width:100%; padding:0.8rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:var(--bg-tertiary); color:#fff;">
            </div>
            <div style="margin-bottom: 1.25rem;">
              <label style="display:block; margin-bottom:0.5rem; font-weight:600;">البريد الإلكتروني</label>
              <input type="email" required style="width:100%; padding:0.8rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:var(--bg-tertiary); color:#fff;">
            </div>
            <div style="margin-bottom: 1.5rem;">
              <label style="display:block; margin-bottom:0.5rem; font-weight:600;">الرسالة</label>
              <textarea rows="4" required style="width:100%; padding:0.8rem; border-radius:var(--radius-sm); border:1px solid var(--border-light); background:var(--bg-tertiary); color:#fff;"></textarea>
            </div>
            <button class="gold-btn" type="submit" style="width:100%; justify-content:center;">إرسال الآن</button>
          </form>
        </div>
      </section>
    `;
  },

  renderPricingView: function(container) {
    container.innerHTML = `
      <section class="container section-padding" style="padding-top: 7rem;">
        <div style="text-align: center; margin-bottom: 3rem;">
          <h1 class="gold-gradient-text" style="font-size: 2.5rem; font-weight: 900;">باقات العضوية السينمائية Qudsiwood VIP</h1>
          <p style="color: var(--text-muted);">اختر الباقة المناسبة لك واستمتع ببث 4K وتجربة خالية من الإعلانات</p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
          <div class="glass-panel" style="padding: 2rem; text-align: center;">
            <h3>مجاني Free</h3>
            <div style="font-size: 2.5rem; font-weight: 900; color: var(--gold-primary); margin: 1rem 0;">$0</div>
            <p>مشاهدة بدقة 720p مع إعلانات</p>
            <button class="outline-btn" style="margin-top: 1.5rem; width: 100%; justify-content: center;">الباقة الحالية</button>
          </div>
          <div class="glass-panel" style="padding: 2rem; text-align: center; border-color: var(--gold-primary); box-shadow: var(--shadow-gold);">
            <div class="vip-tag">الأكثر طلباً</div>
            <h3>Premium 1080p</h3>
            <div style="font-size: 2.5rem; font-weight: 900; color: var(--gold-primary); margin: 1rem 0;">$9.99 / شهر</div>
            <p>دقة FHD بدون إعلانات + 2 جهاز</p>
            <button class="gold-btn" style="margin-top: 1.5rem; width: 100%; justify-content: center;" onclick="window.showToast('تمت ترقية الحساب بنجاح')">اشترك الآن</button>
          </div>
          <div class="glass-panel" style="padding: 2rem; text-align: center;">
            <h3>VIP Royal 4K</h3>
            <div style="font-size: 2.5rem; font-weight: 900; color: var(--gold-primary); margin: 1rem 0;">$19.99 / شهر</div>
            <p>دقة 4K HDR + صوت سينمائي + 5 أجهزة</p>
            <button class="gold-btn" style="margin-top: 1.5rem; width: 100%; justify-content: center;" onclick="window.showToast('تمت ترقية الحساب بنجاح')">اشترك VIP</button>
          </div>
        </div>
      </section>
    `;
  },

  createCardHTML: function(item) {
    const lang = this.currentLang;
    const title = lang === 'ar' ? item.titleAr : item.titleEn;
    const isFav = this.favoritesList.includes(item.id);

    return `
      <div class="movie-card" onclick="QudsiwoodApp.renderView('watch', '${item.id}')">
        <div class="card-poster-wrapper">
          <span class="card-badge-quality">${item.quality}</span>
          <span class="card-rating-tag">★ ${item.rating}</span>
          <img src="${item.poster}" class="card-poster" alt="${title}" loading="lazy">
          <div class="card-overlay-actions">
            <div class="play-icon-circle"><i class="fas fa-play"></i></div>
            <div style="display:flex; gap:0.5rem;" onclick="event.stopPropagation()">
              <button class="icon-btn" onclick="QudsiwoodApp.toggleFavorite('${item.id}')" style="${isFav ? 'color: var(--accent-red); border-color: var(--accent-red);' : ''}">
                <i class="fas fa-heart"></i>
              </button>
              <button class="icon-btn" onclick="QudsiwoodApp.toggleWatchLater('${item.id}')">
                <i class="fas fa-bookmark"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="card-content">
          <div class="card-title">${title}</div>
          <div class="card-info">
            <span>${item.year}</span>
            <span style="color: var(--accent-green); font-weight: 700;">${item.match}% توافق</span>
          </div>
        </div>
      </div>
    `;
  },

  toggleFavorite: function(id) {
    if (this.favoritesList.includes(id)) {
      this.favoritesList = this.favoritesList.filter(x => x !== id);
      window.showToast("تمت الإزالة من المفضلة");
    } else {
      this.favoritesList.push(id);
      window.showToast("تمت الإضافة للمفضلة");
    }
    localStorage.setItem("qudsiwood_favs", JSON.stringify(this.favoritesList));
    if (this.currentView === "favorites") this.renderSavedView(document.getElementById("app-main-content"), "favorites");
  },

  toggleWatchLater: function(id) {
    if (this.watchLaterList.includes(id)) {
      this.watchLaterList = this.watchLaterList.filter(x => x !== id);
      window.showToast("تمت الإزالة من قائمة المشاهدة لاحقاً");
    } else {
      this.watchLaterList.push(id);
      window.showToast("تم التخزين لمشاهدته لاحقاً");
    }
    localStorage.setItem("qudsiwood_later", JSON.stringify(this.watchLaterList));
  },

  filterGenre: function(genre, btn) {
    document.querySelectorAll(".category-pill").forEach(el => el.classList.remove("active"));
    if (btn) btn.classList.add("active");

    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    if (genre === "all") {
      grid.innerHTML = QudsiwoodAI.getRecommendations(6).map(item => this.createCardHTML(item)).join('');
    } else {
      const filtered = QudsiwoodDB.catalog.filter(x => x.genres.includes(genre));
      grid.innerHTML = filtered.map(item => this.createCardHTML(item)).join('');
    }
  },

  openSearch: function() {
    const modal = document.getElementById("search-modal");
    if (modal) {
      modal.classList.add("active");
      document.getElementById("global-search-input").focus();
    }
  },

  closeSearch: function() {
    const modal = document.getElementById("search-modal");
    if (modal) modal.classList.remove("active");
  },

  handleSearchInput: function(query) {
    const resultsContainer = document.getElementById("search-results-list");
    if (!resultsContainer) return;

    if (!query || query.trim() === "") {
      resultsContainer.innerHTML = "";
      return;
    }

    const results = QudsiwoodAI.smartSearch(query);
    const lang = this.currentLang;

    resultsContainer.innerHTML = results.map(item => `
      <div class="search-item" onclick="QudsiwoodApp.closeSearch(); QudsiwoodApp.renderView('watch', '${item.id}');">
        <img src="${item.poster}" class="search-item-poster">
        <div>
          <div style="font-weight:700; font-size:1rem; color:var(--text-main);">${lang === 'ar' ? item.titleAr : item.titleEn}</div>
          <div style="font-size:0.8rem; color:var(--text-muted);">${item.year} • ${item.genres.join(', ')}</div>
        </div>
      </div>
    `).join('');
  }
};

// Global Toast Notification Helper
window.showToast = function(msg) {
  let container = document.getElementById("global-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "global-toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fas fa-info-circle" style="color: var(--gold-primary);"></i> <span>${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
};

// Global DOM Ready Init
document.addEventListener("DOMContentLoaded", () => {
  QudsiwoodApp.init();
});
