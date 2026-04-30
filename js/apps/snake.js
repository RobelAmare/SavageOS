/* ============================================
   SNAKE — Classic snake game with polish
   ============================================ */

const GRID = 20;
const TILE = 22;
const CANVAS = GRID * TILE;

export const snakeApp = {
  getWindowConfig() {
    return { title: 'Snake — SavageOS Games', width: CANVAS + 40, height: CANVAS + 100, minWidth: CANVAS + 40, minHeight: CANVAS + 100 };
  },

  render() {
    return `<div class="snake-app" id="snake-root">
      <div class="snake-hud">
        <span id="snake-score">Score: 0</span>
        <span id="snake-high">Best: ${localStorage.getItem('savageos-snake-high') || 0}</span>
      </div>
      <canvas id="snake-canvas" width="${CANVAS}" height="${CANVAS}"></canvas>
      <div class="snake-overlay" id="snake-overlay">
        <div class="snake-overlay-title">🐍 Snake</div>
        <div class="snake-overlay-sub">Arrow keys or WASD to move</div>
        <button class="snake-start-btn" id="snake-start">Press Space to Start</button>
      </div>
    </div>`;
  },

  onInit(contentEl) {
    const canvas = contentEl.querySelector('#snake-canvas');
    const ctx = canvas.getContext('2d');
    const overlay = contentEl.querySelector('#snake-overlay');
    const startBtn = contentEl.querySelector('#snake-start');
    const scoreEl = contentEl.querySelector('#snake-score');
    const highEl = contentEl.querySelector('#snake-high');

    let snake, dir, nextDir, food, specialFood, score, speed, gameLoop, running;
    let highScore = parseInt(localStorage.getItem('savageos-snake-high') || '0');

    // Audio (Web Audio API — no files needed)
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    function beep(freq, dur) {
      try {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g); g.connect(audioCtx.destination);
        o.frequency.value = freq;
        g.gain.value = 0.08;
        o.start(); o.stop(audioCtx.currentTime + dur);
      } catch(e) {}
    }

    function init() {
      snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
      dir = { x: 1, y: 0 };
      nextDir = { x: 1, y: 0 };
      food = spawnFood();
      specialFood = null;
      score = 0;
      speed = 120;
      running = true;
      scoreEl.textContent = `Score: 0`;
      overlay.style.display = 'none';
    }

    function spawnFood() {
      let pos;
      do {
        pos = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
      } while (snake.some(s => s.x === pos.x && s.y === pos.y));
      return pos;
    }

    function draw() {
      // Background
      ctx.fillStyle = '#0e0e16';
      ctx.fillRect(0, 0, CANVAS, CANVAS);

      // Grid lines (subtle)
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= GRID; i++) {
        ctx.beginPath(); ctx.moveTo(i * TILE, 0); ctx.lineTo(i * TILE, CANVAS); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * TILE); ctx.lineTo(CANVAS, i * TILE); ctx.stroke();
      }

      // Snake
      snake.forEach((seg, i) => {
        const isHead = i === 0;
        const brightness = Math.max(0.4, 1 - (i / snake.length) * 0.6);
        ctx.fillStyle = isHead ? '#C4956A' : `rgba(196,149,106,${brightness})`;
        const pad = isHead ? 1 : 2;
        ctx.beginPath();
        ctx.roundRect(seg.x * TILE + pad, seg.y * TILE + pad, TILE - pad * 2, TILE - pad * 2, isHead ? 5 : 3);
        ctx.fill();

        // Eye on head
        if (isHead) {
          ctx.fillStyle = '#0e0e16';
          const eyeX = seg.x * TILE + TILE / 2 + dir.x * 4;
          const eyeY = seg.y * TILE + TILE / 2 + dir.y * 4;
          ctx.beginPath(); ctx.arc(eyeX, eyeY, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      });

      // Food
      ctx.fillStyle = '#FF5F57';
      ctx.shadowColor = '#FF5F57';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(food.x * TILE + TILE / 2, food.y * TILE + TILE / 2, TILE / 2 - 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Special food (star)
      if (specialFood) {
        ctx.fillStyle = '#FFD700';
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(specialFood.x * TILE + TILE / 2, specialFood.y * TILE + TILE / 2, TILE / 2 - 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★', specialFood.x * TILE + TILE / 2, specialFood.y * TILE + TILE / 2 + 4);
      }
    }

    function update() {
      dir = { ...nextDir };
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

      // Wall collision
      if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID) { gameOver(); return; }
      // Self collision
      if (snake.some(s => s.x === head.x && s.y === head.y)) { gameOver(); return; }

      snake.unshift(head);

      // Eat food
      if (head.x === food.x && head.y === food.y) {
        score++;
        beep(600, 0.08);
        food = spawnFood();
        // Spawn special food every 5 points
        if (score % 5 === 0 && !specialFood) {
          specialFood = spawnFood();
        }
        // Speed up every 5 points
        if (score % 5 === 0 && speed > 60) {
          speed -= 8;
          clearInterval(gameLoop);
          gameLoop = setInterval(tick, speed);
          beep(900, 0.12); // level up
        }
      } else if (specialFood && head.x === specialFood.x && head.y === specialFood.y) {
        score += 3;
        beep(800, 0.06); beep(1000, 0.06);
        specialFood = null;
      } else {
        snake.pop();
      }

      scoreEl.textContent = `Score: ${score}`;
    }

    function tick() {
      if (!running) return;
      update();
      draw();
    }

    function gameOver() {
      running = false;
      clearInterval(gameLoop);
      beep(200, 0.3);

      if (score > highScore) {
        highScore = score;
        localStorage.setItem('savageos-snake-high', highScore);
      }
      highEl.textContent = `Best: ${highScore}`;

      // Flash red
      ctx.fillStyle = 'rgba(255,0,0,0.2)';
      ctx.fillRect(0, 0, CANVAS, CANVAS);

      overlay.style.display = 'flex';
      overlay.querySelector('.snake-overlay-title').textContent = '💀 Game Over';
      overlay.querySelector('.snake-overlay-sub').textContent = `Score: ${score}`;
      startBtn.textContent = 'Play Again';
    }

    function startGame() {
      init();
      draw();
      clearInterval(gameLoop);
      gameLoop = setInterval(tick, speed);
    }

    // Controls
    const keyHandler = (e) => {
      const map = {
        ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
        w: { x: 0, y: -1 }, s: { x: 0, y: 1 },
        a: { x: -1, y: 0 }, d: { x: 1, y: 0 },
      };
      const nd = map[e.key];
      if (nd) {
        // Prevent reversing
        if (nd.x !== -dir.x || nd.y !== -dir.y) {
          nextDir = nd;
        }
        e.preventDefault();
      }
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!running) startGame();
      }
    };

    // Attach to window but scoped — remove on close
    window.addEventListener('keydown', keyHandler);
    startBtn.addEventListener('click', startGame);

    // Initial draw
    draw();

    // Store cleanup ref
    contentEl.__snakeCleanup = () => {
      clearInterval(gameLoop);
      window.removeEventListener('keydown', keyHandler);
    };
  },

  onClose() {
    // Cleanup is handled via contentEl.__snakeCleanup
  },
};
