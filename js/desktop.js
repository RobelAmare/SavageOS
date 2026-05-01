/* ============================================
   DESKTOP — Icons, right-click context menu
   ============================================ */

export function initDesktop(OS) {
  const desktop = document.getElementById('desktop-content');
  const contextMenu = document.getElementById('context-menu');

  /* ── Desktop icon double-click ── */
  document.querySelectorAll('.desktop-icon').forEach(icon => {
    icon.addEventListener('dblclick', () => {
      const appId = icon.dataset.app;
      OS.openApp(appId);
    });

    icon.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const appId = icon.dataset.app;
        OS.openApp(appId);
      }
    });

    // Single click to select
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
      icon.classList.add('selected');
    });
  });

  /* ── Click desktop to deselect ── */
  desktop.addEventListener('click', (e) => {
    if (e.target === desktop || e.target.classList.contains('desktop-content')) {
      document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
    }
  });

  /* ── Right-click context menu ── */
  desktop.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    contextMenu.style.left = e.clientX + 'px';
    contextMenu.style.top = e.clientY + 'px';
    // Clamp to viewport
    const rect = contextMenu.getBoundingClientRect();
    if (e.clientX + 180 > window.innerWidth) contextMenu.style.left = (e.clientX - 180) + 'px';
    if (e.clientY + 120 > window.innerHeight) contextMenu.style.top = (e.clientY - 120) + 'px';
    contextMenu.classList.add('visible');
  });

  document.addEventListener('click', () => {
    contextMenu.classList.remove('visible');
  });

  /* ── Context menu actions ── */
  contextMenu.querySelectorAll('.context-menu-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = item.dataset.action;
      contextMenu.classList.remove('visible');

      if (action === 'about-os') {
        document.getElementById('menubar-logo').click();
      } else if (action === 'change-wallpaper') {
        OS.openApp('settings');
      } else if (action === 'toggle-theme') {
        const current = document.documentElement.getAttribute('data-theme');
        document.documentElement.setAttribute('data-theme', current === 'light' ? '' : 'light');
      } else if (action === 'toggle-widget') {
        const widget = document.getElementById('np-widget');
        if (widget) {
          const isHidden = window.getComputedStyle(widget).display === 'none';
          widget.style.display = isHidden ? 'flex' : 'none';
        }
      }
    });
  });
}
