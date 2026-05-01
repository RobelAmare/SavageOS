/* ============================================
   SETTINGS — Theme, wallpaper, preferences
   ============================================ */

// All paths are root-absolute (/...) so they resolve correctly on Vercel
// after Vite copies the assets/ folder to the build root (publicDir:'assets').
const wallpapers = [
  { id: 'surreal-cherry', label: 'Surreal Cherry', src: '/surreal-cherry-3840x2160-26233.jpg', type: 'image' },
  { id: 'star-wars',      label: 'Star Wars',      src: '/star-wars-the-3840x2160-26292.jpg',  type: 'image' },
  { id: 'dandelion',      label: 'Dandelion',       src: '/dandelion-flower-3840x2160-26268.jpg', type: 'image' },
];

const liveWallpapers = [
  {
    id: 'hf-live',
    label: 'HF Live',
    src: '/videos/hf_20260331_074327_a4d6275d-82d9-4c83-bfbe-f1fb2213c17c.mp4',
    poster: null,
    type: 'video',
  },
];

/* ── One-time localStorage path migration ──────────────────────────────────
   Converts old './assets/...' paths saved by earlier versions to the new
   root-absolute '/...' format so returning visitors' wallpapers still load. */
(function migrateWallpaperPaths() {
  const key = 'savageos-wallpaper';
  const saved = localStorage.getItem(key);
  if (saved && saved.startsWith('./assets/')) {
    localStorage.setItem(key, saved.replace('./assets', ''));
  }
})();

/* ── Video wallpaper helpers ── */
function getOrCreateVideoEl() {
  let v = document.getElementById('savage-video-wallpaper');
  if (!v) {
    v = document.createElement('video');
    v.id = 'savage-video-wallpaper';
    v.style.cssText = `
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
      display: none;
    `;
    v.autoplay = true;
    v.loop = true;
    v.muted = true;
    v.playsInline = true;
    const wallpaperEl = document.getElementById('desktop-wallpaper');
    if (wallpaperEl) wallpaperEl.appendChild(v);
  }
  return v;
}

function applyVideoWallpaper(src) {
  const wallpaperEl = document.getElementById('desktop-wallpaper');
  const videoEl = getOrCreateVideoEl();
  videoEl.src = src;
  videoEl.style.display = 'block';
  videoEl.play().catch(() => {});
  if (wallpaperEl) wallpaperEl.style.backgroundImage = 'none';
  localStorage.setItem('savageos-wallpaper-type', 'video');
  localStorage.setItem('savageos-wallpaper', src);
}

function applyImageWallpaper(src) {
  const wallpaperEl = document.getElementById('desktop-wallpaper');
  const videoEl = document.getElementById('savage-video-wallpaper');
  if (videoEl) {
    videoEl.pause();
    videoEl.style.display = 'none';
  }
  if (wallpaperEl) {
    wallpaperEl.style.backgroundImage = `url('${src}')`;
    wallpaperEl.style.backgroundSize = 'cover';
    wallpaperEl.style.backgroundPosition = 'center';
  }
  localStorage.setItem('savageos-wallpaper-type', 'image');
  localStorage.setItem('savageos-wallpaper', src);
}

/* Restore wallpaper on boot */
export function restoreWallpaper() {
  const type = localStorage.getItem('savageos-wallpaper-type') || 'image';
  const src  = localStorage.getItem('savageos-wallpaper');
  if (!src) return;
  if (type === 'video') applyVideoWallpaper(src);
  else applyImageWallpaper(src);
}

export const settingsApp = {
  getWindowConfig() {
    return { title: 'Settings', width: 500, height: 560, minWidth: 400, minHeight: 420 };
  },

  render() {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    const savedSrc  = localStorage.getItem('savageos-wallpaper') || wallpapers[0].src;
    const savedType = localStorage.getItem('savageos-wallpaper-type') || 'image';

    return `<div class="settings-app">
      <div class="app-header"><h2>Settings</h2><p>Customize your experience</p></div>

      <!-- Appearance -->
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

      <!-- Still Wallpapers -->
      <div class="settings-group">
        <div class="settings-group-title">Wallpaper</div>
        <div class="wallpaper-grid" id="wallpaper-grid">
          ${wallpapers.map(w => `
            <div class="wallpaper-option ${savedType === 'image' && savedSrc === w.src ? 'active' : ''}"
                 data-wallpaper="${w.id}" data-src="${w.src}" data-type="image"
                 title="${w.label}">
              <img class="wallpaper-thumb" src="${w.src}" alt="${w.label}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;" />
              <div class="wallpaper-loader" data-src="${w.src}">
                <svg class="wallpaper-progress-ring" viewBox="0 0 36 36" width="36" height="36">
                  <circle class="wallpaper-ring-bg" cx="18" cy="18" r="14" />
                  <circle class="wallpaper-ring-fill" cx="18" cy="18" r="14" />
                </svg>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Live Wallpapers -->
      <div class="settings-group">
        <div class="settings-group-title">
          Live Wallpapers
          <span style="margin-left:8px;font-size:0.7rem;font-weight:600;padding:2px 8px;background:rgba(196,149,106,0.15);border:1px solid rgba(196,149,106,0.3);border-radius:20px;color:var(--accent-primary);">VIDEO</span>
        </div>
        <div class="wallpaper-grid" id="live-wallpaper-grid">
          ${liveWallpapers.map(w => `
            <div class="wallpaper-option wallpaper-live ${savedType === 'video' && savedSrc === w.src ? 'active' : ''}"
                 data-wallpaper="${w.id}" data-src="${w.src}" data-type="video"
                 title="${w.label}">
              <div class="wallpaper-live-badge">▶ Live</div>
              <video class="wallpaper-video-thumb" src="${w.src}" muted loop preload="metadata"
                     style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"
                     onmouseenter="this.play()" onmouseleave="this.pause()"></video>
              <div class="wallpaper-loader wallpaper-loader--video" data-src="${w.src}">
                <svg class="wallpaper-progress-ring" viewBox="0 0 36 36" width="36" height="36">
                  <circle class="wallpaper-ring-bg" cx="18" cy="18" r="14" />
                  <circle class="wallpaper-ring-fill" cx="18" cy="18" r="14" />
                </svg>
                <span class="wallpaper-loader-pct">0%</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- About -->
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

    // Unified wallpaper click handler (covers both grids)
    const allOptions = contentEl.querySelectorAll('.wallpaper-option');
    allOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        allOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        const type = opt.dataset.type;
        const src  = opt.dataset.src;
        if (type === 'video') applyVideoWallpaper(src);
        else applyImageWallpaper(src);
      });
    });

    // ── Loading progress rings ──────────────────────────────────────────
    const CIRCUMFERENCE = 2 * Math.PI * 14; // r=14

    function setRingProgress(loaderEl, pct) {
      const fill = loaderEl.querySelector('.wallpaper-ring-fill');
      const pctEl = loaderEl.querySelector('.wallpaper-loader-pct');
      if (!fill) return;
      const offset = CIRCUMFERENCE * (1 - pct / 100);
      fill.style.strokeDashoffset = offset;
      if (pctEl) pctEl.textContent = Math.round(pct) + '%';
    }

    function markLoaderDone(loaderEl) {
      setRingProgress(loaderEl, 100);
      loaderEl.classList.add('wallpaper-loader--done');
    }

    // Image thumbnails
    contentEl.querySelectorAll('.wallpaper-thumb').forEach(img => {
      const src    = img.src;
      const loader = img.closest('.wallpaper-option').querySelector('.wallpaper-loader');
      if (!loader) return;

      if (img.complete && img.naturalWidth > 0) {
        markLoaderDone(loader);
        return;
      }

      // Fake incremental progress while the image downloads
      let fakeProgress = 0;
      const fakeInterval = setInterval(() => {
        fakeProgress = Math.min(fakeProgress + Math.random() * 8, 85);
        setRingProgress(loader, fakeProgress);
      }, 180);

      img.addEventListener('load', () => {
        clearInterval(fakeInterval);
        markLoaderDone(loader);
      }, { once: true });

      img.addEventListener('error', () => {
        clearInterval(fakeInterval);
        loader.classList.add('wallpaper-loader--error');
      }, { once: true });
    });

    // Video thumbnail — track buffered ranges
    contentEl.querySelectorAll('.wallpaper-video-thumb').forEach(video => {
      const loader = video.closest('.wallpaper-option').querySelector('.wallpaper-loader--video');
      if (!loader) return;

      function updateVideoProgress() {
        if (!video.duration) return;
        let buffered = 0;
        for (let i = 0; i < video.buffered.length; i++) {
          buffered += video.buffered.end(i) - video.buffered.start(i);
        }
        const pct = Math.min((buffered / video.duration) * 100, 100);
        setRingProgress(loader, pct);
      }

      video.addEventListener('progress', updateVideoProgress);
      video.addEventListener('canplaythrough', () => {
        markLoaderDone(loader);
      }, { once: true });

      // Kick off metadata fetch so progress fires
      if (video.readyState >= 4) markLoaderDone(loader);
    });

    // Apply saved theme on load
    const saved = localStorage.getItem('savageos-theme');
    if (saved === 'light') {
      darkToggle.classList.remove('active');
      document.documentElement.setAttribute('data-theme', 'light');
    }

    // Reset
    contentEl.querySelector('#settings-reset').addEventListener('click', () => {
      localStorage.removeItem('savageos-booted');
      localStorage.removeItem('savageos-theme');
      localStorage.removeItem('savageos-wallpaper');
      localStorage.removeItem('savageos-wallpaper-type');
      location.reload();
    });
  },

  onClose() {},
};
