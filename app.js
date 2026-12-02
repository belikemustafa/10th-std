// Class X Maths Wonderland — Main Interactive Application
(function () {
  let xp = 0;
  let activeChapterId = 1;
  let activeChapterTab = 'formulas';
  let activeTableMode = 'cards';
  let activeBasicTab = 'multiply';

  // ---------------- COLOR-CODED MATH ENGINE ----------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function colorizeMath(expr) {
    const safe = escapeHtml(expr);
    let out = '';
    for (let i = 0; i < safe.length; i++) {
      const ch = safe[i];
      if (ch === '+') {
        out += `<span class="m-plus">+</span>`;
      } else if (ch === '−' || (ch === '-' && (i === 0 || safe[i - 1] === ' ' || safe[i - 1] === '(' || safe[i - 1] === '['))) {
        out += `<span class="m-minus">−</span>`;
      } else if (ch === '×') {
        out += `<span class="m-mul">×</span>`;
      } else if (ch === '÷' || ch === '/') {
        out += `<span class="m-div">${ch}</span>`;
      } else if (ch === '=' || ch === '≠' || ch === '≤' || ch === '≥' || ch === '⇒') {
        out += `<span class="m-eq">${ch}</span>`;
      } else if (ch === '(' || ch === ')') {
        out += `<span class="m-round">${ch}</span>`;
      } else if (ch === '[' || ch === ']') {
        out += `<span class="m-square">${ch}</span>`;
      } else if (ch === '{' || ch === '}') {
        out += `<span class="m-curly">${ch}</span>`;
      } else if ('√∛πθ±αβγ'.includes(ch)) {
        out += `<span class="m-sym">${ch}</span>`;
      } else {
        out += ch;
      }
    }
    return `<span class="math-expr">${out}</span>`;
  }

  // ---------------- CONFETTI CELEBRATION ----------------
  const confettiCanvas = document.getElementById('confettiCanvas');
  const ctx = confettiCanvas.getContext('2d');
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function launchConfetti() {
    const colors = ['#6366f1', '#ec4899', '#10b981', '#fbbf24', '#06b6d4', '#f43f5e'];
    for (let i = 0; i < 42; i++) {
      particles.push({
        x: window.innerWidth * (0.25 + Math.random() * 0.5),
        y: window.innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 10,
        vy: -Math.random() * 9 - 2,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        life: 65 + Math.random() * 25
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
      ctx.globalAlpha = Math.max(0, p.life / 80);
      ctx.fillRect(p.x, p.y, p.size, p.size * 0.7);
    });
    particles = particles.filter(p => p.life > 0);
    ctx.globalAlpha = 1;
    if (particles.length > 0) {
      animId = requestAnimationFrame(tickConfetti);
    } else {
      animId = null;
    }
  }

  function addXP(points) {
    xp += points;
    const badge = document.getElementById('xpBadge');
    badge.textContent = `⭐ ${xp} XP`;
    badge.style.transform = 'scale(1.15)';
    setTimeout(() => (badge.style.transform = 'scale(1)'), 220);
  }

  // ---------------- THEME & NAVIGATION ----------------
  document.getElementById('themeToggle').addEventListener('click', (e) => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    e.target.textContent = isLight ? '🌙 Dark' : '☀️ Light';
  });

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.dataset.view;
      document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
      document.getElementById(`view-${view}`).classList.add('active');
    });
  });

  // ---------------- VIEW 1: ALL 14 CHAPTERS ----------------
  function renderSidebar() {
    const sb = document.getElementById('chapterSidebar');
    const part1 = window.CLASS_X_CHAPTERS.filter(c => c.part === 1);
    const part2 = window.CLASS_X_CHAPTERS.filter(c => c.part === 2);

    const makeItem = (c) => `
      <button class="ch-item ${c.id === activeChapterId ? 'active' : ''}" data-chid="${c.id}">
        <span class="ch-num" style="background:${c.color}">${c.id}</span>
        <span>${c.icon} ${c.title}</span>
      </button>
    `;

    sb.innerHTML = `
      <div class="part-label">📘 Maths Part I (Ch 1–7)</div>
      ${part1.map(makeItem).join('')}
      <div class="part-label">📗 Maths Part II (Ch 8–14)</div>
      ${part2.map(makeItem).join('')}
    `;

    sb.querySelectorAll('.ch-item').forEach(btn => {
      btn.addEventListener('click', () => {
        activeChapterId = Number(btn.dataset.chid);
        renderSidebar();
        renderChapterDetail();
      });
    });
  }

  function renderChapterDetail() {
    const ch = window.CLASS_X_CHAPTERS.find(c => c.id === activeChapterId);
    const container = document.getElementById('chapterDetail');

    let tabBody = '';
    if (activeChapterTab === 'formulas') {
      tabBody = `
        <div class="grid-2">
          ${ch.formulas.map((f, i) => `
            <div class="formula-card" style="border-left-color:${ch.color}; animation: fadeUp ${0.22 + i * 0.06}s ease;">
              <div class="formula-title">
                <span>${f.name}</span>
                <span class="pill-tag">Formula ${i + 1}</span>
              </div>
              <div class="formula-box">${colorizeMath(f.expr)}</div>
              <div class="formula-note">${f.note}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeChapterTab === 'theorems') {
      tabBody = `
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${ch.theorems.map((t, i) => `
            <div class="color-step step-c${(i % 6) + 1}">
              <span class="step-badge">📜 ${t.name}</span>
              <div style="font-size:15px; font-weight:600; line-height:1.65;">${colorizeMath(t.statement)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeChapterTab === 'solved') {
      tabBody = ch.solved.map((prob, pIdx) => `
        <div class="mcq-card" id="prob-${ch.id}-${pIdx}">
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
            <span class="pill-tag">📖 Textbook Solution ${pIdx + 1}</span>
            <div style="display:flex; gap:6px;">
              <button class="btn-primary reveal-next-btn" data-prob="${pIdx}">▶ Next Colorful Step</button>
              <button class="btn-soft reveal-all-btn" data-prob="${pIdx}">✨ Show All</button>
            </div>
          </div>
          <div style="font-size:16px; font-weight:700; margin-bottom:8px;">${colorizeMath(prob.q)}</div>
          <div style="font-size:13px; color:var(--sign-mul); font-weight:600; margin-bottom:10px;">💡 Easy Trick: ${colorizeMath(prob.trick)}</div>
          <div class="step-list" id="steplist-${pIdx}" data-shown="1">
            ${renderColoredStep(prob.steps[0], 0)}
          </div>
        </div>
      `).join('');
    } else if (activeChapterTab === 'mcqs') {
      tabBody = ch.mcqs.map((m, idx) => renderMcqCard(m, `ch${ch.id}-q${idx}`, idx + 1)).join('');
    }

    container.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:16px; padding-bottom:14px; border-bottom:1px solid var(--border);">
        <div>
          <span class="pill-tag" style="margin-bottom:6px;">Part ${ch.part} • Chapter ${ch.id}</span>
          <h2 style="margin:4px 0; font-size:24px;">${ch.icon} ${ch.title}</h2>
          <p style="margin:0; font-size:13px; color:var(--muted);">${ch.subtitle}</p>
        </div>
      </div>

      <div class="sub-tabs" id="chapterSubTabs">
        <button class="sub-tab ${activeChapterTab === 'formulas' ? 'active' : ''}" data-ctab="formulas">✨ Formulas (${ch.formulas.length})</button>
        <button class="sub-tab ${activeChapterTab === 'theorems' ? 'active' : ''}" data-ctab="theorems">📜 Theorems (${ch.theorems.length})</button>
        <button class="sub-tab ${activeChapterTab === 'solved' ? 'active' : ''}" data-ctab="solved">🎨 Textbook Steps (${ch.solved.length})</button>
        <button class="sub-tab ${activeChapterTab === 'mcqs' ? 'active' : ''}" data-ctab="mcqs">🎯 Chapter MCQs (${ch.mcqs.length})</button>
      </div>

      <div>${tabBody}</div>
    `;

    container.querySelectorAll('#chapterSubTabs .sub-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeChapterTab = btn.dataset.ctab;
        renderChapterDetail();
      });
    });

    // Wire step-by-step buttons
    container.querySelectorAll('.reveal-next-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pIdx = Number(btn.dataset.prob);
        const prob = ch.solved[pIdx];
        const list = document.getElementById(`steplist-${pIdx}`);
        let shown = Number(list.dataset.shown);
        if (shown < prob.steps.length) {
          list.insertAdjacentHTML('beforeend', renderColoredStep(prob.steps[shown], shown));
          list.dataset.shown = shown + 1;
          if (shown + 1 === prob.steps.length) {
            btn.textContent = '✅ All Steps Shown!';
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

    wireMcqHandlers(container);
  }

  function renderColoredStep(s, idx) {
    return `
      <div class="color-step step-c${(idx % 6) + 1}">
        <span class="step-badge">Step ${idx + 1} • ${s.title}</span>
        <div class="formula-box" style="font-size:15px;">${colorizeMath(s.math)}</div>
        <div style="font-size:13px; color:var(--muted);">👉 ${s.tip || s.explain}</div>
      </div>
    `;
  }

  // ---------------- MCQ RENDERER & HANDLER ----------------
  function renderMcqCard(m, uid, num, chLabel = '') {
    return `
      <div class="mcq-card" data-uid="${uid}" data-ans="${m.ans}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <span class="pill-tag">Question ${num} ${chLabel ? '• ' + chLabel : ''}</span>
          <span class="mcq-status" style="font-size:12px; font-weight:700;"></span>
        </div>
        <div style="font-size:15px; font-weight:700; line-height:1.5;">${colorizeMath(m.q)}</div>
        <div class="mcq-options">
          ${m.opts.map((o, i) => `
            <button class="mcq-opt" data-idx="${i}">
              <span style="opacity:0.65; margin-right:6px;">(${String.fromCharCode(65 + i)})</span> ${colorizeMath(o)}
            </button>
          `).join('')}
        </div>
        <div class="mcq-explain" style="display:none;">
          <strong>🎨 Colorful Solution:</strong><br/>${colorizeMath(m.exp)}
        </div>
      </div>
    `;
  }

  function wireMcqHandlers(root) {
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
            status.textContent = '🎉 Correct! +10 XP';
            status.style.color = '#10b981';
            addXP(10);
            launchConfetti();
          } else {
            btn.classList.add('wrong');
            opts[correctIdx].classList.add('correct');
            status.textContent = '💡 Good try! Check the solution below';
            status.style.color = '#f43f5e';
          }
          explain.style.display = 'block';
        });
      });
    });
  }

  // ---------------- VIEW 2: TABLES 1 TO 12 ----------------
  const tableGradients = [
    'linear-gradient(135deg,#6366f1,#8b5cf6)',
    'linear-gradient(135deg,#ec4899,#f43f5e)',
    'linear-gradient(135deg,#10b981,#14b8a6)',
    'linear-gradient(135deg,#f59e0b,#f97316)',
    'linear-gradient(135deg,#0ea5e9,#06b6d4)',
    'linear-gradient(135deg,#8b5cf6,#ec4899)',
    'linear-gradient(135deg,#14b8a6,#22c55e)',
    'linear-gradient(135deg,#f43f5e,#fb7185)',
    'linear-gradient(135deg,#eab308,#f59e0b)',
    'linear-gradient(135deg,#3b82f6,#6366f1)',
    'linear-gradient(135deg,#a855f7,#ec4899)',
    'linear-gradient(135deg,#06b6d4,#10b981)'
  ];

  function renderTablesView() {
    const host = document.getElementById('tablesContent');
    if (activeTableMode === 'cards') {
      let html = '<div class="tables-grid">';
      for (let t = 1; t <= 12; t++) {
        let rows = '';
        for (let m = 1; m <= 12; m++) {
          rows += `<div class="table-row">${colorizeMath(`${t} × ${m} = ${t * m}`)}</div>`;
        }
        html += `
          <div class="table-card">
            <div class="table-card-head" style="background:${tableGradients[t - 1]}">
              <span>Table of ${t}</span>
              <span>×${t}</span>
            </div>
            <div class="table-rows">${rows}</div>
          </div>
        `;
      }
      html += '</div>';
      host.innerHTML = html;
    } else if (activeTableMode === 'matrix') {
      let rowsHtml = '<tr><th>×</th>';
      for (let c = 1; c <= 12; c++) rowsHtml += `<th>${c}</th>`;
      rowsHtml += '</tr>';
      for (let r = 1; r <= 12; r++) {
        rowsHtml += `<tr><th>${r}</th>`;
        for (let c = 1; c <= 12; c++) {
          rowsHtml += `<td data-r="${r}" data-c="${c}">${r * c}</td>`;
        }
        rowsHtml += '</tr>';
      }
      host.innerHTML = `
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div style="font-size:14px; color:var(--muted);">Hover or tap any cell to highlight its row &amp; column!</div>
            <div id="matrixReadout" class="formula-box" style="margin:0; padding:6px 14px;">${colorizeMath('7 × 8 = 56')}</div>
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
          readout.innerHTML = colorizeMath(`${r} × ${c} = ${r * c}`);
        };
        td.addEventListener('mouseenter', highlight);
        td.addEventListener('click', highlight);
      });
    } else {
      renderTablePractice(host);
    }
  }

  function renderTablePractice(host) {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    const ans = a * b;
    const set = new Set([ans]);
    while (set.size < 4) {
      const offset = (Math.floor(Math.random() * 7) - 3) * (Math.random() > 0.5 ? 1 : a);
      const cand = Math.max(1, ans + offset);
      if (cand !== ans) set.add(cand);
    }
    const opts = Array.from(set).sort(() => Math.random() - 0.5);

    host.innerHTML = `
      <div class="card" style="max-width:520px; margin:0 auto; text-align:center;">
        <span class="pill-tag">⚡ Speed Table Flashcard (1–12)</span>
        <div style="font-size:36px; font-weight:900; margin:18px 0;">${colorizeMath(`${a} × ${b} = ?`)}</div>
        <div class="mcq-options">
          ${opts.map(v => `<button class="mcq-opt tbl-opt" data-val="${v}" style="text-align:center; font-size:18px;">${v}</button>`).join('')}
        </div>
        <div id="tblFeedback" style="margin-top:14px; font-weight:700; min-height:24px;"></div>
        <button class="btn-primary" id="nextTblQ" style="margin-top:10px;">Next Question →</button>
      </div>
    `;

    host.querySelectorAll('.tbl-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        host.querySelectorAll('.tbl-opt').forEach(b => (b.disabled = true));
        const val = Number(btn.dataset.val);
        const fb = document.getElementById('tblFeedback');
        if (val === ans) {
          btn.classList.add('correct');
          fb.innerHTML = `<span style="color:#10b981;">🎉 Awesome! ${colorizeMath(`${a} × ${b} = ${ans}`)} (+5 XP)</span>`;
          addXP(5);
          launchConfetti();
        } else {
          btn.classList.add('wrong');
          fb.innerHTML = `<span style="color:#f43f5e;">Not quite! ${colorizeMath(`${a} × ${b} = ${ans}`)}</span>`;
        }
      });
    });
    document.getElementById('nextTblQ').addEventListener('click', () => renderTablePractice(host));
  }

  document.querySelectorAll('[data-tablemode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-tablemode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTableMode = btn.dataset.tablemode;
      renderTablesView();
    });
  });

  // ---------------- VIEW 3: MATHS BASICS LAB ----------------
  function renderBasicsView() {
    const host = document.getElementById('basicsContent');

    if (activeBasicTab === 'multiply') {
      host.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">✖️ How to Multiply Any Two Numbers (Step-by-Step)</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:16px;">
            <input id="mulA" type="number" class="num-input" value="24" min="1" max="9999" />
            <span class="m-mul" style="font-size:22px;">×</span>
            <input id="mulB" type="number" class="num-input" value="13" min="1" max="999" />
            <button class="btn-primary" id="runMulBtn">▶ Animate Multiplication</button>
            <button class="btn-soft mul-ex" data-a="125" data-b="6">Try 125 × 6</button>
            <button class="btn-soft mul-ex" data-a="47" data-b="28">Try 47 × 28</button>
          </div>
          <div id="mulStepsHost" class="step-list"></div>
        </div>
      `;
      const run = () => {
        const res = window.MATHS_BASICS.generateMultiplicationSteps(
          document.getElementById('mulA').value,
          document.getElementById('mulB').value
        );
        document.getElementById('mulStepsHost').innerHTML = res.steps.map((s, i) => renderColoredStep(s, i)).join('');
      };
      document.getElementById('runMulBtn').addEventListener('click', run);
      host.querySelectorAll('.mul-ex').forEach(b => b.addEventListener('click', () => {
        document.getElementById('mulA').value = b.dataset.a;
        document.getElementById('mulB').value = b.dataset.b;
        run();
      }));
      run();
    } else if (activeBasicTab === 'divide') {
      host.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">➗ How to Divide Step-by-Step (Long Division — DMSB Rule)</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:16px;">
            <input id="divA" type="number" class="num-input" value="156" min="1" max="99999" />
            <span class="m-div" style="font-size:22px;">÷</span>
            <input id="divB" type="number" class="num-input" value="12" min="1" max="999" />
            <button class="btn-primary" id="runDivBtn">▶ Animate Long Division</button>
            <button class="btn-soft div-ex" data-a="325" data-b="5">Try 325 ÷ 5</button>
            <button class="btn-soft div-ex" data-a="437" data-b="15">Try 437 ÷ 15</button>
          </div>
          <div id="divStepsHost" class="step-list"></div>
        </div>
      `;
      const run = () => {
        const res = window.MATHS_BASICS.generateDivisionSteps(
          document.getElementById('divA').value,
          document.getElementById('divB').value
        );
        document.getElementById('divStepsHost').innerHTML = res.steps.map((s, i) => renderColoredStep(s, i)).join('');
      };
      document.getElementById('runDivBtn').addEventListener('click', run);
      host.querySelectorAll('.div-ex').forEach(b => b.addEventListener('click', () => {
        document.getElementById('divA').value = b.dataset.a;
        document.getElementById('divB').value = b.dataset.b;
        run();
      }));
      run();
    } else if (activeBasicTab === 'hcflcm') {
      host.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">🌳 How to Find HCF &amp; LCM Easily (Prime Factorisation)</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:16px;">
            <input id="hlA" type="number" class="num-input" value="24" min="2" max="9999" />
            <span style="font-weight:700; color:var(--muted);">&amp;</span>
            <input id="hlB" type="number" class="num-input" value="36" min="2" max="9999" />
            <button class="btn-primary" id="runHlBtn">▶ Find HCF &amp; LCM</button>
            <button class="btn-soft hl-ex" data-a="12" data-b="18">Try 12 &amp; 18</button>
            <button class="btn-soft hl-ex" data-a="96" data-b="404">Try 96 &amp; 404</button>
          </div>
          <div id="hlStepsHost" class="step-list"></div>
        </div>
      `;
      const run = () => {
        const res = window.MATHS_BASICS.generateHcfLcmSteps(
          document.getElementById('hlA').value,
          document.getElementById('hlB').value
        );
        document.getElementById('hlStepsHost').innerHTML = res.steps.map((s, i) => renderColoredStep(s, i)).join('');
      };
      document.getElementById('runHlBtn').addEventListener('click', run);
      host.querySelectorAll('.hl-ex').forEach(b => b.addEventListener('click', () => {
        document.getElementById('hlA').value = b.dataset.a;
        document.getElementById('hlB').value = b.dataset.b;
        run();
      }));
      run();
    } else if (activeBasicTab === 'bodmas') {
      host.innerHTML = `
        <div class="card" style="margin-bottom:16px;">
          <h3 style="margin-top:0;">🎨 BODMAS Order of Operations (Watch the Colored Brackets!)</h3>
          <div class="step-list">
            ${window.MATHS_BASICS.bodmasRules.map((r, i) => `
              <div class="color-step step-c${(i % 6) + 1}">
                <span class="step-badge">${r.letter} — ${r.name}</span>
                <div style="font-size:13px; color:var(--muted); margin-bottom:6px;">${r.detail}</div>
                <div class="formula-box" style="font-size:14px;">${colorizeMath(r.example)}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <h3 style="margin-top:0;">➕➖ Golden Sign Rules (Never Make a Sign Mistake Again!)</h3>
          <div class="grid-3">
            ${window.MATHS_BASICS.signRules.map((s, i) => `
              <div class="formula-card" style="border-left-color:${['#10b981','#06b6d4','#f43f5e','#f59e0b','#8b5cf6','#ec4899'][i % 6]}">
                <div class="formula-title"><span>${s.title}</span></div>
                <div class="formula-box">${colorizeMath(s.rule)}</div>
                <div style="font-size:13px; font-weight:700; margin-bottom:4px;">${s.note}</div>
                <div class="formula-note">Example: ${colorizeMath(s.ex)}</div>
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
              <h3 style="margin-top:0;">🍕 ${op.name}</h3>
              <div class="formula-box">${colorizeMath(op.formula)}</div>
              <div class="step-list">
                ${op.steps.map((s, i) => renderColoredStep(s, i + idx)).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeBasicTab === 'cheat') {
      let sqRows = '';
      for (let i = 1; i <= 20; i++) {
        sqRows += `<div class="table-row">${colorizeMath(`${i}² = ${i * i}`)}</div>`;
      }
      let cbRows = '';
      for (let i = 1; i <= 15; i++) {
        cbRows += `<div class="table-row">${colorizeMath(`${i}³ = ${i * i * i}`)}</div>`;
      }
      const isPrime = (n) => {
        if (n < 2) return false;
        for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
        return true;
      };
      let primeCells = '';
      for (let n = 1; n <= 100; n++) {
        primeCells += `<div class="prime-cell ${isPrime(n) ? 'is-prime' : ''}">${n}</div>`;
      }
      host.innerHTML = `
        <div class="grid-2" style="margin-bottom:16px;">
          <div class="card">
            <h3 style="margin-top:0;">🟦 Squares (1 to 20)</h3>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:4px 14px;">${sqRows}</div>
          </div>
          <div class="card">
            <h3 style="margin-top:0;">🧊 Cubes (1 to 15)</h3>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:4px 14px;">${cbRows}</div>
          </div>
        </div>
        <div class="card">
          <h3 style="margin-top:0;">🟢 All 25 Prime Numbers from 1 to 100 (Highlighted in Green)</h3>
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

  // ---------------- VIEW 4: MEGA MCQ ARENA ----------------
  function initQuizArena() {
    const sel = document.getElementById('quizChapterFilter');
    sel.innerHTML = `<option value="all">All 14 Chapters (42 MCQs)</option>` +
      window.CLASS_X_CHAPTERS.map(c => `<option value="${c.id}">Ch ${c.id}: ${c.title}</option>`).join('');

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

    const host = document.getElementById('quizArenaContent');
    host.innerHTML = pool.map((m, i) => renderMcqCard(m, m.uid, i + 1, m.chLabel)).join('');
    wireMcqHandlers(host);
  }

  // ---------------- INITIALIZE ----------------
  renderSidebar();
  renderChapterDetail();
  renderTablesView();
  renderBasicsView();
  initQuizArena();
})();
