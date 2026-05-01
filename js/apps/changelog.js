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

    fetch('https://api.github.com/repos/RobelAmare/SavageOS/commits')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data) || data.length === 0) throw new Error('No commits found');
        
        // Reverse array to count up if we want older = Patch 1, but usually 
        // we want latest at top. So if we show latest at top, Patch N is the latest.
        // Let's count from bottom up.
        const total = data.length;
        
        listEl.innerHTML = '';
        
        data.forEach((commitObj, i) => {
          const patchNum = total - i;
          const msg = commitObj.commit.message.split('\n')[0]; // First line only
          const dateStr = new Date(commitObj.commit.author.date).toLocaleDateString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
          });
          
          const item = document.createElement('div');
          item.className = 'cl-item';
          item.style.animationDelay = `${i * 0.08}s`; // staggered animation
          
          item.innerHTML = `
            <div class="cl-patch-badge">Patch ${patchNum}</div>
            <div class="cl-content">
              <div class="cl-message">${msg}</div>
              <div class="cl-date">${dateStr}</div>
            </div>
          `;
          
          listEl.appendChild(item);
        });
      })
      .catch(err => {
        listEl.innerHTML = `
          <div class="cl-error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <p>Could not load updates.</p>
          </div>
        `;
        console.error('Changelog fetch error:', err);
      });
  },

  onClose() {},
};
