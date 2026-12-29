// Read the Room: runs the meetings. Drawing is in doodles.js, votes are in rules.js, words are in scenarios.js.
(() => {
  const BACKEND = window.BOARDROOM_BACKEND || 'https://resume-jjq6.onrender.com';
  const URL_ = 'https://sahiljain23.netlify.app/game.html';
  const PREVIEW = Boolean(window.BOARDROOM_PREVIEW); // a hosted preview can't download files or reach the backend
  const { CAST, SCENARIOS } = window.BoardroomData, R = window.BoardroomRules, { Stage, ORDER } = window.Doodles;
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k === 'on') Object.entries(v).forEach(([n, f]) => e.addEventListener(n, f)); else if (k === 'style') Object.entries(v).forEach(([n, x]) => e.style.setProperty(n, x)); else e.setAttribute(k, v === true ? '' : v); });
    kids.flat().forEach((c) => { if (c != null && c !== false) e.append(c); }); return e;
  }

  /* ---------- lines that work in any meeting ---------- */
  const VOTE = {
    liked: { maya: 'Yes! Obviously yes.', arjun: 'Yes. I would have said so anyway.', kabir: 'Yes. I can sell that.', riya: 'Yes from me.', meera: 'Yes. I am as surprised as you are.' },
    heard: { maya: 'You asked what I was worried about. Yes.', arjun: 'You listened to the dull part. Yes.', kabir: 'You gave me something I can say out loud. Yes.', riya: 'You asked, and it shows. Yes.', meera: 'You dealt with my worry. That never happens. Yes.' },
    convinced: { maya: 'Fine. The evidence got me. Yes.', arjun: 'The numbers hold up. Yes.', kabir: 'You changed my mind. Don\'t make a thing of it. Yes.', riya: 'I came in unsure. Now, yes.', meera: 'I checked it twice. Yes.' },
    ignored: { maya: 'You asked me, and then did the opposite. No.', arjun: 'I told you something useful. This isn\'t it. No.', kabir: 'I told you what I needed. No.', riya: 'You nodded when I said it. You nodded! No.', meera: 'I will be writing down that you knew. No.' },
    distrust: { maya: 'You lost me earlier. No.', arjun: 'I stopped listening at the last slide. No.', kabir: 'I am not sure you believe it. No.', riya: 'Something about today felt off. No.', meera: 'I don\'t trust how we got here. No.' },
    unasked: { maya: 'Nobody asked me. So, no.', arjun: 'There is something you should have asked me. No.', kabir: 'Not yet convinced. No.', riya: 'You didn\'t ask what I thought. No.', meera: 'I had a question. Nobody wanted it. No.' },
    unsure: { maya: 'I want to. I can\'t. No.', arjun: 'Close. Still no.', kabir: 'Nearly. No.', riya: 'I hear it. I don\'t feel it. No.', meera: 'Almost. Almost is a no.' },
  };
  const REPLY = {
    good: { maya: 'Okay. That I can work with.', arjun: 'That is a real sentence with a real plan in it. Thank you.', kabir: 'Good. Keep going.', riya: 'Yes. Say it exactly like that to customers.', meera: 'You mentioned the risk before I did. I feel seen.' },
    rude: { maya: 'Wow. Okay.', arjun: 'I am going to look at my laptop now.', kabir: 'Not in this room.', riya: 'That was unkind, and also not a plan.', meera: 'I have written that down word for word.' },
    vague: { maya: 'And that means what, by when?', arjun: 'I understood all of the words separately.', kabir: 'Is there a decision in there?', riya: 'Can you say that as if to a person?', meera: 'Do you have proof, or only posture?' },
    thin: { maya: 'Is that it?', arjun: 'Short. I respect it. I learned nothing.', kabir: 'Go on.', riya: 'We are listening. There can be more.', meera: 'I will wait.' },
  };
  const GRUDGE = { maya: 'I remember last time. You asked me, then ignored me.', arjun: 'Good morning. I have not forgotten last time.', kabir: 'Last time you didn\'t have me. Do better.', riya: 'I am still a bit cross about last time.', meera: 'I kept the notes from last time. All of them.' };
  const WARM = { maya: 'Oh good, it\'s you. You actually listen.', arjun: 'You again. That is a compliment.', kabir: 'Last time went well. Do that.', riya: 'I saved you the good chair.', meera: 'I trust you slightly. Don\'t tell people.' };

  /* ---------- memory ---------- */
  let save = { memory: {}, done: {} };
  try { const s = JSON.parse(localStorage.getItem('read-the-room-1')); if (s && s.memory && s.done) save = s; } catch {}
  const keep = () => { try { localStorage.setItem('read-the-room-1', JSON.stringify(save)); } catch {} };

  /* ---------- sound ---------- */
  let audio = null, soundOn = true;
  function tone(f, d, type = 'sine', vol = 0.05, to) { const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d); }
  function noise(d, freq, vol) { const n = Math.floor(audio.sampleRate * d), b = audio.createBuffer(1, n, audio.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(audio.destination); s.start(); }
  function sound(name, v) {
    if (!soundOn || !audio || audio.state !== 'running') return;
    if (name === 'blip') tone(v * (0.9 + Math.random() * 0.25), 0.07, 'triangle', 0.045);
    if (name === 'step') noise(0.05, 260, 0.16);
    if (name === 'door') { noise(0.12, 500, 0.12); tone(180, 0.18, 'sawtooth', 0.012, 240); }
    if (name === 'sit') noise(0.09, 180, 0.2);
    if (name === 'slam') { noise(0.22, 120, 0.9); tone(90, 0.2, 'sine', 0.25, 40); }
    if (name === 'paper') noise(0.25, 3200, 0.12);
    if (name === 'scratch') { noise(0.18, 2600, 0.06); }
    if (name === 'yes') { tone(520, 0.12, 'triangle', 0.09); setTimeout(() => tone(780, 0.18, 'triangle', 0.09), 90); }
    if (name === 'no') tone(210, 0.28, 'triangle', 0.11, 130);
    if (name === 'win') [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.28, 'triangle', 0.09), i * 110));
    if (name === 'lose') [330, 294, 247].forEach((f, i) => setTimeout(() => tone(f, 0.35, 'triangle', 0.08), i * 190));
  }
  addEventListener('pointerdown', () => { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {} }, true);
  $('sound').onclick = () => { soundOn = !soundOn; $('sound').textContent = soundOn ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', soundOn); };

  /* ---------- stage ---------- */
  let mode = 'home', tab = 'ask';
  const stage = new Stage($('stage'), { onSound: sound }); stage.calm = calm;
  const talk = $('transcript');
  function resize() {
    const W = document.documentElement.clientWidth, tall = W < 700, w = tall ? 760 : 1200, hh = tall ? 780 : 640;
    // The room takes what's left after the controls, so a meeting fits on one screen.
    const playing = mode !== 'home' && mode !== 'end', room = innerHeight - 48 - (W < 640 ? (mode === 'choose' ? 440 : 352) : W < 900 ? 330 : 356);
    const max = playing ? Math.max(W < 640 ? (mode === 'choose' ? 150 : 210) : 230, room) : mode === 'end' ? Math.max(170, innerHeight * (W < 900 ? 0.26 : 0.34)) : Math.max(210, innerHeight * (tall ? 0.38 : W < 900 ? 0.34 : 0.4)), ch = Math.min(max, (W * hh) / w);
    $('stage').style.width = W + 'px'; $('stage').style.height = ch + 'px';
    if (stage.L.w !== w || stage.L.h !== hh) stage.layout(w, hh); else stage.fit();
  }
  addEventListener('resize', resize); resize();
  let last = 0;
  function frame(t) { const dt = (t - last) / 1000; last = t; if (!window.BOARDROOM_MANUAL) { stage.tick(dt > 0 ? dt : 0.016); stage.draw(); } requestAnimationFrame(frame); }
  stage.onLine = (who, text) => { if (mode === 'home') return; const p = h('p', null, h('b', { style: { '--c': who === 'you' ? '#c9b8ff' : (CAST[who] || { color: '#ffe15c' }).color } }, who === 'you' ? 'You' : (CAST[who] || { name: 'Lalaji' }).name), ' ', text); talk.append(p); while (talk.children.length > 3) talk.firstChild.remove(); };
  const point = (e) => { const r = $('stage').getBoundingClientRect(); return stage.personAt((e.clientX - r.left) / stage.cssk - stage.pad, (e.clientY - r.top) / stage.cssk); };
  $('stage').addEventListener('click', (e) => { if (stage.skip()) return; if (mode === 'moves') { const id = point(e); if (id && !meeting.asked.includes(id) && R.canAfford(meeting, 'ask')) doAsk(id); } });
  $('stage').addEventListener('pointermove', (e) => { const id = mode === 'moves' ? point(e) : null; stage.hover = id && !meeting.asked.includes(id) && R.canAfford(meeting, 'ask') ? id : null; $('stage').style.cursor = stage.hover || stage.bubble ? 'pointer' : 'default'; });
  $('stage').addEventListener('pointerleave', () => { stage.hover = null; });
  addEventListener('keydown', (e) => { if (e.key === ' ' && !/^(TEXTAREA|BUTTON|A|INPUT)$/.test(document.activeElement.tagName) && stage.skip()) e.preventDefault(); });

  /* ---------- the live room ---------- */
  let live = false;
  const say = (t) => { $('status').textContent = t; };
  async function post(path, body, ms) {
    const r = await fetch(BACKEND + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(ms) });
    const d = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(d.error || 'No answer'); e.status = r.status; throw e; } return d;
  }
  async function wake() {
    const scripted = 'The AI is asleep. Every episode still works.';
    if (PREVIEW) return say(scripted);
    say('Waking the AI up. You can start without it.');
    try { const r = await fetch(BACKEND + '/health', { signal: AbortSignal.timeout(70000) }); const d = await r.json(); live = Boolean(d.room); } catch { live = false; }
    say(live ? 'Live: AI answers whatever you type' : scripted);
  }

  /* ---------- running a scene ---------- */
  let scenario = null, meeting = null, outcome = null, run = 0;
  const panel = $('panel');
  function show(...kids) { const chat = mode === 'opening' || mode === 'busy'; talk.className = chat ? 'talk' : 'sr'; document.body.classList.toggle('playing', mode !== 'home' && mode !== 'end'); panel.replaceChildren(...kids); panel.scrollTop = 0; resize(); }
  const focus = (sel) => { const e = panel.querySelector(sel); if (e) { e.tabIndex = -1; e.focus({ preventScroll: true }); } };
  function scene(fn) { const id = ++run; stage.reset(); fn(() => id === run).catch((e) => { if (e.message !== 'cancelled') { console.error(e); } }); }
  const toTop = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });

  async function walkIn(order, gap = 420, hurry = 1) { const all = []; for (const id of order) { all.push(stage.enter(id, { hurry })); all[all.length - 1].catch(() => {}); await stage.wait(gap); } await Promise.all(all); }

  /* ---------- home ---------- */
  let shelf = 'lalaji';
  function home() {
    mode = 'home'; toTop();
    const list = SCENARIOS.filter((s) => (s.season || 'office') === shelf), next = list.find((s) => !save.done[s.id]) || list[0], played = Object.keys(save.done).length;
    const tab_ = (k, t) => h('button', { type: 'button', 'aria-pressed': String(shelf === k), on: { click: () => { shelf = k; home(); } } }, t);
    const tabs = h('div', { class: 'chips shelf', role: 'group', 'aria-label': 'Choose a game' }, tab_('lalaji', 'Lalaji Pro Max'), tab_('office', 'The full boardroom'));
    if (shelf === 'lalaji') {
      show(...window.LalajiMain.home(kit, tabs).filter(Boolean));
      return scene((ok) => { stage.showClock = false; stage.seatAll(); stage.player.here = false; return window.LalajiMain.banter(stage, ok); });
    }
    const special = ['A brand new story', 'Pick a world. The AI writes a meeting nobody has played before.', writer];
    show(
      h('div', { class: 'hello' },
        h('div', null, h('h1', null, 'Read the room'), h('p', null, 'You\'re the product manager. Five people want five different things, and you have 45 minutes. Being right isn\'t enough. You need three hands in the air.')),
        h('button', { class: 'go', on: { click: () => start(next) } }, played ? 'Next meeting' : 'Take the empty chair')),
      tabs,
      h('ul', { class: 'invites' }, h('li', null, h('button', { class: 'invite ai', on: { click: special[2] } }, h('strong', null, special[0]), h('span', null, special[1]))), list.map((s) => { const d = save.done[s.id]; return h('li', null, h('button', { class: 'invite', on: { click: () => start(s) } }, h('strong', null, s.title), h('span', null, s.invite), d && h('em', null, `Last time: ${d.type}`))); })));
    scene(async (ok) => {
      stage.showClock = false; stage.writeBoard('Read the room'); stage.player.here = false;
      await walkIn(['meera', 'riya', 'arjun', 'maya', 'kabir'], 380);
      for (let i = 0; ok(); i++) { const s = list[i % list.length]; for (const l of s.opening.slice(0, 4)) await stage.say(l.who, l.text, l); await stage.wait(500); }
    });
  }

  /* ---------- a new story ---------- */
  function writer() {
    let style = 'surprise'; const status = h('p', { class: 'note', role: 'status' });
    const area = h('textarea', { id: 'dilemma', maxlength: 500, 'aria-label': 'Your own problem, if you have one', placeholder: 'Optional: add your own problem. My boss wants a chatbot by Friday and nobody knows why.' });
    const go = h('button', { class: 'go', type: 'submit' }, 'Write my story');
    const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Story world' }, window.BoardroomData.STYLES.map(([k, t]) => h('button', { type: 'button', 'aria-pressed': String(k === style), on: { click: (e) => { style = k; chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); } } }, t)));
    show(h('form', { class: 'writer', on: { submit: async (e) => {
      e.preventDefault(); if (go.disabled) return;
      if (!live) { status.textContent = PREVIEW ? 'New stories need the live AI, which only runs on Sahil\'s site.' : 'The AI writer isn\'t awake yet. Try again in a minute, or play Lalaji Pro Max while you wait.'; return; }
      go.disabled = true; const at = run, jokes = ['Finding someone to blame', 'Booking a room that is already booked', 'Adding a twist', 'Teaching five people to disagree', 'Hiding the useful fact']; let j = 0;
      const tick = () => { status.textContent = jokes[j++ % jokes.length] + '. This takes about ten seconds.'; }; tick(); const timer = setInterval(tick, 3000);
      let s = null, stop = ''; for (let i = 0; i < 2 && !s && !stop; i++) { try { s = R.fromDraft((await post('/api/meeting', { dilemma: area.value.trim(), style, avoid: save.seen || [] }, 40000)).draft); } catch (err) { if (err.status === 429 || err.status === 400) stop = err.message; } }
      clearInterval(timer); go.disabled = false; if (at !== run || !go.isConnected) return;
      if (s) { save.seen = [s.title, ...(save.seen || [])].slice(0, 8); keep(); start(s); } else status.textContent = stop || 'The writer lost the plot. Press the button to try again.';
    } } }, h('h2', { class: 'title' }, 'What should go wrong today?'), chips, area, h('div', { class: 'row' }, go, h('button', { class: 'plain', type: 'button', on: { click: home } }, 'All meetings'), status)));
    focus('.title');
  }

  /* ---------- a meeting ---------- */
  const mix = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  function start(s) {
    s = { ...s, options: mix(s.options), evidence: mix(s.evidence) }; // so the answer is never in the same place
    scenario = s; meeting = R.newMeeting(s, s.own ? null : save.memory); outcome = null; mode = 'opening'; toTop(); tab = 'ask'; talk.replaceChildren();
    const skip = h('button', { class: 'go' }, 'Skip to my turn');
    show(h('div', { class: 'wait' }, h('div', null, h('h2', null, s.title), h('p', null, s.invite)), skip));
    scene(async (ok) => {
      let skipped = false; skip.onclick = () => { skipped = true; stage.speed = 1; ++run; stage.reset(); stage.seatAll(); stage.writeBoard(s.board); stage.boardT = 1; turn(); };
      stage.minutes = R.MINUTES; stage.player.here = false; stage.speed = 1;
      await stage.wait(250); stage.writeBoard(s.board);
      await walkIn(['meera', 'riya', 'arjun', 'maya'], 430); await walkIn(['kabir']); stage.player.here = true; ORDER.forEach((id) => { stage.people[id].lookTo = 0; }); await stage.wait(650);
      const felt = s.own ? null : ORDER.filter((p) => save.memory[p]).sort((a, b) => save.memory[a] - save.memory[b])[0];
      if (felt) { const bad = save.memory[felt] < 0; await stage.say(felt, (bad ? GRUDGE : WARM)[felt], { mood: bad ? 'cross' : 'happy', act: bad ? 'point' : null }); }
      for (const l of s.opening) { const m = { slam: 'cross', facepalm: 'worried', shrug: 'worried', point: 'cross' }[l.act] || 'calm'; if (l.act === 'slam') stage.emote(l.who, 'angry'); await stage.say(l.who, l.text, { ...l, mood: m }); }
      if (!skipped && ok()) turn();
    });
  }

  function turn() {
    mode = 'moves'; ORDER.forEach((id) => { stage.people[id].lookTo = 0; }); stage.minutes = meeting.minutes;
    if (scenario.twist && !meeting.twisted && meeting.asked.length + meeting.shown.length + meeting.spoken.length >= 2) return twist(scenario.twist);
    if (meeting.minutes < R.COST.ask) return timeUp();
    const canAsk = R.canAfford(meeting, 'ask'), canShow = R.canAfford(meeting, 'show');
    const area = h('textarea', { id: 'speech', maxlength: 400, 'aria-label': 'What you say', placeholder: 'What if we' });
    const speakBtn = h('button', { class: 'go', type: 'submit', disabled: !canShow }, 'Say it');
    const vote_ = () => h('button', { class: 'go vote', on: { click: choose } }, 'Call the vote');
    const box = h('div', { class: 'moves', 'data-tab': tab });
    const tabs = h('div', { class: 'tabs' }, [['ask', 'Ask'], ['show', 'Show'], ['say', 'Say']].map(([k, t]) => h('button', { type: 'button', 'aria-pressed': String(k === tab), on: { click: (e) => { tab = box.dataset.tab = k; tabs.querySelectorAll('[aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); } } }, t)), vote_());
    box.append(tabs,
      h('div', { class: 'ask' }, h('h2', null, 'Ask someone, privately'), h('p', null, '5 minutes each'),
        h('div', { class: 'stack' }, ORDER.map((id) => { const done = meeting.asked.includes(id); return h('button', { class: `person ${done ? 'done' : canAsk ? '' : 'broke'}`, style: { '--c': CAST[id].color }, disabled: done || !canAsk, on: { click: () => doAsk(id) } }, h('b', null, `${CAST[id].name}, ${CAST[id].role}`), h('small', null, done ? scenario.truths[id].note : `Wants ${CAST[id].wants}`)); }))),
      h('div', { class: 'show' }, h('h2', null, 'Put something on the table'), h('p', null, '10 minutes each. Not all of it helps you.'),
        h('div', { class: 'stack' }, scenario.evidence.map((e) => { const done = meeting.shown.includes(e.id); return h('button', { class: `proof ${done ? 'done' : canShow ? '' : 'broke'}`, disabled: done || !canShow, on: { click: () => doShow(e) } }, h('b', null, e.title), done && h('small', { title: e.text }, e.text)); }))),
      h('form', { class: 'speak', on: { submit: (ev) => { ev.preventDefault(); const t = area.value.trim(); if (t && canShow) doSpeak(t); } } }, h('div', null, h('h2', null, 'Say it in your own words'), h('p', null, '10 minutes. Name a worry and your fix.')), area, h('div', { class: 'row' }, speakBtn, vote_())));
    show(box);
  }
  const busy = (title, text) => { mode = 'busy'; stage.hover = null; show(h('div', { class: 'wait' }, h('div', null, h('h2', null, title), h('p', null, text)), h('button', { class: 'plain', on: { click: () => stage.skip() } }, 'Next line'))); if (innerWidth < 640) toTop(); };
  function play(fn) { const id = ++run; fn(() => id === run).catch((e) => { if (e.message !== 'cancelled') console.error(e); }); }

  function doAsk(id) {
    if (mode !== 'moves' || !R.ask(meeting, id)) return; const t = scenario.truths[id]; busy(`You lean over to ${CAST[id].name}`, 'The others pretend not to listen.');
    play(async (ok) => { stage.minutes = meeting.minutes; stage.emote(id, 'secret', 1.6); await stage.say('you', pick(['What aren\'t you saying?', 'Between us, what worries you?', 'What do you know that I don\'t?', 'What would you need to say yes?']), { to: id, hold: 0.7 }); stage.people[id].mood = 'worried'; await stage.say(id, t.say); stage.people[id].mood = 'calm'; stage.emote(id, 'idea', 1.4); await stage.wait(500); if (ok()) turn(); });
  }
  function doShow(e) {
    if (mode !== 'moves' || !R.show(meeting, e.id)) return; busy(e.title, e.text);
    play(async (ok) => {
      stage.minutes = meeting.minutes; stage.putPaper(e.title); await stage.wait(700); await stage.say('you', e.text, { hold: 1.4 });
      const movers = new Set(); Object.values(e.moves || {}).forEach((m) => Object.entries(m).forEach(([p, n]) => n && movers.add(p)));
      if (e.kind === 'trap') Object.keys(e.trust || {}).forEach((p) => { stage.emote(p, 'what', 2.4); stage.people[p].mood = 'cross'; }); else movers.forEach((p) => stage.emote(p, 'idea', 2.2));
      await stage.say(e.react.who, e.react.text, { ...e.react }); if (ok()) turn();
    });
  }
  function doSpeak(text) {
    if (mode !== 'moves' || !R.canAfford(meeting, 'speak')) return; busy('You have the floor', 'Everyone is looking at you.');
    const ask = live ? post('/api/room', { said: text, title: scenario.title, situation: scenario.invite, opening: scenario.opening.map((l) => `${l.who}: ${l.text}`), shown: meeting.shown.map((id) => { const e = scenario.evidence.find((x) => x.id === id); return `${e.title}: ${e.text}`; }), heard: meeting.asked.map((p) => `${p}: ${scenario.truths[p].note}`) }, 10000).catch(() => null) : Promise.resolve(null);
    play(async (ok) => {
      ORDER.forEach((p) => { stage.people[p].lookTo = 0; }); await stage.say('you', text, { hold: 1 });
      const got = await ask; if (!ok()) return; let lines, nudges;
      if (got && Array.isArray(got.lines) && got.lines.every((l) => CAST[l.who])) { lines = got.lines; nudges = got.nudges; }
      else { const r = R.readSpeech(meeting, text); nudges = r.nudges; const who = ORDER.filter((p) => (r.tone === 'good' ? nudges[p] > 0 : nudges[p] < 0)); const ask2 = (who.length ? who : ORDER).slice().sort(() => Math.random() - 0.5).slice(0, 2); lines = ask2.map((p) => ({ who: p, text: REPLY[r.tone][p], act: r.tone === 'good' ? null : pick(['shrug', 'facepalm']) })); }
      const before = { ...meeting.trust }; R.speak(meeting, text, nudges); stage.minutes = meeting.minutes;
      ORDER.forEach((p) => { const d = meeting.trust[p] - before[p]; if (d) { stage.emote(p, d > 0 ? 'up' : 'down', 2.6); stage.people[p].mood = d > 0 ? 'happy' : 'cross'; } });
      for (const l of lines) await stage.say(l.who, l.text, { act: l.act }); if (ok()) turn();
    });
  }
  function twist(t) {
    meeting.twisted = true; busy('Hang on', t.text);
    play(async (ok) => { sound('door'); const leave = await stage.visit(t.visitor); stage.writeBoard(t.board, window.Doodles.RED); ORDER.forEach((p) => stage.emote(p, 'what', 2.2)); await stage.wait(1500); await stage.say(t.who, t.say, { act: 'facepalm' }); await leave(); await stage.say('kabir', 'Where were we? I am starting to like the quick answer.', { act: 'sip' }); stage.writeBoard(scenario.board); if (ok()) turn(); });
  }
  function timeUp() { busy('Time is up', 'Kabir is looking at the clock.'); play(async (ok) => { await stage.say('kabir', 'That\'s time. What are we voting on?', { act: 'point' }); if (ok()) choose(); }); }

  /* ---------- the vote ---------- */
  function choose() {
    if (mode !== 'moves' && mode !== 'busy') return; mode = 'choose'; let chosen = null;
    const go = h('button', { class: 'go', disabled: true, on: { click: () => chosen && vote(chosen) } }, 'Hands up'), radios = [];
    const select = (o, b) => { chosen = o; radios.forEach((r) => { r.setAttribute('aria-checked', r === b); r.tabIndex = r === b ? 0 : -1; }); go.disabled = false; };
    show(h('h2', { class: 'title', style: { 'font-size': '30px' } }, 'What are you asking them to agree to?'),
      h('p', { class: 'note' }, meeting.asked.length ? 'Your read is only as good as your questions. A question mark means you never asked.' : 'You haven\'t asked anyone, so you have no idea how this will go.'),
      h('div', { class: 'choose', role: 'radiogroup', 'aria-label': 'Decision' }, scenario.options.map((o, i) => {
        const b = h('button', { class: 'choice', role: 'radio', 'aria-checked': 'false', tabindex: i ? -1 : 0, on: { click: () => select(o, b), keydown: (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = radios[(i + d + radios.length) % radios.length]; n.focus(); n.click(); } } } },
          h('strong', null, o.label), h('span', { class: 'read' }, ORDER.map((p) => { const a = meeting.asked.includes(p), y = a && R.support(meeting, o, p) > 0; return h('span', { class: a ? (y ? 'y' : 'n') : '' }, `${CAST[p].name} `, h('b', null, a ? (y ? 'yes' : 'no') : '?')); }))); radios.push(b); return b; })),
      h('div', { class: 'row' }, go, meeting.minutes >= R.COST.ask && h('button', { class: 'plain', on: { click: turn } }, `Not yet, I have ${meeting.minutes} minutes`)));
    focus('.title');
  }

  function vote(option) {
    const r = (outcome = R.result(meeting, option.id)); busy('Hands up', option.label);
    play(async (ok) => {
      ORDER.forEach((p) => { stage.people[p].lookTo = 0; }); await stage.say('you', option.label, { hold: 0.9 });
      stage.tally = { yes: 0, no: 0 }; await stage.wait(500);
      const order = [...r.votes].sort((a, b) => (a.who === 'kabir') - (b.who === 'kabir')); let yes = 0, no = 0;
      for (const v of order) { stage.people[v.who].vote = v.yes; v.yes ? yes++ : no++; stage.tally = { yes, no }; sound(v.yes ? 'yes' : 'no'); await stage.say(v.who, VOTE[v.why][v.who], { hold: 0.7 }); }
      await stage.wait(300);
      if (r.passed) { if (!calm) stage.confetti(); sound('win'); await stage.say('kabir', `${r.yes} to ${5 - r.yes}. Decided. Go and do it.`, { act: null }); }
      else { stage.storm = true; sound('lose'); await stage.say('kabir', r.happened.id === option.id ? 'Nobody has anything better? Then we do it anyway.' : `${r.yes} to ${5 - r.yes}. That's a no. We'll do this instead: ${r.happened.label.toLowerCase()}.`); }
      ORDER.forEach((p) => { stage.people[p].vote = null; stage.people[p].mood = r.passed ? 'happy' : 'worried'; }); stage.storm = false;
      stage.showClock = false; stage.fast = 1; stage.writeBoard('Six weeks later'); busy('Six weeks later', 'The sun goes round a few times.'); await stage.wait(calm ? 900 : 2900); stage.fast = 0; stage.sky = r.happened.quality > 80 ? 0.3 : 0.86;
      ORDER.forEach((p) => { stage.people[p].mood = r.happened.quality > 80 ? 'happy' : r.happened.quality > 44 ? 'calm' : 'worried'; if (r.happened.quality < 45) stage.emote(p, 'sweat', 6); });
      stage.writeBoard(r.happened.stat.join(' '), r.happened.quality > 80 ? window.Doodles.GREEN : window.Doodles.RED);
      if (ok()) finish(r);
    });
  }

  /* ---------- six weeks later ---------- */
  function finish(r) {
    mode = 'end'; const s = scenario, best = r.happened.id === s.best;
    if (!s.own) { save.memory = R.remember(save.memory, meeting, r); save.done[s.id] = { type: r.type.name, score: r.score }; keep(); }
    const left = SCENARIOS.filter((x) => !save.done[x.id] && x.season === s.season), next = left[0] || pick(SCENARIOS.filter((x) => x.id !== s.id));
    const weak = Object.entries(r.skills).sort((a, b) => a[1] - b[1])[0][0];
    const TIP = { listening: `You didn't ask ${r.missed.map((p) => CAST[p].name)[0] || 'enough people'}. Ask before you argue: the most useful facts are usually the awkward ones.`, evidence: 'Bring one solid piece of evidence per meeting, and leave the impressive but empty one in your bag.', judgement: 'Look for a smaller option hiding between the loud ones. It is often the one nobody has said yet.', buyin: 'Before you call a vote, count three people you know are with you. If you can\'t name them, keep asking.' };
    const coach = h('p', null, TIP[weak]);
    const names = { listening: 'Listening', evidence: 'Evidence', judgement: 'Judgement', buyin: 'Buy-in' };
    show(h('div', { class: 'end' },
      h('div', null, h('h2', { class: 'title' }, r.type.name), h('p', { class: 'lead' }, r.type.line),
        h('p', { class: 'stat' }, h('b', null, r.happened.stat[0]), r.happened.stat[1]),
        !r.passed && r.happened.id !== r.option.id && h('p', null, `Your idea lost the vote, so the team did this instead: ${r.happened.label.toLowerCase()}.`),
        h('p', null, r.happened.after), best && h('p', null, r.knewKey ? s.key.with : s.key.without),
        h('div', { class: 'coach' }, h('b', null, 'For next time'), coach)),
      h('div', null, h('div', { class: 'bars' }, Object.entries(r.skills).map(([k, v]) => h('div', null, h('span', null, names[k]), h('span', null, `${v} of 100`), h('i', { style: { '--v': v + '%' } })))),
        r.missed.length ? h('details', { class: 'missed' }, h('summary', null, `What ${r.missed.length === 1 ? 'one person' : r.missed.length + ' people'} never told you`), h('ul', null, r.missed.map((p) => h('li', null, h('b', null, `${CAST[p].name}: `), s.truths[p].say)))) : h('h3', null, 'You asked all five. Nobody ever asks all five.')),
      h('div', { class: 'row' }, h('button', { class: 'go', on: { click: () => share(r) } }, 'Share your result'), h('button', { class: 'plain', on: { click: () => start(next) } }, `Next: ${next.title}`), h('button', { class: 'plain', on: { click: () => start(s) } }, 'Try this one again'), h('button', { class: 'plain', on: { click: home } }, 'All meetings'))));
    focus('.title');
    if (live) post('/api/debrief', { title: s.title, choice: r.option.label, vote: `${r.yes} to ${5 - r.yes}`, asked: meeting.asked, missed: r.missed, shown: meeting.shown.map((id) => s.evidence.find((e) => e.id === id).title), spoken: meeting.spoken, after: r.happened.after }, 10000).then((d) => { if (d.text && coach.isConnected) coach.textContent = d.text; }).catch(() => {});
  }

  /* ---------- sharing ---------- */
  function card(r, title) {
    const c = document.createElement('canvas'), st = new Stage(c, { still: true, card: true, w: 1200, h: 627 }); st.L.table = 520; st.L.seat0 = 180; st.L.gap = 210; st.calm = true; st.seatAll();
    r.votes.forEach((v) => { st.people[v.who].vote = v.yes; }); for (let i = 0; i < 50; i++) st.tick(0.04); ORDER.forEach((p) => { st.people[p].blink = 1; }); st.draw();
    st.pen.seed(300); const w = (st.pen.text(r.type.name, 60, 116, 82), st.ctx.measureText(r.type.name).width); st.pen.line([[62, 138], [62 + w / 2, 132], [60 + w, 137]], { w: 6, stroke: '#e0323c' });
    st.wrap(r.type.line, 1060, 36).forEach((l, i) => st.pen.text(l, 60, 192 + i * 46, 36, { bold: false })); st.pen.text(`${title}. Vote: ${r.yes} to ${5 - r.yes}.`, 60, 246, 28, { bold: false });
    st.pen.text('Read the Room, a boardroom game by Sahil Jain', 60, 598, 29); st.pen.text('sahiljain23.netlify.app/game.html', 1140, 598, 25, { align: 'right', bold: false }); return c;
  }

  // The whole meeting again in about 17 seconds. Used for the saved clip.
  async function clip(st, s, r) {
    const W = (ms) => st.wait(ms); st.caption = { text: '5 people. 45 minutes. 1 decision.', size: 58 }; await W(1500); st.caption = null; st.writeBoard(s.board);
    const all = []; for (const id of ['meera', 'riya', 'arjun', 'maya', 'kabir']) { const p = st.enter(id, { hurry: 1.5 }); p.catch(() => {}); all.push(p); await W(230); } await Promise.all(all); st.player.here = true; await W(300);
    for (const l of s.opening.slice(0, 4)) { if (l.act === 'slam') st.emote(l.who, 'angry'); await st.say(l.who, l.text, { ...l, hold: 0.9 }); }
    await st.say('you', r.option.label, { hold: 1 }); st.tally = { yes: 0, no: 0 }; let yes = 0, no = 0;
    for (const v of r.votes) { st.people[v.who].vote = v.yes; v.yes ? yes++ : no++; st.tally = { yes, no }; await W(430); }
    if (r.passed) st.confetti(); else st.storm = true; await W(1700); st.storm = false; st.scraps = []; st.caption = { text: r.type.name, sub: r.type.line + ' Your turn: sahiljain23.netlify.app/game.html', size: 96 }; await W(2600);
  }

  function saveFile(blob, name) { const a = h('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

  function share(r) {
    const d = $('share'), s = scenario, title = s.own ? 'My own dilemma' : s.title, c = card(r, title);
    const post_ = `I got "${r.type.name}" in Read the Room.\n\n${r.type.line}\n\nThe meeting: ${title}. The vote: ${r.yes} to ${5 - r.yes}.\n\nIt's a boardroom game for product people by Sahil Jain. Five colleagues, 45 minutes, one decision. You can be right and still lose the vote.\n\nPlay it: ${URL_}`;
    const area = h('textarea', { 'aria-label': 'Post text' }); area.value = post_; const note = h('p', { class: 'note', role: 'status' }), img = h('img', { alt: `${r.type.name}. ${r.type.line}`, src: c.toDataURL('image/png') });
    const type = window.MediaRecorder && c.captureStream && ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t));
    let recording = null;
    const clipBtn = h('button', { class: 'plain', on: { click: async () => {
      if (recording) return; const cv = h('canvas'), st = new Stage(cv, { w: 1200, h: 640 }); st.fixed = true; st.showClock = false; st.fit(); img.replaceWith(cv); clipBtn.disabled = true; note.textContent = 'Recording your meeting. Keep this open for about 20 seconds.';
      const parts = [], rec = new MediaRecorder(cv.captureStream(30), { mimeType: type, videoBitsPerSecond: 6e6 }); rec.ondataavailable = (e) => e.data.size && parts.push(e.data); let on = true, t0 = performance.now(); recording = () => { on = false; st.reset(); if (rec.state !== 'inactive') rec.stop(); };
      const loop = (t) => { if (!on) return; st.tick(Math.max(0, (t - t0) / 1000)); t0 = t; st.draw(); requestAnimationFrame(loop); }; st.draw(); rec.start(); requestAnimationFrame(loop);
      const done = await clip(st, s, r).then(() => true, () => false); if (done) { const ended = new Promise((ok) => { rec.onstop = ok; }); on = false; rec.stop(); await ended; const ext = type.includes('mp4') ? 'mp4' : 'webm'; saveFile(new Blob(parts, { type }), `read-the-room.${ext}`); note.textContent = 'Clip saved. Add it to your post as a video.'; }
      recording = null; cv.replaceWith(img); clipBtn.disabled = false;
    } } }, 'Save a video clip');
    d.replaceChildren(h('h2', { id: 'share-title', tabindex: -1, autofocus: true }, 'Share your result'), img, area, h('div', { class: 'row' },
      h('button', { class: 'go', on: { click: async () => { try { await navigator.clipboard.writeText(area.value); note.textContent = 'Text copied. Paste it into your post.'; } catch { area.select(); note.textContent = 'Press Ctrl+C or Cmd+C to copy the selected text.'; } } } }, 'Copy text'),
      !PREVIEW && h('button', { class: 'plain', on: { click: () => c.toBlob((b) => { saveFile(b, 'read-the-room.png'); note.textContent = 'Image saved. Add it to your post.'; }) } }, 'Save image'), !PREVIEW && type && clipBtn,
      h('a', { class: 'plain', target: '_blank', rel: 'noopener', href: 'https://www.linkedin.com/feed/?shareActive=true' }, 'Open LinkedIn'), h('button', { class: 'plain', on: { click: () => d.close() } }, 'Close')), note);
    d.onclose = () => { if (recording) recording(); }; d.showModal();
  }

  const kit = { start: (id) => start(SCENARIOS.find((s) => s.id === id)), h, show, focus, home, toTop, play, scene, stage, post, sound, saveFile, live: () => live, mode: (m) => { mode = m; }, confetti: () => { if (!calm) stage.confetti(); },
    crowd: (mood, emote) => ORDER.forEach((p) => { stage.people[p].mood = mood; stage.people[p].lookTo = 0; if (emote) stage.emote(p, emote, 2); }) };

  // Hooks for the render script and tests.
  window.Boardroom = { stage, clip, card, start: (id) => start(SCENARIOS.find((s) => s.id === id)), state: () => ({ mode, meeting, outcome, live }) };

  if (PREVIEW) $('home-link').setAttribute('href', 'https://sahiljain23.netlify.app/');
  const fonts = Promise.all([document.fonts.load('400 20px Kalam'), document.fonts.load('700 20px Kalam')]).catch(() => {});
  Promise.race([fonts, new Promise((ok) => setTimeout(ok, 2500))]).then(() => { home(); requestAnimationFrame(frame); });
  wake();
})();
