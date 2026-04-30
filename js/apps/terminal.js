/* ============================================
   TERMINAL — Interactive command-line interface
   ============================================ */

const COMMANDS = {
  help: () => `<span class="highlight">Available commands:</span>

  <span class="highlight">whoami</span>          Who is Robel Amare?
  <span class="highlight">skills</span>          View technical skills
  <span class="highlight">projects</span>        List all projects
  <span class="highlight">contact</span>         Get contact information
  <span class="highlight">education</span>       Academic background
  <span class="highlight">interests</span>       What drives me
  <span class="highlight">github</span>          Open GitHub profile
  <span class="highlight">neofetch</span>        System information
  <span class="highlight">date</span>            Current date and time
  <span class="highlight">echo</span> [text]     Echo back text
  <span class="highlight">clear</span>           Clear the terminal

<span class="muted">── File System ──</span>
  <span class="highlight">ls</span>              List files
  <span class="highlight">pwd</span>             Print working directory
  <span class="highlight">cat</span> [file]      Read a file
  <span class="highlight">open</span> [app]      Open an app or file

<span class="muted">── Fun Stuff ──</span>
  <span class="highlight">fortune</span>         Developer wisdom
  <span class="highlight">cowsay</span> [text]   Moo
  <span class="highlight">coffee</span>          Essential fuel
  <span class="highlight">uptime</span>          How long have I been running?
  <span class="highlight">ping</span> robel      Test connection
  <span class="highlight">git log</span>         Life commits
  <span class="highlight">man</span> robel       The manual
  <span class="highlight">history</span>         Origin story

<span class="muted">── Try your luck ──</span>
  <span class="highlight">matrix</span>    <span class="highlight">hack</span>    <span class="highlight">rm -rf /</span>    <span class="highlight">sudo</span> ...`,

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

  fortune: () => {
    const quotes = [
      '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." — Martin Fowler',
      '"First, solve the problem. Then, write the code." — John Johnson',
      '"The best error message is the one that never shows up." — Thomas Fuchs',
      '"Code is like humor. When you have to explain it, it\'s bad." — Cory House',
      '"Simplicity is the soul of efficiency." — Austin Freeman',
      '"Make it work, make it right, make it fast." — Kent Beck',
      '"The most dangerous phrase in the language is: We\'ve always done it this way." — Grace Hopper',
      '"Talk is cheap. Show me the code." — Linus Torvalds',
      '"Programs must be written for people to read, and only incidentally for machines to execute." — Abelson & Sussman',
      '"It works on my machine. Then we\'ll ship your machine." — Anonymous',
    ];
    return `<span class="muted">💡</span> ${quotes[Math.floor(Math.random() * quotes.length)]}`;
  },

  coffee: () => `<span class="highlight">
        ( (
         ) )
      ........
      |      |]
      \\      /
       \`----'</span>

  <span class="muted">☕ Robel runs on this.</span>
  <span class="muted">Current intake: mass_caffeinated</span>`,

  cowsay: (text) => {
    const msg = text || 'Moo! Hire Robel.';
    const line = '─'.repeat(msg.length + 2);
    return `<span class="highlight"> ${line}
< ${msg} >
 ${line}</span>
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`;
  },

  ping: () => `PING robel.dev (127.0.0.1): 56 data bytes
64 bytes from robel.dev: icmp_seq=0 ttl=64 time=<span class="success">0.042ms</span>
64 bytes from robel.dev: icmp_seq=1 ttl=64 time=<span class="success">0.038ms</span>
64 bytes from robel.dev: icmp_seq=2 ttl=64 time=<span class="success">0.041ms</span>

--- robel.dev ping statistics ---
3 packets transmitted, 3 received, <span class="success">0% packet loss</span>
<span class="muted">Connection: blazing fast. Availability: always.</span>`,

  uptime: () => {
    const birth = new Date(2003, 0, 1); // placeholder
    const now = new Date();
    const years = now.getFullYear() - birth.getFullYear();
    const days = Math.floor((now - new Date(now.getFullYear(), 0, 1)) / 86400000);
    return `<span class="highlight">up ${years} years, ${days} days</span>, load average: <span class="success">motivated, caffeinated, building</span>`;
  },

  pwd: () => '<span class="highlight">/home/visitor/SavageOS/portfolio</span>',

  ls: () => `<span class="highlight">projects/</span>   <span class="highlight">skills.txt</span>   <span class="highlight">resume.pdf</span>   <span class="muted">.secret</span>
<span class="highlight">about.md</span>    <span class="highlight">contact.vcf</span>  <span class="highlight">games/</span>`,

  history: () => `<span class="highlight">── The Origin of SavageChiwawa ──</span>

<span class="muted">2010</span>  First video game. Hooked instantly.
<span class="muted">2014</span>  Online multiplayer. Needed a gamertag.
       <span class="highlight">"SavageChiwawa"</span> was born — small, fierce, relentless.
<span class="muted">2016</span>  Discovered that games are made of <em>code</em>.
<span class="muted">2018</span>  Wrote first Python script. Never looked back.
<span class="muted">2020</span>  Pandemic year. Went all-in on programming.
<span class="muted">2022</span>  First AI project. Mind = blown.
<span class="muted">2024</span>  Deep Learning, Computer Vision, full-stack.
<span class="muted">2025</span>  Built 5 serious projects. Still gaming when I can.
<span class="muted">2026</span>  You're looking at the result. <span class="success">SavageOS.</span>

<span class="muted">The controller gathers dust. But the savage never sleeps.</span>`,

  man: () => `<span class="highlight">ROBEL(1)                   SavageOS Manual                  ROBEL(1)</span>

<span class="highlight">NAME</span>
       robel — software developer, system designer, eternal learner

<span class="highlight">SYNOPSIS</span>
       robel [--skill AREA] [--project NAME] [--contact METHOD]

<span class="highlight">DESCRIPTION</span>
       A developer based in Addis Ababa, Ethiopia, specialising in
       deep learning, computer vision, and full-stack engineering.
       Known for building systems that actually work offline.

<span class="highlight">OPTIONS</span>
       --skill ai        Deep Learning, GANs, LLMs, NAS
       --skill web       React, Next.js, Node.js, Flask
       --skill systems   Docker, CI/CD, Linux, Git

<span class="highlight">BUGS</span>
       Occasionally forgets to sleep. Addicted to coffee.
       Still hasn't finished Elden Ring.

<span class="highlight">SEE ALSO</span>
       github(1), linkedin(1), terminal(1)`,
};

/* ── Fortune quotes for random selection ── */
const FORTUNES_DEV = [
  'Your code will compile on the first try today.',
  'A production bug is just an undocumented feature.',
  'The merge conflict you\'ve been avoiding will resolve itself... just kidding.',
];

/* ── Special multi-word command handlers ── */
function handleSpecialCommand(fullCmd, appendOutput, history, root) {
  const lower = fullCmd.toLowerCase().trim();

  // sudo hire-robel → premium contact card
  if (lower === 'sudo hire-robel' || lower === 'sudo hire robel') {
    appendOutput(`<span class="success" style="font-size:1.1em;">
🔓 ACCESS GRANTED</span>

<div style="margin:12px 0;padding:16px 20px;background:linear-gradient(135deg,rgba(196,149,106,0.15),rgba(196,149,106,0.05));border:1px solid rgba(196,149,106,0.3);border-radius:12px;font-family:var(--font-body);">
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
    <img src="./assets/images/logo.png" style="width:48px;height:48px;border-radius:50%;border:2px solid var(--accent-primary);" alt="Logo"/>
    <div>
      <div style="font-size:1.05em;font-weight:700;color:var(--text-primary);">Robel Amare</div>
      <div style="font-size:0.8em;color:var(--accent-primary);">Software Developer · System Designer</div>
    </div>
  </div>
  <div style="font-size:0.82em;line-height:1.8;color:var(--text-secondary);">
    📧  <a href="mailto:robelamare33@gmail.com" style="color:var(--accent-primary)">robelamare33@gmail.com</a><br/>
    📱  <a href="tel:+251915699863" style="color:var(--accent-primary)">+251 915 699 863</a><br/>
    📍  Addis Ababa, Ethiopia<br/>
    🐙  <a href="https://github.com/RobelAmare" target="_blank" style="color:var(--accent-primary)">github.com/RobelAmare</a>
  </div>
  <div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(196,149,106,0.2);font-size:0.78em;color:var(--text-tertiary);font-style:italic;">
    "Thank you for exploring SavageOS. If you've made it this far, you're exactly the kind of person I'd love to work with."
  </div>
  <button onclick="(function(){var c=document.createElement('a');c.href='data:text/vcard;charset=utf-8,'+encodeURIComponent('BEGIN:VCARD\\nVERSION:3.0\\nN:Amare;Robel\\nFN:Robel Amare\\nTITLE:Software Developer\\nTEL:+251915699863\\nEMAIL:robelamare33@gmail.com\\nADR:;;Addis Ababa;;;Ethiopia\\nURL:https://github.com/RobelAmare\\nEND:VCARD');c.download='Robel_Amare.vcf';c.click();})()" style="margin-top:10px;padding:6px 16px;background:var(--accent-primary);color:var(--bg-primary);border:none;border-radius:8px;font-size:0.8em;font-weight:600;cursor:pointer;">💾 Download Contact Card</button>
</div>`);
    return true;
  }

  // rm -rf /
  if (lower.startsWith('rm ')) {
    appendOutput(`<span class="error">⚠️  Permission denied.</span>\n<span class="muted">Nice try. This system is protected by 🛡️ SavageShield™</span>\n<span class="muted">Incident logged. HR has been notified. (Just kidding.)</span>`);
    return true;
  }

  // git log
  if (lower === 'git log') {
    appendOutput(`<span class="highlight">commit</span> <span class="success">a1b2c3d</span> <span class="muted">(HEAD -> main)</span>
Author: Robel Amare
Date:   2026

    feat: built SavageOS — an entire desktop in a browser

<span class="highlight">commit</span> <span class="success">e4f5g6h</span>
Date:   2025

    feat: shipped 5 production projects

<span class="highlight">commit</span> <span class="success">i7j8k9l</span>
Date:   2024

    refactor: pivoted from gaming to engineering

<span class="highlight">commit</span> <span class="success">m0n1o2p</span>
Date:   2020

    init: first commit — hello world`);
    return true;
  }

  // open [app/file]
  if (lower.startsWith('open ')) {
    const target = lower.replace('open ', '').trim();
    if (target === 'resume' || target === 'resume.pdf') {
      appendOutput(`<span class="success">📎 Downloading resume...</span>\n<span class="muted">Place your resume.pdf in /assets/ to enable this.</span>`);
      return true;
    }
    const appMap = { finder: 'finder', terminal: 'terminal', mail: 'mail', safari: 'safari', settings: 'settings', about: 'about', snake: 'snake' };
    if (appMap[target]) {
      appendOutput(`<span class="success">Opening ${target}...</span>`);
      setTimeout(() => { try { window.__SAVAGE_OS?.openApp(appMap[target]); } catch(e){} }, 300);
      return true;
    }
    appendOutput(`<span class="error">open: ${target}: not found</span>`);
    return true;
  }

  // cat [file]
  if (lower.startsWith('cat ')) {
    const file = lower.replace('cat ', '').trim();
    if (file === 'skills.txt') {
      appendOutput(COMMANDS.skills());
      return true;
    }
    if (file === 'about.md') {
      appendOutput(COMMANDS.whoami());
      return true;
    }
    if (file === 'contact.vcf') {
      appendOutput(COMMANDS.contact());
      return true;
    }
    if (file === 'resume.pdf') {
      appendOutput(`<span class="error">cat: resume.pdf: binary file. Use \`open resume\` instead.</span>`);
      return true;
    }
    if (file === '.secret') {
      appendOutput(`<span class="muted">🤫 You found the secret file.</span>\n\n<span class="highlight">The Elden Ring final boss still waits.</span>\n<span class="highlight">Blood of the Dawnwalker is calling.</span>\n<span class="muted">One day. The Savage returns.</span>`);
      return true;
    }
    appendOutput(`<span class="error">cat: ${file}: No such file or directory</span>`);
    return true;
  }

  // matrix
  if (lower === 'matrix') {
    const chars = 'ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ0123456789';
    let lines = '';
    for (let i = 0; i < 12; i++) {
      let line = '';
      for (let j = 0; j < 50; j++) {
        const c = chars[Math.floor(Math.random() * chars.length)];
        const bright = Math.random() > 0.7;
        line += bright ? `<span style="color:#0f0;font-weight:bold">${c}</span>` : `<span style="color:#050">${c}</span>`;
      }
      lines += line + '\n';
    }
    appendOutput(`<div style="font-family:monospace;font-size:10px;line-height:1.2;letter-spacing:2px;">${lines}</div><span class="success">Wake up, visitor... The Matrix has you.</span>`);
    return true;
  }

  // hack
  if (lower === 'hack') {
    appendOutput(`<span style="color:#0f0">Initiating breach sequence...</span>
<span style="color:#050">█▓▒░ Bypassing firewall... ░▒▓█</span>
<span style="color:#050">█▓▒░ Cracking encryption... ░▒▓█</span>
<span style="color:#050">█▓▒░ Accessing mainframe... ░▒▓█</span>
<span style="color:#0f0">████████████████████████████ 100%</span>

<span class="error">⚠️  JUST KIDDING.</span>
<span class="muted">But seriously — hire me. I build things, not break them.</span>
<span class="muted">Type \`sudo hire-robel\` for the real deal.</span>`);
    return true;
  }

  return false; // not a special command
}

const KNOWN_COMMANDS = [...Object.keys(COMMANDS), 'sudo', 'rm', 'git', 'open', 'cat', 'matrix', 'hack'];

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

        // Process command — try special multi-word handlers first
        const parts = cmd.split(' ');
        const command = parts[0].toLowerCase();
        const args = parts.slice(1).join(' ');

        if (command === 'clear') {
          history.innerHTML = '';
        } else if (handleSpecialCommand(cmd, appendOutput, history, root)) {
          // handled by special handler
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
          // Special: 'su' → 'sudo hire-robel'
          if ('sudo hire-robel'.startsWith(partial)) {
            input.value = 'sudo hire-robel';
          } else {
            const match = KNOWN_COMMANDS.find(c => c.startsWith(partial));
            if (match) input.value = match;
          }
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
