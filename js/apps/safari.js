/* ============================================================
   SAFARI — Developer Resource Hub  (v3 — premium redesign)
   ============================================================ */

/* ── SVG icons for tabs ── */
const TAB_ICONS = {
  ai:       `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="10" r="3"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42"/></svg>`,
  linux:    `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2" y="3" width="16" height="11" rx="2"/><path d="M6 17h8M10 14v3"/><path d="M5 7h2M5 10h6"/></svg>`,
  webdev:   `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="10" r="8"/><path d="M2 10h16M10 2a13 13 0 0 1 3 8 13 13 0 0 1-3 8M10 2a13 13 0 0 0-3 8 13 13 0 0 0 3 8"/></svg>`,
  github:   `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 17c0-4 2.5-5.5 3-7.5C10 7 8.5 5.5 8 4c2 0 4.5 1.5 4.5 4.5 0 1.5-.5 2.5-.5 3.5C12.5 13 14 14 14 17"/><path d="M7 17H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-2"/></svg>`,
  blogs:    `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4h12v12H4z"/><path d="M7 8h6M7 11h4"/></svg>`,
  roadmaps: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17 7 3l4 10 3-5 3 9"/></svg>`,
  tools:    `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M14.5 3.5a3 3 0 0 1 0 4.24l-8 8a2 2 0 1 1-2.83-2.83l8-8a3 3 0 0 1 2.83-.41z"/></svg>`,
  security: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M10 2 3 5v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V5l-7-3z"/><path d="M7 10l2 2 4-4"/></svg>`,
};

/* ── Category definitions ── */
const CATS = [
  {
    id:'ai', label:'AI & ML', accent:'#a78bfa',
    blurb:'Models, tools, and courses to navigate the AI frontier.',
    items:[
      { name:'Hugging Face',           url:'https://huggingface.co',                              desc:'The GitHub of AI — models, datasets, Spaces, and leaderboards in one place.',              tags:['LLM','Hub','Models'] },
      { name:'Karpathy — Zero to Hero',url:'https://karpathy.ai/zero-to-hero.html',               desc:'Build GPT from scratch in Python. The most hands-on ML series online.',                  tags:['Course','Neural Nets'] },
      { name:'Papers With Code',       url:'https://paperswithcode.com',                          desc:'ML research papers linked directly to open-source implementations.',                      tags:['Research','Papers'] },
      { name:'fast.ai',                url:'https://fast.ai',                                     desc:'Practical deep learning for coders. Top-down, opinionated, and completely free.',         tags:['Course','Deep Learning'] },
      { name:'Ollama',                 url:'https://ollama.ai',                                   desc:'Run Llama 3, Mistral, Gemma and other LLMs locally with a single command.',               tags:['Local AI','Tool'] },
      { name:'Prompt Engineering Guide',url:'https://www.promptingguide.ai',                      desc:'Covers CoT, RAG, few-shot, ReAct, and every modern prompting technique.',                 tags:['Prompting','LLM'] },
      { name:'LangChain',              url:'https://docs.langchain.com',                          desc:'The leading framework for LLM-powered agents and RAG pipelines.',                         tags:['Framework','Agents'] },
      { name:'Google AI Studio',       url:'https://aistudio.google.com',                         desc:'Prototype with Gemini models in your browser — generous free tier.',                      tags:['Gemini','Google'] },
      { name:'DSPy',                   url:'https://dspy-docs.vercel.app',                        desc:'Underrated: programmatic LLM pipelines that optimize their own prompts.',                  tags:['LLM','Framework','Hidden Gem'] },
      { name:'LM Studio',              url:'https://lmstudio.ai',                                 desc:'GUI app to discover, download, and run local LLMs — zero CLI needed.',                    tags:['Local AI','GUI'] },
      { name:'Weights & Biases',       url:'https://wandb.ai',                                    desc:'Experiment tracking, model registry, and evaluation for ML teams.',                       tags:['MLOps','Tracking'] },
      { name:'ML Zoomcamp (DataTalks)',url:'https://github.com/DataTalksClub/machine-learning-zoomcamp', desc:'Free cohort-based ML engineering course with real-world projects.',            tags:['Course','Free','MLOps'] },
    ],
  },
  {
    id:'linux', label:'Linux & CLI', accent:'#22d3ee',
    blurb:'Terminal mastery, DevOps pipelines, and system wizardry.',
    items:[
      { name:'The Art of Command Line',url:'https://github.com/jlevy/the-art-of-command-line',   desc:'One-page mastery guide for the shell. One of GitHub\'s most starred repos ever.',         tags:['GitHub','Must Read'] },
      { name:'OverTheWire: Bandit',    url:'https://overthewire.org/wargames/bandit/',             desc:'Learn Linux by hacking wargames. The most addictive terminal learning experience.',       tags:['Security','Game'] },
      { name:'Explain Shell',          url:'https://explainshell.com',                            desc:'Paste any command — get an instant visual breakdown of every flag.',                      tags:['Tool','Learning'] },
      { name:'TLDR Pages',             url:'https://tldr.sh',                                     desc:'Community-driven simplified man pages. Fast, practical command references.',               tags:['Reference','CLI'] },
      { name:'The Linux Command Line', url:'https://linuxcommand.org/tlcl.php',                   desc:'William Shotts\' free comprehensive guide to Bash. The definitive book.',                 tags:['Book','Free','Bash'] },
      { name:'The Missing Semester',   url:'https://missing.csail.mit.edu',                       desc:'MIT\'s class on shell, git, vim, tmux — tools your CS degree skipped.',                  tags:['MIT','Essential'] },
      { name:'roadmap.sh — DevOps',    url:'https://roadmap.sh/devops',                           desc:'Step-by-step visual path from Linux basics to full cloud-native DevOps.',                 tags:['Roadmap','DevOps'] },
      { name:'Bash Pitfalls (Greg\'s)',url:'https://mywiki.wooledge.org/BashPitfalls',            desc:'Underrated: every common Bash mistake documented with the correct fix.',                   tags:['Bash','Hidden Gem'] },
      { name:'tmux Cheat Sheet',       url:'https://tmuxcheatsheet.com',                          desc:'The definitive tmux reference. Master terminal multiplexing fast.',                        tags:['tmux','CLI'] },
      { name:'Vim Adventures',         url:'https://vim-adventures.com',                          desc:'Learn Vim keybindings by playing an RPG. Genuinely fun and effective.',                   tags:['Vim','Game'] },
      { name:'ShellCheck',             url:'https://www.shellcheck.net',                          desc:'Paste your shell script and get smart linting and suggestions instantly.',                 tags:['Linter','Tool'] },
      { name:'Bash Scripting Guide (TLDP)',url:'https://tldp.org/LDP/abs/html/',                  desc:'The Advanced Bash-Scripting Guide — exhaustive and battle-tested reference.',             tags:['Book','Bash','Advanced'] },
    ],
  },
  {
    id:'webdev', label:'Web Dev', accent:'#fbbf24',
    blurb:'From pixels to APIs — the complete web development spectrum.',
    items:[
      { name:'The Odin Project',       url:'https://www.theodinproject.com',                      desc:'Free full-stack curriculum. The most complete self-taught path to web dev.',               tags:['Curriculum','Free','Full Stack'] },
      { name:'JavaScript.info',        url:'https://javascript.info',                             desc:'The modern JS tutorial — from basics to closures, async, and ES modules.',                tags:['JavaScript','Tutorial'] },
      { name:'MDN Web Docs',           url:'https://developer.mozilla.org',                       desc:'The authoritative reference for HTML, CSS, and all browser JavaScript APIs.',              tags:['Reference','Standard'] },
      { name:'Josh W Comeau\'s Blog',  url:'https://www.joshwcomeau.com',                         desc:'Deep CSS and React dives with jaw-dropping interactive visual demos.',                     tags:['Blog','CSS','React'] },
      { name:'Fireship.io',            url:'https://fireship.io',                                 desc:'100-second concept videos. The fastest way to survey any technology.',                    tags:['Video','Fast'] },
      { name:'web.dev by Google',      url:'https://web.dev',                                     desc:'Core Web Vitals, performance, and modern best practices from the Chrome team.',            tags:['Performance','Google'] },
      { name:'CSS Tricks',             url:'https://css-tricks.com',                              desc:'The ultimate CSS reference. The Flexbox and Grid guides are legendary.',                   tags:['CSS','Guides'] },
      { name:'Patterns.dev',           url:'https://www.patterns.dev',                            desc:'Underrated: rendering patterns, design patterns, and performance for modern web.',         tags:['Patterns','Hidden Gem'] },
      { name:'Lyft\'s Web Accessibility',url:'https://www.a11yproject.com',                       desc:'The A11Y Project — practical accessibility guides, checklists, and widgets.',              tags:['A11y','Accessibility'] },
      { name:'Egghead.io',             url:'https://egghead.io',                                  desc:'Bite-sized expert video lessons on React, TypeScript, GraphQL, and more.',                tags:['Video','Advanced'] },
      { name:'TypeScript Deep Dive',   url:'https://basarat.gitbook.io/typescript/',               desc:'Underrated: the most practical free TypeScript book online.',                             tags:['TypeScript','Book','Free'] },
    ],
  },
  {
    id:'github', label:'GitHub Gems', accent:'#4ade80',
    blurb:'Must-star repositories every developer should know.',
    items:[
      { name:'Build Your Own X',       url:'https://github.com/codecrafters-io/build-your-own-x', desc:'Build a database, OS, git, or browser from scratch. 300k+ stars.',                      tags:['Projects','Deep Dive'] },
      { name:'System Design Primer',   url:'https://github.com/donnemartin/system-design-primer', desc:'Design large-scale systems. The top interview prep resource at 240k+ stars.',            tags:['System Design','Interviews'] },
      { name:'Free Programming Books', url:'https://github.com/EbookFoundation/free-programming-books', desc:'Thousands of freely available programming books in every language.',             tags:['Books','Free'] },
      { name:'Public APIs',            url:'https://github.com/public-apis/public-apis',           desc:'A massive list of free APIs to power your next project or prototype.',                   tags:['APIs','Projects'] },
      { name:'Coding Interview University',url:'https://github.com/jwasham/coding-interview-university', desc:'Complete multi-month CS study plan for FAANG-level interviews.',              tags:['Interviews','CS'] },
      { name:'Awesome (Master List)',  url:'https://github.com/sindresorhus/awesome',              desc:'The original curated list of awesome lists for every topic imaginable.',                 tags:['Meta','Curated'] },
      { name:'30 Seconds of Code',     url:'https://github.com/Chalarangelo/30-seconds-of-code',  desc:'Short JS snippets for everything you need. Copy, paste, ship.',                         tags:['Snippets','JS'] },
      { name:'Roadmap (kamranahmedse)',url:'https://github.com/kamranahmedse/developer-roadmap',   desc:'Community roadmaps for every developer path — 280k+ stars.',                           tags:['Roadmap','Community'] },
      { name:'Project Based Learning', url:'https://github.com/practical-tutorials/project-based-learning', desc:'Underrated: curated tutorials to build real projects in any language.',    tags:['Projects','Hidden Gem'] },
      { name:'Every Programmer Should Know',url:'https://github.com/mtdvio/every-programmer-should-know', desc:'Collection of technical things every developer should know about.',            tags:['CS Theory','Must Read'] },
      { name:'Hacker Laws',            url:'https://github.com/dwmkerr/hacker-laws',               desc:'Laws, theories, and principles useful for developers. Deeply thought-provoking.',        tags:['Philosophy','Career'] },
    ],
  },
  {
    id:'blogs', label:'Blogs & News', accent:'#fb7185',
    blurb:'Stay sharp with the best feeds, newsletters, and essays.',
    items:[
      { name:'Hacker News',            url:'https://news.ycombinator.com',                        desc:'The pulse of the tech world. Best links, discussions, and Show HN daily.',                tags:['News','Community'] },
      { name:'ByteByteGo',             url:'https://bytebytego.com',                              desc:'System design explained in beautiful diagrams. Top-tier newsletter.',                    tags:['Newsletter','System Design'] },
      { name:'Paul Graham Essays',     url:'https://paulgraham.com/articles.html',                desc:'Y Combinator founder\'s timeless essays on startups, programming, and thinking.',        tags:['Essays','Startups'] },
      { name:'The Pragmatic Engineer', url:'https://newsletter.pragmaticengineer.com',            desc:'Deep dives on the tech industry and engineering careers by Gergely Orosz.',              tags:['Newsletter','Industry'] },
      { name:'Overreacted (Dan Abramov)',url:'https://overreacted.io',                            desc:'React core team member\'s blog with deep, thoughtful technical insights.',               tags:['Blog','React'] },
      { name:'TLDR Newsletter',        url:'https://tldr.tech',                                   desc:'5-minute daily digest of the biggest stories in tech, science, and code.',               tags:['Newsletter','Daily'] },
      { name:'Dev.to',                 url:'https://dev.to',                                      desc:'Community of developers sharing ideas, tutorials, and career stories.',                  tags:['Community','Tutorials'] },
      { name:'Lobsters',               url:'https://lobste.rs',                                   desc:'Underrated: Hacker News alternative with higher signal and better curation.',            tags:['News','Hidden Gem'] },
      { name:'Martin Fowler\'s Blog',  url:'https://martinfowler.com',                            desc:'The definitive blog on software architecture, refactoring, and enterprise patterns.',     tags:['Architecture','Blog'] },
      { name:'Julia Evans (b0rk)',      url:'https://jvns.ca',                                    desc:'Underrated: brilliant zines and blog posts that make complex systems joyful.',           tags:['Blog','Systems','Hidden Gem'] },
      { name:'Increment Magazine',     url:'https://increment.com',                               desc:'Stripe\'s publication: long-form engineering articles on how teams actually build.',     tags:['Magazine','Engineering'] },
    ],
  },
  {
    id:'roadmaps', label:'Roadmaps', accent:'#818cf8',
    blurb:'Structured paths to master any skill from zero to expert.',
    items:[
      { name:'CS50 — Harvard (Free)',  url:'https://cs50.harvard.edu',                            desc:'The world\'s most popular intro to CS. Rigorous, free, life-changing.',                  tags:['Course','CS Fundamentals','Free'] },
      { name:'roadmap.sh',             url:'https://roadmap.sh',                                  desc:'Visual interactive roadmaps for frontend, backend, DevOps, AI, and 40+ paths.',          tags:['All Paths','Visual'] },
      { name:'MIT OpenCourseWare',     url:'https://ocw.mit.edu',                                 desc:'Free MIT courses — algorithms, OS, distributed systems, and more.',                      tags:['MIT','Free','Courses'] },
      { name:'Teach Yourself CS',      url:'https://teachyourselfcs.com',                         desc:'The definitive opinionated self-study guide to all of computer science.',                 tags:['Self Study','CS Theory'] },
      { name:'roadmap.sh — AI',        url:'https://roadmap.sh/ai-engineer',                      desc:'The definitive path to becoming an AI/ML engineer, updated for 2025.',                   tags:['AI','Roadmap'] },
      { name:'Neetcode Roadmap',       url:'https://neetcode.io/roadmap',                         desc:'The most focused DSA study plan for coding interviews. Curated Leetcode paths.',         tags:['DSA','Interviews'] },
      { name:'freeCodeCamp',           url:'https://www.freecodecamp.org',                        desc:'Free certified web dev curriculum with 3,000+ hours of structured content.',             tags:['Certification','Free','Web'] },
      { name:'OSSU Computer Science',  url:'https://github.com/ossu/computer-science',            desc:'Underrated: open-source CS degree equivalent using free online courses.',                 tags:['CS Degree','Free','Hidden Gem'] },
      { name:'The Missing Semester',   url:'https://missing.csail.mit.edu',                       desc:'Shell, git, debugging, and profiling — the practical tools every dev needs.',            tags:['MIT','Tools'] },
    ],
  },
  {
    id:'tools', label:'Dev Tools', accent:'#f97316',
    blurb:'Power tools, extensions, and utilities to 10x your workflow.',
    items:[
      { name:'Warp Terminal',          url:'https://www.warp.dev',                                desc:'AI-powered terminal with command history search, blocks, and team sharing.',              tags:['Terminal','AI'] },
      { name:'Raycast',                url:'https://www.raycast.com',                             desc:'Supercharged macOS launcher — snippets, clipboard, extensions, and scripts.',             tags:['Productivity','macOS'] },
      { name:'Excalidraw',             url:'https://excalidraw.com',                              desc:'Hand-drawn style whiteboard for architecture diagrams. Open source and free.',            tags:['Diagramming','Free'] },
      { name:'regex101',               url:'https://regex101.com',                                desc:'Build, test, and debug regular expressions with a live explanation panel.',               tags:['Tool','Regex'] },
      { name:'Carbon',                 url:'https://carbon.now.sh',                               desc:'Create beautiful, shareable code snippet images for social media.',                      tags:['Sharing','Design'] },
      { name:'DevDocs',                url:'https://devdocs.io',                                  desc:'Underrated: all API docs in one searchable, offline-capable interface.',                  tags:['Reference','Hidden Gem'] },
      { name:'JSON Crack',             url:'https://jsoncrack.com',                               desc:'Underrated: visualize JSON, CSV, and YAML as interactive graphs.',                       tags:['JSON','Visualization','Hidden Gem'] },
      { name:'Vite',                   url:'https://vitejs.dev',                                  desc:'Next-generation frontend tooling. Instant dev server, HMR, and fast builds.',            tags:['Build Tool','Frontend'] },
      { name:'Gitpod',                 url:'https://www.gitpod.io',                               desc:'Cloud development environments that start in seconds from any GitHub repo.',              tags:['Cloud Dev','IDE'] },
      { name:'TablePlus',              url:'https://tableplus.com',                               desc:'Beautiful, modern GUI for managing PostgreSQL, MySQL, Redis, SQLite, and more.',         tags:['Database','GUI'] },
      { name:'Insomnia',               url:'https://insomnia.rest',                               desc:'Sleek open-source API client for REST, GraphQL, gRPC, and WebSockets.',                  tags:['API','Tool'] },
    ],
  },
  {
    id:'security', label:'Security', accent:'#34d399',
    blurb:'Ethical hacking, secure coding, and cybersecurity fundamentals.',
    items:[
      { name:'TryHackMe',              url:'https://tryhackme.com',                               desc:'Learn cybersecurity through hands-on labs and guided learning paths. Gamified.',          tags:['Platform','Beginner'] },
      { name:'Hack The Box',           url:'https://www.hackthebox.com',                          desc:'The industry-standard CTF platform for practicing penetration testing.',                  tags:['CTF','Advanced'] },
      { name:'PortSwigger Web Academy',url:'https://portswigger.net/web-security',                desc:'Free, world-class web security training from the makers of Burp Suite.',                 tags:['Free','Web Security'] },
      { name:'OWASP Top 10',           url:'https://owasp.org/www-project-top-ten/',              desc:'The definitive list of the 10 most critical web application security risks.',            tags:['Reference','Standard'] },
      { name:'CTFtime',                url:'https://ctftime.org',                                 desc:'Directory of all active CTF competitions worldwide. Find teams and writeups.',            tags:['CTF','Community'] },
      { name:'Awesome Hacking',        url:'https://github.com/Hack-with-Github/Awesome-Hacking', desc:'Curated list of hacking tools, resources, and references for security research.',        tags:['GitHub','Curated'] },
      { name:'OverTheWire: Bandit',    url:'https://overthewire.org/wargames/bandit/',             desc:'Master Linux through a series of progressively harder security challenges.',              tags:['Linux','Game','Beginner'] },
      { name:'Cryptopals Challenges',  url:'https://cryptopals.com',                              desc:'Underrated: learn cryptography by breaking real systems. No prior crypto needed.',        tags:['Cryptography','Hidden Gem'] },
      { name:'Google Gruyere',         url:'https://google-gruyere.appspot.com',                  desc:'Underrated: intentionally vulnerable web app to practice XSS and CSRF safely.',          tags:['Practice','Hidden Gem'] },
      { name:'roadmap.sh — Cybersecurity',url:'https://roadmap.sh/cyber-security',               desc:'Visual path from zero to cybersecurity professional.',                                    tags:['Roadmap','Career'] },
    ],
  },
];

/* ── Card renderer ── */
function renderCard(item) {
  const tags = item.tags.map(t => `<span class="saf-tag">${t}</span>`).join('');
  return `
    <a class="saf-card" href="${item.url}" target="_blank" rel="noopener noreferrer">
      <div class="saf-card-name">${item.name}</div>
      <div class="saf-card-desc">${item.desc}</div>
      <div class="saf-card-footer">
        <div class="saf-tags">${tags}</div>
        <span class="saf-arrow">↗</span>
      </div>
    </a>`;
}

/* ── Category page renderer ── */
function renderCategory(cat) {
  return `
    <div class="saf-cat-section" style="--cat-accent:${cat.accent}">
      <div class="saf-section-header">
        <div class="saf-section-icon" style="background:${cat.accent}22;border-color:${cat.accent}44">
          ${TAB_ICONS[cat.id]}
        </div>
        <div>
          <div class="saf-section-title" style="color:${cat.accent}">${cat.label}</div>
          <div class="saf-section-blurb">${cat.blurb}</div>
        </div>
      </div>
      <div class="saf-grid">${cat.items.map(renderCard).join('')}</div>
    </div>`;
}

/* ── App export ── */
export const safariApp = {
  getWindowConfig() {
    return { title: 'Safari — Dev Resources', width: 940, height: 640, minWidth: 620, minHeight: 460, fullscreen: true };
  },

  render() {
    const tabs = CATS.map((c, i) => `
      <button class="saf-tab${i === 0 ? ' saf-tab--active' : ''}" data-cat="${c.id}" style="--cat-accent:${c.accent}">
        <span class="saf-tab-icon">${TAB_ICONS[c.id]}</span>
        <span>${c.label}</span>
      </button>`).join('');

    const pages = CATS.map((c, i) => `
      <div class="saf-page${i === 0 ? ' saf-page--active' : ''}" id="saf-page-${c.id}">
        ${renderCategory(c)}
      </div>`).join('');

    return `<div class="saf-browser">
      <div class="saf-chrome">
        <div class="saf-chrome-bar">
          <div class="saf-nav-btns">
            <button class="saf-nav-btn" disabled aria-label="Back">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m10 3-5 5 5 5"/></svg>
            </button>
            <button class="saf-nav-btn" disabled style="opacity:.3" aria-label="Forward">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 3 5 5-5 5"/></svg>
            </button>
          </div>
          <div class="saf-address-pill">
            <svg class="saf-lock" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="2" y="5.5" width="8" height="5.5" rx="1.5"/><path d="M4 5.5V3.5a2 2 0 0 1 4 0v2"/></svg>
            <span id="saf-addr-text">devhub.savage·os / ai</span>
          </div>
          <div style="width:52px"></div>
        </div>
        <div class="saf-tabs" id="saf-tabs">${tabs}</div>
      </div>
      <div class="saf-body">${pages}</div>
    </div>`;
  },

  onInit(el) {
    const tabs  = el.querySelectorAll('.saf-tab');
    const pages = el.querySelectorAll('.saf-page');
    const addr  = el.querySelector('#saf-addr-text');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t  => t.classList.remove('saf-tab--active'));
        pages.forEach(p => p.classList.remove('saf-page--active'));
        tab.classList.add('saf-tab--active');
        const pg = el.querySelector(`#saf-page-${tab.dataset.cat}`);
        if (pg)  { pg.classList.add('saf-page--active'); pg.scrollTop = 0; }
        if (addr) addr.textContent = `devhub.savage·os / ${tab.dataset.cat}`;
      });
    });
  },

  onClose() {},
};
