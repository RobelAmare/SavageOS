/* ============================================
   SPOTLIGHT — ⌘K / Ctrl+K quick search overlay
   ============================================ */

const SEARCH_INDEX = [
  { label: 'EthioHire', type: 'Project', action: 'finder', icon: '📁' },
  { label: 'Plant Health AI', type: 'Project', action: 'finder', icon: '📁' },
  { label: 'Off-Grid Plant Intelligence', type: 'Project', action: 'finder', icon: '📁' },
  { label: 'Lagrangian Simulation', type: 'Project', action: 'finder', icon: '📁' },
  { label: 'GitHub Automation', type: 'Project', action: 'finder', icon: '📁' },
  { label: 'Robel Amare', type: 'Profile', action: 'about', icon: '👤' },
  { label: 'About Me', type: 'Profile', action: 'about', icon: '👤' },
  { label: 'Terminal', type: 'App', action: 'terminal', icon: '💻' },
  { label: 'Mail / Contact', type: 'App', action: 'mail', icon: '📧' },
  { label: 'Settings', type: 'App', action: 'settings', icon: '⚙️' },
  { label: 'Links / Safari', type: 'App', action: 'safari', icon: '🌐' },
  { label: 'Snake Game', type: 'App', action: 'snake', icon: '🐍' },
  { label: 'Memory Match', type: 'App', action: 'memory', icon: '🃏' },
  { label: '2048', type: 'App', action: 'game2048', icon: '🧩' },
  { label: 'Skills — Python, TypeScript, React', type: 'Info', action: 'terminal:skills', icon: '🧠' },
  { label: 'Contact — Email, Phone, GitHub', type: 'Info', action: 'terminal:contact', icon: '📱' },
  { label: 'Resume / CV', type: 'File', action: 'resume', icon: '📎' },
  { label: 'Dark Mode / Theme', type: 'Setting', action: 'settings', icon: '🌓' },
];

let overlay = null;

export function initSpotlight(OS) {
  // Global keyboard shortcut
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      toggleSpotlight(OS);
    }
    if (e.key === 'Escape' && overlay) {
      closeSpotlight();
    }
  });

  // Menu bar search icon
  const trigger = document.getElementById('spotlight-trigger');
  if (trigger) {
    trigger.addEventListener('click', () => toggleSpotlight(OS));
  }
}

function toggleSpotlight(OS) {
  if (overlay) { closeSpotlight(); return; }
  openSpotlight(OS);
}

function openSpotlight(OS) {
  // Backdrop
  const backdrop = document.createElement('div');
  backdrop.className = 'spotlight-backdrop';
  backdrop.addEventListener('click', closeSpotlight);

  // Container
  const container = document.createElement('div');
  container.className = 'spotlight-container';
  container.innerHTML = `
    <div class="spotlight-input-wrap">
      <svg class="spotlight-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input class="spotlight-input" id="spotlight-input" type="text" placeholder="Search SavageOS..." spellcheck="false" autocomplete="off"/>
      <span class="spotlight-kbd">ESC</span>
    </div>
    <div class="spotlight-results" id="spotlight-results"></div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(container);
  overlay = { backdrop, container };

  const input = container.querySelector('#spotlight-input');
  const results = container.querySelector('#spotlight-results');
  let selectedIndex = 0;

  // Render initial results
  renderResults('', results, OS);

  setTimeout(() => input.focus(), 50);

  input.addEventListener('input', () => {
    selectedIndex = 0;
    renderResults(input.value, results, OS);
    updateSelection(results, selectedIndex);
  });

  input.addEventListener('keydown', (e) => {
    const items = results.querySelectorAll('.spotlight-result');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
      updateSelection(results, selectedIndex);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      updateSelection(results, selectedIndex);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = items[selectedIndex];
      if (selected) executeResult(selected.dataset.action, OS);
    }
  });
}

function renderResults(query, container, OS) {
  const q = query.toLowerCase().trim();
  const filtered = q
    ? SEARCH_INDEX.filter(item =>
        item.label.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q))
    : SEARCH_INDEX.slice(0, 8);

  container.innerHTML = filtered.map((item, i) => `
    <div class="spotlight-result ${i === 0 ? 'selected' : ''}" data-action="${item.action}">
      <span class="spotlight-result-icon">${item.icon}</span>
      <div class="spotlight-result-info">
        <span class="spotlight-result-label">${item.label}</span>
        <span class="spotlight-result-type">${item.type}</span>
      </div>
    </div>
  `).join('');

  if (filtered.length === 0) {
    container.innerHTML = `<div class="spotlight-empty">No results for "${query}"</div>`;
  }

  // Click handlers
  container.querySelectorAll('.spotlight-result').forEach(el => {
    el.addEventListener('click', () => executeResult(el.dataset.action, OS));
  });
}

function updateSelection(container, index) {
  container.querySelectorAll('.spotlight-result').forEach((el, i) => {
    el.classList.toggle('selected', i === index);
    if (i === index) el.scrollIntoView({ block: 'nearest' });
  });
}

function executeResult(action, OS) {
  closeSpotlight();
  if (action === 'resume') {
    const a = document.createElement('a');
    a.href = './assets/resume.pdf';
    a.download = 'Robel_Amare_Resume.pdf';
    a.click();
    return;
  }
  if (action.startsWith('terminal:')) {
    OS.openApp('terminal');
    return;
  }
  OS.openApp(action);
}

function closeSpotlight() {
  if (!overlay) return;
  overlay.container.classList.add('closing');
  overlay.backdrop.classList.add('closing');
  setTimeout(() => {
    overlay.backdrop.remove();
    overlay.container.remove();
    overlay = null;
  }, 150);
}
