// Class X Maths Studio — Interactive Engine (Themes, Single-Line Equations, Bracket Depth, Diagrams, Calculator, Tables & Basics)
(function () {
  let xp = 0;
  let streak = 0;
  let activeChapterId = 1;
  let activeChapterTab = 'formulas';
  let activeTableMode = 'cards';
  let tableMax = 12;
  let singleTable = null;
  let activeBasicTab = 'add';
  let arenaAnswered = 0;
  let arenaTotal = 0;

  // ==================== MOBILE KEYBOARD STABILITY & VIEWPORT LOCK ====================
  function isTextInput(el) {
    if (!el) return false;
    if (el.isContentEditable) return true;
    const tag = el.tagName;
    if (tag === 'TEXTAREA') return true;
    if (tag !== 'INPUT') return false;
    const type = (el.type || 'text').toLowerCase();
    return !['button', 'submit', 'reset', 'checkbox', 'radio', 'range', 'color', 'file', 'image'].includes(type);
  }

  const isMobileOrCoarse = () =>
    window.matchMedia('(max-width: 768px), (pointer: coarse)').matches;

  let lastStableWidth = window.innerWidth;
  let stableHeight = window.innerHeight;
  let kbSavedScrollY = 0;
  let kbUserScrolled = false;
  let kbBlurTimer = null;
  let kbFocusTimer = null;

  function setStableVh(h) {
    stableHeight = Math.max(1, h);
    document.documentElement.style.setProperty('--stable-vh', `${(stableHeight * 0.01).toFixed(4)}px`);
  }
  setStableVh(window.innerHeight);

  function instantScrollTo(y) {
    const htmlEl = document.documentElement;
    const prev = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, y));
    requestAnimationFrame(() => {
      htmlEl.style.scrollBehavior = prev;
    });
  }

  window.addEventListener('touchmove', () => {
    if (isTextInput(document.activeElement)) {
      kbUserScrolled = true;
    }
  }, { passive: true });

  document.addEventListener('focusin', (e) => {
    if (!isTextInput(e.target)) return;
    clearTimeout(kbBlurTimer);
    clearTimeout(kbFocusTimer);
    kbSavedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    kbUserScrolled = false;
    if (isMobileOrCoarse()) {
      document.body.classList.add('kb-open');
      const target = e.target;
      kbFocusTimer = setTimeout(() => {
        if (document.activeElement !== target || kbUserScrolled) return;
        const vv = window.visualViewport;
        const viewH = vv ? vv.height : window.innerHeight;
        const rect = target.getBoundingClientRect();
        const headerEl = document.getElementById('topHeader');
        const headerH = headerEl ? headerEl.getBoundingClientRect().height : 56;
        const delta = (window.scrollY || 0) - kbSavedScrollY;
        const origTop = rect.top + delta;
        const origBottom = rect.bottom + delta;
        if (Math.abs(delta) > 4 && origTop >= headerH + 6 && origBottom <= viewH - 12) {
          instantScrollTo(kbSavedScrollY);
        }
      }, 180);
    }
  });

  document.addEventListener('focusout', (e) => {
    if (!isTextInput(e.target)) return;
    clearTimeout(kbFocusTimer);
    clearTimeout(kbBlurTimer);
    kbBlurTimer = setTimeout(() => {
      if (isTextInput(document.activeElement)) return;
      document.body.classList.remove('kb-open');
      if (!isMobileOrCoarse()) return;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - stableHeight);
      const currentY = window.scrollY || document.documentElement.scrollTop || 0;
      if (!kbUserScrolled) {
        const targetY = Math.min(kbSavedScrollY, maxScroll);
        if (Math.abs(currentY - targetY) > 2) {
          instantScrollTo(targetY);
        }
      } else if (currentY > maxScroll) {
        instantScrollTo(maxScroll);
      }
    }, 140);
  });

  // ==================== 5-THEME SWITCHER ====================
  const themeSelect = document.getElementById('themeSelect');
  const savedTheme = (function () {
    try { return localStorage.getItem('cx_maths_theme') || 'light'; } catch (e) { return 'light'; }
  })();
  document.body.setAttribute('data-theme', savedTheme);
  if (themeSelect) {
    themeSelect.value = savedTheme;
    themeSelect.addEventListener('change', () => {
      const t = themeSelect.value;
      document.body.setAttribute('data-theme', t);
      try { localStorage.setItem('cx_maths_theme', t); } catch (e) {}
    });
  }

  // ==================== COLOR-CODED MATH ENGINE ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Highlights signs, = pill (LHS | RHS), and bracket depth (Outermost boldest -> Innermost lightest)
  function colorizeMath(expr, isInline = false) {
    const safe = escapeHtml(expr);

    // Pre-pass: measure maximum nesting depth in this expression
    let scanDepth = 0;
    let maxDepth = 0;
    for (let i = 0; i < safe.length; i++) {
      const c = safe[i];
      if (c === '(' || c === '[' || c === '{') {
        if (scanDepth > maxDepth) maxDepth = scanDepth;
        scanDepth++;
      } else if (c === ')' || c === ']' || c === '}') {
        scanDepth = Math.max(0, scanDepth - 1);
      }
    }

    const depthClass = (d) => {
      if (maxDepth === 1) return d === 0 ? 'brk-depth-0' : 'brk-depth-2';
      return `brk-depth-${Math.min(d, 2)}`;
    };

    let depth = 0;
    let out = '';
    for (let i = 0; i < safe.length; i++) {
      const ch = safe[i];
      if (ch === '+') {
        out += `<span class="m-plus">+</span>`;
      } else if (ch === '−' || (ch === '-' && (i === 0 || ' ([{=×÷/'.includes(safe[i - 1])))) {
        out += `<span class="m-minus">−</span>`;
      } else if (ch === '×') {
        out += `<span class="m-mul">×</span>`;
      } else if (ch === '÷' || ch === '/') {
        out += `<span class="m-div">${ch}</span>`;
      } else if (ch === '=') {
        out += `<span class="m-eq-pill">=</span>`;
      } else if ('≠≤≥⇒⇔'.includes(ch)) {
        out += `<span class="m-rel">${ch}</span>`;
      } else if (ch === '(' || ch === '[' || ch === '{') {
        const cls = ch === '(' ? 'm-round' : ch === '[' ? 'm-square' : 'm-curly';
        out += `<span class="m-brk ${cls} ${depthClass(depth)}">${ch}</span>`;
        depth++;
      } else if (ch === ')' || ch === ']' || ch === '}') {
        depth = Math.max(0, depth - 1);
        const cls = ch === ')' ? 'm-round' : ch === ']' ? 'm-square' : 'm-curly';
        out += `<span class="m-brk ${cls} ${depthClass(depth)}">${ch}</span>`;
      } else if ('√∛πθ±αβγΔ∠⊥∥~≅'.includes(ch)) {
        out += `<span class="m-sym">${ch}</span>`;
      } else {
        out += ch;
      }
    }
    return isInline
      ? `<span class="math-inline">${out}</span>`
      : `<span class="math-expr">${out}</span>`;
  }

  // Keeps EVERY equation on ONE single aligned line (splits multi-part formulas into stacked rows)
  function renderEquationStack(expr) {
    const raw = String(expr || '').trim();
    const pipeParts = raw.split(/\s+\|\s+/);
    const lines = [];

    pipeParts.forEach(part => {
      const trimmed = part.trim();
      if (!trimmed) return;
      // Split long implication chains (⇒) into clean stacked single-line steps
      if (trimmed.length > 52 && /\s+⇒\s+/.test(trimmed)) {
        const arrowParts = trimmed.split(/\s+⇒\s+/);
        arrowParts.forEach((ap, idx) => {
          lines.push(idx === 0 ? ap.trim() : `⇒  ${ap.trim()}`);
        });
      } else {
        lines.push(trimmed);
      }
    });

    if (lines.length === 0) return '';
    return `<div class="eq-stack">${lines.map(l => `<div class="eq-row">${colorizeMath(l, false)}</div>`).join('')}</div>`;
  }

  // ==================== CONFETTI & XP/STREAK ====================
  const confettiCanvas = document.getElementById('confettiCanvas');
  const ctx = confettiCanvas.getContext('2d');
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = stableHeight;
  }
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const widthChanged = Math.abs(w - lastStableWidth) >= 2;
    if (isTextInput(document.activeElement) && !widthChanged) {
      return;
    }
    if (widthChanged) {
      lastStableWidth = w;
      setStableVh(window.innerHeight);
    } else if (!isMobileOrCoarse() && !isTextInput(document.activeElement)) {
      setStableVh(window.innerHeight);
    }
    resizeCanvas();
  });
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      if (isTextInput(document.activeElement)) return;
      lastStableWidth = window.innerWidth;
      setStableVh(window.innerHeight);
      resizeCanvas();
    }, 260);
  });
  resizeCanvas();

  function launchConfetti() {
    const colors = ['#58cc02', '#1cb0f6', '#ff9600', '#ff4b4b', '#8b5cf6', '#db2777'];
    for (let i = 0; i < 36; i++) {
      particles.push({
        x: window.innerWidth * (0.3 + Math.random() * 0.4),
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 8 - 2,
        size: 6 + Math.random() * 4,
        color: colors[i % colors.length],
        life: 55 + Math.random() * 25
      });
    }
    if (!animId) tickConfetti();
  }

  function tickConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.life -= 1;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / 70);
      ctx.fillRect(p.x, p.y, p.size, p.size * 0.7);
    });
    particles = particles.filter(p => p.life > 0);
    ctx.globalAlpha = 1;
    if (particles.length > 0) animId = requestAnimationFrame(tickConfetti);
    else animId = null;
  }

  function updateXpUI() {
    const el = document.getElementById('xpBadge');
    if (el) el.textContent = streak > 1 ? `${xp} XP · ${streak}x` : `${xp} XP`;
  }

  function addXP(points, bumpStreak = false) {
    xp += points;
    if (bumpStreak) streak++;
    updateXpUI();
  }

  function resetStreak() {
    streak = 0;
    updateXpUI();
  }

  // ==================== SMOOTH COLLAPSIBLE DRAWERS ====================
  function setupCollapsibleDrawer(btnId, panelId) {
    const btn = document.getElementById(btnId);
    const panel = document.getElementById(panelId);
    if (!btn || !panel) return null;

    const setOpen = (isOpen) => {
      panel.classList.toggle('open', isOpen);
      panel.setAttribute('aria-hidden', String(!isOpen));
      btn.setAttribute('aria-expanded', String(isOpen));
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!panel.classList.contains('open'));
    });

    return { setOpen, isOpen: () => panel.classList.contains('open'), panel, btn };
  }

  const headerDrawerCtrl = setupCollapsibleDrawer('toggleMenuDrawer', 'headerDrawer');
  setupCollapsibleDrawer('toggleTablesOptions', 'tablesOptionsDrawer');

  document.addEventListener('click', (e) => {
    if (headerDrawerCtrl && headerDrawerCtrl.isOpen()) {
      if (!headerDrawerCtrl.panel.contains(e.target) && !headerDrawerCtrl.btn.contains(e.target)) {
        headerDrawerCtrl.setOpen(false);
      }
    }
  });

  // ==================== ANIMATED SCROLL BAR & SMOOTH REVEAL ====================
  const scrollBarEl = document.getElementById('scrollProgressBar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const scrollRingFg = document.getElementById('scrollRingFg');
  const RING_CIRCUMFERENCE = 119.38;
  let scrollTicking = false;
  let scrollIdleTimer = null;

  function updateScrollEffects() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - stableHeight);
    const ratio = Math.min(1, Math.max(0, scrollTop / docHeight));

    if (scrollBarEl) scrollBarEl.style.width = `${(ratio * 100).toFixed(2)}%`;
    if (scrollRingFg) scrollRingFg.style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - ratio)).toFixed(2);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', scrollTop > 220);

    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    document.body.classList.add('is-scrolling');
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => document.body.classList.remove('is-scrolling'), 350);
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }, { passive: true });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  let revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -24px 0px', threshold: 0.04 });
  }

  function observeRevealCards(root) {
    if (!root) return;
    const cards = root.querySelectorAll('.formula-card, .theorem-card, .problem-card, .mcq-card, .table-card');
    cards.forEach((el, idx) => {
      if (!revealObserver || idx < 2) {
        el.classList.add('reveal-card', 'in-view');
      } else {
        el.classList.add('reveal-card');
        revealObserver.observe(el);
      }
    });
  }

  // ==================== NAVIGATION (DESKTOP + MOBILE BOTTOM BAR) ====================
  function switchView(view) {
    if (isTextInput(document.activeElement)) {
      document.activeElement.blur();
    }
    document.querySelectorAll('.nav-btn, .mob-nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.view === view);
    });
    document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.add('active');
    if (headerDrawerCtrl) headerDrawerCtrl.setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(updateScrollEffects, 60);
  }

  document.querySelectorAll('.nav-btn, .mob-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // ==================== SIMPLE CALCULATOR ====================
  const calcBackdrop = document.getElementById('calcBackdrop');
  const calcExprEl = document.getElementById('calcExpr');
  const calcValEl = document.getElementById('calcVal');
  let calcInput = '';
  let calcResult = '0';

  function formatCalcPretty(raw) {
    return raw.replace(/\*/g, ' × ').replace(/\//g, ' ÷ ').replace(/-/g, ' − ').replace(/\+/g, ' + ');
  }

  function refreshCalcUI() {
    calcExprEl.innerHTML = calcInput ? colorizeMath(formatCalcPretty(calcInput), false) : '0';
    calcValEl.textContent = calcResult;
  }

  function evaluateCalc(raw) {
    const cleaned = raw.replace(/[^0-9+\-*/.() ]/g, '').trim();
    if (!cleaned) return '0';
    try {
      const val = Function(`"use strict"; return (${cleaned});`)();
      if (typeof val !== 'number' || !isFinite(val)) return 'Error';
      return String(parseFloat(val.toPrecision(12)));
    } catch (e) {
      return 'Error';
    }
  }

  function handleCalcKey(k) {
    if (k === 'C') {
      calcInput = '';
      calcResult = '0';
    } else if (k === 'BACK') {
      calcInput = calcInput.slice(0, -1);
      if (!calcInput) calcResult = '0';
    } else if (k === 'SQRT') {
      const cur = calcInput ? Number(evaluateCalc(calcInput)) : Number(calcResult);
      if (!isNaN(cur) && cur >= 0) {
        calcResult = String(parseFloat(Math.sqrt(cur).toPrecision(10)));
        calcInput = calcResult;
      } else {
        calcResult = 'Error';
      }
    } else if (k === '=') {
      if (calcInput) {
        calcResult = evaluateCalc(calcInput);
        if (calcResult !== 'Error') calcInput = calcResult;
      }
    } else {
      const isOp = '+-*/'.includes(k);
      if (isOp && !calcInput && calcResult !== '0' && calcResult !== 'Error') {
        calcInput = calcResult + k;
      } else if (isOp && calcInput && '+-*/'.includes(calcInput.slice(-1))) {
        calcInput = calcInput.slice(0, -1) + k;
      } else {
        calcInput += k;
      }
      // Live preview when expression ends with digit
      if (/[0-9)]$/.test(calcInput)) {
        const preview = evaluateCalc(calcInput);
        if (preview !== 'Error') calcResult = preview;
      }
    }
    refreshCalcUI();
  }

  document.getElementById('openCalcBtn').addEventListener('click', () => {
    calcBackdrop.classList.add('open');
    refreshCalcUI();
  });
  document.getElementById('closeCalcBtn').addEventListener('click', () => {
    calcBackdrop.classList.remove('open');
  });
  calcBackdrop.addEventListener('click', (e) => {
    if (e.target === calcBackdrop) calcBackdrop.classList.remove('open');
  });
  document.querySelectorAll('.calc-key[data-k]').forEach(btn => {
    btn.addEventListener('click', () => handleCalcKey(btn.dataset.k));
  });
  document.addEventListener('keydown', (e) => {
    if (!calcBackdrop.classList.contains('open')) return;
    if (e.key === 'Escape') { calcBackdrop.classList.remove('open'); return; }
    if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); handleCalcKey('='); return; }
    if (e.key === 'Backspace') { e.preventDefault(); handleCalcKey('BACK'); return; }
    if ('0123456789.+-*/'.includes(e.key)) { e.preventDefault(); handleCalcKey(e.key); }
  });

  // ==================== INTERACTIVE CHAPTER VISUALIZERS (THEME-AWARE) ====================
  function mountChapterVisual(ch, hostEl) {
    if (!hostEl) return;

    if (ch.vizType === 'factorTree') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Prime Factor Tree</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${[32760, 140, 3825, 96].map(n => `<button class="btn viz-ft-btn" data-n="${n}" style="padding:5px 10px; font-size:12px;">${n}</button>`).join('')}
          </div>
        </div>
        <div style="overflow-x:auto;"><svg id="vizSvg" width="100%" height="165" viewBox="0 0 640 165" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg></div>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = (num) => {
        const factors = window.MATHS_BASICS.primeFactors(num);
        const svg = document.getElementById('vizSvg');
        let html = '';
        let cur = num;
        const nSteps = Math.min(factors.length - 1, 6);
        const stepX = Math.min(82, 480 / Math.max(1, nSteps + 1));
        for (let i = 0; i < nSteps; i++) {
          const p = factors[i];
          const next = cur / p;
          const x = 60 + i * stepX;
          const y = 32 + (i % 2) * 14;
          const lx = x - 16, ly = 128;
          const rx = x + stepX, ry = 32 + ((i + 1) % 2) * 14;
          html += `<line x1="${x}" y1="${y + 16}" x2="${lx}" y2="${ly - 18}" stroke="var(--ink-soft)" stroke-width="2"/>`;
          html += `<line x1="${x}" y1="${y + 16}" x2="${rx}" y2="${ry - 16}" stroke="var(--ink-soft)" stroke-width="2"/>`;
          html += `<rect x="${x - 28}" y="${y - 16}" width="56" height="32" rx="8" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>`;
          html += `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${cur}</text>`;
          html += `<circle cx="${lx}" cy="${ly}" r="18" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="2.5"/>`;
          html += `<text x="${lx}" y="${ly + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--sign-plus)" font-family="JetBrains Mono,monospace">${p}</text>`;
          cur = next;
        }
        const fx = 60 + nSteps * stepX, fy = 32 + (nSteps % 2) * 14;
        html += `<circle cx="${fx}" cy="${fy}" r="20" fill="var(--step1-bg)" stroke="var(--sky)" stroke-width="2.5"/>`;
        html += `<text x="${fx}" y="${fy + 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sky)" font-family="JetBrains Mono,monospace">${cur}</text>`;
        svg.innerHTML = html;
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`${num} = ${factors.join(' × ')}`);
      };
      hostEl.querySelectorAll('.viz-ft-btn').forEach(b => b.addEventListener('click', () => draw(Number(b.dataset.n))));
      draw(32760);
    }

    else if (ch.vizType === 'parabola' || ch.vizType === 'discriminant') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Slide c to watch Zeroes / Roots change live</span>
          <label style="font-size:12px; font-weight:700; display:flex; align-items:center; gap:8px;">
            c = <span id="paraCVal">−3</span>
            <input id="paraCSlider" class="range-slider" type="range" min="-4" max="3" step="1" value="-3" />
          </label>
        </div>
        <svg id="vizSvg" width="100%" height="170" viewBox="0 0 520 170" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = () => {
        const c = Number(document.getElementById('paraCSlider').value);
        document.getElementById('paraCVal').textContent = c < 0 ? `−${Math.abs(c)}` : c;
        const svg = document.getElementById('vizSvg');
        const cx = 260, cy = 105, sx = 38, sy = 16;
        let pts = [];
        for (let x = -4; x <= 4; x += 0.1) {
          const y = x * x + c;
          const px = cx + x * sx;
          const py = cy - y * sy;
          if (py >= -20 && py <= 185) pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        const D = 0 - 4 * 1 * c;
        let dots = '';
        let verdict = '';
        if (D > 0) {
          const r = Math.sqrt(-c);
          dots += `<circle cx="${cx - r * sx}" cy="${cy}" r="6" fill="var(--sign-plus)" stroke="var(--ink)" stroke-width="2"/>`;
          dots += `<circle cx="${cx + r * sx}" cy="${cy}" r="6" fill="var(--sign-plus)" stroke="var(--ink)" stroke-width="2"/>`;
          verdict = `D = ${D} > 0  ⇒  2 Distinct Real Zeroes at x = ±${r.toFixed(2)}`;
        } else if (D === 0) {
          dots += `<circle cx="${cx}" cy="${cy}" r="6" fill="var(--sign-mul)" stroke="var(--ink)" stroke-width="2"/>`;
          verdict = `D = 0  ⇒  1 Zero (2 Equal Roots) at x = 0`;
        } else {
          verdict = `D = ${D} < 0  ⇒  0 Real Zeroes (Curve floats above x-axis!)`;
        }
        svg.innerHTML = `
          <line x1="20" y1="${cy}" x2="500" y2="${cy}" stroke="var(--ink-soft)" stroke-width="2"/>
          <line x1="${cx}" y1="10" x2="${cx}" y2="160" stroke="var(--border-strong)" stroke-width="1.5"/>
          <text x="488" y="${cy - 6}" font-size="11" font-weight="800" fill="var(--ink-soft)">x</text>
          <text x="${cx + 8}" y="22" font-size="11" font-weight="800" fill="var(--ink-soft)">y</text>
          <polyline fill="none" stroke="var(--sky)" stroke-width="3.5" points="${pts.join(' ')}"/>
          ${dots}
        `;
        const eq = c === 0 ? 'y = x²' : c > 0 ? `y = x² + ${c}` : `y = x² − ${Math.abs(c)}`;
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`${eq}   |   ${verdict}`);
      };
      document.getElementById('paraCSlider').addEventListener('input', draw);
      draw();
    }

    else if (ch.vizType === 'linearLines') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Compare Line Pairs &amp; Ratios</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-sky lin-mode" data-m="inter" style="padding:5px 10px; font-size:12px;">Intersecting</button>
            <button class="btn lin-mode" data-m="para" style="padding:5px 10px; font-size:12px;">Parallel</button>
            <button class="btn lin-mode" data-m="coin" style="padding:5px 10px; font-size:12px;">Coincident</button>
          </div>
        </div>
        <svg id="vizSvg" width="100%" height="150" viewBox="0 0 520 150" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = (m) => {
        const svg = document.getElementById('vizSvg');
        if (m === 'inter') {
          svg.innerHTML = `
            <line x1="80" y1="130" x2="440" y2="25" stroke="var(--sky)" stroke-width="3.5"/>
            <line x1="90" y1="25" x2="430" y2="128" stroke="var(--brk-round)" stroke-width="3.5"/>
            <circle cx="260" cy="77" r="7" fill="var(--sign-plus)" stroke="var(--ink)" stroke-width="2"/>
            <text x="275" y="72" font-size="12" font-weight="800" fill="var(--sign-plus)">Unique Solution (x, y)</text>
          `;
          document.getElementById('vizReadout').innerHTML = renderEquationStack('(a₁ / a₂) ≠ (b₁ / b₂)   |   Intersecting Lines · Consistent · 1 Unique Solution');
        } else if (m === 'para') {
          svg.innerHTML = `
            <line x1="80" y1="115" x2="440" y2="30" stroke="var(--sky)" stroke-width="3.5"/>
            <line x1="80" y1="142" x2="440" y2="57" stroke="var(--sign-minus)" stroke-width="3.5"/>
            <text x="195" y="24" font-size="12" font-weight="800" fill="var(--sign-minus)">Never Intersect — No Solution!</text>
          `;
          document.getElementById('vizReadout').innerHTML = renderEquationStack('(a₁ / a₂) = (b₁ / b₂) ≠ (c₁ / c₂)   |   Parallel Lines · Inconsistent · No Solution');
        } else {
          svg.innerHTML = `
            <line x1="80" y1="125" x2="440" y2="28" stroke="var(--sky)" stroke-width="8" opacity="0.35"/>
            <line x1="80" y1="125" x2="440" y2="28" stroke="var(--sky)" stroke-width="3" stroke-dasharray="8 6"/>
            <text x="155" y="24" font-size="12" font-weight="800" fill="var(--sky)">Exact Same Line — Infinitely Many Solutions!</text>
          `;
          document.getElementById('vizReadout').innerHTML = renderEquationStack('(a₁ / a₂) = (b₁ / b₂) = (c₁ / c₂)   |   Coincident Lines · Dependent · ∞ Solutions');
        }
      };
      hostEl.querySelectorAll('.lin-mode').forEach(b => b.addEventListener('click', () => {
        hostEl.querySelectorAll('.lin-mode').forEach(x => x.classList.remove('btn-sky'));
        b.classList.add('btn-sky');
        draw(b.dataset.m);
      }));
      draw('inter');
    }

    else if (ch.vizType === 'apBars') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Arithmetic Progression Staircase</span>
          <div style="display:flex; gap:14px; font-size:12px; font-weight:700; flex-wrap:wrap;">
            <label>a = <span id="apA">3</span> <input id="apASl" class="range-slider" type="range" min="1" max="10" value="3"/></label>
            <label>d = <span id="apD">4</span> <input id="apDSl" class="range-slider" type="range" min="1" max="8" value="4"/></label>
          </div>
        </div>
        <svg id="vizSvg" width="100%" height="150" viewBox="0 0 520 150" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = () => {
        const a = Number(document.getElementById('apASl').value);
        const d = Number(document.getElementById('apDSl').value);
        document.getElementById('apA').textContent = a;
        document.getElementById('apD').textContent = d;
        const terms = Array.from({ length: 6 }, (_, i) => a + i * d);
        const maxT = terms[5];
        const cols = ['var(--sky)', 'var(--sign-plus)', 'var(--sign-mul)', 'var(--brk-round)', 'var(--sign-div)', 'var(--brk-square)'];
        let bars = '';
        terms.forEach((v, i) => {
          const h = Math.max(18, (v / maxT) * 105);
          const x = 35 + i * 78;
          bars += `<rect x="${x}" y="${130 - h}" width="54" height="${h}" rx="8" fill="${cols[i]}"/>`;
          bars += `<text x="${x + 27}" y="${124 - h}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)" font-family="JetBrains Mono,monospace">${v}</text>`;
          bars += `<text x="${x + 27}" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-soft)">a${i + 1}</text>`;
        });
        document.getElementById('vizSvg').innerHTML = bars;
        const sum = terms.reduce((s, x) => s + x, 0);
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`a₆ = ${a} + (6 − 1) × ${d} = ${terms[5]}   |   S₆ = (6 / 2) × (${a} + ${terms[5]}) = ${sum}`);
      };
      document.getElementById('apASl').addEventListener('input', draw);
      document.getElementById('apDSl').addEventListener('input', draw);
      draw();
    }

    else if (ch.vizType === 'bptTriangle') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Slide Parallel Line DE ∥ BC (Thales BPT)</span>
          <label style="font-size:12px; font-weight:700;">Position: <input id="bptSl" class="range-slider" type="range" min="25" max="80" value="50"/></label>
        </div>
        <svg id="vizSvg" width="100%" height="165" viewBox="0 0 520 165" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = () => {
        const t = Number(document.getElementById('bptSl').value) / 100;
        const Ax = 260, Ay = 18, Bx = 120, By = 148, Cx = 400, Cy = 148;
        const Dx = Ax + t * (Bx - Ax), Dy = Ay + t * (By - Ay);
        const Ex = Ax + t * (Cx - Ax), Ey = Ay + t * (Cy - Ay);
        const ratio = (t / (1 - t)).toFixed(2);
        document.getElementById('vizSvg').innerHTML = `
          <polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="var(--step1-bg)" stroke="var(--ink)" stroke-width="2.5"/>
          <line x1="${Dx}" y1="${Dy}" x2="${Ex}" y2="${Ey}" stroke="var(--brk-round)" stroke-width="3.5"/>
          <circle cx="${Dx}" cy="${Dy}" r="5" fill="var(--brk-round)"/><circle cx="${Ex}" cy="${Ey}" r="5" fill="var(--brk-round)"/>
          <text x="${Ax}" y="${Ay - 5}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">A</text>
          <text x="${Bx - 14}" y="${By + 4}" font-size="12" font-weight="800" fill="var(--ink)">B</text>
          <text x="${Cx + 8}" y="${Cy + 4}" font-size="12" font-weight="800" fill="var(--ink)">C</text>
          <text x="${Dx - 16}" y="${Dy + 4}" font-size="12" font-weight="800" fill="var(--brk-round)">D</text>
          <text x="${Ex + 8}" y="${Ey + 4}" font-size="12" font-weight="800" fill="var(--brk-round)">E</text>
        `;
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`DE ∥ BC  ⇒  (AD / DB) = (AE / EC) = ${ratio}`);
      };
      document.getElementById('bptSl').addEventListener('input', draw);
      draw();
    }

    else if (ch.vizType === 'coordPlane') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Move Q(x₂, y₂) for Distance &amp; Midpoint</span>
          <div style="display:flex; gap:12px; font-size:12px; font-weight:700; flex-wrap:wrap;">
            <label>x₂: <input id="cxSl" class="range-slider" type="range" min="2" max="9" value="6"/></label>
            <label>y₂: <input id="cySl" class="range-slider" type="range" min="2" max="6" value="5"/></label>
          </div>
        </div>
        <svg id="vizSvg" width="100%" height="165" viewBox="0 0 520 165" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = () => {
        const x1 = 1, y1 = 1;
        const x2 = Number(document.getElementById('cxSl').value);
        const y2 = Number(document.getElementById('cySl').value);
        const mapX = x => 50 + x * 44, mapY = y => 150 - y * 21;
        const dx = x2 - x1, dy = y2 - y1;
        const dist = Math.sqrt(dx * dx + dy * dy).toFixed(2);
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        document.getElementById('vizSvg').innerHTML = `
          <line x1="40" y1="150" x2="490" y2="150" stroke="var(--ink-soft)" stroke-width="2"/>
          <line x1="50" y1="12" x2="50" y2="155" stroke="var(--ink-soft)" stroke-width="2"/>
          <line x1="${mapX(x1)}" y1="${mapY(y1)}" x2="${mapX(x2)}" y2="${mapY(y1)}" stroke="var(--sign-mul)" stroke-width="2.5" stroke-dasharray="5 4"/>
          <line x1="${mapX(x2)}" y1="${mapY(y1)}" x2="${mapX(x2)}" y2="${mapY(y2)}" stroke="var(--sign-plus)" stroke-width="2.5" stroke-dasharray="5 4"/>
          <line x1="${mapX(x1)}" y1="${mapY(y1)}" x2="${mapX(x2)}" y2="${mapY(y2)}" stroke="var(--sky)" stroke-width="3.5"/>
          <circle cx="${mapX(x1)}" cy="${mapY(y1)}" r="6" fill="var(--ink)"/>
          <circle cx="${mapX(x2)}" cy="${mapY(y2)}" r="6" fill="var(--brk-round)"/>
          <circle cx="${mapX(mx)}" cy="${mapY(my)}" r="5" fill="var(--sign-plus)"/>
          <text x="${mapX(x1) - 10}" y="${mapY(y1) - 10}" font-size="11" font-weight="800" fill="var(--ink)">P(1,1)</text>
          <text x="${mapX(x2) + 8}" y="${mapY(y2) + 4}" font-size="11" font-weight="800" fill="var(--brk-round)">Q(${x2},${y2})</text>
          <text x="${mapX(mx) - 22}" y="${mapY(my) - 10}" font-size="11" font-weight="800" fill="var(--sign-plus)">M(${mx},${my})</text>
        `;
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`PQ = √[ (${dx})² + (${dy})² ] = √${dx * dx + dy * dy} ≈ ${dist}   |   Midpoint M = (${mx}, ${my})`);
      };
      document.getElementById('cxSl').addEventListener('input', draw);
      document.getElementById('cySl').addEventListener('input', draw);
      draw();
    }

    else if (ch.vizType === 'trigTriangle' || ch.vizType === 'elevation') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Angle θ Explorer (30° · 45° · 60°)</span>
          <div style="display:flex; gap:6px; align-items:center;">
            <button class="btn trig-ang" data-a="30" style="padding:5px 10px; font-size:12px;">30°</button>
            <button class="btn btn-sky trig-ang" data-a="45" style="padding:5px 10px; font-size:12px;">45°</button>
            <button class="btn trig-ang" data-a="60" style="padding:5px 10px; font-size:12px;">60°</button>
          </div>
        </div>
        <svg id="vizSvg" width="100%" height="165" viewBox="0 0 520 165" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = (deg) => {
        const rad = deg * Math.PI / 180;
        const base = 170;
        const h = Math.min(125, Math.round(base * Math.tan(rad) * 0.7));
        const Ax = 150, Ay = 142, Bx = Ax + base, By = 142, Cx = Bx, Cy = Ay - h;
        const vals = {
          30: 'sin 30° = 1 / 2   |   cos 30° = √3 / 2   |   tan 30° = 1 / √3',
          45: 'sin 45° = 1 / √2   |   cos 45° = 1 / √2   |   tan 45° = 1 (Opp = Adj)',
          60: 'sin 60° = √3 / 2   |   cos 60° = 1 / 2   |   tan 60° = √3'
        };
        document.getElementById('vizSvg').innerHTML = `
          <polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="var(--step1-bg)" stroke="var(--ink)" stroke-width="2.5"/>
          <rect x="${Bx - 14}" y="${By - 14}" width="14" height="14" fill="none" stroke="var(--ink)" stroke-width="2"/>
          <text x="${Ax + 30}" y="${Ay - 8}" font-size="13" font-weight="800" fill="var(--brk-round)">${deg}°</text>
          <text x="${Bx + 10}" y="${(By + Cy) / 2}" font-size="12" font-weight="800" fill="var(--sign-plus)">Opposite</text>
          <text x="${(Ax + Bx) / 2}" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="var(--sky)">Adjacent (Base)</text>
          <text x="${(Ax + Cx) / 2 - 48}" y="${(Ay + Cy) / 2}" font-size="12" font-weight="800" fill="var(--sign-mul)">Hypotenuse</text>
        `;
        document.getElementById('vizReadout').innerHTML = renderEquationStack(vals[deg]);
      };
      hostEl.querySelectorAll('.trig-ang').forEach(b => b.addEventListener('click', () => {
        hostEl.querySelectorAll('.trig-ang').forEach(x => x.classList.remove('btn-sky'));
        b.classList.add('btn-sky');
        draw(Number(b.dataset.a));
      }));
      draw(45);
    }

    else if (ch.vizType === 'circleTangent') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Move External Point P (Theorem 10.1 &amp; 10.2)</span>
          <label style="font-size:12px; font-weight:700;">Distance OP: <input id="tanSl" class="range-slider" type="range" min="110" max="240" value="170"/></label>
        </div>
        <svg id="vizSvg" width="100%" height="165" viewBox="0 0 520 165" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = () => {
        const d = Number(document.getElementById('tanSl').value);
        const Ox = 160, Oy = 82, r = 56;
        const Px = Ox + d, Py = Oy;
        const alpha = Math.acos(r / d);
        const Qx = Ox + r * Math.cos(alpha), Qy = Oy - r * Math.sin(alpha);
        const Rx = Ox + r * Math.cos(alpha), Ry = Oy + r * Math.sin(alpha);
        const centralDeg = Math.round((2 * alpha * 180) / Math.PI);
        const tanDeg = 180 - centralDeg;
        const tLen = Math.sqrt(d * d - r * r).toFixed(0);
        document.getElementById('vizSvg').innerHTML = `
          <circle cx="${Ox}" cy="${Oy}" r="${r}" fill="var(--step4-bg)" stroke="var(--sign-mul)" stroke-width="2.5"/>
          <line x1="${Ox}" y1="${Oy}" x2="${Qx}" y2="${Qy}" stroke="var(--sky)" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="${Ox}" y1="${Oy}" x2="${Rx}" y2="${Ry}" stroke="var(--sky)" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="${Px}" y1="${Py}" x2="${Qx}" y2="${Qy}" stroke="var(--sign-plus)" stroke-width="3"/>
          <line x1="${Px}" y1="${Py}" x2="${Rx}" y2="${Ry}" stroke="var(--sign-plus)" stroke-width="3"/>
          <circle cx="${Ox}" cy="${Oy}" r="4" fill="var(--ink)"/>
          <circle cx="${Px}" cy="${Py}" r="5" fill="var(--brk-round)"/>
          <text x="${Ox - 14}" y="${Oy + 4}" font-size="12" font-weight="800" fill="var(--ink)">O</text>
          <text x="${Px + 8}" y="${Py + 4}" font-size="12" font-weight="800" fill="var(--brk-round)">P</text>
          <text x="${Qx}" y="${Qy - 8}" font-size="11" font-weight="800" fill="var(--sign-plus)">Q (90°)</text>
          <text x="${Rx}" y="${Ry + 14}" font-size="11" font-weight="800" fill="var(--sign-plus)">R (90°)</text>
        `;
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`PQ = PR = ${tLen} px   |   ∠QOR (${centralDeg}°) + ∠QPR (${tanDeg}°) = 180°`);
      };
      document.getElementById('tanSl').addEventListener('input', draw);
      draw();
    }

    else if (ch.vizType === 'sector') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Slide Angle θ (Sector vs Segment, r = 7 cm)</span>
          <label style="font-size:12px; font-weight:700;">θ = <span id="secAng">90°</span> <input id="secSl" class="range-slider" type="range" min="30" max="270" step="15" value="90"/></label>
        </div>
        <svg id="vizSvg" width="100%" height="165" viewBox="0 0 520 165" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);"></svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const draw = () => {
        const deg = Number(document.getElementById('secSl').value);
        document.getElementById('secAng').textContent = `${deg}°`;
        const cx = 290, cy = 83, R = 64;
        const rad = (deg * Math.PI) / 180;
        const x1 = cx + R, y1 = cy;
        const x2 = cx + R * Math.cos(-rad), y2 = cy + R * Math.sin(-rad);
        const largeArc = deg > 180 ? 1 : 0;
        const sectorPath = `M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 ${largeArc} 0 ${x2} ${y2} Z`;
        const arcLen = ((deg / 360) * 2 * (22 / 7) * 7).toFixed(2);
        const area = ((deg / 360) * (22 / 7) * 49).toFixed(2);
        document.getElementById('vizSvg').innerHTML = `
          <circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--surface-2)" stroke="var(--ink-soft)" stroke-width="2"/>
          <path d="${sectorPath}" fill="var(--step3-bg)" stroke="var(--sign-plus)" stroke-width="3"/>
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--brk-round)" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="26" y="74" font-size="12" font-weight="800" fill="var(--sign-plus)">Green = Sector</text>
          <text x="26" y="96" font-size="12" font-weight="800" fill="var(--brk-round)">Dashed chord cuts Segment</text>
        `;
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`r = 7 cm, θ = ${deg}°  ⇒  Arc Length = ${arcLen} cm   |   Sector Area = ${area} cm²`);
      };
      document.getElementById('secSl').addEventListener('input', draw);
      draw();
    }

    else if (ch.vizType === 'solids') {
      hostEl.innerHTML = `
        <div class="viz-header">
          <span class="viz-title">Interactive Visual · Combined Solids Formula Picker</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-sky sol-btn" data-s="cap" style="padding:5px 10px; font-size:12px;">Capsule</button>
            <button class="btn sol-btn" data-s="toy" style="padding:5px 10px; font-size:12px;">Cone + Hemisphere</button>
            <button class="btn sol-btn" data-s="dome" style="padding:5px 10px; font-size:12px;">Cube + Dome</button>
          </div>
        </div>
        <div id="vizReadout"></div>
      `;
      const show = (s) => {
        const map = {
          cap: 'SA (Capsule) = 2πrh + 4πr² = 2πr(h + 2r)   |   Volume = πr²h + (4 / 3)πr³',
          toy: 'SA (Cone + Hemisphere) = πrl + 2πr² = πr(l + 2r)   |   Volume = (1 / 3)πr²h + (2 / 3)πr³',
          dome: 'SA (Cube + Dome) = 6a² − πr² + 2πr² = 6a² + πr²   |   Volume = a³ + (2 / 3)πr³'
        };
        document.getElementById('vizReadout').innerHTML = renderEquationStack(map[s]);
      };
      hostEl.querySelectorAll('.sol-btn').forEach(b => b.addEventListener('click', () => {
        hostEl.querySelectorAll('.sol-btn').forEach(x => x.classList.remove('btn-sky'));
        b.classList.add('btn-sky');
        show(b.dataset.s);
      }));
      show('cap');
    }

    else if (ch.vizType === 'statsBars') {
      const data = [
        { cls: '1–3', f: 7 }, { cls: '3–5', f: 8 }, { cls: '5–7', f: 2 }, { cls: '7–9', f: 2 }, { cls: '9–11', f: 1 }
      ];
      let bars = '';
      data.forEach((d, i) => {
        const h = d.f * 13;
        const x = 60 + i * 82;
        const isModal = d.f === 8;
        bars += `<rect x="${x}" y="${130 - h}" width="64" height="${h}" rx="7" fill="${isModal ? 'var(--sign-plus)' : 'var(--border-strong)'}" stroke="${isModal ? 'var(--ink)' : 'var(--border)'}" stroke-width="2"/>`;
        bars += `<text x="${x + 32}" y="${124 - h}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${d.f}${isModal ? ' (f₁)' : i === 0 ? ' (f₀)' : i === 2 ? ' (f₂)' : ''}</text>`;
        bars += `<text x="${x + 32}" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-soft)">${d.cls}</text>`;
      });
      hostEl.innerHTML = `
        <div class="viz-header"><span class="viz-title">Visual · Spot Modal Class (f₁) &amp; Neighbours (f₀, f₂)</span></div>
        <svg width="100%" height="156" viewBox="0 0 520 156" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);">${bars}</svg>
        <div style="margin-top:8px;">${renderEquationStack('Modal Class = 3 − 5 (Highest bar f₁ = 8)   |   Mode = 3 + [ (8 − 7) / (16 − 7 − 2) ] × 2 = 3.286')}</div>
      `;
    }

    else if (ch.vizType === 'probability') {
      const counts = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
      let bars = '';
      for (let s = 2; s <= 12; s++) {
        const h = counts[s] * 17;
        const x = 22 + (s - 2) * 44;
        bars += `<rect class="dice-bar" data-sum="${s}" x="${x}" y="${130 - h}" width="34" height="${h}" rx="6" fill="${s === 7 ? 'var(--sky)' : 'var(--border)'}" stroke="${s === 7 ? 'var(--ink)' : 'var(--border-strong)'}" stroke-width="2" style="cursor:pointer"/>`;
        bars += `<text x="${x + 17}" y="${124 - h}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--ink)">${counts[s]}/36</text>`;
        bars += `<text x="${x + 17}" y="147" text-anchor="middle" font-size="11" font-weight="800" fill="var(--ink-soft)">${s}</text>`;
      }
      hostEl.innerHTML = `
        <div class="viz-header"><span class="viz-title">Interactive Visual · Click Any Two-Dice Sum (2 to 12)</span></div>
        <svg id="vizSvg" width="100%" height="155" viewBox="0 0 520 155" style="background:var(--svg-bg); border-radius:10px; border:1.5px solid var(--border);">${bars}</svg>
        <div id="vizReadout" style="margin-top:8px;"></div>
      `;
      const showSum = (s) => {
        const pairs = [];
        for (let a = 1; a <= 6; a++) {
          const b = s - a;
          if (b >= 1 && b <= 6) pairs.push(`(${a},${b})`);
        }
        hostEl.querySelectorAll('.dice-bar').forEach(r => {
          const hit = Number(r.dataset.sum) === s;
          r.setAttribute('fill', hit ? 'var(--sky)' : 'var(--border)');
          r.setAttribute('stroke', hit ? 'var(--ink)' : 'var(--border-strong)');
        });
        document.getElementById('vizReadout').innerHTML = renderEquationStack(`Sum = ${s}  ⇒  P(sum = ${s}) = ${pairs.length} / 36   |   Outcomes = { ${pairs.join(', ')} }`);
      };
      hostEl.querySelectorAll('.dice-bar').forEach(r => r.addEventListener('click', () => showSum(Number(r.dataset.sum))));
      showSum(7);
    }
  }

  // ==================== VIEW 1: ALL 14 CHAPTERS & MOBILE PICKER ====================
  function renderMobilePicker() {
    const sel = document.getElementById('mobileChapterSelect');
    if (!sel) return;
    const part1 = window.CLASS_X_CHAPTERS.filter(c => c.part === 1);
    const part2 = window.CLASS_X_CHAPTERS.filter(c => c.part === 2);
    sel.innerHTML = `
      <optgroup label="Mathematics Part I (Ch 1–7)">
        ${part1.map(c => `<option value="${c.id}">Ch ${c.id}: ${c.title}</option>`).join('')}
      </optgroup>
      <optgroup label="Mathematics Part II (Ch 8–14)">
        ${part2.map(c => `<option value="${c.id}">Ch ${c.id}: ${c.title}</option>`).join('')}
      </optgroup>
    `;
    sel.value = String(activeChapterId);
  }

  const mobSel = document.getElementById('mobileChapterSelect');
  if (mobSel) {
    mobSel.addEventListener('change', () => {
      activeChapterId = Number(mobSel.value);
      renderSidebar();
      renderChapterDetail();
    });
  }

  function renderSidebar() {
    const sb = document.getElementById('chapterSidebar');
    const part1 = window.CLASS_X_CHAPTERS.filter(c => c.part === 1);
    const part2 = window.CLASS_X_CHAPTERS.filter(c => c.part === 2);

    const makeItem = (c) => `
      <button class="ch-item ${c.id === activeChapterId ? 'active' : ''}" data-chid="${c.id}">
        <span class="ch-badge" style="background:${c.color}">${c.id}</span>
        <span>${c.title}</span>
      </button>
    `;

    sb.innerHTML = `
      <div class="part-label">Mathematics Part I (Ch 1–7)</div>
      ${part1.map(makeItem).join('')}
      <div class="part-label">Mathematics Part II (Ch 8–14)</div>
      ${part2.map(makeItem).join('')}
    `;

    sb.querySelectorAll('.ch-item').forEach(btn => {
      btn.addEventListener('click', () => {
        activeChapterId = Number(btn.dataset.chid);
        if (mobSel) mobSel.value = String(activeChapterId);
        renderSidebar();
        renderChapterDetail();
      });
    });
  }

  function renderDiagramCard(diag) {
    if (!diag) return '';
    return `
      <div class="diagram-box">
        <div class="diagram-caption">${diag.caption}</div>
        ${diag.svg}
      </div>
    `;
  }

  function renderColoredStep(s, idx) {
    const markHtml = s.marks ? `<span class="marks-pill">${s.marks}</span>` : '';
    return `
      <div class="color-step step-c${(idx % 6) + 1}">
        <div class="step-top">
          <span class="step-badge">Step ${idx + 1} · ${s.title}</span>
          ${markHtml}
        </div>
        ${renderEquationStack(s.math)}
        <div style="font-size:13.5px; color:var(--ink-soft); line-height:1.58;">${s.tip || s.explain}</div>
      </div>
    `;
  }

  function renderChapterDetail() {
    const ch = window.CLASS_X_CHAPTERS.find(c => c.id === activeChapterId);
    const container = document.getElementById('chapterDetail');

    let tabBody = '';
    if (activeChapterTab === 'formulas') {
      tabBody = `
        <div class="grid-2">
          ${ch.formulas.map((f, i) => `
            <div class="formula-card" style="border-left-color:${ch.color};">
              <div class="formula-head">
                <span class="formula-name">${f.name}</span>
                <span class="tag-pill">F${i + 1}</span>
              </div>
              ${renderEquationStack(f.expr)}
              <div class="formula-note">${f.note}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeChapterTab === 'theorems') {
      tabBody = ch.theorems.map((t, tIdx) => {
        const diag = window.MATHS_DIAGRAMS ? window.MATHS_DIAGRAMS.getTheoremDiagram(ch.id, tIdx) : null;
        return `
          <div class="theorem-card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
              <h3 style="margin:0; font-size:17px; font-weight:800;">${t.name}</h3>
              <span class="marks-pill marks-total">Exam Weight: ${t.totalMarks}</span>
            </div>
            <div style="background:var(--surface-2); border:1.5px solid var(--border); border-radius:11px; padding:11px 14px; font-size:14px; line-height:1.65;">
              ${colorizeMath(t.statement, true)}
            </div>
            ${renderDiagramCard(diag)}
            <div class="intuition-box"><strong>Why it works (Easy Intuition):</strong> ${t.intuition}</div>
            <div style="font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:var(--ink-soft); margin-top:10px;">
              Step-by-Step Board Proof &amp; Mark Distribution
            </div>
            <div class="step-list">
              ${t.proofSteps.map((s, i) => renderColoredStep(s, i)).join('')}
            </div>
            <div class="mistake-box"><strong>Watch Out (Where Marks Are Lost):</strong> ${t.mistake}</div>
          </div>
        `;
      }).join('');
    } else if (activeChapterTab === 'solved') {
      tabBody = ch.solved.map((prob, pIdx) => {
        const diag = window.MATHS_DIAGRAMS ? window.MATHS_DIAGRAMS.getProblemDiagram(ch.id, pIdx) : null;
        return `
          <div class="problem-card">
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
              <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                <span class="tag-pill">Textbook Problem ${pIdx + 1}</span>
                <span class="marks-pill marks-total">Board Value: ${prob.totalMarks}</span>
              </div>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn btn-sky reveal-next-btn" data-prob="${pIdx}">Next Step →</button>
                <button class="btn reveal-all-btn" data-prob="${pIdx}">Show All Steps</button>
              </div>
            </div>
            <div style="font-size:15px; font-weight:800; line-height:1.6;">${colorizeMath(prob.q, true)}</div>
            <div class="trick-banner">Easy Exam Strategy: ${colorizeMath(prob.trick, true)}</div>
            ${renderDiagramCard(diag)}
            <div class="step-list" id="steplist-${pIdx}" data-shown="1">
              ${renderColoredStep(prob.steps[0], 0)}
            </div>
          </div>
        `;
      }).join('');
    } else if (activeChapterTab === 'mcqs') {
      tabBody = ch.mcqs.map((m, idx) => renderMcqCard(m, `ch${ch.id}-q${idx}`, idx + 1)).join('');
    }

    const openVizDefault = window.innerWidth > 768;

    container.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:14px; padding-bottom:14px; border-bottom:2px solid var(--border);">
        <div style="min-width:0; flex:1;">
          <span class="tag-pill" style="margin-bottom:6px;">Part ${ch.part} · Chapter ${ch.id}</span>
          <h2 style="margin:4px 0; font-size:22px; font-weight:800;">${ch.title}</h2>
          <p style="margin:0; font-size:13.5px; color:var(--ink-soft); line-height:1.5;">${ch.subtitle}</p>
        </div>
        <button class="btn btn-compact drawer-toggle-btn" id="toggleChapterViz" aria-expanded="${openVizDefault}" aria-controls="chapterVizPanel">
          <span>Visual Lab</span>
          <svg class="chevron-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
      </div>

      <div class="collapsible-panel ${openVizDefault ? 'open' : ''}" id="chapterVizPanel" aria-hidden="${!openVizDefault}">
        <div class="collapsible-inner">
          <div class="viz-box" id="chapterVizBox" style="margin-top:0;"></div>
        </div>
      </div>

      <div class="sub-tabs" id="chapterSubTabs">
        <button class="sub-tab ${activeChapterTab === 'formulas' ? 'active' : ''}" data-ctab="formulas">Formulas (${ch.formulas.length})</button>
        <button class="sub-tab ${activeChapterTab === 'theorems' ? 'active' : ''}" data-ctab="theorems">Theorems (${ch.theorems.length})</button>
        <button class="sub-tab ${activeChapterTab === 'solved' ? 'active' : ''}" data-ctab="solved">Steps (${ch.solved.length})</button>
        <button class="sub-tab ${activeChapterTab === 'mcqs' ? 'active' : ''}" data-ctab="mcqs">MCQs (${ch.mcqs.length})</button>
      </div>

      <div id="chapterTabBody">${tabBody}</div>
    `;

    mountChapterVisual(ch, document.getElementById('chapterVizBox'));
    setupCollapsibleDrawer('toggleChapterViz', 'chapterVizPanel');
    observeRevealCards(document.getElementById('chapterTabBody'));
    updateScrollEffects();

    container.querySelectorAll('#chapterSubTabs .sub-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeChapterTab = btn.dataset.ctab;
        renderChapterDetail();
      });
    });

    container.querySelectorAll('.reveal-next-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pIdx = Number(btn.dataset.prob);
        const prob = ch.solved[pIdx];
        const list = document.getElementById(`steplist-${pIdx}`);
        const shown = Number(list.dataset.shown);
        if (shown < prob.steps.length) {
          list.insertAdjacentHTML('beforeend', renderColoredStep(prob.steps[shown], shown));
          list.dataset.shown = shown + 1;
          if (shown + 1 === prob.steps.length) {
            btn.textContent = 'All Steps Unlocked ✓';
            btn.classList.remove('btn-sky');
            btn.classList.add('btn-green');
            addXP(5);
          }
        }
      });
    });

    container.querySelectorAll('.reveal-all-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pIdx = Number(btn.dataset.prob);
        const prob = ch.solved[pIdx];
        const list = document.getElementById(`steplist-${pIdx}`);
        list.innerHTML = prob.steps.map((s, i) => renderColoredStep(s, i)).join('');
        list.dataset.shown = prob.steps.length;
      });
    });

    wireMcqHandlers(container, false);
  }

  // ==================== MCQ RENDERER & HANDLER ====================
  function renderMcqCard(m, uid, num, chLabel = '') {
    return `
      <div class="mcq-card" data-uid="${uid}" data-ans="${m.ans}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            <span class="tag-pill">Q${num}${chLabel ? ' · ' + chLabel : ''}</span>
            <span class="marks-pill">1 Mark MCQ</span>
          </div>
          <span class="mcq-status" style="font-size:12px; font-weight:800;"></span>
        </div>
        <div style="font-size:15px; font-weight:700; line-height:1.6;">${colorizeMath(m.q, true)}</div>
        <div class="mcq-options">
          ${m.opts.map((o, i) => `
            <button class="mcq-opt" data-idx="${i}">
              <span style="color:var(--ink-soft); margin-right:6px;">${String.fromCharCode(65 + i)}.</span> ${colorizeMath(o, true)}
            </button>
          `).join('')}
        </div>
        <div class="mcq-explain" style="display:none;">
          <strong style="display:block; margin-bottom:6px;">Step-by-Step Explanation:</strong>
          ${renderEquationStack(m.exp)}
        </div>
      </div>
    `;
  }

  function wireMcqHandlers(root, trackArena = false) {
    root.querySelectorAll('.mcq-card[data-ans]').forEach(card => {
      const correctIdx = Number(card.dataset.ans);
      const opts = card.querySelectorAll('.mcq-opt');
      const explain = card.querySelector('.mcq-explain');
      const status = card.querySelector('.mcq-status');

      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          if (card.dataset.answered) return;
          card.dataset.answered = '1';
          const chosen = Number(btn.dataset.idx);
          opts.forEach(b => (b.disabled = true));
          if (chosen === correctIdx) {
            btn.classList.add('correct');
            status.textContent = 'Correct! +10 XP';
            status.style.color = 'var(--sign-plus)';
            addXP(10, true);
            launchConfetti();
          } else {
            btn.classList.add('wrong');
            opts[correctIdx].classList.add('correct');
            status.textContent = 'Check Explanation Below';
            status.style.color = 'var(--sign-minus)';
            resetStreak();
          }
          explain.style.display = 'block';

          if (trackArena) {
            arenaAnswered++;
            const pct = Math.round((arenaAnswered / Math.max(1, arenaTotal)) * 100);
            document.getElementById('quizProgressFill').style.width = `${pct}%`;
            document.getElementById('quizProgressLabel').textContent = `${arenaAnswered} of ${arenaTotal} answered (${pct}%)`;
          }
        });
      });
    });
  }

  // ==================== VIEW 2: MULTIPLICATION TABLES (1-12, 1-20, 1-25, 1-30 & CUSTOM) ====================
  const tableHeaderColors = [
    '#0284c7', '#db2777', '#059669', '#d97706', '#7c3aed', '#0d9488',
    '#dc2626', '#2563eb', '#16a34a', '#ea580c', '#9333ea', '#0891b2'
  ];

  function renderTablesView() {
    const host = document.getElementById('tablesContent');

    if (activeTableMode === 'cards') {
      if (singleTable !== null) {
        const t = singleTable;
        let rows = '';
        for (let m = 1; m <= 20; m++) {
          rows += `<div class="table-row">${colorizeMath(`${t} × ${m} = ${t * m}`, false)}</div>`;
        }
        host.innerHTML = `
          <div style="max-width:440px; margin:0 auto;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span class="tag-pill">Custom Table · 1 to 20</span>
              <button class="btn" id="backToAllTablesBtn">Show 1 to ${tableMax}</button>
            </div>
            <div class="table-card">
              <div class="table-card-head" style="background:${tableHeaderColors[(t - 1) % tableHeaderColors.length]}">
                <span>Table of ${t}</span>
                <span>×${t}</span>
              </div>
              <div class="table-rows table-rows-2col">${rows}</div>
            </div>
          </div>
        `;
        document.getElementById('backToAllTablesBtn').addEventListener('click', () => {
          singleTable = null;
          syncRangeButtons();
          renderTablesView();
        });
        return;
      }

      let html = '<div class="tables-grid">';
      for (let t = 1; t <= tableMax; t++) {
        let rows = '';
        for (let m = 1; m <= 12; m++) {
          rows += `<div class="table-row">${colorizeMath(`${t} × ${m} = ${t * m}`, false)}</div>`;
        }
        html += `
          <div class="table-card">
            <div class="table-card-head" style="background:${tableHeaderColors[(t - 1) % tableHeaderColors.length]}">
              <span>Table of ${t}</span>
              <span>×${t}</span>
            </div>
            <div class="table-rows">${rows}</div>
          </div>
        `;
      }
      html += '</div>';
      host.innerHTML = html;
      observeRevealCards(host);
    } else if (activeTableMode === 'matrix') {
      const rowsLimit = singleTable !== null ? singleTable : tableMax;
      const startRow = singleTable !== null ? singleTable : 1;
      let rowsHtml = '<tr><th>×</th>';
      for (let c = 1; c <= 12; c++) rowsHtml += `<th>${c}</th>`;
      rowsHtml += '</tr>';
      for (let r = startRow; r <= rowsLimit; r++) {
        rowsHtml += `<tr><th>${r}</th>`;
        for (let c = 1; c <= 12; c++) {
          rowsHtml += `<td data-r="${r}" data-c="${c}">${r * c}</td>`;
        }
        rowsHtml += '</tr>';
      }
      host.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div style="font-size:13.5px; color:var(--ink-soft); font-weight:600;">Hover or tap any cell to highlight its row and column (${startRow}–${rowsLimit} × 12)</div>
            <div id="matrixReadout" class="eq-row" style="margin:0; padding:5px 12px;">${colorizeMath(`${startRow} × 8 = ${startRow * 8}`, false)}</div>
          </div>
          <div class="matrix-wrap"><table class="matrix-table" id="multMatrix">${rowsHtml}</table></div>
        </div>
      `;
      const tbl = document.getElementById('multMatrix');
      const readout = document.getElementById('matrixReadout');
      tbl.querySelectorAll('td').forEach(td => {
        const highlight = () => {
          const r = td.dataset.r, c = td.dataset.c;
          tbl.querySelectorAll('td').forEach(cell => {
            cell.classList.remove('hl-cross', 'hl-active');
            if (cell.dataset.r === r || cell.dataset.c === c) cell.classList.add('hl-cross');
          });
          td.classList.add('hl-active');
          readout.innerHTML = colorizeMath(`${r} × ${c} = ${r * c}`, false);
        };
        td.addEventListener('mouseenter', highlight);
        td.addEventListener('click', highlight);
      });
    } else {
      renderTablePractice(host);
    }
  }

  function renderTablePractice(host) {
    const a = singleTable !== null ? singleTable : (Math.floor(Math.random() * tableMax) + 1);
    const b = Math.floor(Math.random() * 12) + 1;
    const ans = a * b;
    const set = new Set([ans]);
    while (set.size < 4) {
      const offset = (Math.floor(Math.random() * 7) - 3) * (Math.random() > 0.5 ? 1 : a);
      const cand = Math.max(1, ans + offset);
      if (cand !== ans) set.add(cand);
    }
    const opts = Array.from(set).sort(() => Math.random() - 0.5);
    const label = singleTable !== null ? `Table of ${singleTable} Speed Practice` : `Tables 1–${tableMax} Speed Practice`;

    host.innerHTML = `
      <div class="card" style="max-width:520px; margin:0 auto; text-align:center;">
        <span class="tag-pill">${label}</span>
        <div style="font-size:clamp(24px, 7.5vw, 34px); font-weight:800; margin:18px 0; overflow-x:auto;">${colorizeMath(`${a} × ${b} = ?`, false)}</div>
        <div class="mcq-options">
          ${opts.map(v => `<button class="mcq-opt tbl-opt" data-val="${v}" style="text-align:center; font-size:18px;">${v}</button>`).join('')}
        </div>
        <div id="tblFeedback" style="margin-top:14px; font-weight:800; min-height:24px;"></div>
        <button class="btn btn-sky" id="nextTblQ" style="margin-top:10px;">Next Question →</button>
      </div>
    `;

    host.querySelectorAll('.tbl-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        host.querySelectorAll('.tbl-opt').forEach(b => (b.disabled = true));
        const val = Number(btn.dataset.val);
        const fb = document.getElementById('tblFeedback');
        if (val === ans) {
          btn.classList.add('correct');
          fb.innerHTML = `<span style="color:var(--sign-plus);">Correct! ${colorizeMath(`${a} × ${b} = ${ans}`, true)} (+5 XP)</span>`;
          addXP(5, true);
          launchConfetti();
        } else {
          btn.classList.add('wrong');
          fb.innerHTML = `<span style="color:var(--sign-minus);">Answer: ${colorizeMath(`${a} × ${b} = ${ans}`, true)}</span>`;
          resetStreak();
        }
      });
    });
    document.getElementById('nextTblQ').addEventListener('click', () => renderTablePractice(host));
  }

  function syncRangeButtons() {
    document.querySelectorAll('.table-range-btn').forEach(btn => {
      btn.classList.toggle('btn-sky', singleTable === null && Number(btn.dataset.max) === tableMax);
    });
  }

  document.querySelectorAll('.table-range-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      singleTable = null;
      tableMax = Number(btn.dataset.max);
      syncRangeButtons();
      renderTablesView();
    });
  });

  const applyCustomTable = () => {
    const inp = document.getElementById('customTableNum');
    const val = Math.max(1, Math.min(100, Math.floor(Number(inp.value) || 17)));
    inp.value = val;
    if (document.activeElement === inp) inp.blur();
    singleTable = val;
    syncRangeButtons();
    renderTablesView();
  };
  document.getElementById('showSingleTableBtn').addEventListener('click', applyCustomTable);
  document.getElementById('customTableNum').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') applyCustomTable();
  });

  document.querySelectorAll('[data-tablemode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-tablemode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTableMode = btn.dataset.tablemode;
      renderTablesView();
    });
  });

  // ==================== VIEW 3: MATHS BASICS DRAWING LAB ====================
  function renderBasicsView() {
    const host = document.getElementById('basicsContent');

    if (activeBasicTab === 'add') {
      host.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0; font-weight:800;">How to Add Any Two Numbers (Notebook Drawing + Carry-Overs)</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:14px;">
            <input id="addA" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="478" min="0" max="99999" />
            <span class="m-plus" style="font-size:22px;">+</span>
            <input id="addB" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="365" min="0" max="99999" />
            <button class="btn btn-green" id="runAddBtn">Draw Steps</button>
            <button class="btn add-ex" data-a="89" data-b="57">89 + 57</button>
            <button class="btn add-ex" data-a="1456" data-b="789">1456 + 789</button>
          </div>
          <div class="diagram-box" id="addDiagramHost"></div>
          <div id="addStepsHost" class="step-list"></div>
        </div>
      `;
      const run = () => {
        const a = document.getElementById('addA').value;
        const b = document.getElementById('addB').value;
        const res = window.MATHS_BASICS.generateAdditionSteps(a, b);
        document.getElementById('addDiagramHost').innerHTML = `
          <div class="diagram-caption">Notebook Drawing · Column Addition (Green Circles = Carry-Overs)</div>
          ${window.MATHS_DIAGRAMS.drawAdditionSVG(res.a, res.b)}
        `;
        document.getElementById('addStepsHost').innerHTML = res.steps.map((s, i) => renderColoredStep(s, i)).join('');
      };
      document.getElementById('runAddBtn').addEventListener('click', () => {
        if (isTextInput(document.activeElement)) document.activeElement.blur();
        run();
      });
      ['addA', 'addB'].forEach(id => {
        document.getElementById(id).addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.target.blur(); run(); }
        });
      });
      host.querySelectorAll('.add-ex').forEach(b => b.addEventListener('click', () => {
        document.getElementById('addA').value = b.dataset.a;
        document.getElementById('addB').value = b.dataset.b;
        run();
      }));
      run();
    } else if (activeBasicTab === 'multiply') {
      host.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0; font-weight:800;">How to Multiply Any Two Numbers (Notebook Drawing + Partial Products)</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:14px;">
            <input id="mulA" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="24" min="1" max="9999" />
            <span class="m-mul" style="font-size:22px;">×</span>
            <input id="mulB" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="13" min="1" max="999" />
            <button class="btn btn-green" id="runMulBtn">Draw Steps</button>
            <button class="btn mul-ex" data-a="125" data-b="6">125 × 6</button>
            <button class="btn mul-ex" data-a="47" data-b="28">47 × 28</button>
          </div>
          <div class="diagram-box" id="mulDiagramHost"></div>
          <div id="mulStepsHost" class="step-list"></div>
        </div>
      `;
      const run = () => {
        const res = window.MATHS_BASICS.generateMultiplicationSteps(
          document.getElementById('mulA').value,
          document.getElementById('mulB').value
        );
        document.getElementById('mulDiagramHost').innerHTML = `
          <div class="diagram-caption">Notebook Drawing · Vertical Column Multiplication</div>
          ${window.MATHS_DIAGRAMS.drawMultiplicationSVG(res.a, res.b)}
        `;
        document.getElementById('mulStepsHost').innerHTML = res.steps.map((s, i) => renderColoredStep(s, i)).join('');
      };
      document.getElementById('runMulBtn').addEventListener('click', () => {
        if (isTextInput(document.activeElement)) document.activeElement.blur();
        run();
      });
      ['mulA', 'mulB'].forEach(id => {
        document.getElementById(id).addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.target.blur(); run(); }
        });
      });
      host.querySelectorAll('.mul-ex').forEach(b => b.addEventListener('click', () => {
        document.getElementById('mulA').value = b.dataset.a;
        document.getElementById('mulB').value = b.dataset.b;
        run();
      }));
      run();
    } else if (activeBasicTab === 'divide') {
      host.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0; font-weight:800;">How to Divide Step-by-Step (Long Division Bracket Drawing · DMSB)</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:14px;">
            <input id="divA" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="156" min="1" max="99999" />
            <span class="m-div" style="font-size:22px;">÷</span>
            <input id="divB" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="12" min="1" max="999" />
            <button class="btn btn-sky" id="runDivBtn">Draw Long Division</button>
            <button class="btn div-ex" data-a="325" data-b="5">325 ÷ 5</button>
            <button class="btn div-ex" data-a="437" data-b="15">437 ÷ 15</button>
          </div>
          <div class="diagram-box" id="divDiagramHost"></div>
          <div id="divStepsHost" class="step-list"></div>
        </div>
      `;
      const run = () => {
        const res = window.MATHS_BASICS.generateDivisionSteps(
          document.getElementById('divA').value,
          document.getElementById('divB').value
        );
        document.getElementById('divDiagramHost').innerHTML = `
          <div class="diagram-caption">Notebook Drawing · Long Division Bracket (Green = Quotient · Blue = Brought-Down Digit)</div>
          ${window.MATHS_DIAGRAMS.drawDivisionSVG(res.dividend, res.divisor)}
        `;
        document.getElementById('divStepsHost').innerHTML = res.steps.map((s, i) => renderColoredStep(s, i)).join('');
      };
      document.getElementById('runDivBtn').addEventListener('click', () => {
        if (isTextInput(document.activeElement)) document.activeElement.blur();
        run();
      });
      ['divA', 'divB'].forEach(id => {
        document.getElementById(id).addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.target.blur(); run(); }
        });
      });
      host.querySelectorAll('.div-ex').forEach(b => b.addEventListener('click', () => {
        document.getElementById('divA').value = b.dataset.a;
        document.getElementById('divB').value = b.dataset.b;
        run();
      }));
      run();
    } else if (activeBasicTab === 'hcflcm') {
      host.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0; font-weight:800;">How to Find HCF &amp; LCM Easily (Prime Division Ladders + Venn Diagram)</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:14px;">
            <input id="hlA" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="24" min="2" max="9999" />
            <span style="font-weight:800; color:var(--ink-soft);">and</span>
            <input id="hlB" type="number" inputmode="numeric" enterkeyhint="go" class="num-input" value="36" min="2" max="9999" />
            <button class="btn btn-amber" id="runHlBtn">Draw Ladders &amp; Venn</button>
            <button class="btn hl-ex" data-a="12" data-b="18">12 &amp; 18</button>
            <button class="btn hl-ex" data-a="96" data-b="404">96 &amp; 404</button>
          </div>
          <div class="diagram-box" id="hlDiagramHost"></div>
          <div id="hlStepsHost" class="step-list"></div>
        </div>
      `;
      const run = () => {
        const res = window.MATHS_BASICS.generateHcfLcmSteps(
          document.getElementById('hlA').value,
          document.getElementById('hlB').value
        );
        document.getElementById('hlDiagramHost').innerHTML = `
          <div class="diagram-caption">Notebook Drawing · Side-by-Side Prime Ladders &amp; Overlapping Venn Diagram</div>
          ${window.MATHS_DIAGRAMS.drawHcfLcmSVG(res.a, res.b)}
        `;
        document.getElementById('hlStepsHost').innerHTML = res.steps.map((s, i) => renderColoredStep(s, i)).join('');
      };
      document.getElementById('runHlBtn').addEventListener('click', () => {
        if (isTextInput(document.activeElement)) document.activeElement.blur();
        run();
      });
      ['hlA', 'hlB'].forEach(id => {
        document.getElementById(id).addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.target.blur(); run(); }
        });
      });
      host.querySelectorAll('.hl-ex').forEach(b => b.addEventListener('click', () => {
        document.getElementById('hlA').value = b.dataset.a;
        document.getElementById('hlB').value = b.dataset.b;
        run();
      }));
      run();
    } else if (activeBasicTab === 'bodmas') {
      host.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <h3 style="margin-top:0; font-weight:800;">BODMAS Order of Operations (Outermost Bold → Innermost Light Brackets)</h3>
          <div class="step-list">
            ${window.MATHS_BASICS.bodmasRules.map((r, i) => `
              <div class="color-step step-c${(i % 6) + 1}">
                <span class="step-badge">${r.letter} · ${r.name}</span>
                <div style="font-size:13.5px; color:var(--ink-soft); margin:7px 0;">${r.detail}</div>
                ${renderEquationStack(r.example)}
              </div>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <h3 style="margin-top:0; font-weight:800;">Golden Sign Rules</h3>
          <div class="grid-3">
            ${window.MATHS_BASICS.signRules.map((s, i) => `
              <div class="formula-card" style="border-left-color:${['#059669', '#0284c7', '#dc2626', '#d97706', '#7c3aed', '#db2777'][i % 6]}">
                <div class="formula-name" style="margin-bottom:6px;">${s.title}</div>
                ${renderEquationStack(s.rule)}
                <div style="font-size:13px; font-weight:700; margin-bottom:5px;">${s.note}</div>
                ${renderEquationStack(s.ex)}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (activeBasicTab === 'fractions') {
      host.innerHTML = `
        <div class="grid-2">
          ${window.MATHS_BASICS.fractionOps.map((op, idx) => `
            <div class="card">
              <h3 style="margin-top:0; font-weight:800;">${op.name}</h3>
              ${renderEquationStack(op.formula)}
              <div class="step-list">
                ${op.steps.map((s, i) => renderColoredStep(s, i + idx)).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeBasicTab === 'cheat') {
      let sqRows = '';
      for (let i = 1; i <= 20; i++) sqRows += `<div class="table-row">${colorizeMath(`${i}² = ${i * i}`, false)}</div>`;
      let cbRows = '';
      for (let i = 1; i <= 15; i++) cbRows += `<div class="table-row">${colorizeMath(`${i}³ = ${i * i * i}`, false)}</div>`;
      const isPrime = (n) => {
        if (n < 2) return false;
        for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
        return true;
      };
      let primeCells = '';
      for (let n = 1; n <= 100; n++) primeCells += `<div class="prime-cell ${isPrime(n) ? 'is-prime' : ''}">${n}</div>`;
      host.innerHTML = `
        <div class="grid-2" style="margin-bottom:16px;">
          <div class="card">
            <h3 style="margin-top:0; font-weight:800;">Squares (1 to 20)</h3>
            <div class="cheat-two-col">${sqRows}</div>
          </div>
          <div class="card">
            <h3 style="margin-top:0; font-weight:800;">Cubes (1 to 15)</h3>
            <div class="cheat-two-col">${cbRows}</div>
          </div>
        </div>
        <div class="card">
          <h3 style="margin-top:0; font-weight:800;">All 25 Prime Numbers from 1 to 100 (Highlighted in Green)</h3>
          <div class="prime-grid">${primeCells}</div>
        </div>
      `;
    }
  }

  document.querySelectorAll('#basicsTabs .sub-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#basicsTabs .sub-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeBasicTab = btn.dataset.basic;
      renderBasicsView();
    });
  });

  // ==================== VIEW 4: MCQ PRACTICE ARENA ====================
  function initQuizArena() {
    const totalMcqs = window.CLASS_X_CHAPTERS.reduce((s, c) => s + c.mcqs.length, 0);
    const sel = document.getElementById('quizChapterFilter');
    sel.innerHTML = `<option value="all">All 14 Chapters (${totalMcqs} MCQs)</option>` +
      window.CLASS_X_CHAPTERS.map(c => `<option value="${c.id}">Ch ${c.id}: ${c.title} (${c.mcqs.length})</option>`).join('');

    sel.addEventListener('change', () => renderQuizArena(false));
    document.getElementById('shuffleQuizBtn').addEventListener('click', () => renderQuizArena(true));
    renderQuizArena(false);
  }

  function renderQuizArena(shuffle) {
    const filter = document.getElementById('quizChapterFilter').value;
    let pool = [];
    window.CLASS_X_CHAPTERS.forEach(ch => {
      if (filter === 'all' || Number(filter) === ch.id) {
        ch.mcqs.forEach((m, i) => pool.push({ ...m, chLabel: `Ch ${ch.id}: ${ch.title}`, uid: `arena-${ch.id}-${i}-${Math.random()}` }));
      }
    });
    if (shuffle) pool.sort(() => Math.random() - 0.5);
    arenaAnswered = 0;
    arenaTotal = pool.length;
    document.getElementById('quizProgressFill').style.width = '0%';
    document.getElementById('quizProgressLabel').textContent = `0 of ${arenaTotal} answered (0%)`;

    const host = document.getElementById('quizArenaContent');
    host.innerHTML = pool.map((m, i) => renderMcqCard(m, m.uid, i + 1, m.chLabel)).join('');
    wireMcqHandlers(host, true);
    observeRevealCards(host);
    updateScrollEffects();
  }

  // ==================== INIT ====================
  renderMobilePicker();
  renderSidebar();
  renderChapterDetail();
  syncRangeButtons();
  renderTablesView();
  renderBasicsView();
  initQuizArena();
  updateScrollEffects();
})();
