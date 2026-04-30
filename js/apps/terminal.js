/* ============================================
   TERMINAL — Interactive command-line interface
   ============================================ */

const COMMANDS = {
  help: () => `<span class="highlight">Available commands:</span>

  <span class="highlight">whoami</span>       — Who is Robel Amare?
  <span class="highlight">skills</span>       — View technical skills
  <span class="highlight">projects</span>     — List all projects
  <span class="highlight">contact</span>      — Get contact information
  <span class="highlight">education</span>    — Academic background
  <span class="highlight">interests</span>    — What drives me
  <span class="highlight">github</span>       — Open GitHub profile
  <span class="highlight">clear</span>        — Clear the terminal
  <span class="highlight">echo</span> [text]  — Echo back text
  <span class="highlight">date</span>         — Current date and time
  <span class="highlight">neofetch</span>     — System information`,

  whoami: () => `<span class="highlight">Robel Amare</span>
─────────────────────────────
Software Developer & System Designer
Based in Addis Ababa, Ethiopia

Currently deep in Deep Learning and Computer Vision,
exploring GANs, LLMs, and Neural Architecture Search.

Building systems that learn, adapt, and solve
complex challenges — from full-stack platforms
to deep learning frameworks that work offline.

<span class="muted">"The goal is to turn data into information,
 and information into insight."</span>`,

  skills: () => `<span class="highlight">── AI & Machine Learning ──</span>
   Deep Learning · Computer Vision · GANs
   LLMs · Neural Architecture Search
   ML Pipelines · TensorFlow · PyTorch · Gemini API

<span class="highlight">── Languages & Frameworks ──</span>
   Python · TypeScript · JavaScript
   React · Next.js · Node.js · Flask · Prisma

<span class="highlight">── Systems & Tools ──</span>
   System Design · Git/GitHub · Docker
   CI/CD · REST APIs · Databases
   Edge Computing · Linux`,

  projects: () => `<span class="highlight">── Projects ──</span>

  <span class="success">01</span>  EthioHire              <span class="muted">TypeScript · 2026</span>
       Full-stack job-matching platform

  <span class="success">02</span>  Plant Health AI         <span class="muted">Python · 2025</span>
       Gemini-powered plant analysis

  <span class="success">03</span>  Off-Grid Plant Intel.   <span class="muted">Python · 2025</span>
       Offline deep learning framework

  <span class="success">04</span>  Lagrangian Simulation   <span class="muted">Python · 2025</span>
       Physics simulation engine

  <span class="success">05</span>  GitHub Automation       <span class="muted">Python · 2025</span>
       Automated repo management

<span class="muted">Tip: Open Finder from the dock for full details.</span>`,

  contact: () => `<span class="highlight">── Contact ──</span>

   📧  Email     <a href="mailto:robelamare33@gmail.com" style="color:var(--accent-primary)">robelamare33@gmail.com</a>
   📱  Phone     <a href="tel:+251915699863" style="color:var(--accent-primary)">+251 915 699 863</a>
   🐙  GitHub    <a href="https://github.com/RobelAmare" target="_blank" style="color:var(--accent-primary)">github.com/RobelAmare</a>
   💼  LinkedIn  <a href="https://www.linkedin.com/in/robel-amare/" target="_blank" style="color:var(--accent-primary)">linkedin.com/in/robel-amare</a>
   ✈️  Telegram  <a href="https://t.me/SavageChiwawa" target="_blank" style="color:var(--accent-primary)">t.me/SavageChiwawa</a>

<span class="muted">Tip: Open the Mail app from the dock to compose a message.</span>`,

  education: () => `<span class="highlight">── Education ──</span>

   Currently pursuing studies with a focus on
   Computer Science, AI, and Systems Engineering.
   Based in Addis Ababa, Ethiopia.

   Self-directed learning in:
   • Deep Learning architectures
   • Generative AI (GANs, Diffusion Models)
   • Large Language Models
   • Neural Architecture Search`,

  interests: () => `<span class="highlight">── What Drives Me ──</span>

   🧠  The intersection of AI and real-world problems
   🏗️  Building systems that scale elegantly
   🌱  Open-source contribution
   🎮  Gaming — the origin of SavageChiwawa
   📚  Learning something new every day
   ⚡  The thrill of solving hard problems`,

  github: () => {
    window.open('https://github.com/RobelAmare', '_blank');
    return '<span class="success">Opening GitHub profile...</span>';
  },

  date: () => {
    const now = new Date();
    return `<span class="highlight">${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>\n${now.toLocaleTimeString('en-US')}`;
  },

  neofetch: () => `<span class="highlight">
   ╔══════════════════════╗
   ║     SavageOS v1.0    ║
   ╚══════════════════════╝</span>

   <span class="highlight">OS:</span>       SavageOS 1.0 (Web)
   <span class="highlight">Host:</span>     Robel Amare
   <span class="highlight">Kernel:</span>   Vanilla JS
   <span class="highlight">Shell:</span>    savage-sh 1.0
   <span class="highlight">DE:</span>       Liquid Glass
   <span class="highlight">Theme:</span>    Dark Bronze
   <span class="highlight">Terminal:</span> SavageTerm
   <span class="highlight">CPU:</span>      Powered by curiosity
   <span class="highlight">Memory:</span>   Unlimited ambition`,
};

const KNOWN_COMMANDS = Object.keys(COMMANDS);

export const terminalApp = {
  getWindowConfig() {
    return { title: 'Terminal', width: 620, height: 420, minWidth: 400, minHeight: 250 };
  },

  render() {
    return `<div class="terminal" id="terminal-root">
      <div class="terminal-hint">Type <span style="color:var(--accent-primary)">help</span> to see available commands.</div>
      <div id="terminal-history"></div>
      <div class="terminal-line">
        <span class="terminal-prompt">savage@os ~ $ </span>
        <input class="terminal-input" id="terminal-input" type="text" spellcheck="false" autocomplete="off" autofocus/>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    const root = contentEl.querySelector('#terminal-root');
    const history = contentEl.querySelector('#terminal-history');
    const input = contentEl.querySelector('#terminal-input');
    const commandHistory = [];
    let historyIndex = -1;

    // Focus input when clicking terminal
    root.addEventListener('click', () => input.focus());

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = input.value.trim();
        if (!cmd) return;
        commandHistory.unshift(cmd);
        historyIndex = -1;

        // Show entered command
        const line = document.createElement('div');
        line.innerHTML = `<div class="terminal-line"><span class="terminal-prompt">savage@os ~ $ </span><span>${escapeHtml(cmd)}</span></div>`;
        history.appendChild(line);

        // Process command
        const parts = cmd.split(' ');
        const command = parts[0].toLowerCase();
        const args = parts.slice(1).join(' ');

        if (command === 'clear') {
          history.innerHTML = '';
        } else if (command === 'echo') {
          appendOutput(args || '');
        } else if (COMMANDS[command]) {
          const result = COMMANDS[command](args);
          appendOutput(result);
        } else {
          appendOutput(`<span class="error">savage: command not found: ${escapeHtml(command)}</span>\n<span class="muted">Type 'help' to see available commands.</span>`);
        }

        input.value = '';
        root.scrollTop = root.scrollHeight;

      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
          historyIndex++;
          input.value = commandHistory[historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
          historyIndex--;
          input.value = commandHistory[historyIndex];
        } else {
          historyIndex = -1;
          input.value = '';
        }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const partial = input.value.trim().toLowerCase();
        if (partial) {
          const match = KNOWN_COMMANDS.find(c => c.startsWith(partial));
          if (match) input.value = match;
        }
      }
    });

    function appendOutput(html) {
      const out = document.createElement('div');
      out.className = 'terminal-output';
      out.innerHTML = html;
      history.appendChild(out);
    }

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    // Auto-focus
    setTimeout(() => input.focus(), 100);
  },

  onClose() {},
};
