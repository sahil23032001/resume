// Ask Lalaji: one request, six chances, three signatures.
// Groq plays Lalaji and labels each thing you say good, weak or bad. The rules here count the signatures.
// Every request also has scripted lines, so the mode works when the AI is asleep.
(() => {
  const NEED = 3, CHANCES = 6;
  const CASES = [
    { id: 'sick', name: 'Sick leave', board: '102°F', soft: /cover|handover|infect|spread|catch|contagious|cough|sneez|your chair|doctor|note/i,
      intro: 'You are ill? You were fine in 2021. Speak quickly, I have a cold also and I am here.',
      lines: [
        ['I have 102 fever. I can\'t stand up.', 'weak', 'Then sit. We gave you a chair for exactly this.'],
        ['If I come in, all sixty of us will be ill by Friday.', 'good', 'Sixty sick leaves? Stay there. Do not breathe towards the building.'],
        ['Riya has my handover. Nothing will stop while I sleep.', 'good', 'You planned your fever? This is the best work you have done all year.'],
        ['I sneezed on your chair yesterday.', 'good', 'My chair? Go home. Take the chair with you.'],
        ['My body is asking for rest.', 'weak', 'My body asks for things also. I tell it no.'],
        ['You always say we are a family.', 'bad', 'Yes. And in my family nobody was ever ill. We did not have the budget.'],
      ], win: 'Fine. One day. But be sick quickly.', lose: 'Request rejected. The fever may come to the office on its own.' },
    { id: 'wfh', name: 'Work from home', board: 'HOME = BED', soft: /electric|bill|\bac\b|rent|save|finish|output|friday|list|tea|biscuit|traffic/i,
      intro: 'Work from home? Then what is this building for? I am paying for a building.',
      lines: [
        ['I lose three hours a day in traffic.', 'weak', 'I also sit in traffic. I use the time to call people in traffic.'],
        ['If ten of us stay home, the AC bill falls by half.', 'good', 'Half? Why has nobody told me this? Who else can stay home? Can everyone stay home?'],
        ['I\'ll send you a list of finished work at six.', 'good', 'A list. With ticks? I like ticks. Go on.'],
        ['I focus better in my pyjamas.', 'bad', 'I now have this picture in my head. I did not ask for this picture.'],
        ['You save eleven cups of tea per person.', 'good', 'Eleven! I knew it. I have been counting the biscuits, but not the tea.'],
        ['Everybody else allows it.', 'bad', 'Everybody else also has profits. Shall we copy that first?'],
      ], win: 'Two days a week. Camera on. If I see a pillow, I am coming there.', lose: 'Rejected. I am moving your desk closer to mine, so you feel at home.' },
    { id: 'compoff', name: 'Comp-off', board: 'SUNDAY WAS FREE', soft: /owe|debt|account|written|record|diwali|two sundays|balance|even|settle/i,
      intro: 'Comp-off? You worked on Sunday because you love us. Now you are sending me a bill for love?',
      lines: [
        ['I worked two Sundays in a row.', 'weak', 'And I noticed. I said "good". That was the payment.'],
        ['You always say we never owe anybody anything.', 'good', 'That is true. My father said that. Wait. Are you saying that I owe you?'],
        ['One day off, and the account is settled.', 'good', 'Settled. I like settled. I do not sleep when things are not settled.'],
        ['The labour law says so.', 'weak', 'You have been talking to Meera. Everyone is always talking to Meera.'],
        ['I also fixed your printer that Sunday.', 'good', 'That was you? It printed a rainbow. I kept it. Continue.'],
        ['Fine. Then I won\'t work next Sunday.', 'bad', 'Next Sunday? I had not even planned next Sunday. Now I am planning it.'],
      ], win: 'Take Tuesday. Now we are even. Do not do me any more favours.', lose: 'Rejected. You may have your Sunday back. It is from 2019 and it has already been used.' },
    { id: 'goa', name: 'Goa trip', board: 'GOA?!', soft: /booked|refund|quarter|after|ticket|money|waste|freeze|launch|sales|cover/i,
      intro: 'Goa. Five days. What is in Goa that is not in the meeting room? We have a plant. We have a fan.',
      lines: [
        ['The tickets are booked and can\'t be refunded.', 'good', 'Not refundable? Not even half? You must go. I can\'t be part of such a waste.'],
        ['I need to recharge.', 'weak', 'You are not a phone. And if you were, I would say you are at forty percent.'],
        ['I go after the launch. Arjun covers me.', 'good', 'After? With cover? You are asking like a grown-up. I do not know what to do with my face.'],
        ['I\'ll take my laptop to the beach.', 'weak', 'Sand in the laptop? That is company sand now.'],
        ['Come with us!', 'bad', 'I went to Goa once, in 1994. The wind took my file. We do not discuss it.'],
        ['There is a client in Goa. I could say hello.', 'good', 'So it is a business trip that you pay for. This is the most beautiful idea.'],
      ], win: 'Go. Five days. Bring back cashews. Bring the bill for the cashews to nobody.', lose: 'Rejected. I will put a picture of the sea near your desk. Do not look at it before six.' },
    { id: 'six', name: 'Leave at 6 pm', board: 'HALF DAY?', soft: /wife|auntie|aunty|dinner|mistake|bug|finish|done|light|electric|mother|home/i,
      intro: 'Six o\'clock? Are you taking a half day?',
      lines: [
        ['My shift ends at six.', 'weak', 'The shift ends. The love does not end.'],
        ['Everything on today\'s list is done.', 'good', 'Done? All of it? Show me. Hm. Then why is everybody else still here?'],
        ['Work done after eight has twice the mistakes.', 'good', 'Twice? So at night I am paying people to break things? Switch off the lights!'],
        ['Auntie called. She asked when you are coming home.', 'good', 'She called you? Pack your bag. Pack mine. Walk fast. Do not look back.'],
        ['I have a life outside the office.', 'bad', 'Outside? Since when? Kabir, did we approve this?'],
        ['It is getting dark.', 'weak', 'That is why we bought tube lights. In 1998. They are still very good.'],
      ], win: 'Go, go. But leave your jacket on the chair, so the others have hope.', lose: 'Rejected. Sit. I am ordering samosas. One each. Half, if there are many of us.' },
    { id: 'raise', name: 'A raise', board: 'MONEY?', soft: /client|cost|replace|hire|save|revenue|lakh|offer|number|percent|saved/i,
      intro: 'A raise? Last year I gave you a calendar. What happened to the calendar?',
      lines: [
        ['It has been two years.', 'weak', 'I have been married for thirty. Nobody has given me a raise.'],
        ['I saved the company ₹12 lakh this year.', 'good', 'Twelve? And you told nobody? You have been walking around with twelve lakhs and a normal face?'],
        ['Hiring my replacement would cost double.', 'good', 'Double. Don\'t say double. I need to sit. Give me your chair.'],
        ['My friend at another company earns more.', 'bad', 'Then your friend can take you to lunch.'],
        ['Three clients ask for me by name.', 'good', 'By name? They call me "the uncle". Fine. Fine. Keep talking.'],
        ['Money isn\'t everything, but...', 'weak', 'Stop there. That was perfect. You should have stopped there.'],
      ], win: 'Approved. Twelve percent. Tell nobody. If anyone asks, you are crying.', lose: 'Rejected. But I am giving you a new title. You are now Senior You.' },
  ];
  const ANY = {
    good: ['Hm. That is a point. I do not enjoy it, but it is a point.', 'Say that again, slowly. I want to pretend that it was my idea.', 'You have done your homework. Who told you I like homework?'],
    weak: ['I heard words. I did not hear a reason.', 'In 1987 I walked to work through a river. Continue.', 'My nephew says the same thing. Look at my nephew.'],
    bad: ['The plant is listening to you, and the plant is embarrassed.', 'I will remember this at appraisal time. I have a diary.', 'Even the fan stopped to look at you.'],
  };
  const NEAR = 'Approved. Half a day. Unpaid. And send me a photo of you resting.';
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const mix = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);

  // The rules. A good reason earns a signature. A bad one costs two chances.
  const step = (g, move) => ({ yes: g.yes + (move === 'good' ? 1 : 0), left: Math.max(0, g.left - (move === 'bad' ? 2 : 1)) });
  const read = (c, text) => /\b(stupid|idiot|shut up|toxic|useless|hate you|old man)\b/i.test(text) ? 'bad' : c.soft.test(text) && text.trim().length > 14 ? 'good' : 'weak';

  let K, c, g;
  const h = (...a) => K.h(...a);

  function open(kit) {
    K = kit; K.mode('home');
    K.show(h('div', { class: 'writer' }, h('h2', { class: 'title' }, 'What do you want from Lalaji?'),
      h('p', null, 'He owns the company, the pen and most of the biscuits. You have six chances to get three signatures.'),
      h('div', { class: 'chips', role: 'group', 'aria-label': 'Your request' }, CASES.map((x) => h('button', { type: 'button', on: { click: () => begin(x) } }, x.name))),
      h('div', { class: 'row' }, h('button', { class: 'plain', on: { click: K.home } }, 'All meetings'))));
    K.focus('.title');
  }

  function begin(x) {
    c = x; g = { yes: 0, left: CHANCES, log: [], used: [], quote: '' }; K.mode('duel'); K.toTop();
    K.show(h('div', { class: 'wait' }, h('div', null, h('h2', null, c.name), h('p', null, 'He is coming. Sit up straight.'))));
    K.scene(async (ok) => {
      const st = K.stage; st.speed = 1; st.showClock = false; st.seatAll(); st.writeBoard(c.board); K.crowd('worried'); K.sound('door');
      g.leave = await st.visit('boss'); await st.say('lalaji', c.intro); g.quote = c.intro; g.log.push(['lalaji', c.intro]); g.options = mix(c.lines).slice(0, 3); if (ok()) turn();
    });
  }

  function turn() {
    K.mode('duel'); const area = h('textarea', { id: 'plead', maxlength: 240, 'aria-label': 'Say it your own way', placeholder: 'Or say it your own way', style: { 'min-height': '52px' } });
    const send = () => { const t = area.value.trim(); if (t) speak(t); };
    area.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    K.show(h('div', { class: 'writer' }, h('div', null, h('h2', { class: 'title', style: { 'font-size': '23px' } }, '“' + g.quote + '”'), h('p', null, 'Signatures: ' + g.yes + ' of ' + NEED + '. Chances left: ' + g.left + '.')),
      h('div', { class: 'stack' }, g.options.map((o) => h('button', { class: 'proof', on: { click: () => speak(o[0], o) } }, h('b', null, o[0])))),
      h('form', { class: 'write', on: { submit: (e) => { e.preventDefault(); send(); } } }, area, h('button', { class: 'go', type: 'submit' }, 'Say it'))));
  }

  function speak(text, o) {
    K.mode('busy'); g.used.push(text);
    const ask = K.live() && !(o && o[2]) ? K.post('/api/lalaji', { ask: c.id, said: text, yes: g.yes, left: g.left, history: g.log.slice(-8).map((x) => x[0] + ': ' + x[1]) }, 10000).catch(() => null) : Promise.resolve(null);
    K.show(h('div', { class: 'wait' }, h('div', null, h('h2', null, 'Lalaji is thinking'), h('p', null, 'It is mostly breathing.')), h('button', { class: 'plain', on: { click: () => K.stage.skip() } }, 'Next line')));
    K.play(async (ok) => {
      const st = K.stage; await st.say('you', text, { hold: 0.7 }); const got = await ask; if (!ok()) return;
      const real = got && got.reply && ['good', 'weak', 'bad'].includes(got.move), move = real ? got.move : o && o[1] ? o[1] : read(c, text), reply = real ? got.reply : o && o[2] ? o[2] : pick(ANY[move]);
      const n = step(g, move); g.yes = n.yes; g.left = n.left; g.log.push(['player', text], ['lalaji', reply]); g.quote = reply;
      if (move === 'good') { K.sound('yes'); K.crowd('happy', 'up'); } else if (move === 'bad') { st.shake = 1; K.sound('slam'); K.crowd('worried', 'sweat'); } else K.crowd('calm');
      await st.say('lalaji', reply); if (!ok()) return;
      if (g.yes >= NEED) return end('win'); if (g.left <= 0) return end(g.yes === NEED - 1 ? 'near' : 'lose');
      const fresh = real && Array.isArray(got.options) ? got.options.filter((t) => !g.used.includes(t)).map((t) => [t]) : [];
      g.options = fresh.concat(mix(c.lines.filter((x) => !g.used.includes(x[0])))).slice(0, 3); turn();
    });
  }

  function end(how) {
    const st = K.stage, last = how === 'win' ? c.win : how === 'near' ? NEAR : c.lose, title = { win: 'Approved', near: 'Approved, sort of', lose: 'Rejected' }[how];
    K.play(async (ok) => {
      st.writeBoard(title, how === 'lose' ? window.Doodles.RED : window.Doodles.GREEN); K.crowd(how === 'lose' ? 'worried' : 'happy'); K.sound(how === 'lose' ? 'lose' : 'win'); if (how === 'win') K.confetti(); if (how === 'lose') st.storm = true;
      await st.say('lalaji', last, { hold: 1.6 }); if (!ok()) return; if (g.leave) g.leave().then(() => { st.storm = false; }).catch(() => {});
      K.mode('end'); const best = g.log.filter((x) => x[0] === 'lalaji').map((x) => x[1]).slice(1).filter((x) => x.length < 120).pop() || last;
      K.show(h('div', { class: 'writer' }, h('div', null, h('h2', { class: 'title' }, c.name + ': ' + title.toLowerCase()), h('p', { class: 'lead' }, '“' + last + '”'), h('p', { class: 'note' }, 'You got ' + g.yes + ' of ' + NEED + ' signatures. ' + (how === 'win' ? 'The office will talk about this for years.' : 'What works on him: a number, a plan, or something he is afraid of losing.'))),
        h('div', { class: 'row' }, h('button', { class: 'go', on: { click: () => share(title, how, best) } }, 'Share the verdict'), h('button', { class: 'plain', on: { click: () => begin(c) } }, 'Ask again'), h('button', { class: 'plain', on: { click: () => open(K) } }, 'Ask for something else'), h('button', { class: 'plain', on: { click: K.home } }, 'All meetings'))));
      K.focus('.title');
    });
  }

  function card(title, how, quote) {
    const cv = document.createElement('canvas'), D = window.Doodles, st = new D.Stage(cv, { still: true, card: true, w: 1200, h: 627 });
    Object.assign(st.L, { table: 520, lip: 627, seat0: 150, gap: 150 }); st.calm = true; st.seatAll(); D.ORDER.forEach((p) => { st.people[p].mood = how === 'lose' ? 'worried' : 'happy'; });
    for (let i = 0; i < 40; i++) st.tick(0.04); D.ORDER.forEach((p) => { st.people[p].blink = 1; }); st.visitor = { kind: 'boss', x: 0, going: false }; st.visitorScale = 2; st.visitor.x = 1010; st.draw();
    const p = st.pen; p.seed(300); p.text(c.name + ':', 60, 92, 50); p.text(title, 60, 170, 80, { color: how === 'lose' ? D.RED : D.GREEN });
    st.wrap('“' + quote + '”', 760, 34).slice(0, 3).forEach((l, i) => p.text(l, 60, 232 + i * 43, 34, { bold: false })); p.text('Ask Lalaji, in Read the Room by Sahil Jain', 60, 600, 27); return cv;
  }

  function share(title, how, quote) {
    const d = document.getElementById('share'), cv = card(title, how, quote), url = 'https://sahiljain23.netlify.app/game.html';
    const area = h('textarea', { 'aria-label': 'Post text' }), note = h('p', { class: 'note', role: 'status' });
    area.value = 'I asked Lalaji for: ' + c.name.toLowerCase() + '.\n\nHis answer: ' + title + '.\n\n"' + quote + '"\n\nLalaji is an AI boss who has never approved a leave without a fight. Six chances, three signatures.\n\nTry yours: ' + url;
    d.replaceChildren(h('h2', { id: 'share-title', tabindex: -1, autofocus: true }, 'Share the verdict'), h('img', { alt: c.name + ': ' + title + '. ' + quote, src: cv.toDataURL('image/png') }), area,
      h('div', { class: 'row' }, h('button', { class: 'go', on: { click: async () => { try { await navigator.clipboard.writeText(area.value); note.textContent = 'Text copied. Paste it into your post.'; } catch { area.select(); note.textContent = 'Press Ctrl+C or Cmd+C to copy the selected text.'; } } } }, 'Copy text'),
        h('button', { class: 'plain', on: { click: () => cv.toBlob((b) => { K.saveFile(b, 'ask-lalaji.png'); note.textContent = 'Image saved. Add it to your post.'; }) } }, 'Save image'),
        h('a', { class: 'plain', target: '_blank', rel: 'noopener', href: 'https://www.linkedin.com/feed/?shareActive=true' }, 'Open LinkedIn'), h('button', { class: 'plain', on: { click: () => d.close() } }, 'Close')), note);
    d.showModal();
  }

  window.AskLalaji = { share: (kit, name, title, how, quote) => { K = kit; c = { name }; share(title, how, quote); }, open, CASES, step, read, NEED, CHANCES };
})();
