/* ============================================
   MAIN — Boot sequence, app registry, init
   ============================================ */

import { WindowManager } from './window-manager.js';
import { initDock } from './dock.js';
import { initMenuBar } from './menu-bar.js';
import { initDesktop } from './desktop.js';
import { initSpotlight } from './spotlight.js';
import { finderApp } from './apps/finder.js';
import { aboutApp } from './apps/about.js';
import { terminalApp } from './apps/terminal.js';
import { mailApp } from './apps/mail.js';
import { safariApp } from './apps/safari.js';
import { settingsApp } from './apps/settings.js';
import { welcomeApp } from './apps/welcome.js';
import { snakeApp } from './apps/snake.js';
import { memoryApp } from './apps/memory.js';
import { game2048App } from './apps/game2048.js';
import { changelogApp } from './apps/changelog.js';
import { initWidget } from './widget.js';

/* ── App Registry ── */
const apps = {
  finder:   finderApp,
  about:    aboutApp,
  terminal: terminalApp,
  mail:     mailApp,
  safari:   safariApp,
  settings: settingsApp,
  welcome:  welcomeApp,
  snake:    snakeApp,
  memory:   memoryApp,
  game2048: game2048App,
  changelog: changelogApp,
};

/* ── Global State ── */
export const OS = {
  windowManager: null,
  apps,
  openApp(appId) {
    const app = apps[appId];
    if (!app) return;
    // If already open, focus it instead
    const existing = OS.windowManager.findByApp(appId);
    if (existing) {
      OS.windowManager.focus(existing.id);
      return;
    }
    const config = app.getWindowConfig();
    const win = OS.windowManager.create({
      appId,
      title: config.title,
      width: config.width || 700,
      height: config.height || 500,
      minWidth: config.minWidth || 320,
      minHeight: config.minHeight || 200,
      content: app.render(),
      onInit: app.onInit,
      onClose: app.onClose,
      fullscreen: config.fullscreen || false,
    });
    // Mark dock item active
    const dockItem = document.querySelector(`.dock-item[data-app="${appId}"]`);
    if (dockItem) dockItem.classList.add('active');
    return win;
  },
  closeApp(windowId) {
    const win = OS.windowManager.windows.get(windowId);
    if (win) {
      const dockItem = document.querySelector(`.dock-item[data-app="${win.appId}"]`);
      if (dockItem) dockItem.classList.remove('active');
    }
    OS.windowManager.close(windowId);
  },
};

// Expose globally for terminal `open` command
window.__SAVAGE_OS = OS;

/* ── Boot Sequence ── */
function boot() {
  const bootScreen = document.getElementById('boot-screen');
  const dock = document.getElementById('dock');
  const menubar = document.getElementById('menubar');
  const skipBoot = localStorage.getItem('savageos-booted');

  if (skipBoot) {
    // Returning visitor — skip boot
    bootScreen.remove();
    dock.classList.remove('boot-hidden');
    initOS();
    return;
  }

  // First-time visitor — play boot
  // Boot takes ~3s, then transition to desktop
  setTimeout(() => {
    bootScreen.classList.add('hidden');
    dock.classList.remove('boot-hidden');
    setTimeout(() => {
      bootScreen.remove();
      localStorage.setItem('savageos-booted', 'true');
      initOS();
      // Open welcome window on first visit
      setTimeout(() => OS.openApp('welcome'), 400);
    }, 500);
  }, 3000);

  // Allow click to skip boot
  bootScreen.addEventListener('click', () => {
    bootScreen.classList.add('hidden');
    dock.classList.remove('boot-hidden');
    setTimeout(() => {
      bootScreen.remove();
      localStorage.setItem('savageos-booted', 'true');
      initOS();
      setTimeout(() => OS.openApp('welcome'), 200);
    }, 300);
  });
}

/* ── Initialize OS ── */
function initOS() {
  const container = document.getElementById('desktop-content');
  OS.windowManager = new WindowManager(container);
  initDock(OS);
  initMenuBar(OS);
  initDesktop(OS);
  initSpotlight(OS);
  initWidget();

  // Restore saved wallpaper (normalize any legacy ./assets/... paths)
  let savedWp = localStorage.getItem('savageos-wallpaper');
  if (savedWp && savedWp.startsWith('./assets/')) {
    savedWp = savedWp.replace('./assets', '');
    localStorage.setItem('savageos-wallpaper', savedWp);
  }
  if (savedWp) {
    const el = document.getElementById('desktop-wallpaper');
    if (el) {
      el.style.backgroundImage = `url('${savedWp}')`;
      el.style.backgroundSize = 'cover';
      el.style.backgroundPosition = 'center';
    }
  }
}

/* ── Start ── */
document.addEventListener('DOMContentLoaded', boot);
