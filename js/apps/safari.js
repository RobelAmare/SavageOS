/* ============================================
   SAFARI — External link cards
   ============================================ */

const links = [
  { icon: '🐙', name: 'GitHub', url: 'https://github.com/RobelAmare', display: 'github.com/RobelAmare' },
  { icon: '💼', name: 'LinkedIn', url: 'https://www.linkedin.com/in/robel-amare/', display: 'linkedin.com/in/robel-amare' },
  { icon: '✈️', name: 'Telegram', url: 'https://t.me/SavageChiwawa', display: 't.me/SavageChiwawa' },
  { icon: '📧', name: 'Email', url: 'mailto:robelamare33@gmail.com', display: 'robelamare33@gmail.com' },
];

export const safariApp = {
  getWindowConfig() {
    return { title: 'Safari — Links', width: 440, height: 340, minWidth: 340, minHeight: 240 };
  },

  render() {
    return `<div class="safari-app">
      <div class="app-header"><h2>Links</h2><p>Find me on the web</p></div>
      ${links.map(l => `
        <div class="safari-link-card" data-url="${l.url}">
          <div class="safari-link-info">
            <span class="safari-link-icon">${l.icon}</span>
            <div>
              <div class="safari-link-name">${l.name}</div>
              <div class="safari-link-url">${l.display}</div>
            </div>
          </div>
          <span class="safari-link-arrow">→</span>
        </div>
      `).join('')}
    </div>`;
  },

  onInit(contentEl) {
    contentEl.querySelectorAll('.safari-link-card').forEach(card => {
      card.addEventListener('click', () => {
        window.open(card.dataset.url, '_blank');
      });
    });
  },

  onClose() {},
};
