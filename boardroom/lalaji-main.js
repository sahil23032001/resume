// Lalaji Pro Max: watch a short scene, then give one answer. That answer decides the ending.
// Tapped answers use the written ending. Typed answers go to Groq, with a scripted ending if it is asleep.
(() => {
  const l = (who, text, act) => ({ who, text, act });
  const a = (say, grade, reply, later) => ({ say, grade, reply, later });

  const EPISODES = [
    { id: 'sick', title: 'Sick leave', board: '102°F', more: 'ask', scene: [
      l('riya', 'You look terrible. You are the same colour as the wall.', 'point'), l('arjun', 'He asked for a sick day in 2022. We still talk about him.', 'shrug'), l('kabir', 'Quiet. I can hear his slippers.', 'sip'),
      l('lalaji', 'Who is ill? Nobody is ill. I have decided.'), l('meera', 'The thermometer says 102.', 'slam'), l('lalaji', 'Then the thermometer can go home. You. What do you want to say?') ],
      answers: [
        a('I sneezed on your chair this morning.', 'good', 'My chair? Go home. Take the chair with you. Take the carpet also.', 'You rested for three days. The chair is still at your house. He visits it.'),
        a('You always say we are a family.', 'bad', 'Yes. And in my family nobody was ever ill. We did not have the budget.', 'You stayed. By Friday the whole office had it. He has declared Friday a festival.'),
        a('My body needs rest.', 'weak', 'My body needs things also. I tell it no. Lie down under your desk. That is half a rest.', 'You now have a desk on top and a bed below. HR calls it a hostel.') ], soft: /infect|spread|catch|contagious|cough|sneez|chair|everyone/i },
    { id: 'wfh', title: 'Work from home', board: 'HOME = BED', more: 'ask', scene: [
      l('maya', 'Just ask him. Say "hybrid". He likes cars.', 'stand'), l('arjun', 'Last man who asked got a webcam on his webcam.', 'facepalm'),
      l('lalaji', 'I heard the word "home". Who is thinking about home?'), l('riya', 'Everybody, sir. All the time.', 'shrug'), l('lalaji', 'I built this office with my own cousin\'s hands. Why should anyone work outside it?') ],
      answers: [
        a('If ten of us stay home, the AC bill falls by half.', 'good', 'Half? Why has nobody told me this? Go home. All of you. Who is still here? Why is the fan on?', 'The office is empty and the bill is ₹400. He sits in the dark, very happy.'),
        a('Everybody else allows it.', 'bad', 'Everybody else also has profits. Shall we copy that first?', 'You are now Head of Coming to Office. There is a badge. It is heavy.'),
        a('I focus better in my pyjamas.', 'weak', 'Then wear them here. I am a modern man.', 'Pyjama Wednesday is now compulsory. The client came on a Wednesday.') ], soft: /electric|bill|\bac\b|rent|save|tea|cost/i },
    { id: 'compoff', title: 'Comp-off', board: 'SUNDAY WAS FREE', more: 'ask', scene: [
      l('meera', 'You worked eleven hours on Sunday. I have the entry log. I have two copies.', 'slam'), l('kabir', 'He paid you in samosas. Legally that is a salary to him.', 'sip'),
      l('lalaji', 'You came on Sunday because you love us. Now I hear there is a bill for love.'), l('arjun', 'It was his birthday, sir.', 'facepalm'), l('lalaji', 'And where did he spend it? With family. So. What is the problem?') ],
      answers: [
        a('Your father said we never owe anybody anything.', 'good', 'He did say that. He said it daily. Take Tuesday. Take it now. I cannot sleep with this on my head.', 'You got Tuesday off and a signed receipt for it. He framed his copy.'),
        a('Fine. Then I won\'t work next Sunday.', 'bad', 'Next Sunday? I had not even planned next Sunday. Now I am planning it.', 'Next Sunday is a team picnic. It is at the office. Bring your laptop and a mat.'),
        a('The labour law says so.', 'weak', 'You have been talking to Meera. Everyone is always talking to Meera.', 'You got your comp-off in the form of a certificate. It says "Comp-off". It is not a day.') ], soft: /owe|debt|father|account|settle|printer|favour/i },
    { id: 'goa', title: 'Five days in Goa', board: 'GOA?!', more: 'ask', scene: [
      l('maya', 'You applied for Goa? Under your real name?', 'stand'), l('riya', 'He has already seen the hat on your desk.', 'point'), l('kabir', 'He asked me what Goa makes. I said cashews. I tried.', 'shrug'),
      l('lalaji', 'Five days. What is in Goa that is not in the meeting room? We have a plant.'), l('arjun', 'The plant is plastic, sir.', 'facepalm'), l('lalaji', 'Then it needs nobody. Learn from the plant. Why must you go?') ],
      answers: [
        a('The tickets are booked and can\'t be refunded.', 'good', 'Not even half? Go. Go tonight. Stay longer. I will not be part of such a waste.', 'He called every day to check that you were using the whole ticket. You sent him a photo of the seat.'),
        a('Come with us!', 'bad', 'I went once, in 1994. The wind took my file. We do not discuss it.', 'He came. He brought the plant. He is teaching the hotel about tube lights.'),
        a('I need to recharge.', 'weak', 'You are not a phone. And if you were, I would say you are at forty percent.', 'He has given you a charger. It is not a joke. He wants to know if it is working.') ], soft: /refund|booked|ticket|waste|client|free/i },
    { id: 'six', title: 'Leaving at 6 pm', board: 'HALF DAY?', more: 'ask', scene: [
      l('riya', 'It is five fifty-nine. Do not pick up the bag. He listens for the zip.', 'point'), l('arjun', 'I left at six once. He clapped. Slowly. For four minutes.', 'facepalm'),
      l('lalaji', 'I heard a zip.'), l('maya', 'It was my pencil case, sir!', 'stand'), l('lalaji', 'You are standing up. Are you ill, or are you taking a half day?') ],
      answers: [
        a('Aunty called. She asked when you are coming home.', 'good', 'She called you? Pack your bag. Pack mine. Walk fast. Do not look back.', 'He was home by seven. Aunty was so surprised that she asked him for ID.'),
        a('I have a life outside the office.', 'bad', 'Outside? Since when? Kabir, did we approve this?', 'Your life outside is now on the agenda. It is item four. It has an owner and it is not you.'),
        a('It is getting dark.', 'weak', 'That is why we bought tube lights. In 1998. They are still very good.', 'You left at nine. He gave you a torch, and entered it as a bonus.') ], soft: /aunty|auntie|wife|bill|light|electric|dinner/i },
    { id: 'raise', title: 'Paid in laddus', board: 'RAISE = LADDU', more: 'laddu', scene: [
      l('kabir', 'Lalaji has approved the raises. This year they are round, yellow and made of besan.', 'sip'), l('arjun', 'You built half the product. You got ten out of ten and six laddus.', 'slam'), l('meera', 'Two are missing. He has already taken the tax.', 'point'),
      l('lalaji', 'Money makes people greedy. I was telling my driver this in the new car.'), l('lalaji', 'Look at this face. Is this the face of a grateful person? Speak.') ],
      answers: [
        a('Three clients only pick up when I call.', 'good', 'Only you? Which three? The big three? Sit. Sit in my chair. Kabir, bring the cheque book. Bring the laddus back.', 'Twelve percent, and he now introduces you as "the phone".'),
        a('My friend at another company earns more.', 'bad', 'Then your friend can take you to lunch.', 'Your friend took you to lunch. Then to an interview. Lalaji asked for the box back.'),
        a('It has been two years, sir.', 'weak', 'I have been married for thirty. Nobody has given me a raise.', 'You were promoted to Senior You. The work is the same. The laddus are bigger.') ], soft: /client|replace|cost|lakh|offer|hire|revenue|saved/i },
    { id: 'chintu', title: 'Chintu, Head of AI', board: 'MEET CHINTU', more: 'chintu', scene: [
      l('kabir', 'My cousin Chintu is now Head of AI. Until Tuesday he was Head of Parking.', 'sip'), l('riya', 'His bot told a lady with a broken fridge to "manifest coldness".', 'facepalm'), l('arjun', 'He asked me for the AI password. I said there isn\'t one. He has reported me.', 'shrug'),
      l('lalaji', 'Chintu watched one full video. He tells me the support team can go on Monday.'), l('maya', 'That is eleven people, sir!', 'stand'), l('lalaji', 'You work with computers. Tell me honestly. Is he a genius?') ],
      answers: [
        a('He is. Give him one job only he can do: order tracking.', 'good', 'Only he can do it? I always knew. Call his mother. Call all the mothers.', 'Half the calls are gone, all eleven people stayed, and Chintu has his own chair. It spins.'),
        a('He doesn\'t know what AI is.', 'bad', 'Nobody knew what electricity was. Then my father bought a fan.', 'You now report to Chintu. Your first task is his password. It is "password". He has lost it.'),
        a('Let\'s wait and see, sir.', 'weak', 'I have waited. I have seen. It took four minutes.', 'By Wednesday the bot had promised nine free fridges. One of them was to you.') ], soft: /order|small|one job|help|together|track|pilot|test/i },
    { id: 'wedding', title: 'Your own wedding', board: 'LOVE CAN WAIT', more: 'leave', scene: [
      l('riya', 'You asked for two days off. For your wedding. In writing. Oh no.', 'facepalm'), l('kabir', 'He wrote back "Which is more important?" I think he wants an answer.', 'sip'), l('maya', 'It is launch day! Can you not marry on the Thursday?', 'stand'),
      l('lalaji', 'I missed my own engagement for a stock count. The stock was correct. Everybody cried.'), l('lalaji', 'You can attend by video call. We will put flowers on the laptop. Agreed?') ],
      answers: [
        a('You are at table one, sir. Next to my mother. She has questions.', 'good', 'Your mother? The one who called about the overtime? Take the week. Take two. Tell her that I smiled.', 'He danced. There is a video. Your mother has a copy, and he knows it.'),
        a('It is the happiest day of my life!', 'bad', 'Happier than the 2019 audit? We had zero errors. I will ask again. Happier?', 'You got married between two stand-ups. The priest was marked as "optional".'),
        a('Fine. I\'ll keep the laptop open.', 'weak', 'This is love. This is what they should put in films.', 'You fixed a bug during the vows. Your mother closed the laptop with her foot.') ], soft: /mother|freeze|cover|trained|aunty|table|guest/i },
    { id: 'voicenote', title: 'The 4 am voice note', board: 'WHO SAID ₹1?', more: 'whatsapp', scene: [
      l('kabir', 'At 4:12 am he sent a voice note. Eleven minutes. There is a pressure cooker in it.', 'sip'), l('arjun', 'At minute seven he says "one rupee". So now everything costs one rupee.', 'facepalm'), l('meera', 'Nine hundred orders. I did the sum twice. For the pain.', 'slam'),
      l('lalaji', 'We are selling so much! Why does nobody look proud?'), l('riya', 'We are selling fridges for one rupee, sir.', 'point'), l('lalaji', 'Who told you to do this? Somebody will answer me. You.') ],
      answers: [
        a('You said "do NOT". The cooker whistled over the "not".', 'good', 'The cooker? I told her. I told her that cooker has an attitude. From today, two people check every price.', 'No price has changed before breakfast since. The cooker has been given a written warning.'),
        a('You did, sir.', 'bad', 'Me? At four in the morning? I was asleep. I was sending voice notes.', 'He has started an inquiry. It is a voice note. It lasts nineteen minutes. It is about you.'),
        a('It was a technical error.', 'weak', 'Technical. So it is the computer. Take away its chair.', 'The computer now sits on the floor. So does Arjun, to use it.') ], soft: /cooker|not|check|two people|approve|undo|noise/i },
    { id: 'jijaji', title: 'The family discount', board: 'FAMILY RATE', more: 'jijaji', scene: [
      l('kabir', 'He is buying software from his brother-in-law. Family rate. It is four times the normal rate.', 'sip'), l('meera', 'The invoice is handwritten. It says "Software, big size".', 'slam'), l('arjun', 'I asked for a trial. He sent me a photo of a computer.', 'facepalm'),
      l('lalaji', 'Forty lakhs. He is giving us a calendar also. Sign here. Read it later.'), l('riya', 'The paper is blank, sir.', 'point'), l('lalaji', 'That is called trust. You have the pen. What is stopping you?') ],
      answers: [
        a('Let\'s give him the bigger honour: installing it in every office.', 'good', 'Bigger than selling? He will cry. He cried when we gave him a key ring. Yes. Buy the cheap one. He will install it like a king.', 'You saved thirty-one lakhs. He fitted everything in six days. The calendar is lovely.'),
        a('This looks like a scam.', 'bad', 'Scam? That man held my umbrella in 1996. For the whole monsoon.', 'You were invited to the family dinner. You were the topic.'),
        a('Can I read it first?', 'weak', 'It is blank. What will you read? You people with your reading.', 'It took five months. The software came on a pen drive. The pen drive was also blank.') ], soft: /install|honour|audit|compare|quote|respect|job/i },
    { id: 'copy', title: 'Same to same, by evening', board: 'SAME TO SAME', more: 'copy', scene: [
      l('kabir', 'He sat next to a man with an app. He took a photo of the man\'s screen. This is the brief.', 'sip'), l('riya', 'It is mostly thumb. I can design the thumb.', 'facepalm'), l('arjun', 'That app has two hundred engineers. We have six, and one is Chintu.', 'slam'),
      l('lalaji', 'I want the same. Better. Cheaper. By evening. I have already told people that it is ready.'), l('meera', 'Which people, sir?', 'point'), l('lalaji', 'The plane. I told the plane. So. How long?') ],
      answers: [
        a('What did the man on the plane love about it?', 'good', 'He said, "Now I don\'t have to remember anything." Hm. I also forget things. Make that. Only that. Forget the rest.', 'You built one reminder button by Friday. A man on a plane has taken a photo of Lalaji\'s screen.'),
        a('Two years and forty people.', 'bad', 'Two years? In two years my mother built a house and two uncles.', 'He gave the job to Chintu. It was ready by evening. It is a photo of the app.'),
        a('We can copy the design and make it green.', 'weak', 'Green. Yes. Nobody has thought of green.', 'It was live for nine hours. The lawyer\'s letter was eleven pages. He asked if we could copy the letter.') ], soft: /why|what did|who|one feature|love|need|customer/i },
    { id: 'tracker', title: 'A photo every ten minutes', board: 'SAY CHEESE', more: 'lalaji', scene: [
      l('maya', 'He wants an app that photographs us every ten minutes. For "family bonding".', 'stand'), l('riya', 'Every ten minutes? I can\'t even look at myself that often.', 'facepalm'), l('arjun', 'Three of my people have a dentist on Tuesday. Same dentist. Same time.', 'shrug'),
      l('lalaji', 'I pay sixty people and I see sixty people sitting. How do I know they are working?'), l('kabir', 'You could ask them, uncle.', 'sip'), l('lalaji', 'Then they will answer, and that is also not working. You. How will I know?') ],
      answers: [
        a('Every Friday, one page: what we finished. With ticks.', 'good', 'Ticks? Big ticks? I love a tick. Cancel the cameras. Can I hold the pen?', 'He reads the page aloud every Friday, like cricket scores. Nobody has a dentist any more.'),
        a('You should trust us.', 'bad', 'I trust you. I also trust my dog. He has a camera.', 'The camera went live. Forty people put a photo of themselves in front of it. Attendance is perfect.'),
        a('Every ten minutes is too much. Make it thirty.', 'weak', 'Thirty? You negotiate well. I am proud. And now I am suspicious.', 'You saved everyone twenty minutes, and you are the face on the poster.') ], soft: /list|page|report|tick|finish|result|output|show/i },
  ];

  const ENDS = { good: { title: 'Signed', line: 'He signed it. He even used the good pen.' }, weak: { title: 'Under review', line: 'Not a yes. Not a no. A Lalaji.' }, bad: { title: 'Rejected', line: 'He will bring this up at your farewell.' } };
  const ANY = {
    good: [['Hm. That is a point. Say it again, slowly. I want to pretend it was my idea.', 'By evening it was his idea. By Monday it was a policy. You were not invited to the photo, but you won.']],
    weak: [['I heard words. I did not hear a reason.', 'You have been asked to put it in an email. He does not read email.'], ['In 1987 I walked to work through a river. Continue.', 'He told the river story for forty minutes. Your request is still in the river.']],
    bad: [['The plant is listening to you, and the plant is embarrassed.', 'You have been moved to the desk near the door. There is no door. It is outside.'], ['I will remember this at appraisal time. I have a diary.', 'Your name is in the diary. It is underlined. It has a small drawing next to it.']],
  };
  const pick = (x) => x[Math.floor(Math.random() * x.length)];
  const mix = (x) => x.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((v) => v[1]);
  const judge = (ep, t) => /\b(stupid|idiot|shut up|toxic|useless|hate you|old man|resign|quit)\b/i.test(t) ? 'bad' : ep.soft && ep.soft.test(t) && t.trim().length > 14 ? 'good' : 'weak';

  let K, seen = {}; try { seen = JSON.parse(localStorage.getItem('lalaji-1')) || {}; } catch {}
  const keep = () => { try { localStorage.setItem('lalaji-1', JSON.stringify(seen)); } catch {} };
  const h = (...x) => K.h(...x);
  const next = (id) => { const i = EPISODES.findIndex((e) => e.id === id); const order = EPISODES.slice(i + 1).concat(EPISODES.slice(0, i + 1)); return order.find((e) => !seen[e.id]) || order[0]; };

  // the cards and the opening words for the home page
  function home(kit, tabs) {
    K = kit; const n = EPISODES.filter((e) => seen[e.id] === 'good').length, first = EPISODES.find((e) => !seen[e.id]) || EPISODES[0];
    return [h('div', { class: 'hello' }, h('div', null, h('h1', null, 'Lalaji Pro Max'), h('p', null, 'He owns the company, the pen and your Sundays. Watch what happens. Then you get one answer. Make it count.')),
      h('button', { class: 'go', on: { click: () => play(first) } }, n ? 'Next episode' : 'Face Lalaji')), tabs,
      h('ul', { class: 'eps' }, h('li', null, h('button', { class: 'ep ai', on: { click: fresh } }, 'A new episode, written by AI')),
        EPISODES.map((e) => h('li', null, h('button', { class: 'ep', on: { click: () => play(e) } }, e.title, seen[e.id] && h('em', null, ENDS[seen[e.id]].title))))),
      n > 0 && h('p', { class: 'note' }, 'Lalaji has signed ' + n + ' of ' + EPISODES.length + '.')];
  }

  async function banter(st, ok) { for (let i = 0; ok(); i++) { const e = EPISODES[i % EPISODES.length]; st.writeBoard(e.board); for (const x of e.scene.filter((y) => y.who !== 'lalaji').slice(0, 2)) await st.say(x.who, x.text, x); if (!st.visitor && i % 2 === 0) { K.sound('door'); const leave = await st.visit('boss'); await st.say('lalaji', e.scene.find((y) => y.who === 'lalaji').text); await leave(); } await st.wait(400); } }

  function play(ep) {
    K.mode('busy'); K.toTop(); let skipped = false;
    const skip = h('button', { class: 'go' }, 'Skip to my answer');
    K.show(h('div', { class: 'wait' }, h('div', null, h('h2', null, ep.title), h('p', null, 'Watch. You answer at the end.')), skip));
    K.scene(async (ok) => {
      const st = K.stage; st.speed = 1; st.showClock = false; st.seatAll(); K.crowd('calm'); st.writeBoard(ep.board); skip.onclick = () => { if (skipped) return; skipped = true; K.scene(async (ok2) => { st.showClock = false; st.seatAll(); st.speed = 6; st.writeBoard(ep.board); await st.visit('boss'); st.speed = 1; K.crowd('worried'); if (ok2()) answer(ep); }); };
      await st.wait(500);
      for (const x of ep.scene) {
        if (x.who === 'lalaji' && !st.visitor) { K.sound('door'); K.crowd('worried', 'sweat'); await st.visit('boss'); }
        if (x.act === 'slam') st.emote(x.who, 'angry'); await st.say(x.who, x.text, { act: x.act });
      }
      if (ok()) answer(ep);
    });
  }

  function answer(ep) {
    K.mode('duel'); const q = ep.scene[ep.scene.length - 1].text, area = h('textarea', { id: 'oneline', maxlength: 240, 'aria-label': 'Your own answer', placeholder: 'Or say it your own way', style: { 'min-height': '52px' } });
    const send = () => { const t = area.value.trim(); if (t) finish(ep, { say: t }); }; area.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    K.show(h('div', { class: 'writer' }, h('div', null, h('h2', { class: 'title', style: { 'font-size': '23px' } }, '“' + q + '”'), h('p', null, 'You get one answer.')),
      h('div', { class: 'stack' }, mix(ep.answers).map((x) => h('button', { class: 'proof', on: { click: () => finish(ep, x) } }, h('b', null, x.say)))),
      h('form', { class: 'write', on: { submit: (e) => { e.preventDefault(); send(); } } }, area, h('button', { class: 'go', type: 'submit' }, 'Say it'))));
  }

  function finish(ep, x) {
    K.mode('busy'); K.show(h('div', { class: 'wait' }, h('div', null, h('h2', null, 'You said it. Out loud.'), h('p', null, 'Nobody is breathing.'))));
    const ask = !x.grade && K.live() ? K.post('/api/oneline', { title: ep.title, scene: ep.scene.map((y) => y.who + ': ' + y.text), said: x.say }, 12000).catch(() => null) : Promise.resolve(null);
    K.play(async (ok) => {
      const st = K.stage; await st.say('you', x.say, { hold: 0.9 }); const got = await ask; if (!ok()) return; let r = x;
      if (!x.grade) { if (got && got.reply && got.later && ENDS[got.grade]) r = got; else { const grade = judge(ep, x.say), g = pick(ANY[grade]); r = { grade, reply: g[0], later: g[1] }; } }
      const end = ENDS[r.grade]; K.crowd('worried'); await st.wait(900); // the pause is the joke
      if (r.grade === 'good') K.crowd('happy', 'up'); else if (r.grade === 'bad') { st.shake = 1; K.sound('slam'); K.crowd('worried', 'sweat'); } else K.crowd('calm', 'what');
      await st.say('lalaji', r.reply, { hold: 1.8 }); if (!ok()) return;
      st.writeBoard(end.title, r.grade === 'good' ? window.Doodles.GREEN : window.Doodles.RED); K.sound(r.grade === 'good' ? 'win' : 'lose'); if (r.grade === 'good') K.confetti(); if (r.grade === 'bad') st.storm = true;
      await st.wait(900); if (!ok()) return; if (!ep.ai) { if (seen[ep.id] !== 'good') seen[ep.id] = r.grade; keep(); }
      K.mode('end'); const n = next(ep.id);
      K.show(h('div', { class: 'writer' }, h('div', null, h('h2', { class: 'title' }, end.title), h('p', { class: 'note' }, end.line)), h('p', { class: 'lead' }, '“' + r.reply + '”'), h('div', { class: 'coach' }, h('b', null, 'Six weeks later'), h('p', null, r.later)),
        h('div', { class: 'row' }, h('button', { class: 'go', on: { click: () => ep.ai ? fresh() : play(n) } }, ep.ai ? 'Another AI episode' : 'Next: ' + n.title), h('button', { class: 'plain', on: { click: () => share(ep, x.say, r, end.title) } }, 'Share this'), h('button', { class: 'plain', on: { click: () => again(ep) } }, 'Take it back, answer again'),
          ep.more && h('button', { class: 'plain', on: { click: () => ep.more === 'ask' ? window.AskLalaji.open(K) : K.start(ep.more) } }, ep.more === 'ask' ? 'Argue for longer' : 'Play the full meeting'), h('button', { class: 'plain', on: { click: K.home } }, 'All episodes'))));
      K.focus('.title');
    });
  }
  function again(ep) { K.stage.storm = false; K.stage.writeBoard(ep.board); K.crowd('worried'); answer(ep); }

  function share(ep, said, r, title) {
    window.AskLalaji.share(K, ep.title, title, r.grade === 'good' ? 'win' : 'lose', r.reply);
    const t = document.querySelector('#share textarea'); if (t) t.value = 'Me: "' + said + '"\n\nLalaji: "' + r.reply + '"\n\nResult: ' + title.toLowerCase() + '.\n\nSix weeks later: ' + r.later + '\n\nLalaji Pro Max is a game about the boss we have all met. You watch the scene. You get one answer.\n\nWhat would you have said? https://sahiljain23.netlify.app/game.html';
  }

  // a brand new episode from Groq
  function check(d) {
    const s = (v, n) => { const t = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); if (!t) throw new Error('empty'); return t.slice(0, n); };
    const who = ['maya', 'arjun', 'kabir', 'riya', 'meera', 'lalaji'], acts = ['stand', 'point', 'shrug', 'slam', 'facepalm', 'sip'];
    const scene = d.scene.slice(0, 7).map((x) => { if (!who.includes(x.who)) throw new Error('who'); return l(x.who, s(x.text, 150), acts.includes(x.act) ? x.act : 'shrug'); });
    if (scene.length < 4 || scene[scene.length - 1].who !== 'lalaji') throw new Error('scene');
    const answers = ['good', 'weak', 'bad'].map((g) => { const x = d.answers[g]; return a(s(x.say, 110), g, s(x.reply, 230), s(x.later, 230)); });
    return { id: 'ai', ai: true, title: s(d.title, 40), board: s(d.board, 18), scene, answers };
  }
  function fresh() {
    K.mode('home'); K.toTop(); const status = h('p', { role: 'status' }), back = h('button', { class: 'plain', on: { click: K.home } }, 'All episodes');
    K.show(h('div', { class: 'writer' }, h('h2', { class: 'title' }, 'Lalaji has had an idea'), status, h('div', { class: 'row' }, back)));
    if (!K.live()) { status.textContent = 'New episodes need the AI, and it isn\'t awake yet. Try again in a minute, or play one of the twelve.'; return; }
    const jokes = ['Counting the staff', 'Cancelling a holiday', 'Finding out who used the good pen']; let i = 0; const tick = () => { status.textContent = jokes[i++ % jokes.length] + '. This takes a few seconds.'; }; tick(); const timer = setInterval(tick, 2500);
    (async () => {
      let ep = null, msg = ''; for (let k = 0; k < 2 && !ep && !msg; k++) { try { ep = check((await K.post('/api/episode', { avoid: (seen.ai || []).concat(EPISODES.map((e) => e.title)).slice(0, 18) }, 25000)).draft); } catch (e) { if (e.status === 429) msg = e.message; } }
      clearInterval(timer); if (!status.isConnected) return; if (ep) { seen.ai = [ep.title].concat(seen.ai || []).slice(0, 6); keep(); play(ep); } else status.textContent = msg || 'He forgot the idea. Go back and try again.';
    })();
  }

  window.LalajiMain = { home, banter, play, EPISODES, judge, check };
})();
