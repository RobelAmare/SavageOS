/* ============================================
   FINDER — Project browser (list + detail)
   ============================================ */

const projects = [
  {
    id: 'ethiohire',
    name: 'EthioHire',
    category: 'Full-Stack Platform',
    lang: 'TypeScript',
    year: '2026',
    tags: ['Web', 'All'],
    desc: 'A comprehensive job-matching platform connecting Ethiopian talent with opportunities. Built with TypeScript, React, and Node.js with a Prisma-backed database.',
    purpose: 'Addressing the gap in localized, tech-first recruitment in Ethiopia. The platform streamlines candidate discovery, application tracking, and employer management into a cohesive full-stack experience.',
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Prisma', 'PostgreSQL'],
    role: 'Full-Stack Developer',
    status: 'In Development',
    github: 'https://github.com/RobelAmare/ethiohire-repo',
  },
  {
    id: 'plant-health-ai',
    name: 'Plant Health AI',
    category: 'AI / ML Web App',
    lang: 'Python',
    year: '2025',
    tags: ['AI', 'All'],
    desc: 'AI-powered plant health analysis using Google\'s Gemini Vision capabilities. Upload a photo — it identifies species, detects diseases, and assesses damage severity.',
    purpose: 'Democratizing agricultural intelligence. By leveraging Gemini\'s vision model, complex plant pathology becomes accessible to anyone with a smartphone camera.',
    stack: ['Python', 'Flask', 'Gemini API', 'Computer Vision', 'HTML/CSS/JS'],
    role: 'ML Engineer',
    status: 'Released',
    github: 'https://github.com/RobelAmare/Plant-Health-Intelligent-analysis-with-Gemini',
  },
  {
    id: 'plant-health-offline',
    name: 'Off-Grid Plant Intelligence',
    category: 'Deep Learning Framework',
    lang: 'Python',
    year: '2025',
    tags: ['AI', 'All'],
    desc: 'Offline-capable deep learning framework for plant species detection and health assessment using two sequential deep-learning models — no internet required.',
    purpose: 'Many agricultural regions lack connectivity. This framework runs on edge devices, enabling plant health monitoring in remote, off-grid environments where cloud AI is impractical.',
    stack: ['Python', 'TensorFlow', 'Deep Learning', 'Edge Computing', 'Computer Vision'],
    role: 'ML Engineer',
    status: 'Released',
    github: 'https://github.com/RobelAmare/Off-Grid-Plant-health-intelligence-framework',
  },
  {
    id: 'lagrangian',
    name: 'Lagrangian Simulation',
    category: 'Physics / Computation',
    lang: 'Python',
    year: '2025',
    tags: ['Tools', 'All'],
    desc: 'Simulation engine for Lagrangian mechanical systems. Models physical systems using the principle of least action — computing equations of motion from energy functions.',
    purpose: 'Bridging theoretical physics with computational modeling. Demonstrates the elegance of analytical mechanics and serves as a foundation for complex constrained simulations.',
    stack: ['Python', 'NumPy', 'Matplotlib', 'Physics Simulation', 'Analytical Mechanics'],
    role: 'Developer',
    status: 'Released',
    github: 'https://github.com/RobelAmare/Simple-Lagrangian',
  },
  {
    id: 'github-automation',
    name: 'GitHub Automation',
    category: 'Developer Tooling',
    lang: 'Python',
    year: '2025',
    tags: ['Tools', 'All'],
    desc: 'Automated GitHub repository management and code workflows — from repo setup and branch management to issue tracking and CI/CD pipeline orchestration.',
    purpose: 'Reducing manual overhead in development workflows. Automating the tedious parts of repository management to improve developer productivity and consistency.',
    stack: ['Python', 'GitHub API', 'Automation', 'CI/CD', 'Scripting'],
    role: 'Developer',
    status: 'Released',
    github: 'https://github.com/RobelAmare/Github_Automation',
  },
];

export const finderApp = {
  getWindowConfig() {
    return { title: 'Finder — Projects', width: 750, height: 480, minWidth: 500, minHeight: 300 };
  },

  render() {
    return `<div class="finder-layout" id="finder-root">
      <aside class="finder-sidebar">
        <div class="finder-sidebar-section">
          <div class="finder-sidebar-label">Favorites</div>
          <div class="finder-sidebar-item active" data-filter="All">📁 All Projects</div>
          <div class="finder-sidebar-item" data-filter="AI">🧠 AI / ML</div>
          <div class="finder-sidebar-item" data-filter="Web">🌐 Web Apps</div>
          <div class="finder-sidebar-item" data-filter="Tools">🔧 Tools</div>
        </div>
        <div class="finder-sidebar-section">
          <div class="finder-sidebar-label">Files</div>
          <div class="finder-sidebar-item" data-action="resume">📎 Resume.pdf</div>
        </div>
      </aside>
      <main class="finder-main" id="finder-main">
        <div class="finder-list-header"><span>Name</span><span>Language</span><span>Year</span></div>
        <div id="finder-list"></div>
      </main>
    </div>`;
  },

  onInit(contentEl) {
    const list = contentEl.querySelector('#finder-list');
    const main = contentEl.querySelector('#finder-main');
    let activeFilter = 'All';

    function renderList(filter) {
      const filtered = projects.filter(p => p.tags.includes(filter));
      list.innerHTML = filtered.map(p => `
        <div class="finder-item" data-project="${p.id}">
          <div class="finder-item-name"><span class="icon">📄</span> ${p.name}</div>
          <span class="finder-item-lang">${p.lang}</span>
          <span class="finder-item-year">${p.year}</span>
        </div>
      `).join('');

      list.querySelectorAll('.finder-item').forEach(item => {
        item.addEventListener('dblclick', () => showDetail(item.dataset.project));
        item.addEventListener('click', () => {
          list.querySelectorAll('.finder-item').forEach(i => i.classList.remove('selected'));
          item.classList.add('selected');
        });
      });
    }

    function showDetail(projectId) {
      const p = projects.find(pr => pr.id === projectId);
      if (!p) return;
      main.innerHTML = `
        <div class="finder-detail">
          <div class="finder-detail-back" id="finder-back">← All Projects</div>
          <div class="finder-detail-category">${p.category}</div>
          <h2>${p.name}</h2>
          <div class="finder-detail-meta">
            <div class="finder-detail-meta-item"><div class="finder-detail-meta-label">Role</div><div class="finder-detail-meta-value">${p.role}</div></div>
            <div class="finder-detail-meta-item"><div class="finder-detail-meta-label">Stack</div><div class="finder-detail-meta-value">${p.lang}</div></div>
            <div class="finder-detail-meta-item"><div class="finder-detail-meta-label">Status</div><div class="finder-detail-meta-value">${p.status}</div></div>
          </div>
          <div class="finder-detail-section"><h3>Overview</h3><p>${p.desc}</p></div>
          <div class="finder-detail-section"><h3>Purpose & Outcome</h3><p>${p.purpose}</p></div>
          <div class="finder-detail-section"><h3>Technologies</h3><div class="finder-detail-chips">${p.stack.map(s => `<span class="finder-detail-chip">${s}</span>`).join('')}</div></div>
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="finder-detail-cta">View on GitHub ↗</a>
        </div>
      `;
      main.querySelector('#finder-back').addEventListener('click', () => {
        main.innerHTML = `<div class="finder-list-header"><span>Name</span><span>Language</span><span>Year</span></div><div id="finder-list"></div>`;
        renderList(activeFilter);
        // Re-bind list reference
        list.replaceWith(main.querySelector('#finder-list'));
      });
    }

    renderList(activeFilter);

    // Sidebar filter clicks
    contentEl.querySelectorAll('.finder-sidebar-item').forEach(item => {
      item.addEventListener('click', () => {
        contentEl.querySelectorAll('.finder-sidebar-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        activeFilter = item.dataset.filter;
        // Reset to list view
        main.innerHTML = `<div class="finder-list-header"><span>Name</span><span>Language</span><span>Year</span></div><div id="finder-list"></div>`;
        const newList = main.querySelector('#finder-list');
        renderList.call(null, activeFilter);
        // Use the new list element
        const filtered = projects.filter(p => p.tags.includes(activeFilter));
        newList.innerHTML = filtered.map(p => `
          <div class="finder-item" data-project="${p.id}">
            <div class="finder-item-name"><span class="icon">📄</span> ${p.name}</div>
            <span class="finder-item-lang">${p.lang}</span>
            <span class="finder-item-year">${p.year}</span>
          </div>
        `).join('');
        newList.querySelectorAll('.finder-item').forEach(fi => {
          fi.addEventListener('dblclick', () => showDetail(fi.dataset.project));
          fi.addEventListener('click', () => {
            newList.querySelectorAll('.finder-item').forEach(i => i.classList.remove('selected'));
            fi.classList.add('selected');
          });
        });
      });
    });

    // Resume sidebar item
    const resumeItem = contentEl.querySelector('[data-action="resume"]');
    if (resumeItem) {
      resumeItem.addEventListener('click', () => {
        contentEl.querySelectorAll('.finder-sidebar-item').forEach(i => i.classList.remove('active'));
        resumeItem.classList.add('active');
        main.innerHTML = `
          <div class="finder-detail" style="text-align:center;padding-top:3rem;">
            <div style="font-size:3rem;margin-bottom:1rem;">📎</div>
            <h2 style="margin-bottom:0.5rem;">Resume.pdf</h2>
            <p style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:1.5rem;">Robel Amare — Software Developer & System Designer</p>
            <a href="./assets/resume.pdf" download="Robel_Amare_Resume.pdf" class="finder-detail-cta" style="display:inline-block;">Download Resume ↓</a>
            <p style="color:var(--text-tertiary);font-size:0.75rem;margin-top:1rem;font-style:italic;">If download doesn't start, the file may not be uploaded yet.</p>
          </div>
        `;
      });
    }
  },

  onClose() {},
};
