// Product War Room — POV Conference Table Meeting Game (4 Instances + Render Groq)
(() => {
  const BACKEND_URL = 'https://resume-jjq6.onrender.com';

  const PORTRAITS = {
    MG: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#3b82f6" fill-opacity="0.16" stroke="#60a5fa" stroke-width="2.5"/><path d="M24 44 C26 20, 70 20, 72 44" stroke="#60a5fa" stroke-width="3.5" stroke-linecap="round"/><circle cx="38" cy="45" r="3" fill="currentColor"/><circle cx="58" cy="45" r="3" fill="currentColor"/><path d="M38 58 Q48 66 58 58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M72 22 L82 14 M78 28 L86 24" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    AK: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#22c55e" fill-opacity="0.16" stroke="#22c55e" stroke-width="2.5"/><rect x="30" y="38" width="14" height="11" rx="3" stroke="#22c55e" stroke-width="2.5"/><rect x="52" y="38" width="14" height="11" rx="3" stroke="#22c55e" stroke-width="2.5"/><path d="M44 43 H52" stroke="#22c55e" stroke-width="2.5"/><path d="M39 60 H57" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    RD: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#ec4899" fill-opacity="0.16" stroke="#ec4899" stroke-width="2.5"/><path d="M24 44 C26 20, 70 20, 72 44 C77 54, 72 64, 68 64" stroke="#ec4899" stroke-width="3.2" stroke-linecap="round"/><circle cx="38" cy="45" r="3" fill="currentColor"/><circle cx="58" cy="45" r="3" fill="currentColor"/><path d="M40 58 Q48 64 56 58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
    MC: `<svg viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="42" fill="#ef4444" fill-opacity="0.16" stroke="#ef4444" stroke-width="2.5"/><path d="M26 36 Q48 20 70 36" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="46" r="3" fill="currentColor"/><circle cx="58" cy="46" r="3" fill="currentColor"/><path d="M38 60 H58" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
  };

  const MEETINGS = [
    {
      tag: 'MEETING 1 · LAUNCH EVE',
      title: 'The Hallucinating Card Bot',
      speakers: ['MG', 'AK'],
      p1: ['Maya · VP Growth', '"Product Hunt is in 6 hours! Ship it now with a beta tag — nobody reads the fine print."'],
      p2: ['Arjun · Eng Lead', '"12% of LLM answers invent lounge access. Give me 3 days for a deterministic rules gate."'],
      choices: [
        { t: '"Stop panicking and ship it — I’ll deal with X backlash."', s: 'Toxic push · Max speed, big trust gamble', d: { growth: +20, trust: -26, vel: +14, arr: +8 }, moods: { MG: '😈 Hyped', AK: '😡 Furious', RD: '😬 Tense', MC: '🚨 Alarmed' }, out: 'Maya cheered as PH exploded (+20 Growth), while Arjun muted Slack after users screenshotted wrong fees (-26 Trust).' },
        { t: '"Zero hallucinations or we don’t ship. Build the rules gate."', s: 'Cold data call · Delay 3 days, protect trust', d: { growth: +6, trust: +22, vel: -10, arr: +16 }, moods: { MG: '😤 Annoyed', AK: '🤝 Respect', RD: '😌 Relieved', MC: '✅ Approved' }, out: 'Maya slammed her laptop shut, but CardIQ launched spotless — and fintech partners noticed.' },
        { t: '"Add inline bank citations + fallback so both teams win."', s: 'Diplomatic · Transparent UI', d: { growth: +12, trust: +14, vel: -4, arr: +12 }, moods: { MG: '🙂 Fine', AK: '👍 Fair', RD: '🎨 On it', MC: '👀 Watching' }, out: 'The room cooled down. Source links calmed users while keeping launch day intact.' },
      ],
    },
    {
      tag: 'MEETING 2 · FUNNEL REVIEW',
      title: '58% Drop-Off at Step 4 of 7',
      speakers: ['RD', 'MG'],
      p1: ['Riya · Design', '"Our 7-page booking flow is embarrassing. Let’s collapse it into 3 guided steps."'],
      p2: ['Maya · VP Growth', '"A rewrite takes sprints! Just slap a 10% exit-intent coupon popup on it today."'],
      choices: [
        { t: '"Coupons are lazy growth. Cut 7 steps to 3 this sprint."', s: 'Savage pushback on Growth · Fix the real funnel', d: { growth: +22, trust: +10, vel: -10, arr: +20 }, moods: { MG: '😠 Salty', AK: '⚡ Coding', RD: '😍 Loved it', MC: '👍 Solid' }, out: 'Maya hated being called out, but 3-step guided booking scaled to 350+ bookings/month!' },
        { t: '"Run the 10% coupon A/B test first, prove it with SQL."', s: 'Data-driven · Fast experiment', d: { growth: +10, trust: -4, vel: +12, arr: -10 }, moods: { MG: '😎 Winning', AK: '🤷 Easy', RD: '😒 Sighs', MC: '📉 Margin?' }, out: 'Quick lift, but discount hunters bled margin (-10 ARR) while the broken form stayed.' },
        { t: '"Pair Riya’s 3-step flow with Arjun’s 4-API state map."', s: 'Align Design & Eng · Clean execution', d: { growth: +16, trust: +12, vel: -6, arr: +16 }, moods: { MG: '🙂 Okay', AK: '🤝 Aligned', RD: '✨ Hyped', MC: '✅ Clean' }, out: 'Design and Engineering shipped together in 5 days with zero dead-end states.' },
      ],
    },
    {
      tag: 'MEETING 3 · ESCALATION ROOM',
      title: 'Support Tickets Spiked 25%',
      speakers: ['AK', 'MC'],
      p1: ['Arjun · Eng Lead', '"Enterprise desks are pinging us all day on MTM P&L alerts. My sprint is dead!"'],
      p2: ['Meera · Risk', '"If a margin alert fires late, we lose institutional clients. Fix the root cause!"'],
      choices: [
        { t: '"Fix your own bugs — Eng owns uptime, not CS!"', s: 'Toxic blame-game · Sparks a war at the table', d: { growth: -6, trust: -14, vel: +14, arr: -8 }, moods: { MG: '🍿 Drama', AK: '🤬 Livid', RD: '😨 Awkward', MC: '😡 Angry' }, out: 'The room went ice cold. Arjun protected his sprint, but enterprise renewals wobbled.' },
        { t: '"Freeze features 48h: ship self-serve + structured RCA."', s: 'Cold priority call · Cut tickets 20%', d: { growth: +6, trust: +20, vel: +18, arr: +14 }, moods: { MG: '😒 Fine', AK: '🙌 Saved', RD: '👍 Smart', MC: '🛡️ Safe' }, out: 'Tickets dropped 20% and ops response time fell 40%. Engineering got its bandwidth back.' },
        { t: '"Redesign the Risk Alert hierarchy with Riya first."', s: 'UX-led fix · Clearer threshold alerts', d: { growth: +8, trust: +16, vel: -4, arr: +12 }, moods: { MG: '🙂 Good', AK: '👍 Works', RD: '🎨 On it', MC: '✅ Happy' }, out: 'Ops teams spotted margin breaches 40% faster across 10+ enterprise desks.' },
      ],
    },
    {
      tag: 'MEETING 4 · FINAL BOARDROOM',
      title: 'High-Leverage Options Request',
      speakers: ['MG', 'MC'],
      p1: ['Maya · VP Growth', '"Traders want naked high-leverage calls in DerivAI — engagement will 3x overnight!"'],
      p2: ['Meera · Risk', '"One market gap and retail accounts blow up. I will veto undefined risk."'],
      choices: [
        { t: '"Overrule Risk — give traders what they want, ship it."', s: 'Toxic power move · Huge volume, compliance war', d: { growth: +24, trust: -28, vel: +10, arr: +12 }, moods: { MG: '🤑 Thrilled', AK: '😬 Yikes', RD: '😰 Nervous', MC: '🚫 Veto!' }, out: 'Volume spiked, but two blown-up accounts triggered an urgent compliance audit.' },
        { t: '"Cap max loss: default to risk-defined spreads only."', s: 'Disciplined FinTech call · Protect capital', d: { growth: +10, trust: +22, vel: +6, arr: +18 }, moods: { MG: '🙄 Safe', AK: '👍 Clean', RD: '😌 Calm', MC: '🏆 Respect' }, out: 'Meera backed you in front of the board, and retail traders stayed solvent.' },
        { t: '"Ship an interactive payoff visualizer showing max loss."', s: 'Product craft · Educate before order', d: { growth: +14, trust: +16, vel: -4, arr: +16 }, moods: { MG: '😎 Cool', AK: '⚡ Built', RD: '🔥 Proud', MC: '✅ Approved' }, out: 'Both Growth and Risk signed off — traders loved seeing breakeven & max loss live.' },
      ],
    },
    {
      tag: 'MEETING 5 · PRICING WAR',
      title: 'Sales Promised an Unbuilt Feature',
      speakers: ['MG', 'AK'],
      p1: ['Maya · VP Growth', '"I closed a ₹40L enterprise deal — I just told them custom SSO ships by Friday!"'],
      p2: ['Arjun · Eng Lead', '"SSO isn’t even scoped! If we drop everything, our core release slips a month."'],
      choices: [
        { t: '"You broke process, Maya — tell the client it’s next month."', s: 'Toxic accountability · Protect engineering', d: { growth: -8, trust: +12, vel: +18, arr: -10 }, moods: { MG: '🤬 Furious', AK: '🙌 Respect', RD: '😬 Awkward', MC: '👍 Clean' }, out: 'Arjun cheered as sprint velocity jumped, though Maya’s enterprise deal stalled.' },
        { t: '"Ship a 48h OAuth workaround so we keep the ₹40L deal."', s: 'Pragmatic MVP · Minimal eng debt', d: { growth: +14, trust: +8, vel: -8, arr: +22 }, moods: { MG: '🤑 Saved!', AK: '😮‍💨 Manageable', RD: '👍 Fair', MC: '✅ Compliant' }, out: 'You bridged the gap with a clean OAuth scope and banked the ₹40L ARR!' },
        { t: '"Lock a written scope-freeze rule with Leadership first."', s: 'Process fix · Prevent repeat chaos', d: { growth: +4, trust: +14, vel: +10, arr: +6 }, moods: { MG: '😒 Fine', AK: '🛡️ Protected', RD: '😌 Calm', MC: '📋 Logged' }, out: 'No more surprise promises, though the client asked for a 2-week discount.' },
      ],
    },
    {
      tag: 'MEETING 6 · 9:15 AM OUTAGE',
      title: 'Market Open Latency Spiked to 4.2s',
      speakers: ['AK', 'MC'],
      p1: ['Arjun · Eng Lead', '"NSE market-open traffic is 4x normal. Redis cache is choking at 4.2s!"'],
      p2: ['Meera · Risk', '"If MTM P&L lags 4 seconds, brokers will file SLA penalties today."'],
      choices: [
        { t: '"Cut non-essential widgets live — keep P&L under 200ms!"', s: 'Ruthless triage · Protect core trading', d: { growth: +4, trust: +20, vel: +12, arr: +14 }, moods: { MG: '😬 Tight', AK: '⚡ Executing', RD: '👍 Smart', MC: '🏆 Saved' }, out: 'Core P&L snapped back to 140ms within 12 minutes — zero SLA penalties.' },
        { t: '"Spin up 10x cloud instances and eat the AWS bill."', s: 'Throw money at it · Fast patch', d: { growth: +8, trust: +10, vel: +6, arr: -14 }, moods: { MG: '😎 Up', AK: '💸 Pricey', RD: '🤷 Works', MC: '✅ Safe' }, out: 'Latency dropped, but CFO flagged the cloud spike (-14 ARR).' },
        { t: '"Show a sleek skeleton loader so users don’t notice."', s: 'Cosmetic UX patch · Risky', d: { growth: -6, trust: -18, vel: +10, arr: -6 }, moods: { MG: '😠 Losing', AK: '🤦 Really?', RD: '😰 Bad call', MC: '🚨 Breach!' }, out: 'Traders aren’t fooled by spinners when quotes freeze — trust tanked.' },
      ],
    },
    {
      tag: 'MEETING 7 · COMPETITOR CLONE',
      title: 'Rival Copied Your Flagship UI Overnight',
      speakers: ['RD', 'MG'],
      p1: ['Riya · Design', '"They literally pixel-cloned our AUM dashboard and launched it on LinkedIn!"'],
      p2: ['Maya · VP Growth', '"Let’s call them out publicly and slash prices 30% to bleed them!"'],
      choices: [
        { t: '"Ignore the noise — ship our AI workflow moat 2x faster."', s: 'Product obsession · Out-execute them', d: { growth: +14, trust: +16, vel: +14, arr: +14 }, moods: { MG: '🔥 Focused', AK: '⚡ Shipping', RD: '🎨 Proud', MC: '👍 Wise' }, out: 'Your next release made their clone look 6 months behind.' },
        { t: '"Post a savage teardown thread exposing their clone."', s: 'Toxic PR war · Viral attention', d: { growth: +20, trust: -10, vel: 0, arr: +4 }, moods: { MG: '😈 Viral!', AK: '🍿 Watching', RD: '😬 Drama', MC: '⚠️ Risky' }, out: 'LinkedIn loved the drama (+20 Growth), though enterprise buyers found it petty.' },
        { t: '"Slash pricing 30% for 60 days to lock in renewals."', s: 'Price war · Hurts unit economics', d: { growth: +12, trust: +4, vel: +4, arr: -16 }, moods: { MG: '📈 Signups', AK: '🤷 Fine', RD: '😒 Meh', MC: '📉 Margin!' }, out: 'Renewals held, but ARR per seat took a painful hit.' },
      ],
    },
    {
      tag: 'MEETING 8 · AI BUDGET CRUNCH',
      title: 'LLM API Bill Doubled This Month',
      speakers: ['MC', 'AK'],
      p1: ['Meera · Risk', '"Our LLM token spend is eating 40% of gross margin. Cut it now!"'],
      p2: ['Arjun · Eng Lead', '"We can cache top queries + route simple intents to deterministic rules."'],
      choices: [
        { t: '"Hybrid Rules + Semantic Cache: cut LLM calls by 70%."', s: 'Smart AI architecture · Best of both', d: { growth: +8, trust: +16, vel: +6, arr: +22 }, moods: { MG: '😎 Fast!', AK: '🧠 Genius', RD: '👍 Smooth', MC: '💰 Saved!' }, out: 'Latency got 3x faster AND gross margin jumped back (+22 ARR)!' },
        { t: '"Put a strict 5-message daily paywall on all users."', s: 'Blunt monetization · Hurts activation', d: { growth: -16, trust: -8, vel: +10, arr: +12 }, moods: { MG: '😡 Churn!', AK: '😐 Easy', RD: '😞 Sad', MC: '💵 Fine' }, out: 'Token spend dropped, but new user activation fell off a cliff (-16 Growth).' },
        { t: '"Downgrade everything to the tiniest model blindly."', s: 'Cheap & fast · Quality drops', d: { growth: -4, trust: -16, vel: +12, arr: +10 }, moods: { MG: '😒 Bad UX', AK: '😬 Buggy', RD: '😞 Yikes', MC: '⚠️ Quality!' }, out: 'Answers got noticeably dumber and support tickets crept back up.' },
      ],
    },
  ];

  let activeRun = [];
  let idx = 0;
  let state = { growth: 55, trust: 55, vel: 55, arr: 55 };
  let runLog = [];
  let soundOn = true;
  let busy = false;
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

  // Render all character portraits
  document.querySelectorAll('[data-char]').forEach((el) => {
    el.innerHTML = PORTRAITS[el.dataset.char] || '';
  });

  // Theme & Sound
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

  const introEl = document.getElementById('wr-intro');
  const boardEl = document.getElementById('wr-board');
  const endEl = document.getElementById('wr-end');
  const choicesEl = document.getElementById('wr-choices');
  const customForm = document.getElementById('wr-custom-form');
  const outcomeEl = document.getElementById('wr-outcome');

  function clamp(n) { return Math.max(0, Math.min(100, n)); }
  function calcValuation() { return (0.4 + (state.growth * 0.022 + state.arr * 0.028 + state.trust * 0.012)).toFixed(2); }
  function calcScore() { return Math.round((state.growth + state.trust + state.vel + state.arr) * 2.5); }

  function renderMeters() {
    ['growth', 'trust', 'vel', 'arr'].forEach((k) => {
      const v = state[k];
      document.getElementById(`wr-v-${k}`).textContent = v;
      const bar = document.getElementById(`wr-b-${k}`);
      bar.style.width = `${v}%`;
      bar.style.backgroundColor = v <= 20 ? '#ef4444' : v >= 75 ? '#22c55e' : 'var(--accent)';
    });
    document.getElementById('wr-val-ticker').textContent = `Valuation: $${calcValuation()}M · Score: ${calcScore()}`;
  }

  function renderMeeting() {
    const m = activeRun[idx];
    if (!m) return;
    document.getElementById('wr-week-label').textContent = `MEETING ${idx + 1} OF 4`;
    document.getElementById('wr-scene-tag').textContent = m.tag;
    document.getElementById('wr-scene-title').textContent = m.title;
    document.getElementById('wr-n1').textContent = m.p1[0];
    document.getElementById('wr-q1').textContent = m.p1[1];
    document.getElementById('wr-n2').textContent = m.p2[0];
    document.getElementById('wr-q2').textContent = m.p2[1];
    document.querySelectorAll('.seat').forEach((s) => {
      s.classList.toggle('is-speaking', m.speakers.includes(s.dataset.seat));
    });
    // Re-trigger speech bubble pop animation each meeting
    document.querySelectorAll('.t-bubble').forEach((b) => {
      b.style.animation = 'none';
      void b.offsetHeight;
      b.style.animation = '';
    });
    m.choices.forEach((c, i) => {
      document.getElementById(`wr-c${i}-t`).textContent = c.t;
      document.getElementById(`wr-c${i}-s`).textContent = c.s;
    });
    choicesEl.hidden = false;
    customForm.hidden = false;
    outcomeEl.hidden = true;
    renderMeters();
  }

  async function scoreWithBackend(m, decisionText) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/sim-score`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: m.title,
          p1: `${m.p1[0]} says ${m.p1[1]}`,
          p2: `${m.p2[0]} says ${m.p2[1]}`,
          decision: decisionText,
        }),
      });
      if (!res.ok) return null;
      const p = await res.json();
      return {
        d: { growth: Number(p.growth) || 0, trust: Number(p.trust) || 0, vel: Number(p.vel) || 0, arr: Number(p.arr) || 0 },
        out: `⚡ ${p.log || 'The room reacted to your call.'}`,
      };
    } catch {
      return null;
    }
  }

  function applyOutcome(d, outText, moods) {
    ['growth', 'trust', 'vel', 'arr'].forEach((k) => { state[k] = clamp(state[k] + (d[k] || 0)); });
    renderMeters();
    tick(640, 0.04);

    if (moods) {
      Object.entries(moods).forEach(([k, txt]) => {
        const el = document.getElementById(`mood-${k}`);
        if (el) el.textContent = txt;
      });
    }

    document.querySelectorAll('.seat').forEach((s) => {
      s.classList.remove('is-reacting');
      void s.offsetWidth;
      s.classList.add('is-reacting');
    });
    const ticker = document.getElementById('wr-val-ticker');
    if (ticker) {
      ticker.classList.add('is-bumping');
      setTimeout(() => ticker.classList.remove('is-bumping'), 350);
    }

    const deltasEl = document.getElementById('wr-outcome-deltas');
    deltasEl.innerHTML = '';
    [['growth', 'Growth'], ['trust', 'Trust'], ['vel', 'Velocity'], ['arr', 'ARR']].forEach(([k, lbl]) => {
      const val = d[k] || 0;
      if (!val) return;
      const sp = document.createElement('span');
      sp.className = `delta-chip ${val > 0 ? 'pos' : 'neg'}`;
      sp.textContent = `${val > 0 ? '+' : ''}${val} ${lbl}`;
      deltasEl.appendChild(sp);
    });

    document.getElementById('wr-outcome-text').textContent = outText;
    choicesEl.hidden = true;
    customForm.hidden = true;
    outcomeEl.hidden = false;

    const failed = ['growth', 'trust', 'vel', 'arr'].find((k) => state[k] <= 0);
    const nextBtn = document.getElementById('wr-next-btn');
    if (failed) {
      nextBtn.textContent = 'See Board Verdict →';
      boardEl.classList.add('is-shaking');
      setTimeout(() => boardEl.classList.remove('is-shaking'), 400);
    } else if (idx >= activeRun.length - 1) {
      nextBtn.textContent = 'See Final Valuation & Score →';
    } else {
      nextBtn.textContent = `Next Meeting (${idx + 2}/4) →`;
    }
  }

  document.querySelectorAll('.wr-choice').forEach((b) => {
    b.addEventListener('click', () => {
      if (busy) return;
      const m = activeRun[idx];
      const c = m?.choices[Number(b.dataset.pick)];
      if (c) {
        runLog.push(`M${idx + 1} (${m.title}): ${c.t}`);
        applyOutcome(c.d, c.out, c.moods);
      }
    });
  });

  customForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const input = document.getElementById('wr-custom-input');
    const txt = input?.value.trim();
    if (!txt) return;
    input.value = '';
    busy = true;
    toast('⚡ Room reacting to your comeback...');
    const m = activeRun[idx];
    runLog.push(`M${idx + 1} (${m.title}): "${txt}"`);
    const ai = await scoreWithBackend(m, txt);
    if (ai) {
      applyOutcome(ai.d, ai.out, { MG: '👀 Reacting', AK: '⚡ Reacting', RD: '💬 Listening', MC: '⚖️ Judging' });
    } else {
      const isToxic = /stupid|shut|fire|idiot|blame|toxic|mine|overrule/i.test(txt);
      const d = isToxic ? { growth: +12, trust: -16, vel: +8, arr: +4 } : { growth: +10, trust: +12, vel: +6, arr: +10 };
      applyOutcome(d, `You told the room: "${txt}"`, { MG: isToxic ? '😱 Shocked' : '🙂 Aligned', AK: isToxic ? '😡 Mad' : '👍 Fair', RD: '👀 Watching', MC: '⚖️ Noted' });
    }
    busy = false;
  });

  async function judgeRunWithLLM(val, score, failed) {
    const judgeEl = document.getElementById('wr-judge-text');
    if (!judgeEl) return;
    judgeEl.textContent = '⚖️ Board Judge (Groq Llama 3.1) is reviewing your 4 meetings...';
    const summary = `Decisions:\n${runLog.join('\n')}\nFinal Valuation: $${val}M | PM Score: ${score}/1000 | Growth: ${state.growth}%, Trust: ${state.trust}%, Velocity: ${state.vel}%, ARR: ${state.arr}%${failed ? ` | Collapsed: ${failed}` : ''}`;
    try {
      const res = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: 'Act as a sharp, witty Silicon Valley Board Judge. Give a 2-sentence verdict judging this PM’s 4 decisions and final valuation/score.',
          context: summary,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reply) {
          judgeEl.textContent = data.reply;
          return;
        }
      }
    } catch {}
    judgeEl.textContent = failed
      ? `Board Judge: Letting ${failed.toUpperCase()} hit 0% ended the quarter early — next run, balance aggression with team trust.`
      : `Board Judge: Closed at $${val}M valuation (${score}/1000) — strong command of trade-offs across all 4 meetings.`;
  }

  document.getElementById('wr-next-btn')?.addEventListener('click', () => {
    tick(580);
    const failed = ['growth', 'trust', 'vel', 'arr'].find((k) => state[k] <= 0);
    if (failed || idx >= activeRun.length - 1) {
      boardEl.hidden = true; endEl.hidden = false;
      const score = calcScore();
      const val = calcValuation();
      document.getElementById('wr-final-val').textContent = `$${val}M`;
      document.getElementById('wr-final-score').textContent = `${score} / 1000`;
      document.getElementById('wr-end-stats').innerHTML = `<span>📈 ${state.growth}%</span><span>🛡️ ${state.trust}%</span><span>⚡ ${state.vel}%</span><span>💰 ${state.arr}%</span>`;
      judgeRunWithLLM(val, score, failed);
      if (failed) {
        document.getElementById('wr-end-badge').textContent = 'FIRED BY THE BOARD';
        document.getElementById('wr-end-title').textContent = `${failed.toUpperCase()} hit 0%`;
        document.getElementById('wr-end-sub').textContent = 'You pushed too hard and lost the room. Try another approach!';
        tick(240, 0.08);
      } else {
        const title = score >= 760 ? 'The Unicorn PM' : score >= 620 ? 'Ruthless Shipper' : 'Survived the Room';
        document.getElementById('wr-end-badge').textContent = 'QUARTER COMPLETE';
        document.getElementById('wr-end-title').textContent = title;
        document.getElementById('wr-end-sub').textContent = `You closed 4 intense meetings at $${val}M valuation and ${score} PM Score.`;
        confetti();
        tick(780, 0.08);
      }
      return;
    }
    idx += 1;
    renderMeeting();
  });

  // Generate a brand-new AI Challenge mid-run via Groq
  document.getElementById('wr-ai-challenge-btn')?.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    toast('⚡ Groq inventing a new boardroom crisis...');
    try {
      const res = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: 'Generate 1 brand-new realistic PM meeting conflict as ONLY valid JSON: {"title":"short title","p1":["Maya · VP Growth","short quote"],"p2":["Arjun · Eng Lead","short quote"],"c0":["toxic quote","short hint"],"c1":["data quote","short hint"],"c2":["align quote","short hint"]}. No markdown.',
          context: 'Context: A B2B FinTech & AI startup with Maya (Growth), Arjun (Eng), Riya (Design), Meera (Risk).',
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const match = (data?.reply || '').match(/\{[\s\S]*\}/);
        if (match) {
          const g = JSON.parse(match[0]);
          activeRun[idx] = {
            tag: `MEETING ${idx + 1} · ⚡ AI GENERATED`,
            title: g.title || 'Unexpected Boardroom Crisis',
            speakers: ['MG', 'AK'],
            p1: Array.isArray(g.p1) ? g.p1 : ['Maya · VP Growth', '"We need to move faster on this!"'],
            p2: Array.isArray(g.p2) ? g.p2 : ['Arjun · Eng Lead', '"We cannot compromise system stability."'],
            choices: [
              { t: g.c0?.[0] || '"Ship it anyway, I take the heat."', s: g.c0?.[1] || 'Toxic push', d: { growth: +16, trust: -18, vel: +10, arr: +8 }, moods: { MG: '😈 Hyped', AK: '😡 Mad', RD: '😬 Tense', MC: '⚠️ Risk' }, out: 'Your aggressive call rattled Engineering but sparked fast momentum.' },
              { t: g.c1?.[0] || '"Show me the data before we touch code."', s: g.c1?.[1] || 'Cold data', d: { growth: +6, trust: +16, vel: +6, arr: +12 }, moods: { MG: '😒 Fine', AK: '🤝 Respect', RD: '👍 Clear', MC: '✅ Safe' }, out: 'Data ended the argument cleanly and protected the roadmap.' },
              { t: g.c2?.[0] || '"Let’s cut scope and ship a clean v1."', s: g.c2?.[1] || 'Align room', d: { growth: +12, trust: +12, vel: +4, arr: +14 }, moods: { MG: '🙂 Good', AK: '👍 Fair', RD: '🎨 On it', MC: '✅ Happy' }, out: 'The whole table aligned around a sharp v1 scope.' },
            ],
          };
          renderMeeting();
          tick(720);
          busy = false;
          return;
        }
      }
    } catch {}
    // Instant fallback: swap to a fresh unseen story from the 8-meeting pool
    const unused = MEETINGS.filter((m) => !activeRun.includes(m));
    if (unused.length) {
      activeRun[idx] = unused[Math.floor(Math.random() * unused.length)];
      renderMeeting();
      toast('Loaded a fresh meeting from the pool!');
    }
    busy = false;
  });

  function startRun() {
    idx = 0;
    state = { growth: 55, trust: 55, vel: 55, arr: 55 };
    runLog = [];
    // Shuffle 8-story pool and pick 4 fresh meetings each run
    activeRun = [...MEETINGS].sort(() => Math.random() - 0.5).slice(0, 4);
    const defaultMoods = { MG: '😤 Ready', AK: '🙄 Skeptical', RD: '🎨 Focused', MC: '⚖️ Watching' };
    Object.entries(defaultMoods).forEach(([k, txt]) => {
      const el = document.getElementById(`mood-${k}`);
      if (el) el.textContent = txt;
    });
    introEl.hidden = true; endEl.hidden = true; boardEl.hidden = false;
    tick(660);
    renderMeeting();
  }

  document.getElementById('wr-start-btn')?.addEventListener('click', startRun);
  document.getElementById('wr-restart-btn')?.addEventListener('click', startRun);
  document.getElementById('wr-replay-btn')?.addEventListener('click', startRun);
  document.getElementById('wr-share-btn')?.addEventListener('click', async () => {
    const txt = `Product War Room: $${calcValuation()}M Valuation · ${calcScore()}/1000 PM Score\nPlay at https://sahiljain23.netlify.app/game.html`;
    try { await navigator.clipboard.writeText(txt); } catch {}
    toast('Copied Valuation & PM Score!');
  });

  document.addEventListener('keydown', (e) => {
    if (boardEl.hidden || document.activeElement?.tagName === 'INPUT') return;
    if (!choicesEl.hidden && (e.key === '1' || e.key === '2' || e.key === '3')) {
      document.querySelector(`.wr-choice[data-pick="${Number(e.key) - 1}"]`)?.click();
    } else if (!outcomeEl.hidden && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      document.getElementById('wr-next-btn')?.click();
    }
  });
})();
