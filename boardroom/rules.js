// The rules. No AI in here: the same moves always give the same votes, and every vote can be explained.
(function (root) {
  const PEOPLE = ['maya', 'arjun', 'kabir', 'riya', 'meera'];
  const MINUTES = 45;
  const COST = { ask: 5, show: 10, speak: 10 };
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

  function newMeeting(scenario, memory) {
    const trust = {};
    PEOPLE.forEach((p) => { trust[p] = clamp((memory && memory[p]) || 0, -1, 1); });
    return { scenario, minutes: MINUTES, asked: [], shown: [], spoken: [], trust };
  }

  const canAfford = (m, kind) => m.minutes >= COST[kind];

  function ask(m, who) {
    if (!canAfford(m, 'ask') || m.asked.includes(who)) return false;
    m.minutes -= COST.ask; m.asked.push(who); return true;
  }

  function show(m, id) {
    if (!canAfford(m, 'show') || m.shown.includes(id)) return false;
    const e = m.scenario.evidence.find((x) => x.id === id);
    if (!e) return false;
    m.minutes -= COST.show; m.shown.push(id);
    Object.entries(e.trust || {}).forEach(([p, n]) => shift(m, p, n));
    return true;
  }

  function shift(m, who, n) {
    if (PEOPLE.includes(who)) m.trust[who] = clamp(m.trust[who] + clamp(Math.round(Number(n) || 0), -1, 1), -2, 2);
  }

  // What you said out loud. The model may only suggest nudges of -1, 0 or 1 per person.
  // At most two people warm to you per speech, so a speech can't replace the homework.
  function speak(m, text, nudges) {
    if (!canAfford(m, 'speak')) return false;
    m.minutes -= COST.speak; m.spoken.push(text);
    let ups = 0;
    PEOPLE.forEach((p) => {
      const n = clamp(Math.round(Number((nudges || {})[p]) || 0), -1, 1);
      if (n > 0 && ++ups > 2) return;
      shift(m, p, n);
    });
    return true;
  }

  function support(m, option, who) {
    let s = option.lean[who] || 0;
    m.shown.forEach((id) => {
      const e = m.scenario.evidence.find((x) => x.id === id);
      s += ((e.moves || {})[option.id] || {})[who] || 0;
    });
    // Being asked matters. Being asked and then ignored matters too.
    if (m.asked.includes(who)) s += option.answers.includes(who) ? 2 : -1;
    // After the mid-meeting twist, the boss feels the pull of the quick answer.
    if (m.twisted && who === 'kabir' && option.id === m.scenario.popular) s += 1;
    return s + m.trust[who];
  }

  function why(m, option, who) {
    const heard = m.asked.includes(who), met = option.answers.includes(who);
    const yes = support(m, option, who) > 0;
    if (yes && heard && met) return 'heard';
    if (yes) return (option.lean[who] || 0) > 0 ? 'liked' : 'convinced';
    if (heard && !met) return 'ignored';
    if (m.trust[who] < 0) return 'distrust';
    return heard ? 'unsure' : 'unasked';
  }

  function vote(m, optionId) {
    const option = m.scenario.options.find((o) => o.id === optionId);
    const votes = PEOPLE.map((who) => ({ who, yes: support(m, option, who) > 0, why: why(m, option, who) }));
    const yes = votes.filter((v) => v.yes).length;
    return { option, votes, yes, passed: yes >= 3 };
  }

  function result(m, optionId) {
    const v = vote(m, optionId);
    const sc = m.scenario;
    const happened = v.passed ? v.option : sc.options.find((o) => o.id === sc.fallback);
    const ev = m.shown.map((id) => sc.evidence.find((e) => e.id === id));
    const strong = ev.filter((e) => e.kind === 'strong').length;
    const traps = ev.filter((e) => e.kind === 'trap').length;
    const knewKey = m.asked.includes(sc.key.who);
    const skills = {
      listening: clamp(m.asked.length * 25 + (knewKey ? 25 : 0), 0, 100),
      evidence: clamp(strong * 40 + (strong ? 20 : 0) - traps * 25, 0, 100),
      judgement: v.option.quality,
      buyin: v.yes * 20,
    };
    const score = Math.round(skills.listening * 0.2 + skills.evidence * 0.2 + skills.judgement * 0.35 + skills.buyin * 0.25);
    return { ...v, happened, skills, score, knewKey, type: type(v, skills, sc), missed: PEOPLE.filter((p) => !m.asked.includes(p)) };
  }

  function type(v, s, sc) {
    const best = v.option.id === sc.best;
    if (best && v.yes === 5) return { id: 'whisperer', name: 'The Room Reader', line: 'Right answer, and all five hands went up.' };
    if (best && v.passed) return { id: 'builder', name: 'The Bridge Builder', line: 'You found the right answer and got enough people to walk across.' };
    if (best) return { id: 'prophet', name: 'The Lonely Genius', line: 'You were right. Nobody came with you.' };
    if (v.passed && v.option.quality < 40) return { id: 'pleaser', name: 'The Crowd Pleaser', line: 'Everyone agreed. That was the problem.' };
    if (v.passed) return { id: 'steady', name: 'The Safe Pair of Hands', line: 'Nothing caught fire. Something better was on the table.' };
    if (s.listening < 40) return { id: 'bull', name: 'The Lone Wolf', line: 'You called it before you asked anyone.' };
    return { id: 'brave', name: 'The Brave Try', line: 'You listened, then backed an idea the room couldn\'t.' };
  }

  // What the room remembers next time.
  function remember(memory, m, r) {
    const next = { ...(memory || {}) };
    r.votes.forEach((v) => {
      let n = 0;
      if (v.why === 'ignored' || v.why === 'distrust') n = -1;
      else if (v.why === 'heard') n = 1;
      next[v.who] = clamp((next[v.who] || 0) + n, -1, 1);
    });
    return next;
  }

  // Scripted reading of a typed speech, used when the live room is unavailable.
  function readSpeech(m, text) {
    const t = ' ' + text.toLowerCase() + ' ';
    const n = {};
    const hit = (re) => re.test(t);
    if (hit(/\b(stupid|idiot|shut up|useless|fired?|your fault|blame|nonsense|dumb)\b/)) { PEOPLE.forEach((p) => { n[p] = -1; }); return { nudges: n, tone: 'rude' }; }
    if (t.trim().length < 12) return { nudges: n, tone: 'thin' };
    if (hit(/\b(launch|users|growth|today|fast|quick|sign-?ups|revenue|deal|customers?)\b/)) n.maya = 1;
    if (hit(/\b(test|bug|load|build|engineer\w*|scope|sprint|smaller|simpl\w*|cause)\b/)) n.arjun = 1;
    if (hit(/\b(clear|understand|honest|people|trust|confus\w*|plain|experience)\b/)) n.riya = 1;
    if (hit(/\b(risk|safe|contract|regulat\w*|audit|refund|limit|ceiling|proof|prove)\b/)) n.meera = 1;
    if (hit(/\b(board|story|week|month|date|cost|decide|decision|plan)\b/)) n.kabir = 1;
    if (hit(/\b(just ship|ship it anyway|who cares|nobody will notice)\b/)) { n.meera = -1; n.arjun = -1; }
    return { nudges: n, tone: Object.values(n).some((x) => x > 0) ? 'good' : 'vague' };
  }

  // Turns a meeting written by the model into one the rules can run.
  // The model writes words and names the roles. The numbers all come from here.
  function fromDraft(d) {
    const s = (x, max) => { const v = String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); if (!v) throw new Error('missing text'); return v.length > max ? v.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : v; };
    const ACTS = ['stand', 'point', 'shrug', 'slam', 'facepalm', 'sip'];
    const act = (a) => (ACTS.includes(a) ? a : 'point');
    const who = (w) => { const k = String(w || '').toLowerCase(); if (!PEOPLE.includes(k)) throw new Error('unknown person'); return k; };
    const LEAN = {
      popular: { maya: 3, kabir: 2, riya: 1, arjun: -2, meera: -3 },
      best: { maya: -2, kabir: -1, riya: 0, arjun: 0, meera: 0 },
      careful: { maya: -3, kabir: -2, riya: 0, arjun: 2, meera: 2 },
      shortcut: { maya: 1, kabir: 1, riya: -1, arjun: -2, meera: -2 },
    };
    const QUALITY = { popular: 20, best: 95, careful: 50, shortcut: 15 };
    const ANSWERS = { popular: ['maya'], best: PEOPLE, careful: ['meera', 'arjun'], shortcut: [] };
    const roles = ['popular', 'careful', 'best', 'shortcut'];
    const options = roles.map((id) => {
      const o = (d.options || {})[id] || {};
      return { id, label: s(o.label, 90), quality: QUALITY[id], lean: LEAN[id], answers: ANSWERS[id], after: s(o.after, 220), stat: [s(o.stat_number, 12), s(o.stat_label, 48)] };
    });
    const MOVES = [
      { best: { maya: 1, kabir: 1, arjun: 1 }, popular: { kabir: -1, riya: -1 } },
      { best: { riya: 1, maya: 1, meera: 1 }, popular: { riya: -1, kabir: -1 } },
      { best: { kabir: 1, meera: 1 }, popular: { kabir: -2 } },
      { popular: { maya: 1, kabir: 1 } },
    ];
    const ev = (d.evidence || []).slice(0, 4);
    if (ev.length < 4) throw new Error('needs four pieces of evidence');
    const evidence = ev.map((e, i) => ({
      id: 'e' + i, title: s(e.title, 52), text: s(e.text, 170), kind: i === 3 ? 'trap' : 'strong', moves: MOVES[i],
      trust: i === 3 ? { arjun: -1, meera: -1 } : undefined,
      react: { who: who(e.react_who), text: s(e.react, 110), act: act(e.act) },
    }));
    const truths = {};
    PEOPLE.forEach((p) => { const t = (d.truths || {})[p] || {}; truths[p] = { say: s(t.say, 190), note: s(t.note, 64) }; });
    const opening = (d.opening || []).slice(0, 6).map((l) => ({ who: who(l.who), text: s(l.text, 130), act: act(l.act) }));
    if (opening.length < 4) throw new Error('opening too short');
    let twist = null; const w = d.twist || {};
    try { twist = { visitor: String(w.visitor), board: s(w.board, 18), text: s(w.text, 150), who: who(w.who), say: s(w.say, 120) }; } catch { /* a story still works without one */ }
    return {
      id: 'own', own: true, twist, title: s(d.title, 48), invite: s(d.invite, 120), board: s(d.board, 18),
      opening, truths, evidence, options, best: 'best', popular: 'popular', fallback: 'popular',
      key: { who: who((d.key || {}).who), with: s((d.key || {}).with, 200), without: s((d.key || {}).without, 200) },
    };
  }

  const api = { PEOPLE, MINUTES, COST, newMeeting, canAfford, ask, show, speak, shift, support, vote, result, remember, readSpeech, fromDraft };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BoardroomRules = api;
})(typeof window !== 'undefined' ? window : globalThis);
