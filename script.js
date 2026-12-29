const CASE_STUDIES = {
  mdtc: {
    tag: '0-TO-1 AI PRODUCT // STRATZI.AI',
    title: 'MDTC Conversational Booking Assistant',
    subtitle: 'End-to-end travel discovery & reservation across 60+ Maharashtra Tourism properties.',
    problem: 'Travelers faced a fragmented 7-step multi-page web booking flow with high drop-off between discovery, availability checks, and final reservation.',
    solution: 'Shipped a guided conversational AI assistant integrating 4 backend systems (property, availability, reservation, booking) with explicit state handling and fallback paths.',
    tradeoff: 'Paired free-form intent with structured quick-select state cards for dates and room inventory, preventing dead-end chats when live availability changes.',
    impact: 'Collapsed completion from 7 steps to 3 and scaled to 350+ monthly bookings across 60+ properties.',
  },
  aum: {
    tag: 'ENTERPRISE FINTECH // NERVE SOLUTIONS',
    title: 'Enterprise AUM & Risk Platform Redesign',
    subtitle: 'Real-time visibility across margin utilization, MTM P&L, and compliance.',
    problem: 'Capital markets ops and risk teams were slowed down by fragmented views across net positions, margin thresholds, and recurring support escalations.',
    solution: 'Owned the AUM & Risk Dashboard redesign, standardized enterprise onboarding runbooks for 10+ clients, and instituted self-serve RCA loops.',
    tradeoff: 'Prioritized high-frequency risk alerts and MTM P&L drill-downs over cosmetic customization, getting enterprise teams to value faster.',
    impact: 'Cut operational response time by 40%, client time-to-go-live by 30%, and recurring support tickets by 20%.',
  },
  cardiq: {
    tag: 'AI + FINTECH // LIVE BUILD',
    title: 'CardIQ — Deterministic-First Financial AI',
    subtitle: 'Decision-grade credit card discovery across 50+ cards and 15+ issuers.',
    problem: 'Comparison sites overwhelm users with affiliate bias, while pure LLM chatbots hallucinate fees, reward caps, and lounge eligibility.',
    solution: 'Built a normalized, source-attributed data model paired with a deterministic-first hybrid pipeline (Rules Engine + Vector RAG + LLM reasoning).',
    tradeoff: 'Chose deterministic rules for hard eligibility and math instead of letting the LLM compute rewards — trading open-ended flexibility for zero-hallucination accuracy.',
    impact: 'Delivers transparent, personalized card rankings with cited reward rules across 50+ Indian credit cards.',
    url: 'https://ai-card-recommender.vercel.app',
  },
  derivai: {
    tag: 'AI + CAPITAL MARKETS // LIVE BUILD',
    title: 'DerivAI — Risk-Defined Options Strategy Builder',
    subtitle: 'Actionable Indian derivatives strategies tailored to account size and risk.',
    problem: 'Retail derivatives traders often enter undefined-risk positions without understanding breakeven points or max drawdown relative to their capital.',
    solution: 'Designed an AI-assisted strategy builder generating vertical spreads and hedges with position sizing, breakeven, max profit/loss, and payoff visualization.',
    tradeoff: 'Constrained outputs to risk-defined multi-leg structures and enforced capital-constraint filters before strategy generation.',
    impact: 'Helps traders evaluate risk-reward and capital fit in seconds before placing orders.',
    url: 'https://builder-stratgey.vercel.app',
  },
  ipo: {
    tag: 'FINTECH ANALYTICS // LIVE BUILD',
    title: 'IPO Intelligence — Real-Time Retail Analytics',
    subtitle: 'Unified NSE/BSE subscription, GMP signals, and sentiment scoring.',
    problem: 'Retail IPO investors bounce across fragmented portals to check QIB/NII/Retail subscription ratios and GMP signals.',
    solution: 'Built a single decision-support view integrating NSE/BSE data, GMP signals, and a structured scoring framework backed by serverless caching.',
    tradeoff: 'Implemented serverless response caching with tuned TTLs rather than raw polling, cutting API costs while keeping metrics fresh.',
    impact: 'Consolidates fragmented pre-listing signals into a fast, scannable scoring dashboard.',
    url: 'https://ipo-trackers.vercel.app',
  },
};

// Synthesized Web Audio Tactile Clicks (Zero external audio files)
let soundEnabled = true;
let audioCtx = null;
function playTick(freq = 540, dur = 0.025) {
  if (!soundEnabled) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {}
}

// Sonner-style Toast
const toastStack = document.getElementById('toast-stack');
function showToast(msg) {
  if (!toastStack) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastStack.appendChild(el);
  setTimeout(() => el.remove(), 2400);
}

// Theme Toggle (Dark default)
const rootEl = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
function applyTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
    themeToggle.setAttribute('data-tip', theme === 'dark' ? 'Light Mode' : 'Dark Mode');
  }
}
applyTheme(localStorage.getItem('sj-theme-v5') || 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('sj-theme-v5', next);
    playTick(620);
    showToast(`Switched to ${next} mode`);
  });
}

// Sound Toggle
const soundToggle = document.getElementById('sound-toggle');
if (soundToggle) {
  soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.setAttribute('aria-pressed', String(soundEnabled));
    soundToggle.setAttribute('data-tip', soundEnabled ? 'Sound: On' : 'Sound: Off');
    soundToggle.style.opacity = soundEnabled ? '1' : '0.45';
    if (soundEnabled) playTick(700);
    showToast(soundEnabled ? 'Tactile sound enabled' : 'Sound muted');
  });
}

// Live IST Clock
const istClock = document.getElementById('ist-clock');
function updateClock() {
  if (!istClock) return;
  const now = new Date();
  const str = now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
  istClock.textContent = `IST ${str}`;
}
updateClock();
setInterval(updateClock, 15000);

// 60fps Cursor Spotlight on Cards
document.querySelectorAll('.spotlight-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// macOS-Style Dock Magnification Physics
const dock = document.querySelector('.dock');
const dockItems = [...document.querySelectorAll('.dock-item')];
if (dock && window.matchMedia('(pointer: fine)').matches) {
  dock.addEventListener('pointermove', (e) => {
    dockItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(e.clientX - center);
      const scale = Math.max(1, 1.38 - dist / 140);
      item.style.transform = `translateY(${-(scale - 1) * 14}px) scale(${scale.toFixed(3)})`;
    });
  });
  dock.addEventListener('pointerleave', () => {
    dockItems.forEach((item) => { item.style.transform = ''; });
  });
}

// MDTC Before/After Flow Toggle
const flowBtns = document.querySelectorAll('[data-flow-mode]');
const flowAfter = document.getElementById('flow-panel-after');
const flowBefore = document.getElementById('flow-panel-before');
flowBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.flowMode;
    flowBtns.forEach((b) => {
      const active = b.dataset.flowMode === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    if (flowAfter && flowBefore) {
      flowAfter.hidden = mode !== 'after';
      flowBefore.hidden = mode !== 'before';
    }
    playTick(560);
  });
});

// DerivAI Interactive Options Payoff Playground
const STRATS = {
  bull: {
    path: 'M 16 86 L 110 86 L 205 24 L 304 24',
    beX: '139',
    rr: 'R:R 1 : 2.1',
    profit: 'Max Profit: +₹18,400',
    loss: 'Max Risk: -₹8,600',
  },
  condor: {
    path: 'M 16 86 L 75 86 L 110 28 L 210 28 L 245 86 L 304 86',
    beX: '92',
    rr: 'Range-Bound · High Prob',
    profit: 'Max Profit: +₹12,200',
    loss: 'Max Risk: -₹9,800',
  },
};
const stratBtns = document.querySelectorAll('[data-strat]');
const payoffPath = document.getElementById('payoff-path');
const payoffBe = document.getElementById('payoff-be');
const stratRr = document.getElementById('strat-rr');
const stratProfit = document.getElementById('strat-max-profit');
const stratLoss = document.getElementById('strat-max-loss');

stratBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const s = STRATS[btn.dataset.strat];
    if (!s) return;
    stratBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    if (payoffPath) payoffPath.setAttribute('d', s.path);
    if (payoffBe) payoffBe.setAttribute('cx', s.beX);
    if (stratRr) stratRr.textContent = s.rr;
    if (stratProfit) stratProfit.textContent = s.profit;
    if (stratLoss) stratLoss.textContent = s.loss;
    playTick(600);
  });
});

// CardIQ Pure LLM vs Rules+RAG Toggle
const archBtns = document.querySelectorAll('[data-arch-mode]');
const archHybrid = document.getElementById('arch-panel-hybrid');
const archLlm = document.getElementById('arch-panel-llm');
archBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.archMode;
    archBtns.forEach((b) => {
      const active = b.dataset.archMode === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    if (archHybrid && archLlm) {
      archHybrid.hidden = mode !== 'hybrid';
      archLlm.hidden = mode !== 'llm';
    }
    playTick(560);
  });
});

// Copy Email
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const val = btn.dataset.copy;
    try { await navigator.clipboard.writeText(val); } catch {}
    playTick(720);
    showToast(`Copied ${val} to clipboard`);
  });
});

// Case Study Modal
const modal = document.getElementById('case-modal');
function openCaseModal(key) {
  const data = CASE_STUDIES[key];
  if (!data || !modal) return;
  document.getElementById('modal-tag').textContent = data.tag;
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-subtitle').textContent = data.subtitle;
  document.getElementById('modal-problem').textContent = data.problem;
  document.getElementById('modal-solution').textContent = data.solution;
  document.getElementById('modal-tradeoff').textContent = data.tradeoff;
  document.getElementById('modal-impact').textContent = data.impact;
  const link = document.getElementById('modal-live-link');
  if (data.url) { link.href = data.url; link.hidden = false; }
  else { link.hidden = true; }
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  playTick(580);
}
function closeCaseModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-case]').forEach((b) => b.addEventListener('click', () => openCaseModal(b.dataset.openCase)));
document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeCaseModal));

// Command Palette (Cmd+K)
const cmdModal = document.getElementById('cmd-modal');
function openCmdModal() { if (cmdModal) { cmdModal.hidden = false; document.body.style.overflow = 'hidden'; playTick(640); } }
function closeCmdModal() { if (cmdModal) { cmdModal.hidden = true; document.body.style.overflow = ''; } }
document.getElementById('cmd-trigger')?.addEventListener('click', openCmdModal);
document.getElementById('dock-cmd')?.addEventListener('click', openCmdModal);
document.querySelectorAll('[data-close-cmd]').forEach((b) => b.addEventListener('click', closeCmdModal));
document.querySelectorAll('[data-cmd-case]').forEach((b) => b.addEventListener('click', () => { closeCmdModal(); openCaseModal(b.dataset.cmdCase); }));
document.getElementById('cmd-copy-email')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('jainsahil676@gmail.com'); } catch {}
  closeCmdModal();
  showToast('Copied jainsahil676@gmail.com');
});
document.getElementById('cmd-toggle-theme')?.addEventListener('click', () => {
  themeToggle?.click();
  closeCmdModal();
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    cmdModal?.hidden ? openCmdModal() : closeCmdModal();
  }
  if (e.key === 'Escape') {
    closeCaseModal();
    closeCmdModal();
  }
});

// Deterministic RAG Assistant
const RAG_CORPUS = [
  { id: 'MDTC Case', text: 'At Stratzi.ai (Jun 2026–Present), Sahil shipped the MDTC conversational AI booking assistant across 60+ properties, cutting completion from 7 steps to 3 (350+ bookings/month) across 4 backend APIs.', tags: ['mdtc', 'stratzi', 'tourism', 'booking', '7', '3'] },
  { id: 'Nerve Solutions', text: 'At Nerve Solutions (Sep 2024–Apr 2026), Sahil owned the Enterprise AUM & Risk Dashboard redesign (-40% ops response time), standardized onboarding for 10+ clients (-30% go-live), and cut support tickets by 20% via RCA.', tags: ['nerve', 'aum', 'risk', 'capital', 'onboarding', 'support', '40', '30', '20'] },
  { id: 'CardIQ', text: 'CardIQ (ai-card-recommender.vercel.app) covers 50+ Indian credit cards across 15+ issuers using a deterministic Rules Engine + Vector RAG + LLM so financial math never hallucinates.', tags: ['cardiq', 'credit', 'card', 'rag', 'llm', 'rules', 'deterministic'] },
  { id: 'DerivAI', text: 'DerivAI (builder-stratgey.vercel.app) generates risk-defined Indian derivatives strategies (vertical spreads & hedges) calibrated to position sizing, breakeven, and capital constraints.', tags: ['derivai', 'options', 'derivatives', 'strategy', 'hedge', 'payoff'] },
  { id: 'IPO Intelligence', text: 'IPO Intelligence (ipo-trackers.vercel.app) integrates NSE/BSE subscription data, GMP signals, and sentiment scoring with serverless caching.', tags: ['ipo', 'nse', 'bse', 'gmp', 'retail'] },
  { id: 'Skills & Education', text: 'Skills: PRDs, SQL, Funnel Analysis, A/B Testing, REST APIs, Real-Time Pipelines, LLMs/RAG, AWS/Azure (AZ-900). Education: MCA (VIT Chennai, 7.94), B.Sc. IT (Mumbai, 8.45).', tags: ['sql', 'ab', 'prd', 'skill', 'education', 'mca', 'vit', 'azure'] },
  { id: 'Availability & Contact', text: 'Based in Mumbai, open to Bengaluru or Remote (India) for APM/PM/AI PM roles. Notice: 30 days. Email: jainsahil676@gmail.com | +91 8268861540 | GitHub: github.com/sahil23032001.', tags: ['location', 'bengaluru', 'mumbai', 'remote', 'notice', 'contact', 'email', 'github', 'availability'] },
];
const STOP = new Set(['what', 'is', 'sahil', 'the', 'and', 'for', 'about', 'you', 'your', 'with', 'how', 'does', 'tell', 'me', 'experience']);

function retrieveChunks(q, k = 3) {
  const tokens = q.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t));
  return RAG_CORPUS.map((c) => {
    let score = 0;
    const hay = `${c.id} ${c.text}`.toLowerCase();
    for (const t of tokens) {
      if (c.tags.some((tag) => tag.includes(t) || t.includes(tag))) score += 3;
      if (hay.includes(t)) score += 1;
    }
    return { c, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, k).map((x) => x.c);
}

const chatWidget = document.getElementById('chat-widget');
const chatMsgs = document.getElementById('chat-messages');
function toggleChat(open) {
  if (!chatWidget) return;
  const show = typeof open === 'boolean' ? open : chatWidget.hidden;
  chatWidget.hidden = !show;
  playTick(600);
}
document.getElementById('dock-chat')?.addEventListener('click', () => toggleChat());
document.getElementById('chat-close')?.addEventListener('click', () => toggleChat(false));

function appendMsg(text, role, sources = []) {
  if (!chatMsgs) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  if (sources.length) {
    const src = document.createElement('div');
    src.className = 'chat-sources';
    src.textContent = `Deterministic RAG · Sources: ${sources.map((s) => s.id).join(', ')}`;
    div.appendChild(src);
  }
  chatMsgs.appendChild(div);
  chatMsgs.scrollTop = chatMsgs.scrollHeight;
}

async function answerChat(q) {
  if (/^(hi|hello|hey)\b/i.test(q.trim())) {
    appendMsg('Hey! Ask me about Sahil’s PM work (Stratzi.ai, Nerve Solutions), live builds (CardIQ, DerivAI, IPO Intelligence), or availability.', 'bot');
    return;
  }
  const chunks = retrieveChunks(q, 3);
  if (chunks.length) {
    try {
      const res = await fetch('https://resume-jjq6.onrender.com/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: q,
          context: chunks.map((c) => `[${c.id}] ${c.text}`).join('\n'),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reply) {
          appendMsg(data.reply, 'bot', chunks);
          return;
        }
      }
    } catch {}
    appendMsg(chunks[0].text, 'bot', chunks);
  } else {
    appendMsg('I only answer from Sahil’s verified profile! Try asking about MDTC, Nerve Solutions, CardIQ, DerivAI, SQL, or availability.', 'bot');
  }
}

document.querySelectorAll('.chat-chip').forEach((c) => c.addEventListener('click', () => {
  const q = c.dataset.q;
  appendMsg(q, 'user');
  setTimeout(() => answerChat(q), 140);
}));

document.getElementById('chat-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const q = input.value.trim();
  if (!q) return;
  input.value = '';
  appendMsg(q, 'user');
  setTimeout(() => answerChat(q), 140);
});

document.getElementById('year').textContent = String(new Date().getFullYear());

// Make-Style Interactive Workflow Canvas
const WORKFLOWS = {
  cardiq: {
    nodes: [
      ['User Spend Query', '"Best dining card, ₹80k/mo"'],
      ['Deterministic Rules', '50+ cards → 4 eligible'],
      ['Vector RAG', 'Exact caps & lounge rules'],
      ['Cited Recommendation', '0% hallucinated math'],
    ],
    logs: [
      '01 // Parsed intent: Dining + ₹80,000/mo spend profile (8ms)',
      '02 // Rules Engine filtered 50+ cards → 4 meeting income & CIBIL (14ms)',
      '03 // Vector RAG fetched verified reward caps & lounge limits (34ms)',
      '04 // Ranked top 3 cards with cited terms — 0 hallucinations (Done in 56ms)',
    ],
  },
  mdtc: {
    nodes: [
      ['Conversational Intent', '"Weekend stay in Mahabaleshwar"'],
      ['Property & Avail APIs', '60+ MDTC properties synced'],
      ['Reservation Lock', 'State & fallback validated'],
      ['Confirmed Booking', '7 steps → 3 · 350+/mo'],
    ],
    logs: [
      '01 // Extracted destination, dates & party size in 1 turn (11ms)',
      '02 // Queried Property + Live Availability APIs across 60+ resorts (42ms)',
      '03 // Locked room inventory & applied edge-case fallback guard (28ms)',
      '04 // Booking confirmed in 3 steps — 350+ monthly bookings (Done in 81ms)',
    ],
  },
};

let activeWf = 'cardiq';
let wfRunning = false;
const wfNodes = [...document.querySelectorAll('#wf-canvas .wf-node')];
const wfWires = [...document.querySelectorAll('#wf-canvas .wf-wire')];
const wfStatus = document.getElementById('wf-status');
const wfLog = document.getElementById('wf-log');
const wfRunBtn = document.getElementById('wf-run-btn');

function renderWorkflow(key) {
  const wf = WORKFLOWS[key];
  if (!wf) return;
  activeWf = key;
  wfNodes.forEach((n, i) => {
    n.classList.remove('is-active', 'is-done');
    n.querySelector('strong').textContent = wf.nodes[i][0];
    n.querySelector('small').textContent = wf.nodes[i][1];
  });
  wfWires.forEach((w) => w.classList.remove('is-flowing'));
  if (wfStatus) wfStatus.textContent = 'IDLE · CLICK RUN';
  if (wfLog) wfLog.innerHTML = 'Ready — press <strong>▶ Run Pipeline</strong> to trace execution.';
}

document.querySelectorAll('[data-wf]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (wfRunning) return;
    document.querySelectorAll('[data-wf]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderWorkflow(btn.dataset.wf);
    playTick(580);
  });
});

if (wfRunBtn) {
  wfRunBtn.addEventListener('click', async () => {
    if (wfRunning) return;
    wfRunning = true;
    wfRunBtn.disabled = true;
    const wf = WORKFLOWS[activeWf];
    wfNodes.forEach((n) => n.classList.remove('is-active', 'is-done'));
    wfWires.forEach((w) => w.classList.remove('is-flowing'));
    if (wfStatus) wfStatus.textContent = 'RUNNING...';

    for (let i = 0; i < wfNodes.length; i++) {
      wfNodes[i].classList.add('is-active');
      if (wfLog) wfLog.textContent = wf.logs[i];
      playTick(520 + i * 70);
      await new Promise((r) => setTimeout(r, 460));
      wfNodes[i].classList.remove('is-active');
      wfNodes[i].classList.add('is-done');
      if (wfWires[i]) wfWires[i].classList.add('is-flowing');
    }

    if (wfStatus) wfStatus.textContent = 'COMPLETED ✓';
    showToast(`${activeWf.toUpperCase()} pipeline executed cleanly`);
    wfRunning = false;
    wfRunBtn.disabled = false;
  });
}

// Playable PM Sprint Mini-Game
const GAME_ROUNDS = [
  {
    prompt: 'Your AI credit card bot hallucinates 12% of lounge rules. Engineering wants 3 days to add a deterministic rules filter.',
    choices: [
      ['Gate with Deterministic Rules', 'Delay 3 days · 0% hallucinated math'],
      ['Ship Pure LLM Today', 'Zero delay · Add a small disclaimer'],
    ],
    best: 0,
    winMsg: '✓ Spot on — in fintech, one wrong fee destroys user trust (CardIQ uses Rules + RAG).',
    missMsg: '⚠ Disclaimers don’t save trust when financial math is wrong. Rules-first wins.',
  },
  {
    prompt: 'Travelers abandon your 7-page booking site at Step 4 (Room Selection). What’s your highest-leverage move?',
    choices: [
      ['Add an AI FAQ Chatbot Widget', 'Keep the 7-page form intact'],
      ['Collapse to 3 Guided Steps', 'Intent → Live Match → Confirm'],
    ],
    best: 1,
    winMsg: '✓ Exactly — cutting 7 steps to 3 drove 350+ monthly bookings for MDTC.',
    missMsg: '⚠ Adding a chatbot on top of a broken funnel just adds another step.',
  },
  {
    prompt: 'Support tickets jumped 25% after an enterprise launch. How do you reclaim engineering bandwidth?',
    choices: [
      ['Self-Serve Paths + Structured RCA', 'Fix root causes & automate triage'],
      ['Hire 2 More Support Agents', 'Keep shipping new features only'],
    ],
    best: 0,
    winMsg: '✓ Nailed it — structured RCA + self-serve cut Nerve Solutions tickets by 20%.',
    missMsg: '⚠ Scaling headcount without fixing root causes compounds tech & ops debt.',
  },
  {
    prompt: 'A retail trader asks DerivAI for a high-leverage naked option. How should the strategy builder respond?',
    choices: [
      ['Show Undefined-Risk Naked Call', 'Maximize theoretical upside'],
      ['Default to Risk-Defined Spread', 'Cap max loss to account size'],
    ],
    best: 1,
    winMsg: '✓ Smart call — risk-defined spreads & capital constraints keep retail traders in the game.',
    missMsg: '⚠ Undefined-risk setups blow up retail accounts fast. Guardrails first.',
  },
];

let gRound = 0;
let gScore = 0;
let gHistory = [];
let gLocked = false;

const gHud = document.getElementById('game-hud');
const gPrompt = document.getElementById('game-prompt');
const gChoices = document.getElementById('game-choices');
const gResult = document.getElementById('game-result');
const gFeedback = document.getElementById('game-feedback');
const gDots = [...document.querySelectorAll('#game-dots .g-dot')];

function renderGameRound() {
  const r = GAME_ROUNDS[gRound];
  if (!r) return;
  if (gHud) gHud.textContent = `ROUND ${gRound + 1}/4 · SCORE ${gScore}`;
  if (gPrompt) gPrompt.textContent = r.prompt;
  document.getElementById('choice-a-title').textContent = r.choices[0][0];
  document.getElementById('choice-a-sub').textContent = r.choices[0][1];
  document.getElementById('choice-b-title').textContent = r.choices[1][0];
  document.getElementById('choice-b-sub').textContent = r.choices[1][1];
  gDots.forEach((d, idx) => {
    d.className = 'g-dot';
    if (gHistory[idx] === true) d.classList.add('win');
    else if (gHistory[idx] === false) d.classList.add('miss');
    else if (idx === gRound) d.classList.add('current');
  });
}

function finishGame() {
  if (gChoices) gChoices.hidden = true;
  if (gResult) gResult.hidden = false;
  if (gHud) gHud.textContent = `COMPLETED · SCORE ${gScore}/4`;
  const arch = gScore === 4 ? 'PRINCIPAL PRODUCT SENSE' : gScore >= 2 ? 'SHIP-FIRST BUILDER' : 'CHAOS AGENT';
  const title = gScore === 4 ? '4/4 — Principal Product Sense' : `${gScore}/4 — ${arch}`;
  document.getElementById('game-archetype').textContent = arch;
  document.getElementById('game-verdict-title').textContent = title;
  document.getElementById('game-verdict-sub').textContent =
    gScore === 4
      ? 'You think just like Sahil: deterministic guardrails, ruthless funnel cuts, and root-cause fixes.'
      : 'Good instincts — replay to see how Sahil’s shipped playbooks handle every trade-off.';
}

document.querySelectorAll('.game-choice').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (gLocked) return;
    gLocked = true;
    const pick = Number(btn.dataset.pick);
    const r = GAME_ROUNDS[gRound];
    const isWin = pick === r.best;
    if (isWin) gScore += 1;
    gHistory.push(isWin);
    if (gFeedback) gFeedback.textContent = isWin ? r.winMsg : r.missMsg;
    playTick(isWin ? 740 : 320, 0.05);
    gDots[gRound]?.classList.add(isWin ? 'win' : 'miss');

    setTimeout(() => {
      gRound += 1;
      gLocked = false;
      if (gRound < GAME_ROUNDS.length) renderGameRound();
      else finishGame();
    }, 950);
  });
});

document.getElementById('game-retry-btn')?.addEventListener('click', () => {
  gRound = 0;
  gScore = 0;
  gHistory = [];
  if (gResult) gResult.hidden = true;
  if (gChoices) gChoices.hidden = false;
  if (gFeedback) gFeedback.textContent = 'Pick the call you’d make as PM — see how your product sense compares.';
  playTick(600);
  renderGameRound();
});

document.getElementById('game-share-btn')?.addEventListener('click', async () => {
  const grid = gHistory.map((w) => (w ? '🟩' : '🟨')).join('');
  const txt = `Sahil Jain's PM Sprint: ${gScore}/4 ${grid}\nPlay at https://sahiljain23.netlify.app/#pm-game`;
  try { await navigator.clipboard.writeText(txt); } catch {}
  playTick(760);
  showToast('Copied Wordle-style PM score!');
});

// Experimental 60fps HTML5 Canvas Game: "PM Multi-Hat: Switch Hats to Ship"
(() => {
  const canvas = document.getElementById('arcade-canvas');
  const ctx = canvas?.getContext('2d');
  const hud = document.getElementById('arcade-hud');
  const startBtn = document.getElementById('arcade-start-btn');
  const shareBtn = document.getElementById('arcade-share-btn');
  const overlay = document.getElementById('arcade-overlay');
  const ovTitle = document.getElementById('arcade-overlay-title');
  const ovSub = document.getElementById('arcade-overlay-sub');
  const hatBtns = [...document.querySelectorAll('[data-hat]')];
  if (!canvas || !ctx) return;

  const HATS = {
    product: { color: '#60a5fa', label: '🧭 PRODUCT HAT', shape: 'circle', tags: ['User', 'Lead', 'Trader'] },
    systems: { color: '#22c55e', label: '⚙️ SYSTEMS HAT', shape: 'square', tags: ['API Err', 'Latency', 'Bug'] },
    design: { color: '#f59e0b', label: '🎨 DESIGN HAT', shape: 'triangle', tags: ['7-Step', 'Drop-off', 'UX'] },
  };
  const HAT_KEYS = ['product', 'systems', 'design'];

  let currentHat = 'product';
  let running = false;
  let rafId = null;
  let timeLeft = 30;
  let scores = { product: 0, systems: 0, design: 0 };
  let paddleX = 480;
  const paddleW = 136;
  let items = [];
  let particles = [];
  let lastSpawn = 0;
  let timerInt = null;

  function setHat(hat) {
    if (!HATS[hat]) return;
    currentHat = hat;
    hatBtns.forEach((b) => {
      const active = b.dataset.hat === hat;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    playTick(hat === 'product' ? 540 : hat === 'systems' ? 640 : 740, 0.025);
  }

  hatBtns.forEach((b) => b.addEventListener('click', () => setHat(b.dataset.hat)));

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0) {
      canvas.width = Math.round(rect.width);
      canvas.height = 250;
      paddleX = Math.min(Math.max(paddleX, paddleW / 2), canvas.width - paddleW / 2);
    }
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function spawnBurst(x, y, color, label) {
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8;
      particles.push({ x, y, vx: Math.cos(ang) * 2.4, vy: Math.sin(ang) * 2.4, life: 1, color, label: i === 0 ? label : '' });
    }
  }

  function updateHud() {
    if (hud) hud.textContent = `${timeLeft}s · PRODUCT ${scores.product} · SYSTEMS ${scores.systems} · DESIGN ${scores.design}`;
  }

  function endGame() {
    running = false;
    clearInterval(timerInt);
    cancelAnimationFrame(rafId);
    const total = scores.product + scores.systems + scores.design;
    if (startBtn) startBtn.textContent = '↻ Play Again';
    if (shareBtn) shareBtn.hidden = false;
    if (overlay && ovTitle && ovSub) {
      ovTitle.textContent = `Sprint Complete: ${total} Shipped (${scores.product}P · ${scores.systems}S · ${scores.design}D)`;
      ovSub.textContent = 'Click Copy Score to share your Multi-Hat PM run';
      overlay.hidden = false;
    }
    playTick(780, 0.08);
  }

  function loop(ts) {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 44) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }

    if (ts - lastSpawn > 460) {
      lastSpawn = ts;
      const type = HAT_KEYS[Math.floor(Math.random() * HAT_KEYS.length)];
      const cfg = HATS[type];
      items.push({
        x: 28 + Math.random() * (canvas.width - 70),
        y: -14,
        vy: 1.9 + Math.random() * 1.4,
        type,
        label: cfg.tags[Math.floor(Math.random() * cfg.tags.length)],
      });
    }

    const py = canvas.height - 24;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      const cfg = HATS[it.type];
      it.y += it.vy;

      ctx.fillStyle = cfg.color;
      ctx.beginPath();
      if (it.type === 'product') {
        ctx.arc(it.x, it.y, 8, 0, Math.PI * 2);
        ctx.fill();
      } else if (it.type === 'systems') {
        ctx.fillRect(it.x - 8, it.y - 8, 16, 16);
      } else {
        ctx.moveTo(it.x, it.y - 9);
        ctx.lineTo(it.x + 9, it.y + 8);
        ctx.lineTo(it.x - 9, it.y + 8);
        ctx.closePath();
        ctx.fill();
      }

      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#e4e4e7';
      ctx.fillText(it.label, it.x + 12, it.y + 3);

      if (it.y >= py - 10 && it.y <= py + 12 && Math.abs(it.x - paddleX) <= paddleW / 2 + 10) {
        if (it.type === currentHat) {
          scores[it.type] += 1;
          spawnBurst(it.x, py, cfg.color, `+1 ${it.type.toUpperCase()}`);
          playTick(760, 0.03);
          updateHud();
        } else {
          spawnBurst(it.x, py, '#ef4444', 'Wrong Hat!');
          playTick(260, 0.04);
        }
        items.splice(i, 1);
        continue;
      }

      if (it.y > canvas.height + 16) items.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.04;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 4, 4);
      if (p.label) {
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(p.label, p.x + 6, p.y - 4);
      }
      ctx.globalAlpha = 1;
    }

    const activeCfg = HATS[currentHat];
    ctx.fillStyle = activeCfg.color;
    ctx.beginPath();
    ctx.roundRect(paddleX - paddleW / 2, py, paddleW, 11, 5);
    ctx.fill();
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f4f4f5';
    ctx.textAlign = 'center';
    ctx.fillText(activeCfg.label, paddleX, py - 6);
    ctx.textAlign = 'left';

    rafId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    paddleX = Math.min(Math.max(e.clientX - rect.left, paddleW / 2), canvas.width - paddleW / 2);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '1') setHat('product');
    if (e.key === '2') setHat('systems');
    if (e.key === '3') setHat('design');
    if (!running) return;
    if (e.key === 'ArrowLeft') paddleX = Math.max(paddleW / 2, paddleX - 38);
    if (e.key === 'ArrowRight') paddleX = Math.min(canvas.width - paddleW / 2, paddleX + 38);
  });

  startBtn?.addEventListener('click', () => {
    resizeCanvas();
    running = true;
    timeLeft = 30;
    scores = { product: 0, systems: 0, design: 0 };
    items = [];
    particles = [];
    if (overlay) overlay.hidden = true;
    if (shareBtn) shareBtn.hidden = true;
    startBtn.textContent = 'Running...';
    updateHud();
    playTick(660, 0.05);

    clearInterval(timerInt);
    timerInt = setInterval(() => {
      timeLeft -= 1;
      updateHud();
      if (timeLeft <= 0) endGame();
    }, 1000);
    rafId = requestAnimationFrame(loop);
  });

  shareBtn?.addEventListener('click', async () => {
    const total = scores.product + scores.systems + scores.design;
    const txt = `PM Multi-Hat Sprint: ${total} Shipped (🧭${scores.product} Product · ⚙️${scores.systems} Systems · 🎨${scores.design} Design)\nPlay at https://sahiljain23.netlify.app/#pm-game`;
    try { await navigator.clipboard.writeText(txt); } catch {}
    playTick(760);
    showToast('Copied Multi-Hat Score!');
  });
})();

// 4-Week PM Simulator ("Survive the Quarter" with People Conflicts + Optional Groq Scoring)
(() => {
  const SCENARIOS = [
    {
      sender: 'WEEK 1 · PRODUCT HUNT LAUNCH EVE',
      title: 'AI Card Bot Hallucinating Lounge Rules',
      p1: ['Maya · VP Growth', '"Product Hunt launch is tomorrow! Ship now with a beta tag — we need top-of-funnel momentum."', 'MG'],
      p2: ['Arjun · Eng Lead', '"12% of LLM replies invent lounge access. Give me 3 days for a deterministic rules gate."', 'AK'],
      choices: [
        { title: 'Ship with Beta Disclaimer', hint: 'Fast launch · Risk user trust', delta: { growth: +15, trust: -25, vel: +10, arr: +5 }, log: 'Maya celebrated the PH spike (+15% Growth), but users roasted wrong fees (-25% Trust). Arjun spent the weekend firefighting.' },
        { title: 'Gate with Deterministic Rules', hint: 'Delay 3 days · Zero hallucinations', delta: { growth: +5, trust: +22, vel: -10, arr: +12 }, log: 'Maya was frustrated by the 3-day slip (-10% Velocity), but CardIQ launched with 0% hallucinated math (+22% Trust).' },
        { title: 'Show Source Citations + Fallback', hint: 'Transparent UI · Moderate effort', delta: { growth: +8, trust: +12, vel: -5, arr: +8 }, log: 'Both teams aligned: source links calmed users (+12% Trust) while keeping launch momentum.' },
      ],
    },
    {
      sender: 'WEEK 2 · FUNNEL DROP-OFF STANDOFF',
      title: 'Travelers Dropping Off at Step 4 of 7',
      p1: ['Riya · Design Lead', '"58% of MDTC travelers quit between Property List and Room Type. Let’s rebuild it as a 3-step guided flow."', 'RD'],
      p2: ['Karan · Marketing', '"A full flow rewrite takes sprints! Just drop a 10% exit-intent coupon popup today."', 'KM'],
      choices: [
        { title: 'Collapse Flow from 7 → 3 Steps', hint: 'Intent → Live Match → Confirm', delta: { growth: +20, trust: +8, vel: -12, arr: +18 }, log: 'Riya’s 3-step redesign scaled to 350+ bookings/month (+20% Growth, +18% ARR).' },
        { title: 'Add Exit-Intent 10% Coupon', hint: 'Quick patch · Hurts margin', delta: { growth: +10, trust: -5, vel: +12, arr: -10 }, log: 'Karan’s coupon gave a brief bump, but margin bled (-10% ARR) and form friction stayed.' },
        { title: 'Run 2-Week User Interviews', hint: 'Deep research · Slow fix', delta: { growth: -8, trust: +10, vel: -15, arr: -5 }, log: 'Great qualitative insights (+10% Trust), but 2 weeks of drop-off hurt conversion (-8% Growth).' },
      ],
    },
    {
      sender: 'WEEK 3 · ENTERPRISE ESCALATION',
      title: 'Support Tickets Spiked 25% Post-Onboarding',
      p1: ['Vikram · Enterprise CS', '"10+ capital-markets clients are pinging support daily on MTM P&L alerts. Renewals are at risk!"', 'VC'],
      p2: ['Arjun · Eng Lead', '"If we keep hotfixing tickets live, we’ll miss Q3 infra milestones completely."', 'AK'],
      choices: [
        { title: 'Self-Serve Paths + Structured RCA', hint: 'Fix root causes · Reclaim eng time', delta: { growth: +6, trust: +18, vel: +18, arr: +12 }, log: 'Root-cause fixes cut tickets by 20% and protected Arjun’s roadmap (+18% Velocity, +18% Trust).' },
        { title: 'Pull Eng Into Live Ticket Triage', hint: 'Band-aid · Burnout risk', delta: { growth: 0, trust: +5, vel: -22, arr: +4 }, log: 'Vikram’s clients felt heard, but Arjun’s sprint velocity crashed (-22% Velocity).' },
        { title: 'Redesign Risk Alerts UX First', hint: 'Cleaner visibility · Medium build', delta: { growth: +4, trust: +14, vel: -6, arr: +10 }, log: 'Ops response time dropped 40% (+14% Trust, +10% ARR).' },
      ],
    },
    {
      sender: 'WEEK 4 · BOARDROOM DILEMMA',
      title: 'Traders Requesting High-Leverage Naked Calls',
      p1: ['Maya · VP Growth', '"Power traders want DerivAI to output naked high-leverage calls — engagement would skyrocket!"', 'MG'],
      p2: ['Meera · Risk & Compliance', '"One market gap and retail accounts blow up. We cannot expose users to undefined risk."', 'MC'],
      choices: [
        { title: 'Default to Risk-Defined Spreads', hint: 'Cap max loss to account size', delta: { growth: +8, trust: +20, vel: +5, arr: +14 }, log: 'Meera signed off and retail traders stayed solvent (+20% Trust, +14% ARR).' },
        { title: 'Unlock Naked Calls Behind Toggle', hint: 'High engagement · Blow-up risk', delta: { growth: +18, trust: -22, vel: +8, arr: +10 }, log: 'Volume surged (+18% Growth), but 2 accounts blew up and compliance intervened (-22% Trust).' },
        { title: 'Add Interactive Payoff Visualizer', hint: 'Show breakeven & max loss clearly', delta: { growth: +10, trust: +15, vel: -5, arr: +12 }, log: 'Visual payoff curves aligned both Growth & Compliance (+15% Trust, +12% ARR).' },
      ],
    },
  ];

  const CHAR_SVGS = {
    MG: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="30" r="16" fill="#60a5fa" fill-opacity="0.18"/><path d="M16 26 C18 12, 46 12, 48 26" stroke="#60a5fa"/><circle cx="26" cy="29" r="1.8" fill="currentColor"/><circle cx="38" cy="29" r="1.8" fill="currentColor"/><path d="M26 36 Q32 41 38 36"/><path d="M46 16 L54 10 M52 18 L57 16" stroke="#f59e0b"/></svg>`,
    AK: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="31" r="16" fill="#22c55e" fill-opacity="0.16"/><rect x="21" y="25" width="9" height="7" rx="2" stroke="#22c55e"/><rect x="34" y="25" width="9" height="7" rx="2" stroke="#22c55e"/><path d="M30 28 H34"/><path d="M27 38 H37"/><path d="M15 24 Q12 31 15 37 M49 24 Q52 31 49 37" stroke="#22c55e"/></svg>`,
    RD: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="30" r="16" fill="#ec4899" fill-opacity="0.16"/><path d="M16 28 C18 14, 46 14, 48 28 C52 34, 48 40, 46 40" stroke="#ec4899"/><circle cx="26" cy="29" r="1.8" fill="currentColor"/><circle cx="38" cy="29" r="1.8" fill="currentColor"/><path d="M27 36 Q32 40 37 36"/><path d="M12 16 L18 20 M14 12 L19 16" stroke="#ec4899"/></svg>`,
    KM: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="31" r="16" fill="#f59e0b" fill-opacity="0.16"/><path d="M18 22 L24 14 L32 20 L40 14 L46 22" stroke="#f59e0b"/><circle cx="26" cy="30" r="1.8" fill="currentColor"/><circle cx="38" cy="30" r="1.8" fill="currentColor"/><path d="M26 38 Q32 35 38 38"/></svg>`,
    VC: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="31" r="16" fill="#a78bfa" fill-opacity="0.16"/><path d="M14 29 C14 15, 50 15, 50 29" stroke="#a78bfa"/><circle cx="26" cy="30" r="1.8" fill="currentColor"/><circle cx="38" cy="30" r="1.8" fill="currentColor"/><path d="M27 38 Q32 36 37 38"/><path d="M48 36 L55 32 L55 40 Z" fill="#a78bfa"/></svg>`,
    MC: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="30" r="16" fill="#ef4444" fill-opacity="0.15"/><path d="M18 24 Q32 14 46 24" stroke="#ef4444"/><circle cx="26" cy="30" r="1.8" fill="currentColor"/><circle cx="38" cy="30" r="1.8" fill="currentColor"/><path d="M26 38 H38"/><path d="M48 14 L54 14 L51 22 Z" stroke="#ef4444"/></svg>`,
  };

  let week = 0;
  let metrics = { growth: 55, trust: 55, vel: 55, arr: 55 };
  let simGroqKey = sessionStorage.getItem('sj-sim-groq') || '';
  let busy = false;

  const gameCard = document.getElementById('pm-game');
  const screenBtn = document.getElementById('sim-screen-btn');
  const stage = document.getElementById('sim-stage');
  const verdict = document.getElementById('sim-verdict');
  const hud = document.getElementById('sim-hud');
  const logEl = document.getElementById('sim-log');
  const deltaStrip = document.getElementById('sim-delta-strip');
  const conflictEl = document.getElementById('sim-conflict');
  const groqToggle = document.getElementById('sim-groq-toggle');
  const groqBar = document.getElementById('sim-groq-bar');
  const groqInput = document.getElementById('sim-groq-key');
  const groqSave = document.getElementById('sim-groq-save');
  if (!stage || !verdict) return;

  screenBtn?.addEventListener('click', () => {
    const isFs = gameCard?.classList.toggle('is-fullscreen');
    if (screenBtn) screenBtn.textContent = isFs ? '✕ Exit Screen' : '⛶ Game Screen';
    document.body.style.overflow = isFs ? 'hidden' : '';
    playTick(640);
  });

  function syncGroqBtn() {
    if (groqToggle) groqToggle.classList.toggle('active', Boolean(simGroqKey));
  }
  syncGroqBtn();

  groqToggle?.addEventListener('click', () => {
    if (!groqBar) return;
    groqBar.hidden = !groqBar.hidden;
    if (!groqBar.hidden) groqInput?.focus();
  });

  groqSave?.addEventListener('click', () => {
    const val = groqInput?.value.trim() || '';
    simGroqKey = val;
    if (val) sessionStorage.setItem('sj-sim-groq', val);
    else sessionStorage.removeItem('sj-sim-groq');
    if (groqBar) groqBar.hidden = true;
    syncGroqBtn();
    showToast(val ? 'Groq Story Mode enabled' : 'Switched to deterministic story');
  });

  function clamp(n) { return Math.max(0, Math.min(100, n)); }

  function renderMeters() {
    [
      ['m-growth-val', 'm-growth-bar', metrics.growth],
      ['m-trust-val', 'm-trust-bar', metrics.trust],
      ['m-vel-val', 'm-vel-bar', metrics.vel],
      ['m-arr-val', 'm-arr-bar', metrics.arr],
    ].forEach(([vId, bId, val]) => {
      const v = document.getElementById(vId);
      const b = document.getElementById(bId);
      if (v) v.textContent = `${val}%`;
      if (b) {
        b.style.width = `${val}%`;
        b.style.backgroundColor = val <= 20 ? '#ef4444' : val >= 75 ? '#22c55e' : 'var(--accent)';
      }
    });
  }

  function showDeltas(delta) {
    if (!deltaStrip) return;
    const labels = [['growth', 'Growth'], ['trust', 'Trust'], ['vel', 'Velocity'], ['arr', 'ARR']];
    deltaStrip.innerHTML = '';
    labels.forEach(([k, name]) => {
      const d = delta[k] || 0;
      if (d === 0) return;
      const chip = document.createElement('span');
      chip.className = `delta-chip ${d > 0 ? 'pos' : 'neg'}`;
      chip.textContent = `${d > 0 ? '+' : ''}${d}% ${name}`;
      deltaStrip.appendChild(chip);
    });
    deltaStrip.hidden = deltaStrip.children.length === 0;
  }

  function renderWeek() {
    const sc = SCENARIOS[week];
    if (!sc) return;
    if (hud) hud.textContent = `WEEK ${week + 1} / 4 · STAKEHOLDER CONFLICT`;
    document.getElementById('sim-sender').textContent = sc.sender;
    document.getElementById('sim-title').textContent = sc.title;
    document.getElementById('sim-p1-name').textContent = sc.p1[0];
    document.getElementById('sim-p1-quote').textContent = sc.p1[1];
    document.getElementById('sim-p2-name').textContent = sc.p2[0];
    document.getElementById('sim-p2-quote').textContent = sc.p2[1];
    const p1Char = document.getElementById('sim-p1-char');
    const p2Char = document.getElementById('sim-p2-char');
    if (p1Char) p1Char.innerHTML = CHAR_SVGS[sc.p1[2]] || '';
    if (p2Char) p2Char.innerHTML = CHAR_SVGS[sc.p2[2]] || '';
    // Re-trigger conflict bubble animation
    if (conflictEl) {
      conflictEl.style.display = 'none';
      void conflictEl.offsetHeight;
      conflictEl.style.display = '';
    }
    sc.choices.forEach((c, i) => {
      document.getElementById(`sim-c${i}-title`).textContent = c.title;
      document.getElementById(`sim-c${i}-hint`).textContent = c.hint;
    });
    renderMeters();
  }

  function endQuarter(failedMetric) {
    stage.hidden = true;
    verdict.hidden = false;
    const avg = Math.round((metrics.growth + metrics.trust + metrics.vel + metrics.arr) / 4);
    if (failedMetric) {
      if (hud) hud.textContent = `GAME OVER · ${failedMetric.toUpperCase()} HIT 0%`;
      document.getElementById('sim-rank').textContent = 'QUARTER FAILED';
      document.getElementById('sim-verdict-title').textContent = `${failedMetric} collapsed at Week ${week + 1}`;
      document.getElementById('sim-verdict-sub').textContent = 'Balancing speed, trust, and revenue is the hardest part of PM. Try another strategy!';
      playTick(240, 0.08);
    } else {
      const rank = avg >= 75 ? 'PRINCIPAL PM' : avg >= 60 ? 'SENIOR BUILDER' : 'SURVIVED THE QUARTER';
      if (hud) hud.textContent = `QUARTER COMPLETE · AVG ${avg}%`;
      document.getElementById('sim-rank').textContent = rank;
      document.getElementById('sim-verdict-title').textContent = `${rank} — ${avg}% Product Health`;
      document.getElementById('sim-verdict-sub').textContent = `Growth ${metrics.growth}% · Trust ${metrics.trust}% · Velocity ${metrics.vel}% · ARR ${metrics.arr}%`;
      playTick(780, 0.08);
    }
  }

  // Set your Render / Railway backend URL here after deploying portfolio/server/
  const GROQ_BACKEND_URL = window.GROQ_BACKEND_URL || 'https://resume-jjq6.onrender.com';

  async function evaluateWithGroq(sc, decisionText) {
    if (GROQ_BACKEND_URL) {
      try {
        const res = await fetch(`${GROQ_BACKEND_URL.replace(/\/$/, '')}/api/sim-score`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: sc.title,
            p1: `${sc.p1[0]} says ${sc.p1[1]}`,
            p2: `${sc.p2[0]} says ${sc.p2[1]}`,
            decision: decisionText,
          }),
        });
        if (res.ok) {
          const parsed = await res.json();
          return {
            delta: {
              growth: Number(parsed.growth) || 0,
              trust: Number(parsed.trust) || 0,
              vel: Number(parsed.vel) || 0,
              arr: Number(parsed.arr) || 0,
            },
            log: String(parsed.log || 'Decision executed.'),
          };
        }
      } catch {}
    }

    if (!simGroqKey) return null;
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${simGroqKey}` },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b',
          reasoning_effort: 'low',
          temperature: 0.4,
          max_completion_tokens: 800,
          messages: [
            {
              role: 'system',
              content:
                'You are a PM simulator engine. Return ONLY valid JSON: {"growth":int,"trust":int,"vel":int,"arr":int,"log":"1 sentence stakeholder reaction"}. Deltas must be between -25 and +25.',
            },
            {
              role: 'user',
              content: `Conflict: ${sc.title}. ${sc.p1[0]} says ${sc.p1[1]}. ${sc.p2[0]} says ${sc.p2[1]}. PM Decision: "${decisionText}".`,
            },
          ],
        }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      const raw = data?.choices?.[0]?.message?.content?.trim() || '';
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (!jsonMatch) return null;
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        delta: {
          growth: Number(parsed.growth) || 0,
          trust: Number(parsed.trust) || 0,
          vel: Number(parsed.vel) || 0,
          arr: Number(parsed.arr) || 0,
        },
        log: String(parsed.log || 'Decision executed.'),
      };
    } catch {
      return null;
    }
  }

  async function applyOutcome(delta, logText) {
    metrics.growth = clamp(metrics.growth + delta.growth);
    metrics.trust = clamp(metrics.trust + delta.trust);
    metrics.vel = clamp(metrics.vel + delta.vel);
    metrics.arr = clamp(metrics.arr + delta.arr);
    renderMeters();
    showDeltas(delta);
    if (logEl) logEl.textContent = logText;
    playTick(640, 0.04);

    const zero = Object.entries(metrics).find(([, v]) => v <= 0);
    if (zero) { endQuarter(zero[0]); return; }
    week += 1;
    if (week >= SCENARIOS.length) endQuarter(null);
    else renderWeek();
  }

  document.querySelectorAll('[data-sim-pick]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (busy) return;
      const idx = Number(btn.dataset.simPick);
      const sc = SCENARIOS[week];
      const pick = sc?.choices[idx];
      if (!pick) return;
      busy = true;
      if (simGroqKey && logEl) logEl.textContent = '⚡ Groq evaluating stakeholder impact...';
      const groqRes = await evaluateWithGroq(sc, pick.title);
      await applyOutcome(groqRes ? groqRes.delta : pick.delta, groqRes ? `⚡ ${groqRes.log}` : pick.log);
      busy = false;
    });
  });

  document.getElementById('sim-custom-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const input = document.getElementById('sim-custom-input');
    const txt = input?.value.trim();
    if (!txt) return;
    input.value = '';
    const sc = SCENARIOS[week];
    busy = true;
    if (simGroqKey) {
      if (logEl) logEl.textContent = '⚡ Groq scoring your custom PM call...';
      const groqRes = await evaluateWithGroq(sc, txt);
      if (groqRes) {
        await applyOutcome(groqRes.delta, `⚡ ${groqRes.log}`);
        busy = false;
        return;
      }
    }
    // Deterministic fallback for custom text without Groq key
    const hasGuard = /rule|rag|test|rca|cut|3|spread|cit/i.test(txt);
    const delta = hasGuard ? { growth: +8, trust: +15, vel: +4, arr: +10 } : { growth: +10, trust: +4, vel: +6, arr: +6 };
    await applyOutcome(delta, `Custom PM Call ("${txt}") executed — stakeholders aligned on next sprint.`);
    busy = false;
  });

  function resetSim() {
    week = 0;
    metrics = { growth: 55, trust: 55, vel: 55, arr: 55 };
    stage.hidden = false;
    verdict.hidden = true;
    if (deltaStrip) deltaStrip.hidden = true;
    if (logEl) logEl.textContent = 'Week 1 — Resolve the stakeholder conflict below.';
    playTick(600);
    renderWeek();
  }

  document.getElementById('sim-reset-btn')?.addEventListener('click', resetSim);
  document.getElementById('sim-again-btn')?.addEventListener('click', resetSim);
  document.getElementById('sim-share-btn')?.addEventListener('click', async () => {
    const avg = Math.round((metrics.growth + metrics.trust + metrics.vel + metrics.arr) / 4);
    const txt = `PM Simulator Quarter: ${avg}% Health (📈${metrics.growth}% · 🛡️${metrics.trust}% · ⚡${metrics.vel}% · 💰${metrics.arr}%)\nPlay at https://sahiljain23.netlify.app/#pm-game`;
    try { await navigator.clipboard.writeText(txt); } catch {}
    playTick(760);
    showToast('Copied Quarter Report!');
  });

  renderWeek();
})();

// Confetti Burst + Character Reaction Popups + Keyboard Play (1/2/3)
function launchConfetti() {
  const c = document.createElement('canvas');
  c.className = 'confetti-canvas';
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const colors = ['#60a5fa', '#22c55e', '#f59e0b', '#ec4899', '#a78bfa'];
  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * c.width,
    y: -20 - Math.random() * 120,
    vx: (Math.random() - 0.5) * 4,
    vy: 3 + Math.random() * 4,
    size: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI,
  }));
  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 0.08;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    frames += 1;
    if (frames < 110) requestAnimationFrame(tick);
    else c.remove();
  }
  requestAnimationFrame(tick);
}

// Hook character reaction badges & confetti into PM Simulator
(() => {
  const simVerdict = document.getElementById('sim-verdict');
  const simStage = document.getElementById('sim-stage');
  const conflictMsgs = [...document.querySelectorAll('#sim-conflict .conflict-msg')];
  if (!simVerdict || !simStage) return;

  const obs = new MutationObserver(() => {
    if (!simVerdict.hidden) {
      const rank = document.getElementById('sim-rank')?.textContent || '';
      if (!rank.includes('FAILED')) launchConfetti();
      else {
        document.getElementById('pm-game')?.classList.add('is-shaking');
        setTimeout(() => document.getElementById('pm-game')?.classList.remove('is-shaking'), 400);
      }
    }
  });
  obs.observe(simVerdict, { attributes: true, attributeFilter: ['hidden'] });

  document.querySelectorAll('[data-sim-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      conflictMsgs.forEach((m, i) => {
        m.querySelector('.char-react')?.remove();
        const badge = document.createElement('span');
        badge.className = 'char-react';
        badge.textContent = i === 0 ? '👀 Watching...' : '⚡ Reacting!';
        m.appendChild(badge);
        setTimeout(() => badge.remove(), 1100);
      });
    });
  });

  document.addEventListener('keydown', (e) => {
    if (document.activeElement?.tagName === 'INPUT') return;
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      document.querySelector(`[data-sim-pick="${Number(e.key) - 1}"]`)?.click();
    }
  });
})();
