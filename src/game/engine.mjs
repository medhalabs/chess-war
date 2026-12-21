// Chess War rules engine + exact solver.
// Squares 0..63 (a1 = 0, h8 = 63). White pieces positive, black negative.
// 1 pawn, 2 knight, 3 bishop, 4 rook, 5 queen, 6 king.
// Goals: 'clear' = capture every black piece (or only `kills` of them), 'mate' = checkmate the black king.
// White always moves first and must finish within N white moves.
// Having no king is allowed. Black always promotes to a queen; White may choose.

export const LET = { P: 1, N: 2, B: 3, R: 4, Q: 5, K: 6 };
const CH = ' PNBRQK';
const VAL = [0, 1, 3, 3, 5, 9, 50];
export const sqName = s => 'abcdefgh'[s & 7] + ((s >> 3) + 1);
export const sqOf = n => (n.charCodeAt(1) - 49) * 8 + n.charCodeAt(0) - 97;

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const KN = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const RAY = [], NM = [], KM = [];
for (let s = 0; s < 64; s++) {
  const f = s & 7, r = s >> 3, ok = (a, b) => a >= 0 && a < 8 && b >= 0 && b < 8;
  RAY.push(DIRS.map(([df, dr]) => {
    const o = []; let a = f + df, b = r + dr;
    while (ok(a, b)) { o.push(b * 8 + a); a += df; b += dr; }
    return o;
  }));
  NM.push(KN.filter(([a, b]) => ok(f + a, r + b)).map(([a, b]) => (r + b) * 8 + f + a));
  KM.push(DIRS.filter(([a, b]) => ok(f + a, r + b)).map(([a, b]) => (r + b) * 8 + f + a));
}
let seed = 12345;
const r32 = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return (t ^ (t >>> 14)) | 0; };
const Z1 = Int32Array.from({ length: 13 * 64 }, r32), Z2 = Int32Array.from({ length: 13 * 64 }, r32);
const E1 = Int32Array.from({ length: 65 }, r32), E2 = Int32Array.from({ length: 65 }, r32);

export class Budget extends Error {}

// Fixed-size position memory (much faster than a Map). Losing an entry only costs time, never accuracy.
class Table {
  constructor(bits) { this.n = 1 << bits; this.k = new Float64Array(this.n + 4); this.v = new Int32Array(this.n + 4); }
  get(k) { let i = (k % this.n); for (let j = 0; j < 4; j++) if (this.k[i + j] === k) return this.v[i + j]; return 31; }
  set(k, v) {
    const i = (k % this.n); let w = i + (k % 4 | 0);
    for (let j = 0; j < 4; j++) { const q = this.k[i + j]; if (q === k || q === 0) { w = i + j; break; } }
    this.k[w] = k; this.v[w] = v;
  }
}

export class Game {
  constructor(white, black, goal = 'clear', budget = 5e6, ttBits = 18, kills = 0) {
    this.b = new Int8Array(64); this.h1 = 0; this.h2 = 0; this.ep = -1;
    this.wc = 0; this.bc = 0; this.wk = -1; this.bk = -1;
    this.goal = goal; this.tt = new Table(ttBits); this.nodes = 0; this.budget = budget;
    for (const t of white) this.put(sqOf(t.slice(1)), LET[t[0]]);
    for (const t of black) this.put(sqOf(t.slice(1)), -LET[t[0]]);
    this.floor = kills ? this.bc - kills : 0; // black pieces that may survive
    this.kw = new Int32Array(64); this.kb = new Int32Array(64); // last good move per depth, tried first
  }
  get left() { return this.bc - this.floor; }
  front(mv, k) { const i = k ? mv.indexOf(k) : -1; if (i > 0) { mv.splice(i, 1); mv.unshift(k); } return mv; }
  put(s, p) {
    this.b[s] = p; this.h1 ^= Z1[(p + 6) * 64 + s]; this.h2 ^= Z2[(p + 6) * 64 + s];
    if (p > 0) { this.wc++; if (p === 6) this.wk = s; } else { this.bc++; if (p === -6) this.bk = s; }
  }
  rem(s) {
    const p = this.b[s]; this.b[s] = 0; this.h1 ^= Z1[(p + 6) * 64 + s]; this.h2 ^= Z2[(p + 6) * 64 + s];
    if (p > 0) this.wc--; else this.bc--;
    return p;
  }
  attacked(s, white) {
    const b = this.b, sg = white ? 1 : -1, f = s & 7;
    const pr = white ? s - 8 : s + 8;
    if (pr >= 0 && pr < 64) { if (f > 0 && b[pr - 1] === sg) return true; if (f < 7 && b[pr + 1] === sg) return true; }
    for (const t of NM[s]) if (b[t] === 2 * sg) return true;
    for (const t of KM[s]) if (b[t] === 6 * sg) return true;
    const R = RAY[s];
    for (let d = 0; d < 8; d++) for (const t of R[d]) {
      const p = b[t] * sg; if (!b[t]) continue;
      if (p === 5 || p === (d < 4 ? 4 : 3)) return true;
      break;
    }
    return false;
  }
  // pseudo-legal moves: from | to<<6 | promo<<12 | ep<<15
  gen(white, capsOnly = false) {
    const b = this.b, sg = white ? 1 : -1, out = [];
    for (let s = 0; s < 64; s++) {
      const p = b[s] * sg; if (p <= 0) continue;
      if (p === 1) {
        const f = s & 7, r = s >> 3, u = s + 8 * sg, last = white ? 6 : 1;
        const add = t => {
          if (r !== last) out.push(s | t << 6);
          else if (white) out.push(s | t << 6 | 5 << 12, s | t << 6 | 2 << 12, s | t << 6 | 4 << 12, s | t << 6 | 3 << 12);
          else out.push(s | t << 6 | 5 << 12);
        };
        if (u < 0 || u > 63) continue;
        if (f > 0) { if (b[u - 1] * sg < 0) add(u - 1); else if (u - 1 === this.ep) out.push(s | (u - 1) << 6 | 1 << 15); }
        if (f < 7) { if (b[u + 1] * sg < 0) add(u + 1); else if (u + 1 === this.ep) out.push(s | (u + 1) << 6 | 1 << 15); }
        if (!capsOnly && !b[u]) { add(u); if (r === (white ? 1 : 6) && !b[u + 8 * sg]) out.push(s | (u + 8 * sg) << 6); }
      } else if (p === 2 || p === 6) {
        for (const t of p === 2 ? NM[s] : KM[s]) { const q = b[t] * sg; if (q < 0 || (q === 0 && !capsOnly)) out.push(s | t << 6); }
      } else {
        const R = RAY[s];
        for (let d = p === 3 ? 4 : 0, e = p === 4 ? 4 : 8; d < e; d++) for (const t of R[d]) {
          if (!b[t]) { if (!capsOnly) out.push(s | t << 6); continue; }
          if (b[t] * sg < 0) out.push(s | t << 6);
          break;
        }
      }
    }
    return out;
  }
  make(m) {
    const s = m & 63, t = m >> 6 & 63, pr = m >> 12 & 7, u = { s, t, ep: this.ep, wk: this.wk, bk: this.bk, p: 0, c: 0, cs: -1 };
    const p = u.p = this.rem(s);
    const cs = m >> 15 ? (p > 0 ? t - 8 : t + 8) : t;
    if (this.b[cs]) { u.c = this.rem(cs); u.cs = cs; }
    this.put(t, pr ? (p > 0 ? pr : -pr) : p);
    this.ep = (p === 1 && t - s === 16) ? s + 8 : (p === -1 && s - t === 16) ? s - 8 : -1;
    if (this.ep >= 0) { // only keep ep when it can really be used
      const f = t & 7, e = -p; if (!((f > 0 && this.b[t - 1] === e) || (f < 7 && this.b[t + 1] === e))) this.ep = -1;
    }
    return u;
  }
  undo(u) {
    this.rem(u.t); this.put(u.s, u.p); if (u.c) this.put(u.cs, u.c);
    this.ep = u.ep; this.wk = u.wk; this.bk = u.bk;
  }
  hasK(white) { return white ? this.wk >= 0 && this.b[this.wk] === 6 : this.bk >= 0 && this.b[this.bk] === -6; }
  inCheck(white) { return this.hasK(white) && this.attacked(white ? this.wk : this.bk, !white); }
  legal(white, capsOnly = false) {
    const a = this.gen(white, capsOnly); if (!this.hasK(white)) return a;
    return a.filter(m => { const u = this.make(m), k = this.inCheck(white); this.undo(u); return !k; });
  }
  key() { const e = this.ep + 1; return ((this.h1 ^ E1[e]) >>> 0) * 2097152 + ((this.h2 ^ E2[e]) & 2097151); }
  order(mv, white) {
    if (mv.length < 2) return mv;
    const b = this.b, n = mv.length; let ls = -1, sv = 0;
    for (let i = 0; i < n; i++) {
      const m = mv[i], s = m & 63, t = m >> 6 & 63, c = Math.abs(b[t]), p = Math.abs(b[s]); let v = 200;
      if (c) v += 100 + VAL[c] * 10 - VAL[p];
      if (m >> 12 & 7) v += 80;
      if (white) {
        if (s !== ls) { ls = s; sv = p > 1 && this.attacked(s, false) ? 30 : 0; }
        v += sv; if (this.attacked(t, false)) v -= 60;
      } else v += 7 - (t >> 3);
      mv[i] = v * 65536 + m;
    }
    mv.sort((x, y) => y - x);
    for (let i = 0; i < n; i++) mv[i] &= 65535;
    return mv;
  }
  // White to move: can White force the goal within n of his own moves?
  win(n) {
    if (n <= 0 || this.wc === 0) return false;
    const clear = this.goal === 'clear';
    if (clear && this.left > n) return false;
    const k = this.key(), e = this.tt.get(k); // low 5 bits = min winning n, next = max losing n
    if (n >= (e & 31)) return true;
    if (n <= e >> 5) return false;
    if (++this.nodes > this.budget) throw new Budget();
    let res = false;
    const mv = clear ? this.order(this.legal(true, this.left === n), true) : this.checksFirst(this.order(this.legal(true), true), n === 1);
    for (const m of this.front(mv, this.kw[n])) if (this.wins(m, n)) { res = true; this.kw[n] = m; break; }
    const g = this.tt.get(k);
    this.tt.set(k, res ? (g & ~31) | Math.min(n, g & 31) : Math.max(n, g >> 5) << 5 | (g & 31));
    return res;
  }
  // For checkmate goals: try checking moves first; on the last move only a check can win.
  checksFirst(mv, only) {
    const a = [], b = [];
    for (const m of mv) { const u = this.make(m), k = this.inCheck(false); this.undo(u); if (k) a.push(m); else if (!only) b.push(m); }
    return only ? a : a.concat(b);
  }
  wins(m, n) { const u = this.make(m), r = this.held(n - 1); this.undo(u); return r; }
  // Black to move, White has n moves left: is White still winning against every reply?
  held(n) {
    const clear = this.goal === 'clear';
    if (clear) { if (this.left === 0) return true; if (this.left > n) return false; }
    else if (n === 0 && !this.inCheck(false)) return false;
    const mv = this.legal(false);
    if (!mv.length) return !clear && this.inCheck(false);
    if (n === 0) return false;
    for (const m of this.front(this.order(mv, false), this.kb[n])) { const u = this.make(m), r = this.win(n); this.undo(u); if (!r) { this.kb[n] = m; return false; } }
    return true;
  }
  // Faster proof for checkmate goals: White uses only checking moves. A "true" is always a real forced win.
  force(n) {
    if (n <= 0 || this.wc === 0) return false;
    const k = this.key() + 4503599627370496, e = this.tt.get(k);
    if (n >= (e & 31)) return true;
    if (n <= e >> 5) return false;
    if (++this.nodes > this.budget) throw new Budget();
    let res = false;
    for (const m of this.front(this.checksFirst(this.order(this.legal(true), true), true), this.kw[n])) if (this.forces(m, n)) { res = true; this.kw[n] = m; break; }
    const g = this.tt.get(k);
    this.tt.set(k, res ? (g & ~31) | Math.min(n, g & 31) : Math.max(n, g >> 5) << 5 | (g & 31));
    return res;
  }
  forces(m, n) {
    const u = this.make(m); let r = true;
    const mv = this.legal(false);
    if (mv.length) {
      if (n === 1) r = false;
      else for (const x of this.front(this.order(mv, false), this.kb[n])) { const v = this.make(x); r = this.force(n - 1); this.undo(v); if (!r) { this.kb[n] = x; break; } }
    }
    this.undo(u); return r;
  }
  par(max) { for (let n = this.goal === 'clear' ? this.left : 1; n <= max; n++) if (this.win(n)) return n; return 0; }
  san(m) {
    const p = Math.abs(this.b[m & 63]), cap = this.b[m >> 6 & 63] || m >> 15, pr = m >> 12 & 7;
    return (p === 1 ? '' : CH[p]) + sqName(m & 63) + (cap ? 'x' : '-') + sqName(m >> 6 & 63) + (pr ? '=' + CH[pr] : '');
  }
  // Best black reply: refute White if possible, else resist longest, then leave fewest good answers.
  reply(n, rnd) {
    const mv = this.legal(false); if (!mv.length) return null;
    const ref = []; let best = null, bs = -1;
    for (const m of mv) {
      const u = this.make(m);
      if (!this.win(n)) ref.push(m);
      else if (!ref.length) {
        let d = this.goal === 'clear' ? this.left : 1; while (!this.win(d)) d++;
        const L = this.legal(true), w = L.filter(x => this.wins(x, n)).length;
        const s = d * 100 + (1 - w / L.length) * 50; if (s > bs) { bs = s; best = m; }
      }
      this.undo(u);
    }
    return ref.length ? (rnd ? this.order(ref, false)[0] : ref[0]) : best;
  }
  // Walk the main line. bits = -log2(chance that random legal moves would survive it).
  analyse(n) {
    let bits = 0, only = 0, quiet = 0, first = null; const line = [];
    const st = [];
    for (;;) {
      const all = this.legal(true);
      // when every move must capture (or the last move must check), other moves are not real choices
      const L = this.goal === 'clear' ? (this.left === n ? this.legal(true, true) : all) : (n === 1 ? this.checksFirst(all, true) : all);
      const W = L.filter(m => this.wins(m, n));
      if (!W.length) throw new Error('not winning');
      bits += Math.log2(L.length / W.length); if (W.length === 1) only++;
      let bm = W[0], bd = 99;
      for (const m of this.order(W, true)) { let d = 1; while (!this.wins(m, d)) d++; if (d < bd) { bd = d; bm = m; } }
      const cap = this.b[bm >> 6 & 63] !== 0 || bm >> 15; if (!cap) quiet++;
      if (!first) first = { total: L.length, good: W.length, capWins: W.some(m => this.b[m >> 6 & 63]), caps: L.filter(m => this.b[m >> 6 & 63]).length };
      line.push(this.san(bm)); st.push(this.make(bm)); n--;
      if (this.goal === 'clear' && this.left === 0) break;
      const r = this.reply(n); if (r === null) break;
      line.push(this.san(r)); st.push(this.make(r));
    }
    while (st.length) this.undo(st.pop());
    return { bits: +bits.toFixed(1), only, quiet, first, line };
  }
  // A "casual player": takes safe pieces, avoids attacked squares, sees one move ahead.
  casual(rnd) {
    const L = this.legal(true); let best = [], bs = -1e9;
    for (const m of L) {
      const t = m >> 6 & 63, c = Math.abs(this.b[t]) || (m >> 15), p = Math.abs(this.b[m & 63]);
      const u = this.make(m); let v = c ? 10 + VAL[c] : 0;
      if (m >> 12 & 7) v += VAL[m >> 12 & 7];
      if (this.goal === 'mate') { if (this.inCheck(false)) { v += 4; if (!this.legal(false).length) v += 1000; } }
      else if (this.left === 0) v += 1000;
      for (let s = 0; s < 64; s++) if (this.b[s] > 0 && this.b[s] < 6 && this.attacked(s, false)) v -= 4 + 3 * VAL[this.b[s]];
      v += 0.6 * Math.min(4, new Set(this.gen(true, true).map(x => x >> 6 & 63)).size);
      this.undo(u); v += rnd() * 1.5;
      if (v > bs) { bs = v; best = m; }
    }
    return best;
  }
  casualRate(n, games, rnd) {
    let w = 0;
    for (let g = 0; g < games; g++) {
      const st = []; let k = n, won = false;
      while (k > 0 && this.wc) {
        if (!this.legal(true).length) break;
        st.push(this.make(this.casual(rnd))); k--;
        if (this.goal === 'clear' && this.left === 0) { won = true; break; }
        const L = this.legal(false);
        if (!L.length) { won = this.goal === 'mate' && this.inCheck(false); break; }
        if (!this.held(k)) break; // the perfect enemy now has a guaranteed escape
        st.push(this.make(this.reply(k)));
      }
      while (st.length) this.undo(st.pop());
      if (won) w++;
    }
    return Math.round(100 * w / games);
  }
}
export function rng(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
