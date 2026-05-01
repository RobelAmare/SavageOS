/* ============================================
   MENU BAR — Clock, active app name
   ============================================ */

export function initMenuBar(OS) {
  const clock = document.getElementById('menubar-clock');
  const logo = document.getElementById('menubar-logo');
  const spotlight = document.getElementById('spotlight-trigger');

  /* ── Live clock ── */
  function updateClock() {
    const now = new Date();
    const opts = { weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: true };
    clock.textContent = now.toLocaleString('en-US', opts);
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ── Logo click → About SavageOS ── */
  if (logo) {
    logo.addEventListener('click', () => showAboutOS());
  }

  /* ── Spotlight trigger ── */
  if (spotlight) {
    spotlight.addEventListener('click', () => {
      // TODO: Spotlight overlay (Phase 5)
    });
  }
}

/* ── About SavageOS Modal ── */
function showAboutOS() {
  // Toggle off if already open
  const existing = document.getElementById('about-os-modal');
  if (existing) { existing.remove(); document.getElementById('about-os-backdrop')?.remove(); return; }

  /* ── Backdrop ── */
  const backdrop = document.createElement('div');
  backdrop.id = 'about-os-backdrop';
  document.body.appendChild(backdrop);

  /* ── Modal ── */
  const modal = document.createElement('div');
  modal.id = 'about-os-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'About SavageOS');
  modal.innerHTML = `
    <div class="aom-header">
      <div class="aom-logo-wrap">
        <img src="/images/logo.png" class="aom-logo" alt="SavageOS logo"/>
        <div class="aom-logo-ring"></div>
      </div>
      <h2 class="aom-title">SavageOS</h2>
      <p class="aom-version">Version 1.0 &nbsp;·&nbsp; Built by Robel Amare</p>
    </div>
    <div class="aom-body">
      <p>The name <strong>SavageOS</strong> comes from my gamertag —
         <em>SavageChiwawa</em>. A name earned in countless late-night sessions,
         clutch plays, and victories that felt like they defied the odds.</p>
      <p>There was a time when gaming was everything — hours melting away in
         worlds that felt more real than the one outside. The thrill of
         exploration, the weight of every decision, the quiet satisfaction of
         mastering something impossibly hard.</p>
      <p>These days, classes and projects have taken that time. The controller
         gathers dust, but the spirit hasn't faded. I still think about finishing
         <strong>Elden Ring</strong> — that final boss still waits. And
         <strong>Blood of the Dawnwalker</strong> is calling.</p>
      <p class="aom-epilogue">One day. The Savage returns.</p>
    </div>
    <div class="aom-footer">
      <button id="about-os-close" class="aom-close-btn">Close</button>
    </div>
  `;
  document.body.appendChild(modal);

  // Animate in (next frame so CSS transition fires)
  requestAnimationFrame(() => modal.classList.add('aom--open'));

  const close = () => {
    modal.classList.remove('aom--open');
    backdrop.classList.remove('aom-backdrop--open');
    setTimeout(() => { modal.remove(); backdrop.remove(); }, 280);
  };

  document.getElementById('about-os-close').addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onKey); }
  });

  // Animate backdrop in
  requestAnimationFrame(() => backdrop.classList.add('aom-backdrop--open'));
}
