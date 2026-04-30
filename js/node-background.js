/* ============================================
   NODE BACKGROUND — Canvas-drawn architecture diagram
   ============================================ */

export function initNodeBackground(canvas) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = canvas.getContext('2d');
  let points = [];
  let animationId = null;
  let scrollY = 0;

  const CONFIG = {
    pointCount: window.innerWidth < 768 ? 10 : 20,
    connectionDistance: 180,
    lineColor: 'rgba(196, 149, 106, 0.06)',
    dotColor: 'rgba(196, 149, 106, 0.12)',
    dotRadius: 2.5,
    parallaxFactor: prefersReduced ? 0 : 0.03,
    areaStartX: 0.35, // start drawing from 35% of width
  };

  function resize() {
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    generatePoints();
  }

  function generatePoints() {
    points = [];
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const startX = w * CONFIG.areaStartX;

    for (let i = 0; i < CONFIG.pointCount; i++) {
      points.push({
        x: startX + Math.random() * (w - startX),
        y: Math.random() * h,
        baseX: 0,
        baseY: 0,
      });
    }
    points.forEach((p) => {
      p.baseX = p.x;
      p.baseY = p.y;
    });
  }

  function draw() {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    ctx.clearRect(0, 0, w, h);

    // Apply parallax
    points.forEach((p) => {
      p.y = p.baseY + scrollY * CONFIG.parallaxFactor;
    });

    // Draw connections
    ctx.strokeStyle = CONFIG.lineColor;
    ctx.lineWidth = 1;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONFIG.connectionDistance) {
          const alpha = 1 - dist / CONFIG.connectionDistance;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw dots
    ctx.globalAlpha = 1;
    ctx.fillStyle = CONFIG.dotColor;
    points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, CONFIG.dotRadius, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function onScroll() {
    scrollY = window.scrollY;
  }

  function animate() {
    draw();
    if (!prefersReduced) {
      animationId = requestAnimationFrame(animate);
    }
  }

  // Initialize
  resize();

  if (prefersReduced) {
    draw(); // Single static render
  } else {
    window.addEventListener('scroll', onScroll, { passive: true });
    animate();
  }

  window.addEventListener('resize', () => {
    resize();
    if (prefersReduced) draw();
  });
}
