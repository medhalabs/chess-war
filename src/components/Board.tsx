'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { sqName } from '@/game/engine.mjs';
import type { Battle } from '@/game/battle';
import { from, to } from '@/game/battle';
import type { PieceType } from '@/game/types';
import { Piece, pieceName } from './Piece';

interface Props {
  /** Decorative board (home page demo): not focusable, not announced. */
  decorative?: boolean;
  battle: Battle;
  /** Number of moves played, used to trigger effects once per move. */
  ply: number;
  legal: number[];
  interactive: boolean;
  showDanger: boolean;
  danger: (square: number) => boolean;
  hint: number | null;
  effects: boolean;
  onMove?: (move: number) => void;
  onSound?: (kind: 'capture' | 'hit') => void;
  label: string;
}

const file = (s: number) => s & 7, rank = (s: number) => s >> 3;
const pos = (s: number) => ({ left: `${file(s) * 12.5}%`, top: `${(7 - rank(s)) * 12.5}%` });
const PROMOTE: PieceType[] = ['Q', 'R', 'B', 'N'];

export function Board({ decorative = false, battle, ply, legal, interactive, showDanger, danger, hint, effects, onMove, onSound, label }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const [promo, setPromo] = useState<{ from: number; to: number } | null>(null);
  const [drag, setDrag] = useState<{ square: number; x: number; y: number; x0: number; y0: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [focus, setFocus] = useState(12);
  const boardRef = useRef<HTMLDivElement>(null);
  const shakeRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const lastPly = useRef(ply);

  const at = useMemo(() => new Map(battle.pieces.map(p => [p.square, p])), [battle.pieces]);
  const targets = useMemo(() => selected === null ? new Map<number, number[]>() : legal.filter(m => from(m) === selected).reduce((acc, m) => acc.set(to(m), [...(acc.get(to(m)) ?? []), m]), new Map<number, number[]>()), [legal, selected]);
  const movable = useMemo(() => new Set(legal.map(from)), [legal]);
  const kingSq = battle.pieces.find(p => p.type === 'K' && !p.mine)?.square;

  // Effects for the move that was just played: pieces fly off, the board shakes.
  useEffect(() => {
    if (ply === lastPly.current) return;
    const grew = ply > lastPly.current;
    lastPly.current = ply;
    setSelected(null); setPromo(null);
    const last = battle.last, fx = fxRef.current;
    if (!grew || !last?.captured || !fx) return;
    onSound?.(last.mine ? 'capture' : 'hit');
    if (!effects) return;
    const cap = last.captured, streak = last.mine ? battle.streak : 1;
    const el = document.createElement('div');
    el.className = `flyer ${cap.mine ? 'mine' : 'enemy'}`;
    Object.assign(el.style, pos(cap.square));
    el.innerHTML = boardRef.current?.querySelector(`[data-ghost="${cap.type}${cap.mine ? 'w' : 'b'}"]`)?.innerHTML ?? '';
    const burst = document.createElement('div');
    burst.className = 'burst'; Object.assign(burst.style, pos(cap.square));
    fx.append(burst, el);
    const dx = (file(cap.square) < 4 ? -1 : 1) * (140 + Math.random() * 160), dy = -(120 + Math.random() * 140);
    el.animate([
      { transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 },
      { transform: 'translate(0,0) rotate(0) scale(1.15)', opacity: 1, offset: 0.25 },
      { transform: `translate(${dx}%, ${dy}%) rotate(${dx > 0 ? 540 : -540}deg) scale(.4)`, opacity: 0 },
    ], { duration: 750, delay: 120, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).finished.then(() => el.remove(), () => el.remove());
    burst.animate([{ transform: 'scale(.2)', opacity: 0.95 }, { transform: 'scale(2.4)', opacity: 0 }], { duration: 520, delay: 120, easing: 'ease-out', fill: 'both' })
      .finished.then(() => burst.remove(), () => burst.remove());
    const a = Math.min(2 + streak * 2.2, 12);
    shakeRef.current?.animate([
      { transform: 'translate(0,0)' }, { transform: `translate(${a}px, ${-a / 2}px)` }, { transform: `translate(${-a}px, ${a / 3}px)` },
      { transform: `translate(${a / 2}px, ${a / 2}px)` }, { transform: 'translate(0,0)' },
    ], { duration: 320, delay: 140, easing: 'ease-out' });
  }, [ply, battle, effects, onSound]);

  function choose(target: number) {
    const ms = targets.get(target);
    if (!ms || selected === null) return false;
    if (ms.length > 1) { setPromo({ from: selected, to: target }); return true; }
    onMove?.(ms[0]); setSelected(null); return true;
  }

  function press(square: number) {
    if (!interactive) return;
    if (promo) { setPromo(null); return; }
    if (choose(square)) return;
    setSelected(movable.has(square) && square !== selected ? square : null);
  }

  const squareAt = (x: number, y: number) => {
    const r = boardRef.current!.getBoundingClientRect();
    const f = Math.floor(((x - r.left) / r.width) * 8), k = 7 - Math.floor(((y - r.top) / r.height) * 8);
    return f < 0 || f > 7 || k < 0 || k > 7 ? null : k * 8 + f;
  };

  function keyDown(e: React.KeyboardEvent) {
    const d: Record<string, number> = { ArrowUp: 8, ArrowDown: -8, ArrowLeft: -1, ArrowRight: 1 };
    if (e.key in d) {
      e.preventDefault();
      const n = focus + d[e.key];
      if (n < 0 || n > 63 || (Math.abs(d[e.key]) === 1 && rank(n) !== rank(focus))) return;
      setFocus(n);
      (boardRef.current?.querySelector(`[data-sq="${n}"]`) as HTMLElement | null)?.focus();
    } else if (e.key === 'Escape') { setSelected(null); setPromo(null); }
  }

  const describe = (s: number) => {
    const p = at.get(s);
    return `${sqName(s)}${p ? `, ${p.mine ? 'your' : 'enemy'} ${pieceName(p.type)}` : ''}${targets.has(s) ? ', move here' : ''}`;
  };

  const r = boardRef.current?.getBoundingClientRect();
  return (
    <div className="board-shake" ref={shakeRef} {...(decorative ? { inert: true, 'aria-hidden': true } : {})}>
      <div
        ref={boardRef}
        className={`board ${interactive ? '' : 'locked'} ${battle.status === 'won' && effects ? 'collapse' : ''}`}
        role="grid" aria-label={label} onKeyDown={keyDown}
        onPointerMove={e => {
          if (!drag) return;
          const moved = drag.moved || Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6;
          if (moved && !drag.moved) { setSelected(drag.square); e.currentTarget.setPointerCapture?.(e.pointerId); }
          setDrag({ ...drag, x: e.clientX, y: e.clientY, moved });
        }}
        onPointerUp={e => {
          if (!drag) return;
          const s = squareAt(e.clientX, e.clientY);
          setDrag(null);
          if (drag.moved) { dragged.current = true; if (s !== null && s !== drag.square) choose(s); }
        }}
        onPointerCancel={() => setDrag(null)}
      >
        {Array.from({ length: 64 }, (_, i) => {
          const s = (7 - (i >> 3)) * 8 + (i & 7);
          const p = at.get(s);
          const lastSq = battle.last && (battle.last.from === s || battle.last.to === s);
          const tgt = targets.has(s);
          const risky = tgt && showDanger && danger(s);
          return (
            <button
              key={s} data-sq={s} type="button" role="gridcell" tabIndex={s === focus ? 0 : -1}
              aria-label={describe(s)} aria-selected={selected === s}
              className={`sq ${(file(s) + rank(s)) % 2 ? 'light' : 'dark'}${lastSq ? ' last' : ''}${selected === s ? ' sel' : ''}${hint !== null && (from(hint) === s || to(hint) === s) ? ' hint' : ''}${s === kingSq && battle.enemyInCheck ? ' check' : ''}`}
              onFocus={() => setFocus(s)}
              onClick={() => { if (dragged.current) { dragged.current = false; return; } press(s); }}
              onPointerDown={e => {
                if (!interactive || !p?.mine || !movable.has(s) || e.button !== 0) return;
                setDrag({ square: s, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, moved: false });
              }}
            >
              {file(s) === 0 && <span className="coord rank-c">{rank(s) + 1}</span>}
              {rank(s) === 0 && <span className="coord file-c">{'abcdefgh'[file(s)]}</span>}
              {tgt && <span className={`dot ${p ? 'take' : ''} ${risky ? 'risky' : ''}`} />}
            </button>
          );
        })}
        <div className="pieces" aria-hidden="true">
          {battle.pieces.map((p, i) => {
            const dragging = drag?.moved && drag.square === p.square && r;
            return (
              <div
                key={p.id}
                className={`pc${battle.last?.moverId === p.id ? ' moved' : ''}${!p.mine && battle.status === 'won' ? ' falls' : ''}${dragging ? ' dragging' : ''}`}
                style={{
                  ...pos(p.square), ['--i' as string]: i % 9,
                  ...(dragging ? { transform: `translate(${drag.x - r.left - (file(p.square) + 0.5) * r.width / 8}px, ${drag.y - r.top - (7.5 - rank(p.square)) * r.height / 8}px) scale(1.15)` } : {}),
                }}
              >
                <Piece type={p.type} mine={p.mine} />
              </div>
            );
          })}
        </div>
        <div className="fx" ref={fxRef} aria-hidden="true" />
        <div hidden>
          {(['P', 'N', 'B', 'R', 'Q', 'K'] as PieceType[]).flatMap(t => [
            <div key={t + 'w'} data-ghost={t + 'w'}><Piece type={t} mine /></div>,
            <div key={t + 'b'} data-ghost={t + 'b'}><Piece type={t} mine={false} /></div>,
          ])}
        </div>
        {promo && (
          <div className="promo" role="dialog" aria-label="Choose a piece">
            {PROMOTE.map(t => (
              <button key={t} type="button" aria-label={pieceName(t)} onClick={() => {
                const m = legal.find(x => from(x) === promo.from && to(x) === promo.to && ' PNBRQK'[(x >> 12) & 7] === t);
                setPromo(null); if (m !== undefined) onMove?.(m);
              }}><Piece type={t} mine /></button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
