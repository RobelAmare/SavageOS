/* ============================================
   WINDOW MANAGER — Drag, resize, z-stack, snap
   ============================================ */

let nextWindowId = 0;
let topZ = 100;

export class WindowManager {
  constructor(container) {
    this.container = container;
    this.windows = new Map();
    this.activeId = null;
    this.snapPreview = document.getElementById('snap-preview');
    this._onMouseMove = this._onMouseMove.bind(this);
    this._onMouseUp = this._onMouseUp.bind(this);
    this._drag = null;
    this._resize = null;
    document.addEventListener('mousemove', this._onMouseMove);
    document.addEventListener('mouseup', this._onMouseUp);
  }

  /* ── Create Window ── */
  create({ appId, title, width, height, minWidth, minHeight, content, onInit, onClose, fullscreen }) {
    const id = `win-${nextWindowId++}`;

    // Live measurements of the usable desktop area
    const areaW = this.container.clientWidth  || window.innerWidth;
    const areaH = this.container.clientHeight || (window.innerHeight - 32 - 84);

    // Clamp window to fit inside the available area (20px padding each side)
    const w = Math.min(width,  areaW - 40);
    const h = Math.min(height, areaH - 40);

    // Small cascade offset for stacked windows (resets every 6)
    const cascade = (this.windows.size % 6) * 22;

    // True center of available space + cascade nudge
    const x = Math.max(10, Math.round((areaW - w) / 2) + cascade);
    const y = Math.max(10, Math.round((areaH - h) / 2) + cascade);

    const el = document.createElement('div');
    el.className = 'window opening focused';
    el.id = id;
    el.dataset.appId = appId;
    el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${++topZ}`;

    el.innerHTML = `
      <div class="window-titlebar" data-win="${id}">
        <div class="window-controls">
          <button class="window-btn window-btn-close" data-action="close" data-win="${id}" aria-label="Close"></button>
          <button class="window-btn window-btn-minimize" data-action="minimize" data-win="${id}" aria-label="Minimize"></button>
          <button class="window-btn window-btn-maximize" data-action="maximize" data-win="${id}" aria-label="Maximize"></button>
        </div>
        <span class="window-title">${title}</span>
      </div>
      <div class="window-content">${content}</div>
      <div class="window-resize window-resize-n" data-dir="n" data-win="${id}"></div>
      <div class="window-resize window-resize-s" data-dir="s" data-win="${id}"></div>
      <div class="window-resize window-resize-e" data-dir="e" data-win="${id}"></div>
      <div class="window-resize window-resize-w" data-dir="w" data-win="${id}"></div>
      <div class="window-resize window-resize-se" data-dir="se" data-win="${id}"></div>
      <div class="window-resize window-resize-sw" data-dir="sw" data-win="${id}"></div>
      <div class="window-resize window-resize-ne" data-dir="ne" data-win="${id}"></div>
      <div class="window-resize window-resize-nw" data-dir="nw" data-win="${id}"></div>
    `;

    this.container.appendChild(el);

    const win = { id, appId, title, x, y, width, height, minWidth, minHeight, el, isMaximized: false, isMinimized: false, onClose, prevBounds: null };
    this.windows.set(id, win);
    
    // Add indicator to dock
    const dockItem = document.querySelector(`.dock-item[data-app="${appId}"]`);
    if (dockItem) dockItem.classList.add('active');

    this.focus(id);

    // Remove opening animation class
    setTimeout(() => {
      el.classList.remove('opening');
      // Auto-maximize if requested (e.g. Safari)
      if (fullscreen) this.toggleMaximize(id);
    }, 300);

    // Bind title bar events
    const titlebar = el.querySelector('.window-titlebar');
    titlebar.addEventListener('mousedown', (e) => this._startDrag(e, id));
    titlebar.addEventListener('dblclick', () => this.toggleMaximize(id));

    // Bind control buttons
    el.querySelectorAll('.window-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        if (action === 'close') this._closeWithAnimation(id);
        else if (action === 'minimize') this.minimize(id);
        else if (action === 'maximize') this.toggleMaximize(id);
      });
    });

    // Bind resize handles
    el.querySelectorAll('.window-resize').forEach(handle => {
      handle.addEventListener('mousedown', (e) => this._startResize(e, id, handle.dataset.dir));
    });

    // Focus on click
    el.addEventListener('mousedown', () => this.focus(id));

    if (onInit) onInit(el.querySelector('.window-content'), win);
    return win;
  }

  /* ── Focus ── */
  focus(id) {
    this.windows.forEach((w) => w.el.classList.remove('focused'));
    const win = this.windows.get(id);
    if (!win) return;
    win.el.style.zIndex = ++topZ;
    win.el.classList.add('focused');
    this.activeId = id;
    // Update menu bar
    const menuAppName = document.getElementById('menubar-app-name');
    if (menuAppName) menuAppName.textContent = win.title.split('—')[0].trim();
  }

  /* ── Close ── */
  _closeWithAnimation(id) {
    const win = this.windows.get(id);
    if (!win) return;
    win.el.classList.add('closing');
    setTimeout(() => this.close(id), 200);
  }

  close(id) {
    const win = this.windows.get(id);
    if (!win) return;
    if (win.onClose) win.onClose();
    win.el.remove();
    this.windows.delete(id);

    // Remove indicator if no more windows of this app exist
    let stillOpen = false;
    for (const [, w] of this.windows) {
      if (w.appId === win.appId) stillOpen = true;
    }
    if (!stillOpen) {
      const dockItem = document.querySelector(`.dock-item[data-app="${win.appId}"]`);
      if (dockItem) dockItem.classList.remove('active');
    }
    // Update menu bar to show next focused window or Finder
    if (this.windows.size > 0) {
      const last = [...this.windows.values()].pop();
      this.focus(last.id);
    } else {
      const m = document.getElementById('menubar-app-name');
      if (m) m.textContent = 'Finder';
    }
  }

  /* ── Minimize ── */
  minimize(id) {
    const win = this.windows.get(id);
    if (!win) return;
    win.isMinimized = true;
    win.el.style.display = 'none';
  }

  restore(id) {
    const win = this.windows.get(id);
    if (!win) return;
    win.isMinimized = false;
    win.el.style.display = '';
    this.focus(id);
  }

  /* ── Maximize / Restore ── */
  toggleMaximize(id) {
    const win = this.windows.get(id);
    if (!win) return;
    if (win.isMaximized) {
      win.el.classList.remove('maximized');
      if (win.prevBounds) {
        win.el.style.left = win.prevBounds.x + 'px';
        win.el.style.top = win.prevBounds.y + 'px';
        win.el.style.width = win.prevBounds.w + 'px';
        win.el.style.height = win.prevBounds.h + 'px';
      }
      win.isMaximized = false;
    } else {
      win.prevBounds = { x: win.el.offsetLeft, y: win.el.offsetTop, w: win.el.offsetWidth, h: win.el.offsetHeight };
      win.el.classList.add('maximized');
      win.isMaximized = true;
    }
  }

  /* ── Find by app ── */
  findByApp(appId) {
    for (const [, win] of this.windows) {
      if (win.appId === appId) return win;
    }
    return null;
  }

  /* ── Drag ── */
  _startDrag(e, id) {
    if (e.target.closest('.window-controls')) return;
    const win = this.windows.get(id);
    if (!win || win.isMaximized) return;
    this.focus(id);
    win.el.classList.add('dragging');
    this._drag = { id, startX: e.clientX - win.el.offsetLeft, startY: e.clientY - win.el.offsetTop };
  }

  /* ── Resize ── */
  _startResize(e, id, dir) {
    e.preventDefault();
    e.stopPropagation();
    const win = this.windows.get(id);
    if (!win || win.isMaximized) return;
    this.focus(id);
    win.el.classList.add('dragging');
    this._resize = {
      id, dir,
      startX: e.clientX, startY: e.clientY,
      startLeft: win.el.offsetLeft, startTop: win.el.offsetTop,
      startW: win.el.offsetWidth, startH: win.el.offsetHeight,
      minW: win.minWidth, minH: win.minHeight,
    };
  }

  _onMouseMove(e) {
    if (this._drag) {
      const { id, startX, startY } = this._drag;
      const win = this.windows.get(id);
      if (!win) return;
      let x = e.clientX - startX;
      let y = e.clientY - startY;
      // Clamp: keep at least 100px of title bar visible
      x = Math.max(-win.el.offsetWidth + 100, Math.min(window.innerWidth - 100, x));
      y = Math.max(32, Math.min(window.innerHeight - 40, y));
      win.el.style.left = x + 'px';
      win.el.style.top = y + 'px';

      // Snap preview
      this._updateSnapPreview(e.clientX, e.clientY);
    }

    if (this._resize) {
      const r = this._resize;
      const win = this.windows.get(r.id);
      if (!win) return;
      const dx = e.clientX - r.startX;
      const dy = e.clientY - r.startY;
      let { startLeft: l, startTop: t, startW: w, startH: h } = r;

      if (r.dir.includes('e')) w = Math.max(r.minW, r.startW + dx);
      if (r.dir.includes('w')) { w = Math.max(r.minW, r.startW - dx); l = r.startLeft + (r.startW - w); }
      if (r.dir.includes('s')) h = Math.max(r.minH, r.startH + dy);
      if (r.dir.includes('n')) { h = Math.max(r.minH, r.startH - dy); t = r.startTop + (r.startH - h); }

      win.el.style.left = l + 'px';
      win.el.style.top = t + 'px';
      win.el.style.width = w + 'px';
      win.el.style.height = h + 'px';
    }
  }

  _onMouseUp(e) {
    if (this._drag) {
      const win = this.windows.get(this._drag.id);
      if (win) {
        win.el.classList.remove('dragging');
        // Check for snap
        this._applySnap(e.clientX, e.clientY, this._drag.id);
      }
      this._drag = null;
      this._hideSnapPreview();
    }
    if (this._resize) {
      const win = this.windows.get(this._resize.id);
      if (win) win.el.classList.remove('dragging');
      this._resize = null;
    }
  }

  /* ── Snap Preview ── */
  _updateSnapPreview(mx, my) {
    const sp = this.snapPreview;
    const mbH = 36; // menubar
    const dkH = 84; // dock area
    const gap = 4;

    if (mx <= 15) {
      // Left half
      sp.style.cssText = `top:${mbH+gap}px;left:${gap}px;width:calc(50vw - ${gap*1.5}px);height:calc(100vh - ${mbH+dkH+gap*2}px);`;
      sp.classList.add('visible');
    } else if (mx >= window.innerWidth - 15) {
      // Right half
      sp.style.cssText = `top:${mbH+gap}px;left:calc(50vw + ${gap*0.5}px);width:calc(50vw - ${gap*1.5}px);height:calc(100vh - ${mbH+dkH+gap*2}px);`;
      sp.classList.add('visible');
    } else if (my <= 5) {
      // Maximize
      sp.style.cssText = `top:${mbH+gap}px;left:${gap}px;width:calc(100vw - ${gap*2}px);height:calc(100vh - ${mbH+dkH+gap*2}px);`;
      sp.classList.add('visible');
    } else {
      this._hideSnapPreview();
    }
  }

  _hideSnapPreview() {
    this.snapPreview.classList.remove('visible');
  }

  _applySnap(mx, my, id) {
    const win = this.windows.get(id);
    if (!win) return;
    if (mx <= 15) {
      win.el.classList.add('snapped-left');
      win.isMaximized = false;
    } else if (mx >= window.innerWidth - 15) {
      win.el.classList.add('snapped-right');
      win.isMaximized = false;
    } else if (my <= 5) {
      win.prevBounds = { x: win.el.offsetLeft, y: win.el.offsetTop, w: win.el.offsetWidth, h: win.el.offsetHeight };
      win.el.classList.add('maximized');
      win.isMaximized = true;
    } else {
      win.el.classList.remove('snapped-left', 'snapped-right', 'maximized');
    }
  }
}
