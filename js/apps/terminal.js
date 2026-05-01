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

/* ── Build the premium hire card ── */
function buildHireCard() {
  const vcard = 'BEGIN:VCARD\\nVERSION:3.0\\nN:Amare;Robel\\nFN:Robel Amare\\nTITLE:Software Developer\\nTEL:+251915699863\\nEMAIL:robelamare33@gmail.com\\nURL:https://github.com/RobelAmare\\nEND:VCARD';
  return `<span class="success" style="font-size:1.05em">🔓 ROOT ACCESS GRANTED: CONFIDENTIAL DOSSIER</span>
<style>
.hc{margin:16px 0;background:#111117;border:1px solid rgba(255,255,255,0.08);border-radius:14px;font-family:var(--font-body);overflow:hidden}
.hc-head{display:flex;align-items:center;gap:18px;padding:26px 26px 20px;border-bottom:1px solid rgba(255,255,255,0.06)}
.hc-av{width:60px;height:60px;border-radius:50%;border:2px solid rgba(252,60,68,0.3);flex-shrink:0}
.hc-name{font-size:1.45em;font-weight:800;font-family:var(--font-display);color:#fff;letter-spacing:-0.02em;line-height:1.15}
.hc-role{font-size:0.82em;font-weight:600;color:rgba(252,120,120,0.85);margin-top:2px}
.hc-meta{display:flex;gap:14px;font-size:0.68em;color:rgba(255,255,255,0.35);margin-top:6px;font-weight:500}
.hc-dot{display:inline-block;width:6px;height:6px;background:#34d399;border-radius:50%;margin-right:4px;vertical-align:middle}
.hc-grid{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(255,255,255,0.04)}
.hc-cell{display:flex;align-items:center;gap:12px;padding:16px 22px;background:#111117;text-decoration:none;transition:background 0.15s}
.hc-cell:hover{background:rgba(252,60,68,0.05)}
.hc-cell.full{grid-column:span 2}
.hc-ic{width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,0.04);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:rgba(255,255,255,0.45)}
.hc-ic svg{width:16px;height:16px}
.hc-lbl{font-size:0.6em;text-transform:uppercase;letter-spacing:0.12em;color:rgba(255,255,255,0.28);font-weight:700}
.hc-val{font-size:0.85em;color:rgba(255,255,255,0.75);font-weight:500;margin-top:1px}
.hc-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 26px;border-top:1px solid rgba(255,255,255,0.06)}
.hc-quote{font-size:0.76em;color:rgba(255,255,255,0.32);font-style:italic;line-height:1.5;flex:1}
.hc-dl{flex-shrink:0;padding:9px 20px;background:rgba(252,60,68,0.12);color:#fc3c44;border:1px solid rgba(252,60,68,0.22);border-radius:9px;font-size:0.8em;font-weight:700;cursor:pointer;font-family:var(--font-body);transition:all 0.15s}
.hc-dl:hover{background:rgba(252,60,68,0.2);border-color:rgba(252,60,68,0.4);transform:translateY(-1px)}
</style>
<div class="hc">
  <div class="hc-head">
    <img src="/images/logo.png" alt="Robel Amare" class="hc-av"/>
    <div>
      <div class="hc-name">Robel Amare</div>
      <div class="hc-role">Software Developer · System Architect</div>
      <div class="hc-meta">
        <span>📍 Addis Ababa</span>
        <span><span class="hc-dot"></span>Available</span>
        <span>🕒 GMT+3</span>
      </div>
    </div>
  </div>
  <div class="hc-grid">
    <a href="mailto:robelamare33@gmail.com" class="hc-cell">
      <div class="hc-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg></div>
      <div><div class="hc-lbl">Email</div><div class="hc-val">robelamare33@gmail.com</div></div>
    </a>
    <a href="tel:+251915699863" class="hc-cell">
      <div class="hc-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
      <div><div class="hc-lbl">Phone</div><div class="hc-val">+251 915 699 863</div></div>
    </a>
    <a href="https://github.com/RobelAmare" target="_blank" class="hc-cell">
      <div class="hc-ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg></div>
      <div><div class="hc-lbl">GitHub</div><div class="hc-val">github.com/RobelAmare</div></div>
    </a>
    <a href="https://www.linkedin.com/in/robel-amare/" target="_blank" class="hc-cell">
      <div class="hc-ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></div>
      <div><div class="hc-lbl">LinkedIn</div><div class="hc-val">linkedin.com/in/robel-amare</div></div>
    </a>
    <a href="https://t.me/SavageChiwawa" target="_blank" class="hc-cell full">
      <div class="hc-ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg></div>
      <div><div class="hc-lbl">Telegram</div><div class="hc-val">t.me/SavageChiwawa</div></div>
    </a>
  </div>
  <div class="hc-foot">
    <div class="hc-quote">"If you appreciate this level of polish and attention to detail, we should talk."</div>
    <button class="hc-dl" onclick="(function(){var c=document.createElement('a');c.href='data:text/vcard;charset=utf-8,'+encodeURIComponent('${vcard}');c.download='Robel_Amare.vcf';c.click()})()">↓ Download vCard</button>
  </div>
</div>`;
}

/* ── Special multi-word command handlers ── */
function handleSpecialCommand(fullCmd, appendOutput, history, root) {
  const lower = fullCmd.toLowerCase().trim();

  // sudo hire-robel → premium contact card
  if (lower === 'sudo hire-robel' || lower === 'sudo hire robel') {
    appendOutput(buildHireCard());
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
