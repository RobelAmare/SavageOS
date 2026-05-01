/* ============================================
   CHANGELOG — GitHub Commits viewer
   ============================================ */

export const changelogApp = {
  getWindowConfig() {
    return { title: 'System Changelog', width: 480, height: 600, minWidth: 400, minHeight: 500 };
  },

  render() {
    return `<div class="changelog-app" id="changelog-root">
      <div class="changelog-header">
        <div class="cl-icon-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div class="cl-header-text">
          <h2 class="cl-title">System Updates</h2>
          <p class="cl-subtitle">Latest patches from SavageOS</p>
        </div>
      </div>
      <div class="changelog-list" id="changelog-list">
        <div class="cl-loader">
          <div class="cl-spinner"></div>
          <span>Syncing with server...</span>
        </div>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    const listEl = contentEl.querySelector('#changelog-list');

    const updates = [
      { date: 'May 1, 2026', msg: 'System Changelog App: Live GitHub commit history & Liquid Glass UI integration.' },
      { date: 'May 1, 2026', msg: 'Context Menu Update: Toggle music widget action added, widget hidden by default.' },
      { date: 'May 1, 2026', msg: 'UI Polish: Increased window control button sizes and hit-targets for better accessibility.' },
      { date: 'May 1, 2026', msg: 'About App Redesign: Enhanced UI with categories, focus cards, and responsive scaling.' },
      { date: 'May 1, 2026', msg: 'Music Widget: Apple Music-inspired Now Playing widget with interactive controls.' },
      { date: 'May 1, 2026', msg: 'Safari Overhaul: Redesigned browser interface with category tabs and address pill.' },
      { date: 'May 1, 2026', msg: 'System Architecture: Standardized absolute asset paths and wallpaper migration logic.' },
      { date: 'May 1, 2026', msg: 'UI Framework: Enhanced UI components for redesigned About and Safari apps.' },
      { date: 'May 1, 2026', msg: 'Mini-Games: Added Memory Match and 2048 games to the application ecosystem.' },
      { date: 'Apr 30, 2026', msg: 'System Features: Implemented Spotlight search, Snake game, and expanded Terminal commands.' },
      { date: 'Apr 30, 2026', msg: 'Aesthetic Overhaul: Custom Liquid Glass effects for dock/desktop and new Inter typography.' },
      { date: 'Apr 30, 2026', msg: 'SavageOS Genesis: Initialized project structure, base styles, and core desktop UI.' }
    ];

    listEl.innerHTML = '';
    const total = updates.length;

    updates.forEach((update, i) => {
      const patchNum = total - i;
      
      const item = document.createElement('div');
      item.className = 'cl-item';
      item.style.animationDelay = `${i * 0.08}s`; // staggered animation
      
      item.innerHTML = `
        <div class="cl-meta">
          <span class="cl-version">Update ${patchNum}</span>
          <span class="cl-dot">•</span>
          <span class="cl-date">${update.date}</span>
        </div>
        <div class="cl-message">${update.msg}</div>
      `;
      
      listEl.appendChild(item);
    });
  },

  onClose() {},
};
