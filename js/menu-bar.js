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
  // Remove existing
  const existing = document.getElementById('about-os-modal');
  if (existing) { existing.remove(); return; }

  const modal = document.createElement('div');
  modal.id = 'about-os-modal';
  modal.style.cssText = `
    position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
    width:380px;background:var(--glass-bg-solid);backdrop-filter:blur(24px);
    border:1px solid var(--glass-border);border-radius:var(--radius-lg);
    padding:2.5rem 2rem;text-align:center;z-index:1500;
    box-shadow:var(--window-shadow-active);
    animation:windowOpen 0.3s var(--ease-out) forwards;
  `;
  modal.innerHTML = `
    <img src="./assets/images/logo.png" style="width:56px;height:56px;border-radius:50%;margin:0 auto 1rem;display:block;" alt="SavageOS"/>
    <h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;margin-bottom:0.25rem;color:var(--text-primary);">SavageOS</h3>
    <p style="font-size:0.75rem;color:var(--accent-primary);font-weight:600;margin-bottom:1.25rem;">Version 1.0 · Built by Robel Amare</p>
    <div style="text-align:left;font-size:0.8rem;color:var(--text-secondary);line-height:1.7;border-top:1px solid var(--border-subtle);padding-top:1rem;">
      <p style="margin-bottom:0.75rem;">The name <strong style="color:var(--text-primary);">SavageOS</strong> comes from my gamertag — <em style="color:var(--accent-primary);">SavageChiwawa</em>. A name earned in countless late-night sessions, clutch plays, and victories that felt like they defied the odds.</p>
      <p style="margin-bottom:0.75rem;">There was a time when gaming was everything — hours melting away in worlds that felt more real than the one outside. The thrill of exploration, the weight of every decision, the quiet satisfaction of mastering something impossibly hard.</p>
      <p style="margin-bottom:0.75rem;">These days, classes and projects have taken that time. The controller gathers dust, but the spirit hasn't faded. I still think about finishing <strong style="color:var(--text-primary);">Elden Ring</strong> — that final boss still waits. And <strong style="color:var(--text-primary);">Blood of the Dawnwalker</strong> is calling.</p>
      <p style="color:var(--text-tertiary);font-style:italic;">One day. The Savage returns.</p>
    </div>
    <button id="about-os-close" style="margin-top:1.25rem;padding:0.4rem 1.5rem;background:var(--accent-primary);color:var(--bg-primary);border:none;border-radius:var(--radius-sm);font-weight:600;font-size:0.8rem;cursor:pointer;">Close</button>
  `;
  document.body.appendChild(modal);

  // Backdrop
  const backdrop = document.createElement('div');
  backdrop.id = 'about-os-backdrop';
  backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:1499;';
  document.body.appendChild(backdrop);

  const close = () => { modal.remove(); backdrop.remove(); };
  document.getElementById('about-os-close').addEventListener('click', close);
  backdrop.addEventListener('click', close);
}
