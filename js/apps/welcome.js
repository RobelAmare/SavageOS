/* ============================================
   WELCOME — First-visit instruction guide
   ============================================ */

export const welcomeApp = {
  getWindowConfig() {
    return { title: 'Welcome to SavageOS', width: 440, height: 480, minWidth: 360, minHeight: 350 };
  },

  render() {
    return `<div class="welcome-app">
      <img src="./assets/images/logo.png" alt="SavageOS" class="welcome-logo"/>
      <h2 class="welcome-title">Welcome to SavageOS</h2>
      <p class="welcome-subtitle">This is the portfolio of Robel Amare — designed as an interactive desktop experience. Here's how to navigate.</p>

      <div class="welcome-tips">
        <div class="welcome-tip">
          <span class="welcome-tip-icon">📁</span>
          <div class="welcome-tip-text"><strong>Finder</strong> — Browse all projects. Double-click to see full details about each build.</div>
        </div>
        <div class="welcome-tip">
          <span class="welcome-tip-icon">💻</span>
          <div class="welcome-tip-text"><strong>Terminal</strong> — Type commands to explore. Start with <em>help</em> to see everything you can do.</div>
        </div>
        <div class="welcome-tip">
          <span class="welcome-tip-icon">🏠</span>
          <div class="welcome-tip-text"><strong>About</strong> — Learn about who I am, my skills, and what I'm building.</div>
        </div>
        <div class="welcome-tip">
          <span class="welcome-tip-icon">📧</span>
          <div class="welcome-tip-text"><strong>Mail</strong> — Write a message. The send button composes a real email.</div>
        </div>
        <div class="welcome-tip">
          <span class="welcome-tip-icon">⚙️</span>
          <div class="welcome-tip-text"><strong>Settings</strong> — Toggle dark/light mode, change the wallpaper, reduce animations.</div>
        </div>
        <div class="welcome-tip">
          <span class="welcome-tip-icon">🪟</span>
          <div class="welcome-tip-text"><strong>Windows</strong> — Drag title bars to move. Resize from edges. Double-click title bar to maximize.</div>
        </div>
      </div>

      <button class="welcome-dismiss" id="welcome-dismiss">Got it — Let's explore</button>
    </div>`;
  },

  onInit(contentEl, win) {
    contentEl.querySelector('#welcome-dismiss').addEventListener('click', () => {
      // Import is circular, so use global
      const closeBtn = contentEl.closest('.window').querySelector('.window-btn-close');
      if (closeBtn) closeBtn.click();
    });
  },

  onClose() {},
};
