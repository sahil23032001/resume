// The drawing engine: a ballpoint boardroom on one canvas. No libraries, no image files.
// Lines are redrawn with slightly different wobble a few times a second, like flipbook animation.
(function (root) {
  const INK = '#2532a0', RED = '#e0323c', PAPER = '#fdfdff', RULE = '#d5def5', GREEN = '#0f8a52', YELLOW = '#ffe15c';
  const HAND = "Kalam, 'Comic Sans MS', cursive";
  const ORDER = ['maya', 'arjun', 'kabir', 'riya', 'meera'];
  const LOOKS = {
    maya:  { color: '#ff9ccb', walk: 1.35, voice: 330, height: 0 },
    arjun: { color: '#8fe3b4', walk: 0.85, voice: 190, height: 2 },
    kabir: { color: '#ffe15c', walk: 0.8, voice: 130, height: -10 },
    riya:  { color: '#ffb877', walk: 1.15, voice: 290, height: 6 },
    meera: { color: '#9fd4ff', walk: 0.95, voice: 235, height: 0 },
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const hash = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  /* ---------- the pen ---------- */
  class Pen {
    constructor(ctx) { this.c = ctx; this.frame = 0; this.n = 0; this.wob = 1.1; }
    seed(n) { this.n = n * 1000; }
    jit(p) { const k = ++this.n + this.frame * 7919; return [p[0] + (hash(k) - 0.5) * 2 * this.wob, p[1] + (hash(k + 0.5) - 0.5) * 2 * this.wob]; }
    trace(pts, closed, sharp) {
      const c = this.c; c.beginPath();
      if (sharp || pts.length < 3) { pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (closed) c.closePath(); return; }
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (closed) {
        const n = pts.length, s = mid(pts[n - 1], pts[0]); c.moveTo(s[0], s[1]);
        pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % n]); c.quadraticCurveTo(p[0], p[1], m[0], m[1]); }); c.closePath();
      } else {
        c.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length - 1; i++) { const m = i === pts.length - 2 ? pts[i + 1] : mid(pts[i], pts[i + 1]); c.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); }
      }
    }
    // fill is laid down slightly off the outline, like a highlighter over a sketch
    shape(pts, o = {}) {
      const c = this.c, j = pts.map((p) => this.jit(p));
      if (o.base) { this.trace(j, true, o.sharp); c.fillStyle = o.base; c.fill(); }
      if (o.fill) { c.save(); if (o.off !== 0) c.translate(o.off || 3, o.off || 3); this.trace(pts, true, o.sharp); c.fillStyle = o.fill; c.fill(); c.restore(); }
      if (o.stroke !== null) { this.trace(j, o.closed !== false, o.sharp); this.ink(o); }
    }
    line(pts, o = {}) { this.trace(pts.map((p) => this.jit(p)), false, o.sharp); this.ink(o); }
    ink(o) { const c = this.c; c.strokeStyle = o.stroke || INK; c.lineWidth = o.w || 3; c.lineCap = c.lineJoin = 'round'; c.stroke(); }
    oval(x, y, rx, ry, o = {}) {
      const n = o.n || 9, pts = [], k = 1 / Math.cos(Math.PI / n) * 0.985;
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + 0.3; pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); }
      this.shape(pts, o);
    }
    dot(x, y, r, col) { const c = this.c; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col || INK; c.fill(); }
    text(t, x, y, size, o = {}) { const c = this.c; c.font = `${o.bold === false ? 400 : 700} ${size}px ${HAND}`; c.textAlign = o.align || 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = o.color || INK; c.fillText(t, x, y); }
  }

  /* ---------- the stage ---------- */
  class Stage {
    constructor(canvas, opts = {}) {
      this.canvas = canvas; this.ctx = canvas.getContext('2d'); this.pen = new Pen(this.ctx);
      this.still = !!opts.still; this.card = !!opts.card; this.onSound = opts.onSound || (() => {});
      this.T = 0; this.gen = 0; this.waits = []; this.speed = 1; this.hover = null; this.hidePlayer = false;
      this.reset(); this.layout(opts.w || 1200, opts.h || 640);
    }

    reset() {
      this.gen++; this.waits.forEach((w) => w.no(new Error('cancelled'))); this.waits = [];
      this.people = {}; this.bubble = null; this.paper = null; this.papers = []; this.boardText = ''; this.boardT = 0; this.boardColor = INK;
      this.minutes = 45; this.showClock = true; this.tally = null; this.shake = 0; this.scraps = []; this.storm = false; this.visitor = null; this.fast = 0; this.sky = 0.3; this.sayDone = null;
      this.player = { in: 0, talk: 0, act: null }; this.caption = null;
      ORDER.forEach((id, i) => { this.people[id] = { id, i, x: -200, sit: 0, away: true, walking: 0, phase: i, act: null, actT: 0, mood: 'calm', emote: null, emoteT: 0, look: 0, lookTo: 0, talk: 0, vote: null, hands: [[-30, 60], [30, 60]], rise: 0, tilt: 0, blink: hash(i) * 3, slammed: false }; });
    }

    layout(w, h) {
      const L = { w, h }; this.tall = h > w;
      if (this.tall) Object.assign(L, { s: 0.92, table: h - 262, seat0: 100, gap: 140, tl: -30, tr: w + 30, bl: -70, br: w + 70, lip: h - 128, door: null, doorX: -90, board: [150, 46, 460, 250], win: null, clock: [70, 100, 40] });
      else Object.assign(L, { s: 1, table: 418, seat0: 300, gap: 184, tl: 196, tr: 1120, bl: 130, br: 1184, lip: 540, door: [34, 146, 112, 288], doorX: 90, board: [410, 50, 440, 176], win: [930, 56, 210, 150], clock: [290, 116, 44] });
      this.L = L; this.floor = L.table + 58;
      Object.values(this.people).forEach((p) => { if (!p.away && !p.walking) p.x = this.seatX(p.id); });
      this.fit();
    }

    fit() {
      const dpr = Math.min(this.still || this.fixed ? 1 : (root.devicePixelRatio || 1), 2);
      const own = this.still || this.fixed, cw = own ? this.L.w : (this.canvas.clientWidth || this.L.w), ch = own ? this.L.h : (this.canvas.clientHeight || this.L.h);
      // the room keeps its size; a wider canvas just shows more wall on both sides
      this.cssk = ch / this.L.h; this.k = this.cssk * dpr; this.pad = Math.max(0, (cw / this.cssk - this.L.w) / 2);
      const W = Math.round(cw * dpr), H = Math.round(this.L.h * this.k);
      if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
    }

    seatX(id) { return this.L.seat0 + this.L.gap * ORDER.indexOf(id); }
    neckY(p) { const lift = (LOOKS[p.id].height || 0); const seated = this.L.table - 92 * this.L.s, up = this.floor - 218 * this.L.s; return lerp(up, seated, ease(p.sit)) + lift - p.rise * 52; }

    /* ---------- time ---------- */
    wait(ms) { const gen = this.gen; return new Promise((ok, no) => { if (gen !== this.gen) return no(new Error('cancelled')); this.waits.push({ at: this.T + ms / 1000, ok, no }); }); }
    skip() { if (this.bubble && this.sayDone) { const d = this.sayDone; if (this.bubble.shown < 1) { this.bubble.shown = 1; d.at = this.T + d.hold; } else d.at = this.T; return true; } return false; }

    tick(dt) {
      dt = Math.min(dt, 0.05) * this.speed; this.T += dt;
      this.pen.frame = this.calm ? 0 : Math.floor(this.T * 7) % 4;
      const due = this.waits.filter((w) => w.at <= this.T); if (due.length) { this.waits = this.waits.filter((w) => w.at > this.T); due.forEach((w) => w.ok()); }
      Object.values(this.people).forEach((p) => this.movePerson(p, dt));
      this.shake = Math.max(0, this.shake - dt * 3);
      this.player.in = Math.min(1, this.player.in + (this.player.here ? dt * 1.8 : 0));
      if (this.boardText) this.boardT = Math.min(1, this.boardT + dt / Math.max(0.5, this.boardText.length * 0.045));
      if (this.bubble) {
        const b = this.bubble; b.age += dt; const before = Math.floor(b.shown * b.words);
        b.shown = Math.min(1, b.shown + dt / b.read); const now = Math.floor(b.shown * b.words);
        const sp = this.people[b.who]; if (sp) sp.talk = b.shown < 1 ? 1 : 0; else if (b.who === 'you') this.player.talk = b.shown < 1 ? 1 : 0;
        if (now !== before) this.onSound('blip', b.who === 'you' ? 250 : (LOOKS[b.who] || { voice: 95 }).voice);
      }
      this.sky += dt * (this.fast ? 1.4 : 0.006);
      if (this.paper) { this.paper.t = Math.min(1, this.paper.t + dt * 2.2); }
      this.scraps.forEach((s) => { s.x += s.vx * dt + Math.sin(this.T * 4 + s.r) * 0.8; s.y += s.vy * dt; s.r += dt * 3; });
      this.scraps = this.scraps.filter((s) => s.y < this.L.h + 30);
    }

    /* ---------- directions ---------- */
    async enter(id, o = {}) {
      const p = this.people[id], L = this.L; p.away = false; p.sit = 0; p.x = L.doorX; p.act = null; p.carry = true;
      const from = L.doorX, to = this.seatX(id), dist = Math.abs(to - from), dur = (dist / 330) / LOOKS[id].walk / (o.hurry || 1);
      p.walk = { from, to, t: 0, dur: Math.max(0.5, dur) }; p.walking = 1; this.onSound('door');
      await this.wait(p.walk.dur * 1000 + 60); p.walking = 0; p.x = this.seatX(id); p.carry = false; p.sitting = true;
      await this.wait(320); this.onSound('sit');
    }
    seatAll() { ORDER.forEach((id) => { const p = this.people[id]; p.away = false; p.sit = 1; p.sitting = true; p.walking = 0; p.walk = null; p.x = this.seatX(id); }); this.player.here = true; this.player.in = 1; }
    async leave(id) {
      const p = this.people[id]; p.sitting = false; p.act = null; p.vote = null; await this.wait(250);
      const to = this.L.doorX - 20, dist = Math.abs(p.x - to); p.walk = { from: p.x, to, t: 0, dur: dist / 420 / LOOKS[id].walk }; p.walking = 1;
      await this.wait(p.walk.dur * 1000 + 30); p.walking = 0; p.away = true;
    }
    act(id, act, o = {}) { const p = this.people[id]; if (!p) return; p.act = act; p.actT = 0; p.actDur = o.dur || 2.2; p.to = o.to; p.slammed = false; }
    emote(id, e, dur = 1.8) { const p = this.people[id]; if (p) { p.emote = e; p.emoteT = dur; } }
    lookAt(target) {
      ORDER.forEach((id) => { const p = this.people[id]; if (target === 'you') p.lookTo = 0; else if (id !== target && this.people[target]) p.lookTo = Math.sign(this.people[target].x - p.x); else if (id === target) p.lookTo = 0; });
    }
    async say(who, text, o = {}) {
      const words = text.split(/\s+/).length;
      this.bubble = { who, text, words, shown: 0, age: 0, read: Math.max(0.35, words * 0.1) };
      if (this.onLine) this.onLine(who, text);
      this.lookAt(o.to || who);
      if (o.act && this.people[who]) this.act(who, o.act, { to: o.to, dur: this.bubble.read + 1.1 });
      if (o.to && this.people[who]) this.people[who].lookTo = Math.sign(this.people[o.to].x - this.people[who].x);
      if (o.mood && this.people[who]) this.people[who].mood = o.mood;
      const hold = o.hold != null ? o.hold : 0.9 + words * 0.13; const gen = this.gen;
      await new Promise((ok, no) => { this.sayDone = { at: this.T + this.bubble.read + hold, hold, ok, no }; this.waits.push(this.sayDone); if (gen !== this.gen) no(new Error('cancelled')); });
      if (this.people[who]) this.people[who].talk = 0; this.player.talk = 0; this.sayDone = null; if (!o.keep) this.bubble = null;
    }
    writeBoard(text, color) { this.boardText = text; this.boardT = 0; this.boardColor = color || INK; this.tally = null; this.onSound('scratch'); }
    putPaper(title) { if (this.paper) this.papers.push(this.paper.title); this.paper = { title, t: 0 }; this.onSound('paper'); }
    confetti() { for (let i = 0; i < 90; i++) this.scraps.push({ x: hash(i + this.T) * this.L.w, y: -20 - hash(i * 3) * 260, vx: (hash(i * 7) - 0.5) * 60, vy: 130 + hash(i * 5) * 140, r: hash(i) * 6, c: LOOKS[ORDER[i % 5]].color }); }

    /* ---------- movement ---------- */
    movePerson(p, dt) {
      if (p.away) return;
      if (p.walk && p.walking) { p.walk.t = Math.min(1, p.walk.t + dt / p.walk.dur); const before = Math.floor(p.phase / Math.PI); p.x = lerp(p.walk.from, p.walk.to, p.walk.t); p.phase += dt * 10 * LOOKS[p.id].walk; if (Math.floor(p.phase / Math.PI) !== before) this.onSound('step'); }
      p.sit = clamp(p.sit + (p.sitting ? dt * 4 : -dt * 4), 0, 1);
      p.actT += dt; if (p.act && p.actT > p.actDur) p.act = null;
      p.emoteT -= dt; if (p.emoteT < 0) p.emote = null;
      p.look = lerp(p.look, p.lookTo, 1 - Math.exp(-dt * 9)); p.blink -= dt; if (p.blink < -0.12) p.blink = 1.5 + hash(this.T + p.i) * 3.5;
      const act = p.vote === true ? 'yes' : p.vote === false ? 'no' : p.act;
      p.rise = lerp(p.rise, act === 'stand' ? 1 : 0, 1 - Math.exp(-dt * 10));
      let tilt = 0, hands, t = this.T + p.i * 1.7, wave = Math.sin(t * 7);
      const rest = 97 + p.rise * 52 / this.L.s;
      const dir = p.to && this.people[p.to] ? Math.sign(this.people[p.to].x - p.x) || 1 : 1;
      switch (act) {
        case 'point': hands = dir > 0 ? [[-30, rest], [84, 8 + wave * 3]] : [[-84, 8 + wave * 3], [30, rest]]; tilt = dir * 0.08; break;
        case 'shrug': hands = [[-68, 22 + wave * 2], [68, 22 - wave * 2]]; tilt = 0.14; break;
        case 'slam': { const a = p.actT; if (a < 0.28) hands = [[-44, -46], [44, -46]]; else { hands = [[-38, rest + 2], [38, rest + 2]]; if (!p.slammed && a > 0.36) { p.slammed = true; this.shake = 1; this.onSound('slam'); } } break; }
        case 'facepalm': hands = [[-30, rest], [6, -44]]; tilt = 0.2; break;
        case 'stand': hands = [[-34, rest], [60, -14 + wave * 9]]; break;
        case 'sip': hands = p.actT < 1.3 ? [[-30, rest], [16, -26]] : [[-30, rest], [36, rest]]; tilt = p.actT < 1.3 ? -0.12 : 0; break;
        case 'yes': hands = [[-30, rest], [40, -112 + wave * 4]]; break;
        case 'no': hands = [[20, 52], [-20, 60]]; tilt = Math.sin(t * 9) * 0.05; break;
        default:
          if (p.walking) { const s = Math.sin(p.phase) * 30; hands = [[-26 + s, 74], [26 - s, 74]]; }
          else if (p.talk) hands = [[-34 - wave * 5, 56 + wave * 10], [38 + wave * 5, 52 - wave * 12]];
          else {
            hands = [[-30, rest], [30, rest]]; const g = (t * 0.12 + p.i * 0.37) % 1;
            if (p.id === 'arjun' && g < 0.6) hands = [[-13, rest - 3 + Math.sin(t * 19) * 4], [15, rest - 3 + Math.cos(t * 17) * 4]];
            if (p.id === 'riya' && g < 0.7) hands = [[-32, rest], [22 + Math.sin(t * 8) * 6, rest + 2 + Math.cos(t * 6) * 3]];
            if (p.id === 'maya' && g < 0.4) { hands = [[-14, 66], [14, 66 + Math.abs(Math.sin(t * 9)) * 3]]; tilt = 0.1; }
            if (p.id === 'kabir' && g > 0.75) { hands = [[-30, rest], [16, -26]]; tilt = -0.1; }
            if (p.id === 'meera' && g < 0.35) hands = [[-30, rest], [30, rest - Math.abs(Math.sin(t * 8)) * 7]];
          }
      }
      p.phone = p.id === 'maya' && !act && !p.talk && !p.walking && ((t * 0.12 + p.i * 0.37) % 1) < 0.4;
      p.mug = p.id === 'kabir' && hands[1][1] === -26;
      const f = 1 - Math.exp(-dt * 15);
      p.hands = p.hands.map((h, i) => [lerp(h[0], hands[i][0], f), lerp(h[1], hands[i][1], f)]);
      p.tilt = lerp(p.tilt, tilt, f);
    }

    /* ---------- drawing ---------- */
    draw() {
      const c = this.ctx, L = this.L, pen = this.pen;
      c.setTransform(this.k, 0, 0, this.k, this.pad * this.k, 0); this.drawPaper();
      if (!this.card) this.drawRoom();
      const ppl = ORDER.map((id) => this.people[id]).filter((p) => !p.away);
      ppl.forEach((p) => this.drawPerson(p));
      c.save(); if (this.shake > 0) c.translate(0, Math.sin(this.T * 60) * 5 * this.shake);
      this.drawTable(); c.restore();
      ppl.forEach((p) => this.drawArms(p));
      if (this.visitor) this.drawVisitor();
      if (!this.card && !this.hidePlayer) this.drawPlayer();
      ppl.forEach((p) => this.drawEmote(p));
      if (this.storm) this.drawStorm();
      this.scraps.forEach((s) => { c.save(); c.translate(s.x, s.y); c.rotate(s.r); c.fillStyle = s.c; c.fillRect(-7, -4, 14, 8); c.strokeStyle = INK; c.lineWidth = 1.2; c.strokeRect(-7, -4, 14, 8); c.restore(); });
      if (this.bubble) this.drawBubble();
      if (this.caption) this.drawCaption();
    }

    drawPaper() { const c = this.ctx, L = this.L, p = this.pad; c.fillStyle = PAPER; c.fillRect(-p, 0, L.w + p * 2, L.h); c.strokeStyle = RULE; c.lineWidth = 1.5; c.beginPath(); for (let y = 34; y < L.h; y += 34) { c.moveTo(-p, y); c.lineTo(L.w + p, y); } c.stroke(); }

    drawRoom() {
      const L = this.L, pen = this.pen, c = this.ctx, sharp = true; pen.wob = 1;
      pen.seed(1); const wall = L.table + 18; pen.line([[-this.pad - 5, wall], [L.w * 0.3, wall - 1], [L.w * 0.7, wall + 1], [L.w + this.pad + 5, wall]], { w: 2.5 });
      if (L.door) {
        const [x, y, w, h] = L.door, open = Object.values(this.people).some((p) => p.walking && p.x < 210); this.doorA = lerp(this.doorA || 0, open ? 1 : 0, 0.18);
        pen.shape([[x, y], [x + w, y], [x + w, wall], [x, wall]], { sharp, fill: this.doorA > 0.1 ? '#e7ecfb' : null, off: 0 });
        const sw = w * (1 - 0.72 * this.doorA), sk = 20 * this.doorA;
        pen.shape([[x, y], [x + sw, y - sk], [x + sw, wall + sk], [x, wall]], { sharp, base: PAPER, fill: '#ffd9a8' });
        pen.oval(x + sw - 13, y + h * 0.52, 5, 5, { base: PAPER });
        if (this.doorA < 0.4) { pen.text('meeting', x + 16, y + 54, 21); pen.text('in progress', x + 9, y + 77, 18); }
      }
      if (L.win) {
        const [x, y, w, h] = L.win; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
        const day = Math.sin(this.sky * Math.PI * 2 - 0.3) ; c.fillStyle = day > 0 ? '#dff0ff' : '#5661bd'; c.fillRect(x, y, w, h);
        const a = this.sky * Math.PI * 2 - 0.3, sx = x + w / 2 - Math.cos(a) * w * 0.42 * (day > 0 ? 1 : -1), sy = y + h * 0.85 - Math.abs(Math.sin(a)) * h * 0.62;
        pen.oval(sx, sy, 15, 15, { base: day > 0 ? YELLOW : '#fff' });
        pen.seed(3); const B = [[0, 60], [34, 88], [66, 46], [92, 104], [126, 70], [160, 94], [190, 52]];
        B.forEach(([bx, bh], i) => { const bw = i % 2 ? 32 : 28; pen.shape([[x + bx, y + h + 5], [x + bx, y + h - bh * 0.72], [x + bx + bw, y + h - bh * 0.72], [x + bx + bw, y + h + 5]], { sharp, base: PAPER, w: 2 }); for (let k = 0; k < 3; k++) if (bh * 0.72 > 22 + k * 16) pen.line([[x + bx + 8, y + h - bh * 0.72 + 12 + k * 15], [x + bx + bw - 9, y + h - bh * 0.72 + 12 + k * 15]], { w: 2 }); });
        const bx = x + ((this.T * 14) % (w + 80)) - 40; pen.line([[bx - 9, y + 28], [bx - 4, y + 22], [bx, y + 28], [bx + 5, y + 22], [bx + 10, y + 28]], { w: 2 });
        c.restore(); pen.seed(5); pen.shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { sharp, w: 4 }); pen.line([[x + w / 2, y], [x + w / 2, y + h]], { w: 3 });
      }
      { // plant
        const x = L.w - (this.tall ? 40 : 32), y = wall + 6; pen.seed(8); const sway = Math.sin(this.T * 1.3) * 4;
        if (!this.tall) { [[-26, -84], [-8, -112], [14, -96], [28, -66]].forEach(([dx, dy], i) => pen.shape([[x, y - 34], [x + dx * 0.4 - 9, y + dy * 0.6], [x + dx + sway, y + dy - 20], [x + dx * 0.6 + 9, y + dy * 0.6]], { base: PAPER, fill: i % 2 ? '#8fe3b4' : '#b9efcf', w: 2.5 })); }
      }
      if (this.showClock) {
        const [x, y, r] = L.clock; pen.seed(9); pen.oval(x, y, r, r, { base: '#fff', w: 3.5, n: 12 });
        const a = (this.minutes / 60) * Math.PI * 2; if (this.minutes > 0) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r - 8, -Math.PI / 2, -Math.PI / 2 + a); c.closePath(); c.fillStyle = this.minutes <= 10 ? '#ff9d9d' : YELLOW; c.fill(); }
        pen.line([[x, y], [x, y - r + 11]], { w: 3.5 }); pen.line([[x, y], [x + Math.sin(a) * (r - 13), y - Math.cos(a) * (r - 13)]], { w: 3.5 }); pen.dot(x, y, 3.5);
        pen.text(this.minutes + ' min', x, y + r + 27, this.tall ? 26 : 22, { align: 'center' });
      }
      { // whiteboard
        const [x, y, w, h] = L.board; pen.seed(12); pen.shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { sharp, base: '#fff', w: 4 });
        pen.line([[x + 40, y + h + 9], [x + 130, y + h + 9]], { w: 5, stroke: RED }); pen.line([[x + 150, y + h + 9], [x + 214, y + h + 9]], { w: 5 });
        if (this.tally) this.drawTally(x, y, w, h); else if (this.boardText) this.drawBoardText(x, y, w, h);
      }
    }

    wrap(text, max, size, bold) {
      const c = this.ctx; c.font = `${bold ? 700 : 400} ${size}px ${HAND}`; const out = []; let l = '';
      text.split(/\s+/).forEach((w) => { const t = l ? l + ' ' + w : w; if (c.measureText(t).width > max && l) { out.push(l); l = w; } else l = t; }); if (l) out.push(l); return out;
    }

    drawBoardText(x, y, w, h) {
      const c = this.ctx; let size = 66, lines; do { size -= 4; lines = this.wrap(this.boardText, w - 50, size, true); } while (size > 24 && (lines.length * size * 1.08 > h - 34 || lines.some((l) => c.measureText(l).width > w - 40)));
      const top = y + h / 2 - (lines.length * size * 1.08) / 2 + size * 0.86; let left = this.boardT * lines.join('').length;
      lines.forEach((l, i) => { const f = clamp(left / l.length, 0, 1); left -= l.length; if (f <= 0) return; c.font = `700 ${size}px ${HAND}`; const lw = c.measureText(l).width, lx = x + w / 2 - lw / 2, ly = top + i * size * 1.08; c.save(); c.beginPath(); c.rect(lx - 8, ly - size, (lw + 16) * f, size * 1.5); c.clip(); this.pen.text(l, lx, ly, size, { color: this.boardColor }); c.restore(); });
      if (this.boardT >= 1) { this.pen.seed(14); const lw = Math.min(w - 90, 260), by = top + (lines.length - 1) * size * 1.08 + size * 0.34; this.pen.line([[x + w / 2 - lw / 2, by + 3], [x + w / 2, by - 2], [x + w / 2 + lw / 2, by + 1]], { stroke: RED, w: 4 }); }
    }

    drawTally(x, y, w, h) {
      const p = this.pen; p.seed(15); p.text('Yes', x + w * 0.2, y + 50, 40, { color: GREEN, align: 'center' }); p.text('No', x + w * 0.74, y + 50, 40, { color: RED, align: 'center' });
      p.line([[x + w / 2 - 10, y + 20], [x + w / 2 - 10, y + h - 20]], { w: 2.5 });
      const marks = (n, cx, col) => { for (let i = 0; i < n; i++) { const X = cx - 50 + i * 22; if (i === 4) p.line([[cx - 62, y + h - 34], [cx + 28, y + 76]], { stroke: col, w: 6 }); else p.line([[X, y + 74], [X + 3, y + h - 32]], { stroke: col, w: 6 }); } };
      marks(this.tally.yes, x + w * 0.22, GREEN); marks(this.tally.no, x + w * 0.76, RED);
    }

    drawPerson(p) {
      const c = this.ctx, pen = this.pen, s = this.L.s, look = LOOKS[p.id]; pen.seed(20 + p.i * 5); pen.wob = 1;
      c.save(); const bob = p.walking ? -Math.abs(Math.sin(p.phase)) * 9 : Math.sin(this.T * 2 + p.i) * 1.2; c.translate(p.x, this.neckY(p) + bob); c.scale(s, s);
      const shr = p.act === 'shrug' ? -7 : 0, col = look.color;
      if (p.sit < 0.95) { // legs
        const a = p.walking ? Math.sin(p.phase) : 0, len = 214 - bob; [[a, -13], [-a, 13]].forEach(([k, x]) => { const fx = x + k * 34, fy = len - Math.max(0, -k) * 12; pen.line([[x, 112], [x + k * 22 + 5, 162], [fx, fy]], { w: 11 }); pen.line([[fx - 2, fy + 2], [fx + 17, fy + 2]], { w: 9 }); });
      } else pen.shape([[-46, 24], [46, 24], [50, 120], [-50, 120]], { base: '#e8ecfa', w: 2.5 }); // chair
      const lean = p.walking ? 5 : 0; c.translate(lean, 0);
      const body = { maya: [[-20, 2], [20, 2], [44, 16], [42, 70], [46, 124], [-46, 124], [-42, 70], [-44, 16]], arjun: [[-22, 2], [22, 2], [52, 20], [52, 124], [-52, 124], [-52, 20]], kabir: [[-22, 0], [22, 0], [54, 14], [50, 124], [-50, 124], [-54, 14]], riya: [[-18, 4], [18, 4], [40, 18], [42, 124], [-42, 124], [-40, 18]], meera: [[-18, 2], [18, 2], [42, 16], [46, 124], [-46, 124], [-42, 16]] }[p.id].map(([x, y]) => [x, y + (Math.abs(x) > 30 && y < 30 ? shr : 0)]);
      pen.shape(body, { base: PAPER, fill: col });
      if (p.id === 'maya') { pen.line([[-16, 4], [-3, 58], [0, 122]], { w: 2.5 }); pen.line([[16, 4], [3, 58]], { w: 2.5 }); pen.dot(8, 80, 2.5); pen.dot(8, 100, 2.5); }
      if (p.id === 'arjun') { pen.line([[-20, 6], [-26, 22], [0, 34], [26, 22], [20, 6]], { w: 2.5 }); pen.line([[-9, 32], [-10, 62]], { w: 2 }); pen.line([[9, 32], [10, 56]], { w: 2 }); }
      if (p.id === 'kabir') { pen.shape([[-15, 2], [15, 2], [4, 52], [-4, 52]], { base: '#fff', w: 2.5 }); pen.line([[-16, 2], [-24, 36], [-3, 66]], { w: 2.5 }); pen.line([[16, 2], [24, 36], [3, 66]], { w: 2.5 }); }
      if (p.id === 'riya') [34, 52, 70, 88].forEach((y) => pen.line([[-36, y], [0, y + 3], [36, y]], { w: 4 }));
      if (p.id === 'meera') { pen.shape([[-26, 4], [6, 26], [44, 100], [30, 122], [-6, 60], [-34, 18]], { base: '#fff', fill: '#d6ecff', w: 2.5 }); pen.line([[-30, 12], [4, 42], [36, 112]], { w: 2 }); }
      pen.line([[-8, 4], [-8, -14]], { w: 2.5 }); pen.line([[8, 4], [8, -14]], { w: 2.5 });
      c.translate(p.look * 4, -50); c.rotate(p.tilt + (p.talk ? Math.sin(this.T * 9) * 0.03 : 0)); this.drawHead(p); c.restore();
    }

    drawHead(p) {
      const pen = this.pen, lx = p.look * 9, id = p.id; pen.wob = 0.9;
      if (id === 'maya') { pen.shape([[2, -34], [26, -62], [56, -58], [62, -24 + Math.sin(this.T * 3) * 3], [48, 4], [42, -26], [24, -36]], { fill: INK, off: 0 }); }
      if (id === 'riya') pen.shape([[-40, 26], [-46, -14], [-30, -42], [0, -48], [30, -42], [46, -14], [40, 26], [20, 30], [-20, 30]], { fill: INK, off: 0 });
      if (id === 'meera') { pen.shape([[-34, 4], [-38, -24], [-16, -44], [16, -44], [38, -24], [36, 8], [24, 26], [-26, 26]], { fill: INK, off: 0 }); for (let i = 0; i < 4; i++) pen.oval(38 + i * 1.5, 14 + i * 17, 9 - i, 10, { fill: INK, off: 0, w: 2, stroke: '#8d97dd' }); }
      pen.oval(-35, 2, 7, 9, { base: '#fff', w: 2.5 }); pen.oval(35, 2, 7, 9, { base: '#fff', w: 2.5 });
      pen.shape([[-26, -30], [0, -38], [26, -30], [36, -4], [29, 24], [0, 40], [-29, 24], [-36, -4]].map(([x, y]) => [x * 1.06, y * 1.04]), { base: '#fff' });
      pen.oval(-20 + lx * 0.5, 13, 7, 4.5, { stroke: null, fill: '#ffc9d6', off: 0 }); pen.oval(20 + lx * 0.5, 13, 7, 4.5, { stroke: null, fill: '#ffc9d6', off: 0 });
      if (id === 'maya') pen.shape([[-37, -4], [-38, -26], [-14, -43], [16, -42], [38, -24], [37, -4], [26, -20], [2, -26], [-20, -18]], { fill: INK, off: 0 });
      if (id === 'arjun') { const h = [[-38, -4], [-46, -18], [-38, -30], [-34, -46], [-18, -44], [-8, -56], [8, -48], [22, -54], [30, -40], [44, -34], [40, -18], [40, -4], [26, -18], [14, -14], [2, -22], [-12, -14], [-26, -20]]; pen.shape(h, { fill: INK, off: 0 }); }
      if (id === 'riya') { pen.shape([[-38, 2], [-38, -30], [0, -45], [38, -30], [38, 2], [28, -8], [0, -12], [-28, -8]], { fill: INK, off: 0 }); pen.oval(-37, 20, 6, 6, { base: YELLOW, w: 2 }); pen.oval(37, 20, 6, 6, { base: YELLOW, w: 2 }); }
      if (id === 'meera') { pen.shape([[-37, 0], [-38, -28], [0, -45], [38, -28], [37, 0], [22, -22], [0, -33], [-22, -22]], { fill: INK, off: 0 }); pen.line([[6, -40], [22, -28], [31, -10]], { stroke: '#dfe4ff', w: 5 }); pen.dot(lx * 0.8, -13, 3, RED); }
      if (id === 'kabir') { pen.shape([[-37, -6], [-39, -26], [-22, -42], [8, -47], [34, -36], [39, -8], [31, -22], [6, -28], [-22, -22]], { base: '#c9cfe9' }); pen.shape([[-37, 2], [-31, 14], [-14, 15], [0, 12], [14, 15], [31, 14], [37, 2], [32, 30], [0, 47], [-32, 30]], { base: '#c9cfe9' }); }
      const blink = p.blink < 0 || p.act === 'facepalm', m = p.vote === true ? 'happy' : p.vote === false ? 'cross' : p.mood, ey = -3;
      [-13, 13].forEach((x) => { const X = x + lx; if (blink) pen.line([[X - 5, ey], [X + 5, ey]], { w: 3 }); else if (m === 'happy' && !p.talk) pen.line([[X - 6, ey + 2], [X, ey - 5], [X + 6, ey + 2]], { w: 3 }); else pen.dot(X, ey, m === 'worried' ? 4.8 : 4); });
      if (id === 'arjun') { pen.oval(-14 + lx, -3, 12, 11, { w: 2.5 }); pen.oval(14 + lx, -3, 12, 11, { w: 2.5 }); pen.line([[-2 + lx, -4], [2 + lx, -4]], { w: 2.5 }); }
      const b = m === 'cross' ? 5 : m === 'worried' ? -5 : 0, by = id === 'arjun' ? -19 : -16;
      if (id !== 'riya' || b) { pen.line([[-20 + lx, by - b * 0.6], [-7 + lx, by + b]], { w: 3.5 }); pen.line([[7 + lx, by + b], [20 + lx, by - b * 0.6]], { w: 3.5 }); }
      pen.line([[lx * 1.2, 2], [lx * 1.2 + 4, 9], [lx * 1.2 - 1, 10]], { w: 2.5 });
      const mx = lx, my = id === 'kabir' ? 24 : 21;
      if (p.talk) { const o = 3 + Math.abs(Math.sin(this.T * 13 + p.i)) * 8; pen.oval(mx, my, 9, o, { base: RED, w: 2.5 }); }
      else if (m === 'happy') pen.line([[mx - 11, my - 2], [mx, my + 7], [mx + 11, my - 2]], { w: 3 });
      else if (m === 'cross') pen.line([[mx - 10, my + 5], [mx, my - 2], [mx + 10, my + 5]], { w: 3 });
      else if (m === 'worried') pen.line([[mx - 10, my], [mx - 4, my + 4], [mx + 2, my], [mx + 9, my + 4]], { w: 3 });
      else pen.line([[mx - 8, my], [mx + 8, my + 1]], { w: 3 });
    }

    drawArms(p) {
      const c = this.ctx, pen = this.pen, s = this.L.s; pen.seed(60 + p.i * 3); pen.wob = 0.9; c.save();
      const bob = p.walking ? -Math.abs(Math.sin(p.phase)) * 9 : 0; c.translate(p.x + (p.walking ? 5 : 0), this.neckY(p) + bob); c.scale(s, s);
      const col = LOOKS[p.id].color, w = p.id === 'arjun' || p.id === 'kabir' ? 48 : 41;
      if (p.walking && p.carry) this.drawCarry(p);
      p.hands.forEach((h, i) => {
        const side = i ? 1 : -1, sx = side * (w - 5), sy = 24 + (p.act === 'shrug' ? -7 : 0), dx = h[0] - sx, dy = h[1] - sy, d = Math.max(1, Math.hypot(dx, dy)), A = 52, reach = Math.min(d, A * 2 - 2), bend = Math.sqrt(Math.max(0, A * A - (reach / 2) ** 2));
        const nx = -dy / d, ny = dx / d; let k = side > 0 ? -1 : 1; if (dy < -30) k = side; const ex = sx + dx / 2 + nx * bend * k * 0.75, ey = sy + dy / 2 + ny * bend * k * 0.75;
        const arm = [[sx, sy], [ex, ey], [h[0], h[1]]];
        c.lineCap = c.lineJoin = 'round'; const j = arm.map((q) => pen.jit(q));
        const run = (lw, st) => { c.beginPath(); c.moveTo(j[0][0], j[0][1]); c.quadraticCurveTo(j[1][0] * 1.0, j[1][1], j[2][0], j[2][1]); c.lineWidth = lw; c.strokeStyle = st; c.stroke(); };
        run(20, INK); run(14.5, PAPER); run(14.5, col);
        pen.oval(h[0], h[1], 9.5, 9, { base: '#fff', w: 2.8, n: 7 });
        const act = p.vote === true ? 'yes' : p.act;
        if (i && act === 'yes') [-7, -1, 5].forEach((q) => pen.line([[h[0] + q, h[1] - 7], [h[0] + q * 1.5, h[1] - 19]], { w: 3 }));
        if (act === 'point' && Math.abs(h[0]) > 70) pen.line([[h[0], h[1] - 1], [h[0] + Math.sign(h[0]) * 19, h[1] - 3]], { w: 4 });
        if (i && p.mug) { pen.shape([[h[0] - 2, h[1] - 14], [h[0] + 20, h[1] - 14], [h[0] + 18, h[1] + 9], [h[0], h[1] + 9]], { sharp: true, base: '#fff', fill: RED, off: 0, w: 2.5 }); }
        if (i && p.phone) pen.shape([[-10, h[1] - 24], [10, h[1] - 24], [10, h[1] + 6], [-10, h[1] + 6]], { sharp: true, base: '#fff', fill: '#cfd7ff', off: 0, w: 2.5 });
      });
      c.restore();
    }

    drawCarry(p) {
      const pen = this.pen; if (p.id === 'arjun') pen.shape([[-8, 46], [46, 40], [50, 74], [-4, 80]], { sharp: true, base: '#e8ecfa' });
      if (p.id === 'riya') pen.shape([[-6, 4], [2, -2], [52, 74], [44, 80]], { sharp: true, base: '#fff' });
      if (p.id === 'meera') pen.shape([[-20, 38], [28, 38], [28, 92], [-20, 92]], { sharp: true, base: '#fff', fill: '#ffb0b0' });
      if (p.id === 'maya') pen.shape([[26, 44], [54, 44], [50, 78], [30, 78]], { sharp: true, base: '#fff', fill: '#ffe15c' });
    }

    drawTable() {
      const L = this.L, pen = this.pen, c = this.ctx, t = L.table; pen.seed(80); pen.wob = 1.1;
      if (this.card) { pen.shape([[-20, t], [L.w + 20, t], [L.w + 20, L.h + 20], [-20, L.h + 20]], { sharp: true, base: '#fff', fill: '#ffd9a8', off: 0, w: 4 }); return; }
      pen.shape([[L.bl, L.lip], [L.br, L.lip], [L.br - 6, L.lip + 22], [L.bl + 6, L.lip + 22]], { sharp: true, base: '#f0b878', w: 4 });
      pen.shape([[L.tl, t], [L.tr, t], [L.br, L.lip], [L.bl, L.lip]], { sharp: true, base: '#ffd9a8', w: 4 });
      [[0.14, 0.35, 90], [0.4, 0.75, 130], [0.72, 0.5, 100], [0.84, 0.84, 70]].forEach(([u, v, w]) => { const x = lerp(L.bl, L.br, u), y = lerp(t, L.lip, v); pen.line([[x, y], [x + w / 2, y + 3], [x + w, y]], { w: 1.8, stroke: '#c98a4b' }); });
      ORDER.forEach((id) => { const p = this.people[id]; if (p.away || p.walking) return; const x = this.seatX(id), y = t + 30, hop = -Math.abs(Math.sin(this.T * 30)) * 9 * this.shake; c.save(); c.translate(x, y + hop); c.scale(L.s, L.s);
        if (id === 'arjun') { pen.shape([[-42, -34], [42, -34], [46, 8], [-46, 8]], { sharp: true, base: '#e8ecfa' }); pen.shape([[-46, 8], [46, 8], [54, 18], [-54, 18]], { sharp: true, base: '#fff', w: 2.5 }); pen.oval(0, -13, 8, 8, { fill: '#8fe3b4', off: 0, w: 2.5 }); }
        if (id === 'kabir' && !p.mug) { pen.shape([[42, -12], [68, -12], [65, 14], [45, 14]], { sharp: true, base: '#fff', fill: RED, off: 0 }); pen.line([[68, -6], [77, -2], [67, 7]], { w: 3 }); const k = this.T * 2; pen.line([[50, -18], [54 + Math.sin(k) * 4, -28], [50 + Math.sin(k + 1) * 4, -38]], { w: 2, stroke: '#8d97dd' }); }
        if (id === 'riya') { pen.shape([[-34, -4], [36, -6], [46, 24], [-42, 26]], { sharp: true, base: '#fff', w: 2.5 }); pen.line([[-14, 16], [-8, 2], [2, 14], [10, 2], [18, 14]], { w: 2.5, stroke: RED }); }
        if (id === 'meera') { [12, 5, -2].forEach((d) => pen.shape([[-62, d], [-14, d - 2], [-10, d + 9], [-60, d + 11]], { sharp: true, base: '#fff', fill: d === -2 ? '#ffb0b0' : null, off: 0, w: 2.5 })); }
        if (id === 'maya' && !p.phone) pen.shape([[44, 2], [66, 0], [72, 14], [48, 16]], { sharp: true, base: '#fff', fill: '#cfd7ff', off: 0, w: 2.5 });
        c.restore(); });
      const cx = L.w / 2, py = lerp(t, L.lip, 0.63);
      this.papers.forEach((ti, i) => { c.save(); c.translate(cx + (i % 2 ? 1 : -1) * (150 + i * 26), py + 14); c.rotate((i % 2 ? 1 : -1) * 0.12); pen.shape([[-44, -26], [44, -26], [44, 26], [-44, 26]], { sharp: true, base: '#fff', w: 2.5 }); [-12, 0, 12].forEach((d) => pen.line([[-30, d], [28, d]], { w: 2, stroke: '#8d97dd' })); c.restore(); });
      if (this.paper) { const k = ease(this.paper.t); c.save(); c.translate(cx, lerp(L.h + 40, py, k)); c.rotate(lerp(-0.7, -0.04, k)); const size = this.tall ? 25 : 20, lines = this.wrap(this.paper.title, 190, size, true), h = Math.max(62, lines.length * size * 1.15 + 26); pen.shape([[-112, -h / 2], [112, -h / 2], [112, h / 2], [-112, h / 2]], { sharp: true, base: '#fff' }); lines.forEach((l, i) => pen.text(l, 0, -((lines.length - 1) * size * 1.15) / 2 + i * size * 1.15 + size * 0.34, size, { align: 'center' })); c.restore(); }
    }

    drawPlayer() {
      if (!this.player.here) return; const c = this.ctx, pen = this.pen, L = this.L, k = ease(this.player.in); pen.seed(100); pen.wob = 1; c.save();
      c.translate(L.w / 2 + (this.tall ? 0 : 0), L.h + 6 + (1 - k) * 150 + Math.sin(this.T * 2.2) * 1.5); const talk = this.player.talk;
      const w = Math.sin(this.T * 9) * (talk ? 6 : 0);
      if (talk) { pen.line([[84, -4], [122, -28], [128 + w, -66]], { w: 21 }); pen.line([[84, -4], [122, -28], [128 + w, -66]], { w: 15, stroke: '#fff' }); pen.oval(128 + w, -70, 10, 10, { base: '#fff' }); }
      pen.shape([[-104, 26], [-92, -14], [-40, -30], [40, -30], [92, -14], [104, 26]], { base: '#fff', fill: '#c9b8ff' });
      c.rotate(w * 0.004); pen.shape([[-34, -30], [-40, -62], [-24, -90], [4, -97], [30, -86], [41, -60], [34, -30], [0, -20]], { fill: INK, off: 0 }); pen.oval(-40, -52, 7, 10, { base: '#fff', w: 2.5 }); pen.oval(41, -52, 7, 10, { base: '#fff', w: 2.5 });
      [[-14, -70], [6, -76], [20, -60]].forEach(([x, y]) => pen.line([[x, y], [x + 5, y + 14]], { w: 2, stroke: '#8d97dd' })); pen.text('you', 0, 16, this.tall ? 27 : 23, { align: 'center' }); c.restore();
    }

    headTop(id) { const p = this.people[id]; return this.neckY(p) - (id === 'arjun' ? 112 : 104) * this.L.s; }

    drawEmote(p) {
      const pen = this.pen, y = this.headTop(p.id) - 14, x = p.x, c = this.ctx; pen.seed(120 + p.i); pen.wob = 1.2;
      if (this.hover === p.id && !p.emote) { pen.line([[x - 9, y - 12], [x, y], [x + 9, y - 12]], { w: 4, stroke: RED }); pen.line([[x, y - 30], [x, y - 2]], { w: 4, stroke: RED }); }
      if (!p.emote) return; const pop = clamp(p.emoteT > 0.2 ? 1 : p.emoteT * 5, 0, 1); c.save(); c.translate(x + 4, y); c.scale(pop, pop);
      switch (p.emote) {
        case 'angry': pen.line([[-24, -6], [-10, -26], [4, -4], [-14, -14], [10, -30], [24, -8], [2, -18], [18, -2]], { w: 3 }); break;
        case 'sweat': [[-46, 34], [46, 26], [40, 52]].forEach(([a, b]) => pen.shape([[a, b - 11], [a + 6, b + 3], [a, b + 8], [a - 6, b + 3]], { base: '#fff', fill: '#9fd4ff', off: 0, w: 2.2 })); break;
        case 'idea': pen.oval(0, -20, 14, 15, { base: '#fff', fill: YELLOW, off: 0 }); pen.line([[-6, -4], [6, -4]], { w: 3 }); [[-26, -30], [0, -48], [26, -30]].forEach(([a, b]) => pen.line([[a * 0.8, b * 0.8 - 6], [a, b - 6]], { w: 3 })); break;
        case 'secret': pen.text('psst', 0, -6, 30, { align: 'center', color: RED }); break;
        case 'up': pen.line([[0, 0], [0, -28]], { w: 5, stroke: GREEN }); pen.line([[-11, -18], [0, -30], [11, -18]], { w: 5, stroke: GREEN }); break;
        case 'down': pen.line([[0, 0], [0, -28]], { w: 5, stroke: RED }); pen.line([[-11, -10], [0, 2], [11, -10]], { w: 5, stroke: RED }); break;
        case 'what': pen.text('?!', 0, -4, 36, { align: 'center', color: RED }); break;
      }
      c.restore();
    }

    drawStorm() { const pen = this.pen, x = this.L.w / 2, y = this.L.h - 158; pen.seed(140); pen.shape([[x - 60, y], [x - 66, y - 22], [x - 34, y - 40], [x, y - 50], [x + 38, y - 38], [x + 66, y - 20], [x + 56, y]], { base: '#c9cfe9' }); for (let i = 0; i < 6; i++) { const q = (this.T * 60 + i * 17) % 36; pen.line([[x - 48 + i * 19, y + 8 + q], [x - 51 + i * 19, y + 18 + q]], { w: 2.5 }); } }

    drawBubble() {
      const b = this.bubble, L = this.L, pen = this.pen, c = this.ctx, you = b.who === 'you';
      const size = clamp(15.5 / this.cssk, 25, this.tall ? 34 : 34), lh = size * 1.28, max = this.tall ? L.w - 90 : Math.min(520, 230 + b.text.length * 3.2);
      const lines = this.wrap(b.text, max, size, false); c.font = `400 ${size}px ${HAND}`; const name = you ? 'You' : b.who[0].toUpperCase() + b.who.slice(1);
      const w = Math.max(...lines.map((l) => c.measureText(l).width), 90) + 44, h = lines.length * lh + 26 + size * 0.95;
      const guest = this.people[b.who] ? null : this.visitor, px = you ? L.w / 2 : guest ? guest.x : (this.people[b.who] || { x: L.w / 2 }).x, tipY = you ? L.h - 104 : this.people[b.who] ? this.headTop(b.who) - 6 : L.table + (L.lip - L.table) * 0.72 - 224;
      const x = clamp(px - w / 2 + (you ? 0 : (px < L.w / 2 ? 50 : -50)), 14, L.w - w - 14), y = Math.max(8, tipY - 24 - h), pop = Math.min(1, b.age * 7), top = y + h;
      c.save(); c.translate(px, tipY); c.scale(0.7 + 0.3 * pop, 0.7 + 0.3 * pop); c.translate(-px, -tipY); pen.seed(160); pen.wob = 1.3;
      const r = 16, tx = clamp(px, x + 34, x + w - 34), tail = Math.max(tipY, top + 8);
      const pts = [[x + r, y], [x + w - r, y], [x + w, y + r], [x + w, top - r], [x + w - r, top], [tx + 15, top], [px, tail], [tx - 13, top], [x + r, top], [x, top - r], [x, y + r]];
      pen.shape(pts, { sharp: true, base: '#fff', w: 3.5 });
      const col = you ? '#c9b8ff' : (LOOKS[b.who] || { color: '#ffe15c' }).color; c.font = `700 ${size * 0.8}px ${HAND}`; const nw = c.measureText(name).width; c.fillStyle = col; c.fillRect(x + 18, y + 11, nw + 14, size * 0.98); pen.text(name, x + 25, y + 11 + size * 0.79, size * 0.8);
      let left = Math.ceil(b.shown * b.text.length); lines.forEach((l, i) => { const t = l.slice(0, Math.max(0, left)); left -= l.length + 1; pen.text(t, x + 22, y + size * 1.02 + 14 + (i + 0.78) * lh, size, { bold: false }); }); c.restore();
    }

    drawCaption() { const L = this.L, pen = this.pen, c = this.ctx, o = this.caption; this.drawPaper(); const size = o.size || 76, lines = this.wrap(o.text, L.w - 180, size, true), y0 = L.h / 2 - ((lines.length - 1) * size * 1.1) / 2 + size * 0.2 - (o.sub ? 36 : 0); pen.seed(190); lines.forEach((l, i) => pen.text(l, L.w / 2, y0 + i * size * 1.1, size, { align: 'center' })); if (o.sub) this.wrap(o.sub, L.w - 240, 34, false).forEach((l, i) => pen.text(l, L.w / 2, y0 + lines.length * size * 1.02 + 20 + i * 44, 34, { align: 'center', bold: false })); }

    personAt(x, y) { let hit = null; ORDER.forEach((id) => { const p = this.people[id]; if (p.away || p.walking) return; if (Math.abs(x - p.x) < this.L.gap / 2 - 6 && y > this.headTop(id) - 10 && y < this.L.table + 40) hit = id; }); return hit; }
  }

  root.Doodles = { Stage, ORDER, LOOKS, INK, RED, GREEN, HAND };
})(window);
