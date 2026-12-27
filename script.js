const CASE_STUDIES = {
  cardiq: {
    tag: 'AI + FINTECH // LIVE PRODUCT',
    title: 'CardIQ — AI Credit Card Recommendation Engine',
    subtitle: 'Decision-grade credit card discovery across 50+ cards and 15+ issuers.',
    problem:
      'Credit card comparison sites overwhelm users with SEO fluff and affiliate bias, while pure LLM chatbots hallucinate fees, reward caps, and lounge eligibility.',
    solution:
      'Built a normalized, source-attributed data model spanning fees, reward multipliers, and eligibility, paired with a deterministic-first hybrid pipeline (Rules Engine + Vector RAG + LLM reasoning).',
    tradeoff:
      'Chose deterministic rules for hard eligibility and math calculations instead of letting the LLM compute rewards — trading open-ended flexibility for zero-hallucination financial accuracy.',
    impact:
      'Delivers transparent, personalized card rankings with cited reward rules across 50+ Indian credit cards.',
    url: 'https://ai-card-recommender.vercel.app',
  },
  derivai: {
    tag: 'AI + CAPITAL MARKETS // LIVE PRODUCT',
    title: 'DerivAI — Risk-Defined Options Strategy Builder',
    subtitle: 'Actionable Indian derivatives strategies tailored to account size and risk.',
    problem:
      'Retail derivatives traders often enter undefined-risk positions without understanding breakeven points, margin requirements, or max drawdown relative to their capital.',
    solution:
      'Designed an AI-assisted strategy builder generating vertical spreads and hedged structures with clear position sizing, breakeven, max profit/loss, and payoff visualization.',
    tradeoff:
      'Constrained outputs to risk-defined multi-leg structures and enforced capital-constraint filters before strategy generation, prioritizing capital preservation over exotic setups.',
    impact:
      'Helps traders evaluate risk-reward and capital fit in seconds before placing orders.',
    url: 'https://builder-stratgey.vercel.app',
  },
  ipo: {
    tag: 'FINTECH ANALYTICS // LIVE PRODUCT',
    title: 'IPO Intelligence — Real-Time Retail Analytics',
    subtitle: 'Unified NSE/BSE subscription, GMP signals, and sentiment scoring.',
    problem:
      'Retail IPO investors bounce across fragmented portals to check QIB/NII/Retail subscription ratios, Grey Market Premium (GMP), and listing-gain vs. long-term fundamentals.',
    solution:
      'Built a single decision-support view integrating NSE/BSE data, GMP signals, and a structured scoring framework backed by serverless caching.',
    tradeoff:
      'Implemented serverless response caching with tuned TTLs rather than raw real-time polling, cutting API costs while keeping decision metrics fresh.',
    impact:
      'Consolidates fragmented pre-listing signals into a fast, scannable scoring dashboard.',
    url: 'https://ipo-trackers.vercel.app',
  },
  mdtc: {
    tag: '0-TO-1 AI PRODUCT // STRATZI.AI',
    title: 'MDTC Conversational AI Booking Assistant',
    subtitle: 'End-to-end travel discovery & reservation across 60+ Maharashtra Tourism properties.',
    problem:
      'Travelers faced a fragmented 7-step multi-page web booking flow with high drop-off between destination discovery, availability checks, and final reservation.',
    solution:
      'Mapped the full booking journey and shipped a guided conversational AI assistant integrating 4 backend systems (property, availability, reservation, booking) with explicit state handling and fallback paths.',
    tradeoff:
      'Paired free-form conversational intent with structured quick-select state cards for dates and room inventory, preventing dead-end chats when live availability changes.',
    impact:
      'Collapsed completion from 7 steps to 3 and scaled to 350+ monthly bookings across 60+ properties.',
  },
  aum: {
    tag: 'ENTERPRISE FINTECH // NERVE SOLUTIONS',
    title: 'Enterprise AUM & Risk Platform Redesign',
    subtitle: 'Real-time visibility across margin utilization, MTM P&L, and compliance.',
    problem:
      'Capital markets operations and risk teams were slowed down by fragmented views across net positions, margin thresholds, and recurring support escalations.',
    solution:
      'Owned the AUM & Risk Dashboard redesign with engineering and design, standardized enterprise onboarding runbooks for 10+ clients, and instituted self-serve RCA loops.',
    tradeoff:
      'Prioritized high-frequency risk alerts and MTM P&L drill-downs over cosmetic customization, getting enterprise teams to value faster.',
    impact:
      'Cut operational response time by 40%, client time-to-go-live by 30%, and recurring support tickets by 20%.',
  },
};

// Theme toggle (Warm Dark <-> Paper Light)
const rootEl = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle?.querySelector('.theme-icon');
const themeLabel = themeToggle?.querySelector('.theme-label');

function applyTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  if (themeIcon && themeLabel) {
    themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
    themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }
}

const savedTheme = localStorage.getItem('sj-theme-v3') || 'light';
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('sj-theme-v3', next);
  });
}

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-links');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Project category filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || '').split(' ');
      const show = filter === 'all' || categories.includes(filter);
      card.classList.toggle('is-hidden', !show);
    });
  });
});

// Case study modal
const modal = document.getElementById('case-modal');
const modalTag = document.getElementById('modal-tag');
const modalTitle = document.getElementById('modal-title');
const modalSubtitle = document.getElementById('modal-subtitle');
const modalProblem = document.getElementById('modal-problem');
const modalSolution = document.getElementById('modal-solution');
const modalTradeoff = document.getElementById('modal-tradeoff');
const modalImpact = document.getElementById('modal-impact');
const modalLiveLink = document.getElementById('modal-live-link');

function openCaseModal(key) {
  const data = CASE_STUDIES[key];
  if (!data || !modal) return;

  modalTag.textContent = data.tag;
  modalTitle.textContent = data.title;
  modalSubtitle.textContent = data.subtitle;
  modalProblem.textContent = data.problem;
  modalSolution.textContent = data.solution;
  modalTradeoff.textContent = data.tradeoff;
  modalImpact.textContent = data.impact;

  if (data.url) {
    modalLiveLink.href = data.url;
    modalLiveLink.hidden = false;
  } else {
    modalLiveLink.hidden = true;
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-case]').forEach((btn) => {
  btn.addEventListener('click', () => openCaseModal(btn.dataset.openCase));
});

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeCaseModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.hidden) {
    closeCaseModal();
  }
});

// Copy email button
const copyBtn = document.getElementById('copy-email-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      const original = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Interactive MDTC Before/After Flow Simulator
const flowBtns = document.querySelectorAll('[data-flow-mode]');
const flowPanelAfter = document.getElementById('flow-panel-after');
const flowPanelBefore = document.getElementById('flow-panel-before');

flowBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.flowMode;
    flowBtns.forEach((b) => {
      const active = b.dataset.flowMode === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    if (flowPanelAfter && flowPanelBefore) {
      flowPanelAfter.hidden = mode !== 'after';
      flowPanelBefore.hidden = mode !== 'before';
    }
  });
});

// Interactive CardIQ Architecture Simulator
const archBtns = document.querySelectorAll('[data-arch-mode]');
const archPanelHybrid = document.getElementById('arch-panel-hybrid');
const archPanelLlm = document.getElementById('arch-panel-llm');

archBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.archMode;
    archBtns.forEach((b) => {
      const active = b.dataset.archMode === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    if (archPanelHybrid && archPanelLlm) {
      archPanelHybrid.hidden = mode !== 'hybrid';
      archPanelLlm.hidden = mode !== 'llm';
    }
  });
});

// Command Palette (Cmd+K / Ctrl+K)
const cmdModal = document.getElementById('cmd-modal');
const cmdTrigger = document.getElementById('cmd-trigger');

function openCmdModal() {
  if (!cmdModal) return;
  cmdModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCmdModal() {
  if (!cmdModal) return;
  cmdModal.hidden = true;
  document.body.style.overflow = '';
}

if (cmdTrigger) {
  cmdTrigger.addEventListener('click', openCmdModal);
}

document.querySelectorAll('[data-close-cmd]').forEach((el) => {
  el.addEventListener('click', closeCmdModal);
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdModal && cmdModal.hidden) openCmdModal();
    else closeCmdModal();
  }
  if (e.key === 'Escape' && cmdModal && !cmdModal.hidden) {
    closeCmdModal();
  }
});

document.querySelectorAll('[data-cmd-case]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.cmdCase;
    closeCmdModal();
    openCaseModal(key);
  });
});

const cmdCopyEmail = document.getElementById('cmd-copy-email');
if (cmdCopyEmail) {
  cmdCopyEmail.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('jainsahil676@gmail.com');
    } catch {}
    closeCmdModal();
  });
}

const cmdToggleTheme = document.getElementById('cmd-toggle-theme');
if (cmdToggleTheme) {
  cmdToggleTheme.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('sj-theme-v3', next);
    closeCmdModal();
  });
}

// Free Client-Side Portfolio Assistant (Zero API Cost)
const CHAT_KB = [
  {
    keys: ['mdtc', 'tourism', 'maharashtra', '7', '3', 'stratzi', 'booking', 'insuretech', 'crm'],
    answer:
      'At Stratzi.ai (Jun 2026–Present), Sahil shipped the MDTC conversational AI booking assistant across 60+ properties, cutting the flow from 7 steps to 3 (350+ bookings/month) across 4 backend APIs. He also scoped lead management & automation for an InsureTech CRM.',
  },
  {
    keys: ['nerve', 'aum', 'risk', 'capital', 'mtm', 'onboarding', 'ticket', 'support', '40', '30', '20'],
    answer:
      'At Nerve Solutions (Sep 2024–Apr 2026), Sahil owned the Enterprise AUM & Risk Dashboard redesign (-40% ops response time), standardized onboarding for 10+ enterprise clients (-30% time-to-go-live), and cut support tickets by 20% via self-serve & RCA.',
  },
  {
    keys: ['cardiq', 'card', 'credit', 'rag', 'llm', 'hallucination', 'deterministic'],
    answer:
      'CardIQ (ai-card-recommender.vercel.app) covers 50+ Indian credit cards across 15+ issuers. It uses a deterministic rules engine first for eligibility & reward math, paired with Vector RAG + LLM for cited explanations — preventing financial hallucinations.',
  },
  {
    keys: ['derivai', 'options', 'derivatives', 'strategy', 'hedge', 'spread'],
    answer:
      'DerivAI (builder-stratgey.vercel.app) generates risk-defined Indian derivatives strategies (vertical spreads & hedges) calibrated to position sizing, breakeven, max profit/loss, and capital constraints.',
  },
  {
    keys: ['ipo', 'nse', 'bse', 'gmp', 'retail'],
    answer:
      'IPO Intelligence (ipo-trackers.vercel.app) is a live retail investment analytics app combining NSE/BSE subscription data, GMP signals, and a scoring framework with serverless caching.',
  },
  {
    keys: ['solytics', 'devops', 'security', 'terraform', 'bash', 'aws'],
    answer:
      'As an IT Security & DevOps Intern at Solytics Partners (Aug 2023–May 2024), Sahil built Bash/PowerShell automation (-40% manual effort) and provisioned AWS infra with Terraform (+15% hybrid uptime).',
  },
  {
    keys: ['skill', 'sql', 'ab', 'a/b', 'api', 'jira', 'prd', 'analytics', 'tech', 'stack'],
    answer:
      'Core toolkit: Product Discovery, PRDs, Roadmapping, SQL, Funnel Analysis, A/B Testing, REST APIs, Real-Time Pipelines, LLMs/RAG/Vector Search, AWS/Azure (AZ-900), JIRA, and Confluence.',
  },
  {
    keys: ['education', 'mca', 'vit', 'mumbai', 'degree', 'cert', 'azure', 'az-900'],
    answer:
      'Education: MCA from VIT Chennai (2022–2024, GPA 7.94/10) and B.Sc. IT from NM College, University of Mumbai (2019–2022, CGPA 8.45/10). Certs: Microsoft Azure Fundamentals (AZ-900), GRC Masterclass, Mastercard Cybersecurity.',
  },
  {
    keys: ['location', 'bengaluru', 'bangalore', 'mumbai', 'remote', 'notice', 'ctc', 'salary', 'available', 'availability', 'hire', 'contact', 'email', 'phone', 'linkedin'],
    answer:
      'Sahil is based in Mumbai and open to Bengaluru (hybrid/onsite) or Remote (India) for APM/PM/AI PM roles. Notice period: 30 days. Reach him at jainsahil676@gmail.com or +91 8268861540.',
  },
];

const chatFab = document.getElementById('chat-fab');
const chatWidget = document.getElementById('chat-widget');
const chatClose = document.getElementById('chat-close');
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');

function toggleChat(open) {
  if (!chatWidget || !chatFab) return;
  const shouldOpen = typeof open === 'boolean' ? open : chatWidget.hidden;
  chatWidget.hidden = !shouldOpen;
  chatFab.setAttribute('aria-expanded', String(shouldOpen));
  if (shouldOpen && chatInput) chatInput.focus();
}

function appendChatMsg(text, role) {
  if (!chatMessages) return;
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function answerQuestion(query) {
  const q = query.toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const item of CHAT_KB) {
    let score = 0;
    for (const k of item.keys) {
      if (q.includes(k)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (best && bestScore > 0) return best.answer;
  return 'I only answer from Sahil’s verified profile so I don’t guess! Try asking about Stratzi.ai (MDTC), Nerve Solutions (AUM & Risk), CardIQ, DerivAI, IPO Intelligence, skills, or availability — or email jainsahil676@gmail.com.';
}

if (chatFab) chatFab.addEventListener('click', () => toggleChat());
if (chatClose) chatClose.addEventListener('click', () => toggleChat(false));

document.querySelectorAll('.chat-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const q = chip.dataset.q;
    if (!q) return;
    appendChatMsg(q, 'user');
    setTimeout(() => appendChatMsg(answerQuestion(q), 'bot'), 180);
  });
});

if (chatForm && chatInput) {
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = chatInput.value.trim();
    if (!q) return;
    chatInput.value = '';
    appendChatMsg(q, 'user');
    setTimeout(() => appendChatMsg(answerQuestion(q), 'bot'), 180);
  });
}

// Experimental Client-Side RAG + Optional Groq (Llama 3.1) Layer
const RAG_CORPUS = [
  {
    id: 'MDTC Case',
    text: 'At Stratzi.ai (Jun 2026-Present), Sahil Jain is AI Associate Product Manager. He shipped the MDTC conversational AI booking assistant for Maharashtra Tourism across 60+ properties, cutting completion from 7 steps to 3 (350+ bookings/month) and mapping user intent across 4 integrated backend systems (property, availability, reservation, booking).',
    tags: ['mdtc', 'stratzi', 'tourism', 'maharashtra', 'booking', '7', '3', 'conversational', 'api'],
  },
  {
    id: 'InsureTech CRM',
    text: 'At Stratzi.ai, Sahil scoped lead management, customer tracking, and workflow automation for an InsureTech CRM, translating stakeholder requirements into structured product specs and PRDs.',
    tags: ['insuretech', 'crm', 'stratzi', 'lead', 'automation', 'prd'],
  },
  {
    id: 'Nerve Solutions',
    text: 'At Nerve Solutions (Sep 2024-Apr 2026), Sahil was Product Associate in B2B FinTech & Capital Markets. He owned the Enterprise AUM & Risk Dashboard redesign (-40% ops response time), re-engineered onboarding for 10+ enterprise clients (-30% time-to-go-live), and cut support tickets by 20% via self-serve paths and structured RCA across MTM P&L, margin utilization, and compliance alerts.',
    tags: ['nerve', 'aum', 'risk', 'capital', 'markets', 'mtm', 'margin', 'onboarding', 'support', 'tickets', '40', '30', '20'],
  },
  {
    id: 'CardIQ',
    text: 'CardIQ (ai-card-recommender.vercel.app) is a live AI credit card recommendation engine covering 50+ cards across 15+ issuers. It uses a deterministic-first hybrid architecture (Rules Engine + Vector RAG + LLM) so fee, reward, and eligibility math never hallucinates.',
    tags: ['cardiq', 'credit', 'card', 'rag', 'llm', 'rules', 'deterministic', 'hallucination', 'vector'],
  },
  {
    id: 'DerivAI',
    text: 'DerivAI (builder-stratgey.vercel.app) is a live AI options strategy builder for Indian derivatives generating risk-defined vertical spreads and hedges calibrated to position sizing, breakeven, max profit/loss, and capital constraints.',
    tags: ['derivai', 'options', 'derivatives', 'strategy', 'hedge', 'risk', 'spread'],
  },
  {
    id: 'IPO Intelligence',
    text: 'IPO Intelligence (ipo-trackers.vercel.app) is a live retail investment analytics platform integrating NSE/BSE subscription data, GMP signals, and sentiment scoring with serverless caching.',
    tags: ['ipo', 'nse', 'bse', 'gmp', 'retail', 'analytics', 'serverless'],
  },
  {
    id: 'Solytics Partners',
    text: 'At Solytics Partners (Aug 2023-May 2024), Sahil was IT Security & DevOps Intern, building Bash/PowerShell automation (-40% manual effort) and provisioning AWS infrastructure via Terraform (+15% hybrid uptime).',
    tags: ['solytics', 'devops', 'security', 'terraform', 'aws', 'bash'],
  },
  {
    id: 'Skills & Education',
    text: 'Skills: Product Discovery, PRDs, Roadmapping, SQL, Funnel Analysis, A/B Testing, REST APIs, Real-Time Pipelines, LLMs/RAG/Vector Search, AWS/Azure (AZ-900), JIRA, Confluence. Education: MCA at VIT Chennai (2022-2024, GPA 7.94/10), B.Sc. IT at NM College, University of Mumbai (2019-2022, CGPA 8.45/10).',
    tags: ['skill', 'sql', 'ab', 'a/b', 'prd', 'jira', 'education', 'mca', 'vit', 'mumbai', 'azure', 'az-900'],
  },
  {
    id: 'Availability & Contact',
    text: 'Sahil Jain is based in Mumbai and open to Bengaluru (hybrid/onsite) or Remote (India) for APM, PM, and AI PM roles. Notice period: 30 days. Email: jainsahil676@gmail.com | Phone: +91 8268861540 | GitHub: github.com/sahil23032001.',
    tags: ['location', 'bengaluru', 'bangalore', 'mumbai', 'remote', 'notice', 'ctc', 'available', 'availability', 'contact', 'email', 'phone', 'github'],
  },
];

const RAG_STOPWORDS = new Set(['what', 'is', 'sahil', 'sahils', 'the', 'and', 'for', 'about', 'you', 'your', 'with', 'how', 'does', 'tell', 'me', 'experience']);

function retrieveRagChunks(query, topK = 3) {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !RAG_STOPWORDS.has(t));
  const scored = RAG_CORPUS.map((chunk) => {
    let score = 0;
    const hay = `${chunk.id} ${chunk.text}`.toLowerCase();
    for (const t of tokens) {
      if (chunk.tags.some((tag) => tag.includes(t) || t.includes(tag))) score += 3;
      if (hay.includes(t)) score += 1;
    }
    return { chunk, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return scored.map((x) => x.chunk);
}

const groqToggleBtn = document.getElementById('chat-groq-toggle');
const groqBar = document.getElementById('chat-groq-bar');
const groqKeyInput = document.getElementById('groq-key-input');
const groqSaveBtn = document.getElementById('groq-save-btn');
const chatModeLabel = document.getElementById('chat-mode-label');

let groqApiKey = sessionStorage.getItem('sj-groq-key') || '';

function updateGroqUi() {
  const active = Boolean(groqApiKey);
  if (groqToggleBtn) groqToggleBtn.classList.toggle('active', active);
  if (chatModeLabel) {
    chatModeLabel.textContent = active
      ? '⚡ Groq Llama 3.1 + Client RAG'
      : 'Local RAG · Deterministic ($0/mo)';
  }
}
updateGroqUi();

if (groqToggleBtn && groqBar) {
  groqToggleBtn.addEventListener('click', () => {
    groqBar.hidden = !groqBar.hidden;
    if (!groqBar.hidden && groqKeyInput) groqKeyInput.focus();
  });
}

if (groqSaveBtn && groqKeyInput) {
  groqSaveBtn.addEventListener('click', () => {
    const val = groqKeyInput.value.trim();
    groqApiKey = val;
    if (val) sessionStorage.setItem('sj-groq-key', val);
    else sessionStorage.removeItem('sj-groq-key');
    if (groqBar) groqBar.hidden = true;
    updateGroqUi();
  });
}

function appendRagMessage(text, sources, modeTag) {
  if (!chatMessages) return;
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.textContent = text;
  if (sources && sources.length > 0) {
    const src = document.createElement('div');
    src.className = 'chat-sources';
    src.textContent = `${modeTag} · Sources: ${sources.map((s) => s.id).join(', ')}`;
    div.appendChild(src);
  }
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChatQuery(query) {
  const q = query.trim().toLowerCase();
  if (/^(hi|hello|hey|yo|hola)\b/.test(q)) {
    appendRagMessage(
      'Hey! Ask me about Sahil’s PM experience (Stratzi.ai, Nerve Solutions), live builds (CardIQ, DerivAI, IPO Intelligence), or skills & availability.',
      [],
      'Deterministic RAG'
    );
    return;
  }

  const chunks = retrieveRagChunks(query, 3);
  if (chunks.length > 0) {
    const reply =
      chunks.length > 1 && /\b(all|projects|builds|experience|roles|compare|summary)\b/.test(q)
        ? `${chunks[0].text} Also: ${chunks[1].text}`
        : chunks[0].text;
    appendRagMessage(reply, chunks, 'Deterministic RAG');
  } else {
    appendRagMessage(
      'I only answer from Sahil’s verified profile so I never guess! Try asking about MDTC (Stratzi.ai), Nerve Solutions, CardIQ, DerivAI, IPO Intelligence, skills, or availability — or email jainsahil676@gmail.com.',
      [],
      'Deterministic RAG'
    );
  }
}

// Rebind chips and form to use RAG + optional Groq pipeline
document.querySelectorAll('.chat-chip').forEach((chip) => {
  const clone = chip.cloneNode(true);
  chip.parentNode.replaceChild(clone, chip);
  clone.addEventListener('click', () => {
    const q = clone.dataset.q;
    if (!q) return;
    appendChatMsg(q, 'user');
    handleChatQuery(q);
  });
});

if (chatForm && chatInput) {
  const newForm = chatForm.cloneNode(true);
  chatForm.parentNode.replaceChild(newForm, chatForm);
  const newInput = newForm.querySelector('#chat-input');
  newForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = newInput.value.trim();
    if (!q) return;
    newInput.value = '';
    appendChatMsg(q, 'user');
    handleChatQuery(q);
  });
}
