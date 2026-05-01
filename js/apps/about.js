/* ============================================
   ABOUT — Premium profile card
   ============================================ */

export const aboutApp = {
  getWindowConfig() {
    return { title: 'About — Robel Amare', width: 520, height: 640, minWidth: 420, minHeight: 500 };
  },

  render() {
    const skills = [
      { name: 'Python',     cat: 'lang' },
      { name: 'TypeScript', cat: 'lang' },
      { name: 'JavaScript', cat: 'lang' },
      { name: 'C++',        cat: 'lang' },
      { name: 'React',      cat: 'fw' },
      { name: 'Next.js',    cat: 'fw' },
      { name: 'TensorFlow', cat: 'ml' },
      { name: 'Flask',      cat: 'fw' },
      { name: 'Docker',     cat: 'ops' },
      { name: 'Git',        cat: 'ops' },
      { name: 'Linux',      cat: 'ops' },
      { name: 'CI/CD',      cat: 'ops' },
    ];

    const focusAreas = [
      { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/><path d="M4 13.5c0 4.694 3.582 8.5 8 8.5s8-3.806 8-8.5"/><circle cx="9" cy="6.5" r="0.5" fill="currentColor"/><circle cx="15" cy="6.5" r="0.5" fill="currentColor"/></svg>`, title: 'Deep Learning & CV', desc: 'Neural nets, computer vision, GANs' },
      { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><circle cx="12" cy="10" r="3"/></svg>`, title: 'Full-Stack Web', desc: 'React, Next.js, Node, APIs' },
      { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`, title: 'System Design', desc: 'Architecture, DevOps, scaling' },
      { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M7.5 4.21l4.5 2.6 4.5-2.6M7.5 19.79V14.6L3 12M21 12l-4.5 2.6v5.19M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></svg>`, title: 'LLMs & AI', desc: 'Prompt eng, fine-tuning, RAG' },
    ];

    const socials = [
      { icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`, label: 'GitHub', url: 'https://github.com/RobelAmare' },
      { icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`, label: 'LinkedIn', url: 'https://www.linkedin.com/in/robel-amare/' },
      { icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`, label: 'Telegram', url: 'https://t.me/SavageChiwawa' },
      { icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>`, label: 'Email', url: 'mailto:robelamare33@gmail.com' },
    ];

    return `<div class="about-v2">
      <!-- Hero -->
      <div class="about-hero">
        <div class="about-hero-bg"></div>
        <div class="about-hero-content">
          <img src="/images/logo.png" alt="Robel Amare" class="about-avatar"/>
          <div class="about-identity">
            <h1 class="about-name">Robel Amare</h1>
            <div class="about-role">Software Developer · System Designer</div>
            <div class="about-status">
              <span class="about-status-dot"></span>
              Available for opportunities
            </div>
          </div>
        </div>
      </div>

      <!-- Body -->
      <div class="about-body">
        <!-- Quote -->
        <div class="about-quote">
          <svg class="about-quote-icon" viewBox="0 0 24 24" fill="currentColor" opacity="0.15"><path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/></svg>
          <p>The goal is to turn data into information, and information into insight.</p>
        </div>

        <!-- Skills -->
        <div class="about-section">
          <div class="about-section-label">Tech Stack</div>
          <div class="about-chips">
            ${skills.map(s => `<span class="about-chip" data-cat="${s.cat}">${s.name}</span>`).join('')}
          </div>
        </div>

        <!-- Focus -->
        <div class="about-section">
          <div class="about-section-label">Focus Areas</div>
          <div class="about-focus-grid">
            ${focusAreas.map(f => `
              <div class="about-focus-card">
                <div class="about-focus-icon">${f.icon}</div>
                <div class="about-focus-info">
                  <div class="about-focus-title">${f.title}</div>
                  <div class="about-focus-desc">${f.desc}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Socials -->
        <div class="about-section">
          <div class="about-section-label">Connect</div>
          <div class="about-socials">
            ${socials.map(s => `
              <a class="about-social-btn" href="${s.url}" target="_blank" rel="noopener" title="${s.label}">
                ${s.icon}
                <span>${s.label}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  onInit() {},
  onClose() {},
};
