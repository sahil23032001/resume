// Product War Room — Branching PM Strategy Game
(() => {
  const PORTRAITS = {
    MG: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#3b82f6" fill-opacity="0.14" stroke="#60a5fa" stroke-width="2.5"/><path d="M24 44 C26 20, 70 20, 72 44" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round"/><circle cx="38" cy="45" r="3" fill="currentColor"/><circle cx="58" cy="45" r="3" fill="currentColor"/><path d="M38 58 Q48 66 58 58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M72 22 L82 14 M78 28 L86 24" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    AK: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#22c55e" fill-opacity="0.14" stroke="#22c55e" stroke-width="2.5"/><rect x="30" y="38" width="14" height="11" rx="3" stroke="#22c55e" stroke-width="2.5"/><rect x="52" y="38" width="14" height="11" rx="3" stroke="#22c55e" stroke-width="2.5"/><path d="M44 43 H52" stroke="#22c55e" stroke-width="2.5"/><path d="M39 60 H57" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M20 38 Q15 48 20 58 M76 38 Q81 48 76 58" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    RD: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#ec4899" fill-opacity="0.14" stroke="#ec4899" stroke-width="2.5"/><path d="M24 44 C26 20, 70 20, 72 44 C77 54, 72 64, 68 64" stroke="#ec4899" stroke-width="3.2" stroke-linecap="round"/><circle cx="38" cy="45" r="3" fill="currentColor"/><circle cx="58" cy="45" r="3" fill="currentColor"/><path d="M40 58 Q48 64 56 58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M16 24 L24 30 M18 18 L26 24" stroke="#ec4899" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    KM: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#f59e0b" fill-opacity="0.14" stroke="#f59e0b" stroke-width="2.5"/><path d="M26 34 L36 22 L48 31 L60 22 L70 34" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="46" r="3" fill="currentColor"/><circle cx="58" cy="46" r="3" fill="currentColor"/><path d="M38 60 Q48 54 58 60" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    VC: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#a78bfa" fill-opacity="0.14" stroke="#a78bfa" stroke-width="2.5"/><path d="M22 44 C24 20, 72 20, 74 44" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="46" r="3" fill="currentColor"/><circle cx="58" cy="46" r="3" fill="currentColor"/><path d="M39 59 Q48 56 57 59" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    MC: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#ef4444" fill-opacity="0.14" stroke="#ef4444" stroke-width="2.5"/><path d="M26 36 Q48 20 70 36" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="46" r="3" fill="currentColor"/><circle cx="58" cy="46" r="3" fill="currentColor"/><path d="M38 60 H58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
  };

  // Branching Story Graph
  const NODES = {
    w1: {
      tag: 'WEEK 1 · LAUNCH EVE',
      title: 'The Hallucinating Card Bot',
      p1: ['Maya · VP Growth', '"Product Hunt goes live in 6 hours! Ship with a beta tag — we need signups now."', 'MG'],
      p2: ['Arjun · Eng Lead', '"12% of LLM answers invent lounge access. Give me 3 days for a deterministic rules gate."', 'AK'],
      choices: [
        { t: 'Ship Pure LLM Today', s: 'Ride the Product Hunt wave', next: 'w2_viral_fire', d: { growth: +18, trust: -28, vel: +12, arr: +6 }, out: 'Signups exploded overnight, but screenshots of hallucinated ₹5,000 fees went viral on X.' },
        { t: 'Gate with Rules + RAG', s: 'Delay 3 days for 0% hallucinations', next: 'w2_enterprise', d: { growth: +6, trust: +22, vel: -10, arr: +14 }, out: 'Launch slipped 3 days, but financial accuracy was spotless — and fintech partners noticed.' },
        { t: 'Add Source Citations UI', s: 'Show exact bank PDFs inline', next: 'w2_funnel', d: { growth: +10, trust: +14, vel: -4, arr: +10 }, out: 'Users appreciated the transparent citations and adoption climbed steadily.' },
      ],
    },
    w2_viral_fire: {
      tag: 'WEEK 2 · BRANCH: PR CRISIS',
      title: 'Backlash on X (Twitter)',
      p1: ['Meera · Compliance', '"A fintech newsletter called out our wrong lounge math. Take the bot down!"', 'MC'],
      p2: ['Maya · VP Growth', '"Don’t kill the traffic! Patch the top 10 cards and keep it live."', 'MG'],
      choices: [
        { t: 'Hotfix Top 10 Cards Only', s: 'Keep growth alive', next: 'w3_ops', d: { growth: +10, trust: -14, vel: +6, arr: +4 }, out: 'Traffic stayed high, though edge-case cards still misfired.' },
        { t: 'Pause & Ship Rules Engine', s: 'Rebuild trust from scratch', next: 'w3_ops', d: { growth: -10, trust: +26, vel: -8, arr: +8 }, out: 'You owned the mistake publicly and shipped deterministic math. Trust rebounded.' },
        { t: 'Turn Off AI, Show Table', s: 'Static comparison fallback', next: 'w3_ops', d: { growth: -6, trust: +12, vel: +10, arr: -4 }, out: 'Safe and fast, but users missed the conversational magic.' },
      ],
    },
    w2_enterprise: {
      tag: 'WEEK 2 · BRANCH: INBOUND DEAL',
      title: '7-Step Onboarding Bottleneck',
      p1: ['Riya · Design Lead', '"Travelers & clients drop off 58% at Step 4. Let’s collapse 7 steps into 3 guided turns."', 'RD'],
      p2: ['Karan · Marketing', '"A rewrite takes sprints! Just add a 10% discount popup."', 'KM'],
      choices: [
        { t: 'Collapse 7 → 3 Guided Steps', s: 'Intent → Live Match → Confirm', next: 'w3_ops', d: { growth: +20, trust: +10, vel: -10, arr: +18 }, out: 'Conversion surged to 350+ bookings/month — textbook funnel surgery.' },
        { t: 'Drop a 10% Coupon Popup', s: 'Quick growth hack', next: 'w3_ops', d: { growth: +10, trust: -6, vel: +10, arr: -12 }, out: 'Short-term lift, but margins bled and the broken form stayed.' },
        { t: 'A/B Test Copy Changes', s: 'Low-effort tweak', next: 'w3_ops', d: { growth: +4, trust: +4, vel: +8, arr: +4 }, out: 'Marginal +4% lift while keeping engineering free.' },
      ],
    },
    w2_funnel: {
      tag: 'WEEK 2 · FUNNEL STANDOFF',
      title: 'Mid-Funnel Drop-Off at Step 4',
      p1: ['Riya · Design Lead', '"Users stall between Property List and Room Type. Let’s cut 7 steps to 3."', 'RD'],
      p2: ['Arjun · Eng Lead', '"That requires wiring 4 backend APIs into one state machine."', 'AK'],
      choices: [
        { t: 'Wire All 4 APIs into 3 Steps', s: 'Clean end-to-end UX', next: 'w3_ops', d: { growth: +18, trust: +12, vel: -12, arr: +16 }, out: 'Hard engineering week, but 7→3 steps unlocked massive conversion.' },
        { t: 'Add Progress Bar Only', s: 'Quick visual polish', next: 'w3_ops', d: { growth: +6, trust: +4, vel: +8, arr: +4 }, out: 'Slightly clearer UI, though step fatigue remained.' },
        { t: 'Defer to Next Quarter', s: 'Protect sprint velocity', next: 'w3_ops', d: { growth: -8, trust: -4, vel: +16, arr: -6 }, out: 'Velocity stayed high, but conversion stagnated.' },
      ],
    },
    w3_ops: {
      tag: 'WEEK 3 · ENTERPRISE ESCALATION',
      title: 'Support Tickets Spiked 25%',
      p1: ['Vikram · Enterprise CS', '"10+ capital-markets clients are pinging us daily on MTM P&L alerts!"', 'VC'],
      p2: ['Arjun · Eng Lead', '"If we keep firefighting tickets, Q4 infra milestones are dead."', 'AK'],
      choices: [
        { t: 'Self-Serve + Structured RCA', s: 'Fix root causes permanently', next: 'w4_board', d: { growth: +6, trust: +18, vel: +18, arr: +12 }, out: 'Tickets dropped 20% and Arjun’s team got their sprint back.' },
        { t: 'Pull Eng onto Live Triage', s: 'Respond faster manually', next: 'w4_board', d: { growth: 0, trust: +6, vel: -22, arr: +4 }, out: 'Clients felt heard, but roadmap velocity tanked.' },
        { t: 'Redesign Risk Alerts UX', s: 'Surface threshold breaches first', next: 'w4_board', d: { growth: +5, trust: +15, vel: -4, arr: +12 }, out: 'Ops response time dropped 40% across all enterprise desks.' },
      ],
    },
    w4_board: {
      tag: 'WEEK 4 · FINAL BOARD CALL',
      title: 'High-Leverage Options Request',
      p1: ['Maya · VP Growth', '"Power traders want naked high-leverage calls in DerivAI — engagement will 3x!"', 'MG'],
      p2: ['Meera · Compliance', '"One gap-down and retail accounts blow up. We can’t ship undefined risk."', 'MC'],
      choices: [
        { t: 'Default to Risk-Defined Spreads', s: 'Cap max loss to account size', next: null, d: { growth: +8, trust: +20, vel: +6, arr: +16 }, out: 'Compliance cheered and retail traders stayed in the game.' },
        { t: 'Unlock Naked Calls via Toggle', s: 'Max engagement · High risk', next: null, d: { growth: +20, trust: -24, vel: +8, arr: +10 }, out: 'Volume spiked, but two blown-up accounts triggered a compliance audit.' },
        { t: 'Interactive Payoff Visualizer', s: 'Show breakeven & max loss live', next: null, d: { growth: +12, trust: +16, vel: -4, arr: +14 }, out: 'Visual payoff curves aligned both Growth and Compliance.' },
      ],
    },
  };

  let state = { node: 'w1', week: 1, growth: 55, trust: 55, vel: 55, arr: 55 };
  let soundOn = true;
  let groqKey = sessionStorage.getItem('sj-wr-groq') || '';
  const BACKEND_URL = 'https://resume-jjq6.onrender.com';
  let audioCtx = null;

  function tick(freq = 560, dur = 0.03) {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.frequency.setValueAtTime(freq, audioCtx.currentTime);
      g.gain.setValueAtTime(0.035, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + dur);
    } catch {}
  }

  function confetti() {
    const c = document.createElement('canvas');
    c.className = 'confetti-canvas';
    c.width = window.innerWidth; c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    const cols = ['#60a5fa', '#22c55e', '#f59e0b', '#ec4899', '#a78bfa'];
    const pts = Array.from({ length: 85 }, () => ({
      x: Math.random() * c.width, y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 5, vy: 3 + Math.random() * 4.5,
      s: 5 + Math.random() * 5, col: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * Math.PI,
    }));
    let f = 0;
    (function draw() {
      ctx.clearRect(0, 0, c.width, c.height);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.r += 0.09;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
        ctx.restore();
      });
      if (++f < 120) requestAnimationFrame(draw); else c.remove();
    })();
  }

  function toast(msg) {
    const s = document.getElementById('toast-stack');
    if (!s) return;
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg;
    s.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  // Render intro cast
  document.querySelectorAll('[data-char]').forEach((el) => {
    el.innerHTML = PORTRAITS[el.dataset.char] || '';
  });

  // Theme & Sound & Groq
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    if (themeBtn) themeBtn.textContent = t === 'dark' ? '☀' : '☾';
  }
  setTheme(localStorage.getItem('sj-theme-v5') || 'dark');
  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next); localStorage.setItem('sj-theme-v5', next); tick(620);
  });

  const soundBtn = document.getElementById('wr-sound-btn');
  soundBtn?.addEventListener('click', () => {
    soundOn = !soundOn;
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    soundBtn.style.opacity = soundOn ? '1' : '0.45';
    if (soundOn) tick(700);
  });

  const groqBtn = document.getElementById('wr-groq-btn');
  const groqBar = document.getElementById('wr-groq-bar');
  groqBtn?.addEventListener('click', () => { if (groqBar) groqBar.hidden = !groqBar.hidden; });
  document.getElementById('wr-groq-save')?.addEventListener('click', () => {
    groqKey = document.getElementById('wr-groq-key')?.value.trim() || '';
    if (groqKey) sessionStorage.setItem('sj-wr-groq', groqKey);
    else sessionStorage.removeItem('sj-wr-groq');
    if (groqBar) groqBar.hidden = true;
    groqBtn?.classList.toggle('active', Boolean(groqKey));
    toast(groqKey ? '⚡ Groq AI Mode enabled' : 'Standard branching story active');
  });

  const introEl = document.getElementById('wr-intro');
  const boardEl = document.getElementById('wr-board');
  const endEl = document.getElementById('wr-end');
  const choicesEl = document.getElementById('wr-choices');
  const outcomeEl = document.getElementById('wr-outcome');

  function clamp(n) { return Math.max(0, Math.min(100, n)); }

  function renderMeters() {
    ['growth', 'trust', 'vel', 'arr'].forEach((k) => {
      const v = state[k];
      document.getElementById(`wr-v-${k}`).textContent = v;
      const bar = document.getElementById(`wr-b-${k}`);
      bar.style.width = `${v}%`;
      bar.style.backgroundColor = v <= 20 ? '#ef4444' : v >= 75 ? '#22c55e' : 'var(--accent)';
    });
    const val = (0.4 + (state.growth + state.arr) / 80).toFixed(1);
    document.getElementById('wr-val-ticker').textContent = `Valuation: $${val}M`;
  }

  function renderNode() {
    const n = NODES[state.node];
    if (!n) return;
    document.getElementById('wr-week-label').textContent = `WEEK ${state.week} OF 4`;
    document.getElementById('wr-scene-tag').textContent = n.tag;
    document.getElementById('wr-scene-title').textContent = n.title;
    document.getElementById('wr-n1').textContent = n.p1[0];
    document.getElementById('wr-q1').textContent = n.p1[1];
    document.getElementById('wr-char-1').innerHTML = PORTRAITS[n.p1[2]] || '';
    document.getElementById('wr-n2').textContent = n.p2[0];
    document.getElementById('wr-q2').textContent = n.p2[1];
    document.getElementById('wr-char-2').innerHTML = PORTRAITS[n.p2[2]] || '';
    n.choices.forEach((c, i) => {
      document.getElementById(`wr-c${i}-t`).textContent = c.t;
      document.getElementById(`wr-c${i}-s`).textContent = c.s;
    });
    choicesEl.hidden = false;
    outcomeEl.hidden = true;
    renderMeters();
  }

  // Reigns-style hover preview dots
  document.querySelectorAll('.wr-choice').forEach((btn) => {
    btn.addEventListener('pointerenter', () => {
      const c = NODES[state.node]?.choices[Number(btn.dataset.pick)];
      if (!c) return;
      ['growth', 'trust', 'vel', 'arr'].forEach((k) => {
        const dot = document.getElementById(`wr-p-${k}`);
        if (dot) dot.classList.toggle('show', Math.abs(c.d[k] || 0) >= 8);
      });
    });
    btn.addEventListener('pointerleave', () => {
      document.querySelectorAll('.wr-preview-dot').forEach((d) => d.classList.remove('show'));
    });
  });

  let pendingNext = null;

  async function pickChoice(idx) {
    const n = NODES[state.node];
    const c = n?.choices[idx];
    if (!c) return;
    document.querySelectorAll('.wr-preview-dot').forEach((d) => d.classList.remove('show'));

    let delta = c.d;
    let outText = c.out;

    if (BACKEND_URL) {
      try {
        const res = await fetch(`${BACKEND_URL}/api/sim-score`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: n.title,
            p1: `${n.p1[0]} says ${n.p1[1]}`,
            p2: `${n.p2[0]} says ${n.p2[1]}`,
            decision: c.t,
          }),
        });
        if (res.ok) {
          const p = await res.json();
          delta = { growth: Number(p.growth) || 0, trust: Number(p.trust) || 0, vel: Number(p.vel) || 0, arr: Number(p.arr) || 0 };
          outText = `⚡ ${p.log || c.out}`;
        }
      } catch {}
    }

    if (!outText.startsWith('⚡') && groqKey) {
      try {
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${groqKey}` },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            temperature: 0.4,
            max_tokens: 150,
            messages: [
              { role: 'system', content: 'Return ONLY JSON: {"growth":int,"trust":int,"vel":int,"arr":int,"out":"1 punchy sentence"}. Deltas -25 to +25.' },
              { role: 'user', content: `Scenario: ${n.title}. Choice: ${c.t}.` },
            ],
          }),
        });
        if (res.ok) {
          const data = await res.json();
          const m = (data?.choices?.[0]?.message?.content || '').match(/\{[\s\S]*\}/);
          if (m) {
            const p = JSON.parse(m[0]);
            delta = { growth: Number(p.growth) || 0, trust: Number(p.trust) || 0, vel: Number(p.vel) || 0, arr: Number(p.arr) || 0 };
            outText = `⚡ ${p.out || c.out}`;
          }
        }
      } catch {}
    }

    ['growth', 'trust', 'vel', 'arr'].forEach((k) => { state[k] = clamp(state[k] + (delta[k] || 0)); });
    renderMeters();
    tick(640, 0.04);

    const deltasEl = document.getElementById('wr-outcome-deltas');
    deltasEl.innerHTML = '';
    [['growth', 'Growth'], ['trust', 'Trust'], ['vel', 'Velocity'], ['arr', 'ARR']].forEach(([k, lbl]) => {
      const val = delta[k] || 0;
      if (!val) return;
      const sp = document.createElement('span');
      sp.className = `delta-chip ${val > 0 ? 'pos' : 'neg'}`;
      sp.textContent = `${val > 0 ? '+' : ''}${val} ${lbl}`;
      deltasEl.appendChild(sp);
    });
    document.getElementById('wr-outcome-text').textContent = outText;
    choicesEl.hidden = true;
    outcomeEl.hidden = false;
    pendingNext = c.next;

    const failed = ['growth', 'trust', 'vel', 'arr'].find((k) => state[k] <= 0);
    const nextBtn = document.getElementById('wr-next-btn');
    if (failed) {
      nextBtn.textContent = 'See Board Verdict →';
      pendingNext = `__FAIL__${failed}`;
      boardEl.classList.add('is-shaking');
      setTimeout(() => boardEl.classList.remove('is-shaking'), 400);
    } else if (!c.next) {
      nextBtn.textContent = 'View Quarter Ending →';
      pendingNext = '__WIN__';
    } else {
      nextBtn.textContent = `Continue to Week ${state.week + 1} →`;
    }
  }

  document.querySelectorAll('.wr-choice').forEach((b) => b.addEventListener('click', () => pickChoice(Number(b.dataset.pick))));

  document.getElementById('wr-next-btn')?.addEventListener('click', () => {
    tick(580);
    if (pendingNext && pendingNext.startsWith('__FAIL__')) {
      const k = pendingNext.replace('__FAIL__', '');
      boardEl.hidden = true; endEl.hidden = false;
      document.getElementById('wr-end-badge').textContent = 'QUARTER COLLAPSED';
      document.getElementById('wr-end-title').textContent = `${k.toUpperCase()} hit 0%`;
      document.getElementById('wr-end-sub').textContent = 'The board pulled the plug. Every PM trade-off has a hidden cost!';
      tick(240, 0.08);
      return;
    }
    if (pendingNext === '__WIN__') {
      const avg = Math.round((state.growth + state.trust + state.vel + state.arr) / 4);
      const title = avg >= 75 ? 'The Unicorn PM' : avg >= 62 ? 'Battle-Tested Builder' : 'Survived the Quarter';
      boardEl.hidden = true; endEl.hidden = false;
      document.getElementById('wr-end-badge').textContent = `ENDING UNLOCKED · ${avg}% HEALTH`;
      document.getElementById('wr-end-title').textContent = title;
      document.getElementById('wr-end-sub').textContent = 'You navigated 4 weeks of branching stakeholder crises without burning out the team.';
      document.getElementById('wr-end-stats').innerHTML = `<span>📈 ${state.growth}%</span><span>🛡️ ${state.trust}%</span><span>⚡ ${state.vel}%</span><span>💰 ${state.arr}%</span>`;
      confetti();
      tick(780, 0.08);
      return;
    }
    state.node = pendingNext;
    state.week += 1;
    renderNode();
  });

  function startRun() {
    state = { node: 'w1', week: 1, growth: 55, trust: 55, vel: 55, arr: 55 };
    introEl.hidden = true; endEl.hidden = true; boardEl.hidden = false;
    tick(660);
    renderNode();
  }

  document.getElementById('wr-start-btn')?.addEventListener('click', startRun);
  document.getElementById('wr-restart-btn')?.addEventListener('click', startRun);
  document.getElementById('wr-replay-btn')?.addEventListener('click', startRun);
  document.getElementById('wr-share-btn')?.addEventListener('click', async () => {
    const avg = Math.round((state.growth + state.trust + state.vel + state.arr) / 4);
    const txt = `Product War Room: ${avg}% Health (📈${state.growth}% · 🛡️${state.trust}% · ⚡${state.vel}% · 💰${state.arr}%)\nPlay at https://sahiljain23.netlify.app/game.html`;
    try { await navigator.clipboard.writeText(txt); } catch {}
    toast('Copied War Room Ending!');
  });

  document.addEventListener('keydown', (e) => {
    if (boardEl.hidden || document.activeElement?.tagName === 'INPUT') return;
    if (!choicesEl.hidden && (e.key === '1' || e.key === '2' || e.key === '3')) {
      pickChoice(Number(e.key) - 1);
    } else if (!outcomeEl.hidden && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      document.getElementById('wr-next-btn')?.click();
    }
  });
})();
