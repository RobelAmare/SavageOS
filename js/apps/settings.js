/* ============================================
   SETTINGS — Theme, wallpaper, preferences
   ============================================ */

const wallpapers = [
  { id: 'surreal-cherry', label: 'Surreal Cherry', src: './assets/surreal-cherry-3840x2160-26233.jpg' },
  { id: 'star-wars',      label: 'Star Wars',      src: './assets/star-wars-the-3840x2160-26292.jpg' },
  { id: 'dandelion',      label: 'Dandelion',       src: './assets/dandelion-flower-3840x2160-26268.jpg' },
];

export const settingsApp = {
  getWindowConfig() {
    return { title: 'Settings', width: 460, height: 480, minWidth: 380, minHeight: 350 };
  },

  render() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    return `<div class="settings-app">
      <div class="app-header"><h2>Settings</h2><p>Customize your experience</p></div>

      <div class="settings-group">
        <div class="settings-group-title">Appearance</div>
        <div class="settings-row">
          <span class="settings-row-label">Dark Mode</span>
          <div class="toggle ${isDark ? 'active' : ''}" id="settings-darkmode"></div>
        </div>
        <div class="settings-row">
          <span class="settings-row-label">Reduce Animations</span>
          <div class="toggle" id="settings-reduce-motion"></div>
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-group-title">Wallpaper</div>
        <div class="wallpaper-grid" id="wallpaper-grid">
          ${wallpapers.map((w, i) => `
            <div class="wallpaper-option ${i === 0 ? 'active' : ''}" data-wallpaper="${w.id}" title="${w.label}" style="background-image:url('${w.src}');background-size:cover;background-position:center;"></div>
          `).join('')}
        </div>
      </div>

      <div class="settings-group">
        <div class="settings-group-title">About</div>
        <div class="settings-row">
          <span class="settings-row-label">Version</span>
          <span style="color:var(--text-tertiary);font-size:var(--text-xs)">SavageOS 1.0</span>
        </div>
        <div class="settings-row">
          <span class="settings-row-label">Built by</span>
          <span style="color:var(--text-tertiary);font-size:var(--text-xs)">Robel Amare</span>
        </div>
        <div class="settings-row">
          <span class="settings-row-label">Reset First Visit</span>
          <button id="settings-reset" style="padding:4px 12px;background:var(--accent-muted);color:var(--bg-primary);border:none;border-radius:var(--radius-sm);font-size:var(--text-xxs);font-weight:600;cursor:pointer;">Reset</button>
        </div>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    // Dark mode toggle
    const darkToggle = contentEl.querySelector('#settings-darkmode');
    darkToggle.addEventListener('click', () => {
      darkToggle.classList.toggle('active');
      const isNowDark = darkToggle.classList.contains('active');
      document.documentElement.setAttribute('data-theme', isNowDark ? '' : 'light');
      localStorage.setItem('savageos-theme', isNowDark ? 'dark' : 'light');
    });

    // Reduce motion toggle
    const motionToggle = contentEl.querySelector('#settings-reduce-motion');
    motionToggle.addEventListener('click', () => {
      motionToggle.classList.toggle('active');
      document.body.classList.toggle('reduce-motion', motionToggle.classList.contains('active'));
    });

    // Wallpaper selector
    const wallpaperEl = document.getElementById('desktop-wallpaper');
    const wallpaperGrid = contentEl.querySelector('#wallpaper-grid');
    wallpaperGrid.querySelectorAll('.wallpaper-option').forEach(opt => {
      opt.addEventListener('click', () => {
        wallpaperGrid.querySelectorAll('.wallpaper-option').forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        const wp = wallpapers.find(w => w.id === opt.dataset.wallpaper);
        if (wp && wallpaperEl) {
          wallpaperEl.style.backgroundImage = `url('${wp.src}')`;
          wallpaperEl.style.backgroundSize = 'cover';
          wallpaperEl.style.backgroundPosition = 'center';
          localStorage.setItem('savageos-wallpaper', wp.src);
        }
      });
    });

    // Apply saved wallpaper
    const savedWp = localStorage.getItem('savageos-wallpaper');
    if (savedWp && wallpaperEl) {
      wallpaperEl.style.backgroundImage = `url('${savedWp}')`;
      wallpaperEl.style.backgroundSize = 'cover';
      wallpaperEl.style.backgroundPosition = 'center';
      // Mark the active thumbnail
      wallpaperGrid.querySelectorAll('.wallpaper-option').forEach(o => {
        const wp = wallpapers.find(w => w.src === savedWp);
        if (wp && o.dataset.wallpaper === wp.id) o.classList.add('active');
        else o.classList.remove('active');
      });
    }

    // Reset first visit
    contentEl.querySelector('#settings-reset').addEventListener('click', () => {
      localStorage.removeItem('savageos-booted');
      localStorage.removeItem('savageos-theme');
      location.reload();
    });

    // Apply saved theme on load
    const saved = localStorage.getItem('savageos-theme');
    if (saved === 'light') {
      darkToggle.classList.remove('active');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  },

  onClose() {},
};
