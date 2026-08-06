/* ==========================================================================
   QUDSIWOOD - LUXURY ADMIN DASHBOARD INTERACTIVE ENGINE
   ========================================================================== */

const QudsiwoodAdmin = {
  activeTab: "overview",

  init: function() {
    this.renderMetrics();
    this.renderTab("overview");
  },

  switchTab: function(tabName) {
    this.activeTab = tabName;
    document.querySelectorAll(".admin-menu-item").forEach(el => {
      el.classList.toggle("active", el.getAttribute("data-tab") === tabName);
    });
    this.renderTab(tabName);
  },

  renderMetrics: function() {
    const lang = localStorage.getItem("qudsiwood_lang") || "ar";
    const metricsContainer = document.getElementById("admin-metrics-row");
    if (!metricsContainer) return;

    metricsContainer.innerHTML = `
      <div class="metric-card">
        <div>
          <div class="metric-val">12,480</div>
          <div class="metric-label">${translations[lang].totalUsers}</div>
        </div>
        <i class="fas fa-users metric-icon" style="color: var(--gold-primary);"></i>
      </div>
      <div class="metric-card">
        <div>
          <div class="metric-val">${QudsiwoodDB.catalog.length + 1540}</div>
          <div class="metric-label">${translations[lang].totalMovies}</div>
        </div>
        <i class="fas fa-film metric-icon" style="color: var(--accent-blue);"></i>
      </div>
      <div class="metric-card">
        <div>
          <div class="metric-val">3,892</div>
          <div class="metric-label">${translations[lang].activeStreams}</div>
        </div>
        <i class="fas fa-play-circle metric-icon" style="color: var(--accent-green);"></i>
      </div>
      <div class="metric-card">
        <div>
          <div class="metric-val">$48,900</div>
          <div class="metric-label">${translations[lang].revenue}</div>
        </div>
        <i class="fas fa-crown metric-icon" style="color: var(--gold-light);"></i>
      </div>
    `;
  },

  renderTab: function(tabName) {
    const mainView = document.getElementById("admin-main-view");
    if (!mainView) return;

    const lang = localStorage.getItem("qudsiwood_lang") || "ar";

    if (tabName === "overview" || tabName === "users") {
      mainView.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.5rem; font-weight: 800; color: var(--gold-primary);">
            <i class="fas fa-users-cog"></i> ${translations[lang].manageUsers}
          </h3>
          <button class="gold-btn" onclick="QudsiwoodAdmin.addNewUserModal()">
            <i class="fas fa-user-plus"></i> ${lang === 'ar' ? 'إضافة مستخدم جديد' : 'Add New User'}
          </button>
        </div>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>${lang === 'ar' ? 'المستخدم' : 'User'}</th>
                <th>${lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</th>
                <th>${lang === 'ar' ? 'الرتبة / الصلاحية' : 'Role'}</th>
                <th>${lang === 'ar' ? 'نوع الباقة' : 'Subscription'}</th>
                <th>${lang === 'ar' ? 'الإجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody>
              ${QudsiwoodDB.users.map(u => `
                <tr>
                  <td style="display: flex; align-items: center; gap: 0.75rem;">
                    <img src="${u.avatar}" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover;">
                    <strong>${u.name}</strong>
                  </td>
                  <td>${u.email}</td>
                  <td><span class="role-badge ${u.roleClass}">${u.role}</span></td>
                  <td><strong style="color: var(--gold-primary);"><i class="fas fa-gem"></i> ${u.tier}</strong></td>
                  <td>
                    <button class="icon-btn" style="width:32px; height:32px;" onclick="window.showToast('تعديل صلاحيات ${u.name}')">
                      <i class="fas fa-edit"></i>
                    </button>
                    <button class="icon-btn" style="width:32px; height:32px; color: var(--accent-red);" onclick="window.showToast('حظر المستخدم ${u.name}')">
                      <i class="fas fa-ban"></i>
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (tabName === "content") {
      mainView.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.5rem; font-weight: 800; color: var(--gold-primary);">
            <i class="fas fa-film"></i> ${translations[lang].manageContent}
          </h3>
          <button class="gold-btn" onclick="window.showToast('إضافة فيلم / مسلسل جديد')">
            <i class="fas fa-plus-circle"></i> ${lang === 'ar' ? 'إضافة عمل سينمائي' : 'Add Media Content'}
          </button>
        </div>
        <div class="cards-grid">
          ${QudsiwoodDB.catalog.map(item => `
            <div class="movie-card">
              <div class="card-poster-wrapper">
                <img src="${item.poster}" class="card-poster">
              </div>
              <div class="card-content">
                <div class="card-title">${lang === 'ar' ? item.titleAr : item.titleEn}</div>
                <div class="card-info">
                  <span>${item.year}</span>
                  <span style="color: var(--gold-primary); font-weight: 700;">★ ${item.rating}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tabName === "logs") {
      mainView.innerHTML = `
        <h3 style="font-size: 1.5rem; font-weight: 800; color: var(--gold-primary); margin-bottom: 1.5rem;">
          <i class="fas fa-shield-alt"></i> ${translations[lang].auditLogs}
        </h3>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>التاريخ والوقت</th>
                <th>نوع الإجراء</th>
                <th>المستخدم</th>
                <th>التفاصيل الفنية Security Audit</th>
              </tr>
            </thead>
            <tbody>
              ${QudsiwoodDB.systemLogs.map(l => `
                <tr>
                  <td style="font-family: monospace;">${l.time}</td>
                  <td><span class="role-badge role-superadmin">${l.action}</span></td>
                  <td>${l.user}</td>
                  <td style="color: var(--accent-green);">${l.details}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  },

  addNewUserModal: function() {
    if (window.showToast) window.showToast("نافذة إضافة مستخدم تم فتحها");
  }
};
