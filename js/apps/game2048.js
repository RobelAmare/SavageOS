/* ============================================
   2048 — Sliding tile puzzle
   ============================================ */

const SIZE = 4;

export const game2048App = {
  getWindowConfig() {
    return { title: '2048', width: 420, height: 520, minWidth: 380, minHeight: 480 };
  },

  render() {
    return `<div class="g2048-app" id="g2048-root">
      <div class="g2048-hud">
        <div class="g2048-brand">2048</div>
        <div class="g2048-scores">
          <div class="g2048-score-box"><span class="g2048-score-val" id="g2048-score">0</span><span class="g2048-score-label">Score</span></div>
          <div class="g2048-score-box"><span class="g2048-score-val" id="g2048-best">0</span><span class="g2048-score-label">Best</span></div>
        </div>
        <button class="g2048-new" id="g2048-new">New Game</button>
      </div>
      <div class="g2048-hint">Use arrow keys or swipe to merge tiles</div>
      <div class="g2048-board" id="g2048-board">
        <div class="g2048-grid-bg"></div>
        <div class="g2048-tiles" id="g2048-tiles"></div>
      </div>
      <div class="g2048-overlay" id="g2048-overlay" style="display:none;">
        <div class="g2048-overlay-title" id="g2048-overlay-title"></div>
        <button class="g2048-new" id="g2048-retry">Try Again</button>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    const tilesEl   = contentEl.querySelector('#g2048-tiles');
    const scoreEl   = contentEl.querySelector('#g2048-score');
    const bestEl    = contentEl.querySelector('#g2048-best');
    const overlay   = contentEl.querySelector('#g2048-overlay');
    const overTitle = contentEl.querySelector('#g2048-overlay-title');
    const newBtn    = contentEl.querySelector('#g2048-new');
    const retryBtn  = contentEl.querySelector('#g2048-retry');

    // Build grid background cells
    const gridBg = contentEl.querySelector('.g2048-grid-bg');
    for (let i = 0; i < 16; i++) {
      const cell = document.createElement('div');
      cell.className = 'g2048-cell';
      gridBg.appendChild(cell);
    }

    let board, score, best;
    best = parseInt(localStorage.getItem('savageos-2048-best') || '0');
    bestEl.textContent = best;

    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    function beep(freq, dur) {
      try {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g); g.connect(audioCtx.destination);
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.05, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        o.start(); o.stop(audioCtx.currentTime + dur);
      } catch(e) {}
    }

    function newGame() {
      board = Array.from({length: SIZE}, () => Array(SIZE).fill(0));
      score = 0;
      overlay.style.display = 'none';
      scoreEl.textContent = '0';
      addRandom(); addRandom();
      render();
    }

    function addRandom() {
      const empty = [];
      board.forEach((row, r) => row.forEach((v, c) => { if (!v) empty.push([r,c]); }));
      if (!empty.length) return;
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      board[r][c] = Math.random() < 0.9 ? 2 : 4;
    }

    function render() {
      tilesEl.innerHTML = '';
      board.forEach((row, r) => {
        row.forEach((val, c) => {
          if (!val) return;
          const tile = document.createElement('div');
          tile.className = `g2048-tile g2048-tile-${Math.min(val, 2048)}`;
          tile.style.setProperty('--r', r);
          tile.style.setProperty('--c', c);
          tile.textContent = val >= 1000 ? (val >= 2048 ? val : val) : val;
          tilesEl.appendChild(tile);
        });
      });
    }

    function slide(row) {
      let arr = row.filter(v => v);
      let gained = 0;
      for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] === arr[i+1]) {
          arr[i] *= 2;
          gained += arr[i];
          arr.splice(i+1, 1);
        }
      }
      while (arr.length < SIZE) arr.push(0);
      return { arr, gained };
    }

    function move(dir) {
      let moved = false;
      let totalGained = 0;
      const prev = JSON.stringify(board);

      if (dir === 'left') {
        board = board.map(row => { const {arr, gained} = slide(row); totalGained += gained; return arr; });
      } else if (dir === 'right') {
        board = board.map(row => { const {arr, gained} = slide([...row].reverse()); totalGained += gained; return arr.reverse(); });
      } else if (dir === 'up') {
        for (let c = 0; c < SIZE; c++) {
          const col = board.map(r => r[c]);
          const {arr, gained} = slide(col);
          totalGained += gained;
          arr.forEach((v, r) => board[r][c] = v);
        }
      } else if (dir === 'down') {
        for (let c = 0; c < SIZE; c++) {
          const col = board.map(r => r[c]).reverse();
          const {arr, gained} = slide(col);
          totalGained += gained;
          arr.reverse().forEach((v, r) => board[r][c] = v);
        }
      }

      moved = JSON.stringify(board) !== prev;
      if (moved) {
        score += totalGained;
        scoreEl.textContent = score;
        if (score > best) { best = score; bestEl.textContent = best; localStorage.setItem('savageos-2048-best', best); }
        addRandom();
        render();
        if (totalGained) beep(300 + Math.log2(totalGained) * 60, 0.08);
        else beep(200, 0.04);
        checkEnd();
      }
    }

    function checkEnd() {
      // Check win
      for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (board[r][c] === 2048) { showOverlay('🏆 You reached 2048!'); return; }
      // Check loss
      for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
        if (!board[r][c]) return;
        if (r < SIZE-1 && board[r][c] === board[r+1][c]) return;
        if (c < SIZE-1 && board[r][c] === board[r][c+1]) return;
      }
      showOverlay('💀 Game Over');
    }

    function showOverlay(msg) {
      overTitle.textContent = msg;
      overlay.style.display = 'flex';
    }

    // Keyboard
    const keyMap = { ArrowLeft:'left', ArrowRight:'right', ArrowUp:'up', ArrowDown:'down', a:'left', d:'right', w:'up', s:'down' };
    const keyHandler = (e) => {
      const dir = keyMap[e.key];
      if (dir) { e.preventDefault(); move(dir); }
    };
    window.addEventListener('keydown', keyHandler);

    // Touch swipe
    let tx = 0, ty = 0;
    const board2048 = contentEl.querySelector('#g2048-board');
    board2048.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
    board2048.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - tx;
      const dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'right' : 'left');
      else move(dy > 0 ? 'down' : 'up');
    });

    newBtn.addEventListener('click', newGame);
    retryBtn.addEventListener('click', newGame);

    newGame();
    contentEl.__2048Cleanup = () => window.removeEventListener('keydown', keyHandler);
  },

  onClose() {},
};
