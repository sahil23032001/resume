// Extra story: a seventh meeting, the mid-meeting twists, and the doodles that walk across the table.
(() => {
  const D = window.BoardroomData, S = window.Doodles.Stage;

  D.SCENARIOS.splice(1, 0, {
    id: 'lalaji', title: 'Lalaji Pro Max', invite: 'The founder wants an app that photographs staff every ten minutes. He calls it "family bonding".', board: 'Sunday also?',
    opening: [
      { who: 'kabir', text: 'Lalaji wants the staff tracker live on Monday. A photo of everyone, every ten minutes.', act: 'sip' },
      { who: 'riya', text: 'Every ten minutes? I can\'t even look at myself that often.', act: 'facepalm' },
      { who: 'maya', text: 'We could sell it! "Attendance Pro Max. Because we are a family."', act: 'stand' },
      { who: 'arjun', text: 'My family also shouts at me on Sundays. But they feed me.', act: 'shrug' },
      { who: 'meera', text: 'Last week he cut half a day\'s pay for a long lunch. It was a funeral.', act: 'slam' },
      { who: 'kabir', text: 'He is on his way up. He takes the stairs, to check who is in the lift. Decide.', act: 'point', to: 'maya' },
    ],
    truths: {
      maya: { say: 'I showed the tracker to two clients. Both asked, very gently, if we were all right.', note: 'Two clients saw the tracker and got worried.' },
      arjun: { say: 'Three of my best people have a dentist on Tuesday. Same dentist. Same time. It is an interview.', note: 'Three engineers are about to leave.' },
      kabir: { say: 'He\'s my uncle. He told me at a wedding: "I pay sixty people and I can\'t see what they finish." He isn\'t angry. He\'s scared.', note: 'Lalaji panics because he can\'t see finished work.' },
      riya: { say: 'I timed it. We each spend an hour a day looking busy for him. I have a spreadsheet that is just colours.', note: 'An hour a day goes on looking busy.' },
      meera: { say: 'Photographing staff without proper consent is a legal problem. I emailed him. He replied with a thumbs up and a sunrise.', note: 'The tracker is a legal risk. He was told.' },
    },
    evidence: [
      { id: 'late', title: 'Late nights against finished work', text: 'Teams that stayed past nine finished 20% less. They also made twice as many mistakes.', kind: 'strong', moves: { page: { kabir: 1, arjun: 1, maya: 1 }, track: { kabir: -1, riya: -1 } }, react: { who: 'arjun', text: 'So we are paying for dinner and getting bugs.', act: 'facepalm' } },
      { id: 'exit', title: 'Six exit interviews', text: 'All six wrote the same reason: "I was watched more than I was asked."', kind: 'strong', moves: { page: { riya: 1, maya: 1, meera: 1 }, track: { riya: -2 } }, react: { who: 'riya', text: 'One of them drew him. It is quite a good drawing.', act: 'point' } },
      { id: 'cost', title: 'What it costs to replace three engineers', text: 'About ₹36 lakh and five months. The tracker saves nothing in year one.', kind: 'strong', moves: { page: { kabir: 1, meera: 1 }, track: { kabir: -2 } }, react: { who: 'kabir', text: 'Thirty-six lakhs? He will feel that in his actual body.', act: 'facepalm' } },
      { id: 'quote', title: 'A quote about hustle on a photo of a lion', text: 'It says "Sleep is for the poor". Lalaji sent it to the group at 4 am.', kind: 'trap', moves: { track: { maya: 1 } }, trust: { arjun: -1, meera: -1 }, react: { who: 'arjun', text: 'Lions sleep twenty hours a day. I looked it up at 4 am.', act: 'shrug' } },
    ],
    options: [
      { id: 'track', label: 'Switch on the tracker and call it a wellness app', quality: 10, lean: { maya: 3, kabir: 3, riya: 1, arjun: -3, meera: -3 }, answers: [], after: 'By Friday, forty people had put a photo of themselves in front of the camera. The tracker reported record attendance.', stat: ['3', 'engineers cured by the same dentist'] },
      { id: 'refuse', label: 'Refuse, and tell Lalaji so in writing', quality: 50, lean: { maya: -2, kabir: -3, riya: 1, arjun: 2, meera: 3 }, answers: ['meera', 'arjun'], after: 'You were right. He printed your email, framed it, and now shows it to new joiners as a warning.', stat: ['11', 'missed calls on Sunday'] },
      { id: 'page', label: 'Give Lalaji one page every Friday showing what got finished', quality: 95, lean: { maya: -2, kabir: -1, riya: 0, arjun: 0, meera: 0 }, answers: ['maya', 'arjun', 'kabir', 'riya', 'meera'], after: 'He reads the page aloud every Friday, like cricket scores. He has forgotten the tracker. He has started saying "well done", by accident.', stat: ['0', 'photos taken, 60 people still here'] },
      { id: 'mouse', label: 'Buy everyone a mouse that moves by itself', quality: 15, lean: { maya: 0, kabir: -2, riya: 2, arjun: 2, meera: -3 }, answers: [], after: 'Lalaji noticed that the office was very busy at 3 am. He gave the mice a bonus.', stat: ['60', 'mice, employee of the month'] },
    ],
    best: 'page', popular: 'track', fallback: 'track',
    key: { who: 'kabir', with: 'Because Kabir had told you what his uncle was really afraid of, you fixed the fear and not the attendance.', without: 'Nobody told you that Lalaji only wanted to see finished work. You found the answer by luck, and he took the credit.' },
  });

  const TWISTS = {
    lalaji: { visitor: 'boss', board: 'WE ARE FAMILY', text: 'Lalaji walks in. Across the table. "Who switched on the AC?"', who: 'kabir', say: 'Nobody make eye contact. He can smell annual leave.' },
    lounge: { visitor: 'robot', board: 'LOUNGE: YES', text: 'The adviser bot rolls in and offers everyone lounge access.', who: 'meera', say: 'It has just promised me a lounge in my own kitchen.' },
    funnel: { visitor: 'pigeon', board: 'SOLD OUT', text: 'A pigeon walks in, looks at the booking page, and leaves at step four.', who: 'riya', say: 'Even the pigeon gave up at step four.' },
    promise: { visitor: 'cake', board: 'CONGRATS TEAM', text: 'A cake arrives from the client. It says "Thanks for the login!"', who: 'arjun', say: 'They have iced the feature. It is in icing now.' },
    outage: { visitor: 'cat', board: 'STILL SLOW', text: 'The office cat walks across Arjun\'s keyboard.', who: 'arjun', say: 'Prices just got faster. Nobody touch the cat.' },
    bill: { visitor: 'robot', board: '+₹4,000', text: 'A robot rolls in to summarise this meeting. Nobody asked it to.', who: 'meera', say: 'That sentence cost us four thousand rupees.' },
    winner: { visitor: 'ghost', board: 'WHAT INSURANCE', text: 'The ghost of a customer drifts in, holding an insurance policy.', who: 'riya', say: 'She says she never ticked the box.' },
  };
  D.SCENARIOS.forEach((s) => { s.twist = TWISTS[s.id]; });

  D.STYLES = [['surprise', 'Surprise me'], ['lalaji', 'Lalaji Pro Max'], ['filmi', 'Full filmi drama'], ['space', 'Office in space'], ['haunted', 'Haunted office'], ['wedding', 'Big fat wedding'], ['cricket', 'Last over'], ['village', 'Kings and courtiers']];
  D.VISITORS = ['cat', 'robot', 'pigeon', 'ghost', 'cake', 'boss'];

  S.prototype.visit = async function (kind) {
    const v = this.visitor = { kind: D.VISITORS.includes(kind) ? kind : 'cat', t: 0, from: this.L.bl + 40, stop: this.L.w * 0.44, x: this.L.bl + 40, going: true };
    const walk = async (to, ms) => { const a = v.x; v.going = true; for (let i = 1; i <= 40; i++) { await this.wait(ms / 40); v.x = a + ((to - a) * i) / 40; if (i % 8 === 0) this.onSound('step'); } v.going = false; };
    await walk(v.stop, 1700); return () => walk(this.L.br - 60, 1300).then(() => { this.visitor = null; });
  };

  const DRAW = {
    cat(p, s, w) { const b = '#ffb877'; p.line([[-34, -26], [-52, -44], [-46, -66 + s * 4]], { w: 7 }); [[-24, w], [-12, -w], [14, w], [26, -w]].forEach(([x, k]) => p.line([[x, -16], [x + k * 7, 0]], { w: 6 })); p.oval(0, -28, 36, 17, { base: '#fff', fill: b }); p.shape([[20, -52], [22, -74], [34, -62], [46, -62], [56, -74], [58, -50], [50, -34], [30, -34]], { base: '#fff', fill: b }); p.dot(34, -51, 2.8); p.dot(46, -51, 2.8); p.line([[36, -43], [40, -40], [44, -43]], { w: 2.5 }); },
    robot(p, s, w, on) { p.oval(-18, -7, 8, 8, { base: '#fff' }); p.oval(18, -7, 8, 8, { base: '#fff' }); p.shape([[-32, -62], [32, -62], [32, -14], [-32, -14]], { sharp: true, base: '#fff', fill: '#9fd4ff' }); p.shape([[-26, -104], [26, -104], [26, -68], [-26, -68]], { sharp: true, base: '#fff', fill: '#c9b8ff' }); p.dot(-10, -87, 5); p.dot(10, -87, 5); p.line([[-9, -76], [9, -76]], { w: 3 }); p.line([[0, -104], [0, -118]], { w: 3 }); p.oval(0, -122, 5, 5, { base: on ? '#e0323c' : '#ffe15c' }); p.line([[32, -46], [48, -56 + s * 8]], { w: 5 }); },
    pigeon(p, s, w) { p.line([[-4, -16], [-4 + w * 6, 0]], { w: 3.5, stroke: '#e0323c' }); p.line([[8, -16], [8 - w * 6, 0]], { w: 3.5, stroke: '#e0323c' }); p.shape([[-48, -34], [-20, -46], [14, -46], [26, -28], [6, -12], [-18, -16]], { base: '#fff', fill: '#c9cfe9' }); const h = w * 5; p.oval(28 + h, -56, 13, 13, { base: '#fff', fill: '#8fe3b4' }); p.shape([[40 + h, -59], [54 + h, -54], [40 + h, -51]], { sharp: true, fill: '#ffe15c', off: 0 }); p.dot(31 + h, -59, 3); },
    ghost(p, s) { const y = -14 + s * 6; p.shape([[-32, y], [-34, y - 56], [-18, y - 92], [18, y - 92], [34, y - 56], [32, y], [18, y - 13], [6, y + 2], [-8, y - 13], [-20, y + 2]], { base: '#fff', fill: '#eef1ff' }); p.oval(-10, y - 62, 5, 7, { fill: '#2532a0', off: 0 }); p.oval(12, y - 62, 5, 7, { fill: '#2532a0', off: 0 }); p.oval(1, y - 42, 6, 8, { fill: '#2532a0', off: 0 }); p.shape([[30, y - 52], [62, y - 56], [64, y - 18], [34, y - 14]], { sharp: true, base: '#fff', w: 2.5 }); p.line([[40, y - 42], [56, y - 44]], { w: 2 }); p.line([[41, y - 32], [57, y - 34]], { w: 2 }); },
    cake(p, s) { p.shape([[-46, -40], [46, -40], [46, -4], [-46, -4]], { sharp: true, base: '#fff', fill: '#ff9ccb' }); p.shape([[-32, -70], [32, -70], [32, -40], [-32, -40]], { sharp: true, base: '#fff', fill: '#ffe15c' }); p.line([[-46, -26], [-30, -17], [-14, -27], [2, -17], [18, -27], [32, -17], [46, -26]], { w: 3, stroke: '#e0323c' }); [-16, 0, 16].forEach((x, i) => { p.line([[x, -70], [x, -86]], { w: 4 }); p.oval(x, -93, 3.5, 6 + s * (i % 2 ? 1 : -1), { fill: '#ffe15c', off: 0, w: 2 }); }); },
    boss(p, s, w) { p.line([[-14, -46], [-14 + w * 14, 0]], { w: 13 }); p.line([[14, -46], [14 - w * 14, 0]], { w: 13 }); p.shape([[-26, -122], [26, -122], [48, -84], [42, -42], [-42, -42], [-48, -84]], { base: '#fff', fill: '#fff3c4' }); p.line([[0, -118], [0, -46]], { w: 2.5 }); p.line([[-14, -120], [0, -96], [14, -120]], { w: 5, stroke: '#d79a00' }); p.line([[-42, -100], [-62, -78], [-48, -64]], { w: 11 }); p.line([[42, -100], [66, -118], [62, -146 + s * 6]], { w: 11 }); p.shape([[54, -166 + s * 6], [72, -166 + s * 6], [72, -140 + s * 6], [54, -140 + s * 6]], { sharp: true, base: '#fff', fill: '#9fd4ff' }); p.oval(0, -150, 31, 32, { base: '#fff' }); p.shape([[-31, -154], [-27, -178], [0, -185], [27, -178], [31, -154], [16, -170], [-16, -170]], { fill: '#2532a0', off: 0 }); p.line([[-20, -164], [-6, -157]], { w: 4.5 }); p.line([[6, -157], [20, -164]], { w: 4.5 }); p.dot(-11, -151, 3.8); p.dot(11, -151, 3.8); p.shape([[-26, -136], [-12, -144], [0, -139], [12, -144], [26, -136], [10, -132], [0, -135], [-10, -132]], { fill: '#2532a0', off: 0 }); p.oval(0, -125, 7, 3 + Math.abs(s) * 4, { base: '#e0323c', w: 2.5 }); },
  };

  S.prototype.drawVisitor = function () {
    const v = this.visitor, c = this.ctx, k = this.calm ? 0 : 1, s = Math.sin(this.T * 6) * k, w = v.going ? Math.sin(this.T * 14) * k : 0;
    c.save(); c.translate(v.x, this.L.table + (this.L.lip - this.L.table) * 0.72 - Math.abs(w) * 5); c.scale(this.visitorScale || 1.15, this.visitorScale || 1.15); this.pen.seed(220); this.pen.wob = 1; DRAW[v.kind](this.pen, s, w, Math.sin(this.T * 5) > 0); c.restore();
  };
})();
