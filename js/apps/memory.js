/* ============================================
   MEMORY MATCH — Card flip pairs game
   ============================================ */

const EMOJIS = ['🦊','🐉','🌙','⚡','🎯','🔮','🦋','🌊','🎸','🚀','🌺','💎'];

export const memoryApp = {
  getWindowConfig() {
    return { title: 'Memory Match', width: 520, height: 540, minWidth: 460, minHeight: 480 };
  },

  render() {
    return `<div class="memory-app" id="memory-root">
      <div class="memory-hud">
        <div class="memory-stat"><span class="memory-stat-val" id="memory-moves">0</span><span class="memory-stat-label">Moves</span></div>
        <div class="memory-stat"><span class="memory-stat-val" id="memory-pairs">0/12</span><span class="memory-stat-label">Pairs</span></div>
        <div class="memory-stat"><span class="memory-stat-val" id="memory-time">0:00</span><span class="memory-stat-label">Time</span></div>
        <button class="memory-restart" id="memory-restart">↺ New Game</button>
      </div>
      <div class="memory-grid" id="memory-grid"></div>
      <div class="memory-overlay" id="memory-overlay" style="display:none;">
        <div class="memory-win-title">🎉 You Won!</div>
        <div class="memory-win-sub" id="memory-win-sub"></div>
        <button class="memory-restart" id="memory-play-again">Play Again</button>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    const grid       = contentEl.querySelector('#memory-grid');
    const movesEl    = contentEl.querySelector('#memory-moves');
    const pairsEl    = contentEl.querySelector('#memory-pairs');
    const timeEl     = contentEl.querySelector('#memory-time');
    const overlay    = contentEl.querySelector('#memory-overlay');
    const winSub     = contentEl.querySelector('#memory-win-sub');
    const restartBtn = contentEl.querySelector('#memory-restart');
    const playAgain  = contentEl.querySelector('#memory-play-again');

    let cards, flipped, matched, moves, timer, seconds, canFlip;

    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    function tone(freq, dur, type = 'sine') {
      try {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = type;
        o.connect(g); g.connect(audioCtx.destination);
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.06, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        o.start(); o.stop(audioCtx.currentTime + dur);
      } catch(e) {}
    }

    function startGame() {
      clearInterval(timer);
      flipped = []; matched = []; moves = 0; seconds = 0; canFlip = true;
      overlay.style.display = 'none';
      movesEl.textContent = '0';
      pairsEl.textContent = '0/12';
      timeEl.textContent = '0:00';

      // Shuffle cards
      const deck = [...EMOJIS, ...EMOJIS]
        .sort(() => Math.random() - 0.5);

      grid.innerHTML = '';
      deck.forEach((emoji, i) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.emoji = emoji;
        card.dataset.index = i;
        card.innerHTML = `
          <div class="memory-card-inner">
            <div class="memory-card-front">?</div>
            <div class="memory-card-back">${emoji}</div>
          </div>`;
        card.addEventListener('click', () => flipCard(card));
        grid.appendChild(card);
      });
      cards = [...grid.querySelectorAll('.memory-card')];

      // Start timer
      timer = setInterval(() => {
        seconds++;
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        timeEl.textContent = `${m}:${s.toString().padStart(2,'0')}`;
      }, 1000);
    }

    function flipCard(card) {
      if (!canFlip) return;
      if (card.classList.contains('flipped') || card.classList.contains('matched')) return;
      if (flipped.length >= 2) return;

      card.classList.add('flipped');
      flipped.push(card);
      tone(500 + flipped.length * 120, 0.1);

      if (flipped.length === 2) {
        canFlip = false;
        moves++;
        movesEl.textContent = moves;
        checkMatch();
      }
    }

    function checkMatch() {
      const [a, b] = flipped;
      if (a.dataset.emoji === b.dataset.emoji) {
        // Match!
        setTimeout(() => {
          a.classList.add('matched');
          b.classList.add('matched');
          matched.push(a, b);
          flipped = [];
          canFlip = true;
          pairsEl.textContent = `${matched.length/2}/12`;
          tone(800, 0.08); setTimeout(() => tone(1000, 0.08), 90);

          if (matched.length === cards.length) {
            clearInterval(timer);
            setTimeout(() => showWin(), 400);
          }
        }, 300);
      } else {
        // No match
        setTimeout(() => {
          a.classList.remove('flipped');
          b.classList.remove('flipped');
          flipped = [];
          canFlip = true;
          tone(200, 0.15, 'sawtooth');
        }, 900);
      }
    }

    function showWin() {
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      winSub.textContent = `${moves} moves · ${m}:${s.toString().padStart(2,'0')}`;
      overlay.style.display = 'flex';
      tone(600, 0.1); setTimeout(() => tone(800, 0.1), 120); setTimeout(() => tone(1000, 0.15), 240);
    }

    restartBtn.addEventListener('click', startGame);
    playAgain.addEventListener('click', startGame);

    startGame();
    contentEl.__memoryCleanup = () => clearInterval(timer);
  },

  onClose() {},
};
