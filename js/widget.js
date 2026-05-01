/* ============================================================
   NOW PLAYING WIDGET — controller
   ============================================================ */

const TRACKS = [
  { title: 'Deep Focus',        artist: 'Flow State · Robel Amare',        time: '4:22' },
  { title: 'Hire Me 🎯',        artist: 'ft. Your Company · 2025',          time: '3:14' },
  { title: 'Check the Projects',artist: 'Built Different Records',           time: '5:01' },
  { title: 'Open to Work 🚀',   artist: 'The Opportunity EP · Season 2',    time: '2:58' },
  { title: "Let's Connect! 👋", artist: 'linkedin.com/in/robel · DM anytime', time: '∞:∞∞' },
  { title: 'Read the README 📄',artist: 'Right-click → About SavageOS',     time: '1:30' },
  { title: 'Nothing Here 😅',   artist: 'You found the end · Nice try tho', time: '0:01' },
];

let currentIdx = 0;
let isPlaying  = true;

function swapText(el, newText) {
  el.classList.remove('np-changing');
  void el.offsetWidth; // force reflow to restart animation
  el.textContent = newText;
  el.classList.add('np-changing');
  el.addEventListener('animationend', () => el.classList.remove('np-changing'), { once: true });
}

function applyTrack(idx, titleEl, artistEl, timeEl) {
  const t = TRACKS[idx];
  swapText(titleEl, t.title);
  swapText(artistEl, t.artist);
  if (timeEl) timeEl.textContent = t.time;
}

export function initWidget() {
  const widget    = document.getElementById('np-widget');
  const playBtn   = document.getElementById('np-play');
  const prevBtn   = document.getElementById('np-prev');
  const nextBtn   = document.getElementById('np-next');
  const titleEl   = widget?.querySelector('.np-title');
  const artistEl  = widget?.querySelector('.np-artist');
  const timeEl    = document.getElementById('np-time-cur');
  const iconPause = playBtn?.querySelector('.np-icon-pause');
  const iconPlay  = playBtn?.querySelector('.np-icon-play');

  if (!widget || !playBtn || !titleEl || !artistEl) return;

  /* ── Play / Pause ── */
  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    widget.classList.toggle('np-paused', !isPlaying);
    iconPause.style.display = isPlaying  ? '' : 'none';
    iconPlay.style.display  = !isPlaying ? '' : 'none';
  });

  /* ── Previous ── */
  prevBtn.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + TRACKS.length) % TRACKS.length;
    applyTrack(currentIdx, titleEl, artistEl, timeEl);
  });

  /* ── Next ── */
  nextBtn.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % TRACKS.length;
    applyTrack(currentIdx, titleEl, artistEl, timeEl);
  });
}
