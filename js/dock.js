/* ============================================
   DOCK — Magnification, click handling
   ============================================ */

export function initDock(OS) {
  const dock = document.getElementById('dock');
  if (!dock) return;

  const items = dock.querySelectorAll('.dock-item');
  const MAX_DIST = 120;
  const MAX_SCALE = 1.4;

  /* ── Click to open app ── */
  items.forEach(item => {
    let debounce = false;
    item.addEventListener('click', () => {
      if (debounce) return;
      debounce = true;
      setTimeout(() => { debounce = false; }, 300);

      const appId = item.dataset.app;
      const existing = OS.windowManager?.findByApp(appId);

      // Bounce animation
      item.classList.add('bouncing');
      setTimeout(() => item.classList.remove('bouncing'), 500);

      if (existing) {
        if (existing.isMinimized) {
          // Restore minimized window
          OS.windowManager.restore(existing.id);
        } else {
          // Window is open & visible — minimize it (toggle off)
          OS.windowManager.minimize(existing.id);
          item.classList.remove('active');
          item.classList.add('active'); // keep dot, just minimize
        }
        return;
      }

      // Not open at all — launch it
      OS.openApp(appId);
    });

    // Keyboard support
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  /* ── Magnification on hover ── */
  dock.addEventListener('mousemove', (e) => {
    const dockRect = dock.getBoundingClientRect();
    const mouseX = e.clientX;

    items.forEach(item => {
      const itemRect = item.getBoundingClientRect();
      const itemCenterX = itemRect.left + itemRect.width / 2;
      const distance = Math.abs(mouseX - itemCenterX);

      if (distance < MAX_DIST) {
        const scale = 1 + (MAX_SCALE - 1) * Math.cos((distance / MAX_DIST) * Math.PI * 0.5);
        item.style.transform = `scale(${scale})`;
      } else {
        item.style.transform = 'scale(1)';
      }
    });
  });

  dock.addEventListener('mouseleave', () => {
    items.forEach(item => {
      item.style.transform = 'scale(1)';
    });
  });
}
