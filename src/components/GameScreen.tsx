'use client';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { replay, starsFor, type LossReason } from '@/game/battle';
import { useAi } from '@/game/useAi';
import { recordWin, unlockedUpTo, update, useSave } from '@/game/storage';
import { setSoundEnabled, sfx } from '@/game/sound';
import { ads } from '@/game/ads';
import type { Level } from '@/game/types';
import { Board } from './Board';
import { Difficulty } from './Difficulty';

const STREAK = ['', '', 'Double kill', 'Triple kill', 'Rampage', 'Unstoppable', 'Legendary'];
const LOSS: Record<LossReason, string> = {
  moves: 'Out of moves.',
  target: 'Not enough moves left to reach the target.',
  army: 'Your whole army has fallen.',
  stalemate: 'Stalemate: the enemy has no legal move, so the battle is not won.',
  stuck: 'You have no legal move left.',
  mated: 'Your king has been checkmated.',
};

export function goalText(level: Level) {
  if (level.kind === 'regicide') return `Checkmate the king within ${level.moveLimit} moves`;
  if (level.kind === 'wipeout') return `Capture every enemy within ${level.moveLimit} moves`;
  return `Capture ${level.target} enemies within ${level.moveLimit} moves`;
}

interface Props { level: Level; nextHref: string | null; backHref: string; backLabel: string; title: string }

export function GameScreen({ level, nextHref, backHref, backLabel, title }: Props) {
  const save = useSave();
  const ai = useAi();
  const [moves, setMoves] = useState<number[]>([]);
  const [intro, setIntro] = useState(true);
  const [help, setHelp] = useState(0);
  const [hint, setHint] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [thinking, setThinking] = useState(false);
  const [banner, setBanner] = useState<{ text: string; key: number } | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [attempt, setAttempt] = useState(1);
  const token = useRef(0);
  const recorded = useRef(false);
  const { effects, danger: dangerOn, sound } = save.settings;

  useEffect(() => setSoundEnabled(sound), [sound]);

  const { battle, game } = useMemo(() => replay(level, moves), [level, moves]);
  const legal = useMemo(() => (battle.status === 'playing' && battle.myTurn ? game.legal(true) : []), [battle, game]);
  const danger = useCallback((s: number) => {
    // Would a piece standing here be attacked? Check with the moving piece removed.
    return game.attacked(s, false);
  }, [game]);

  // Enemy turn.
  useEffect(() => {
    if (battle.status !== 'playing' || battle.myTurn) return;
    const t = ++token.current;
    const started = Date.now();
    const slow = setTimeout(() => setThinking(true), 350);
    ai('enemy', level, moves).then(m => {
      const wait = Math.max(0, 420 - (Date.now() - started));
      setTimeout(() => {
        clearTimeout(slow); setThinking(false);
        if (t !== token.current || m === null) return;
        // Only add the reply to the position it was calculated for.
        setMoves(ms => (ms.length === moves.length ? [...ms, m] : ms));
      }, wait);
    });
    return () => clearTimeout(slow);
  }, [battle, moves, level, ai]);

  // Sounds, banners and the end of the battle.
  const lastLen = useRef(0);
  useEffect(() => {
    const grew = moves.length > lastLen.current;
    lastLen.current = moves.length;
    if (!grew || !battle.last) return;
    const { last } = battle;
    if (!last.captured) (last.mine ? sfx.move : sfx.enemyMove)();
    if (battle.enemyInCheck && battle.status === 'playing') sfx.check();
    if (last.mine && last.captured && battle.streak >= 2) setBanner({ text: STREAK[Math.min(battle.streak, 6)], key: moves.length });
    if (!last.mine && last.captured) setBanner({ text: 'Piece lost', key: moves.length });
    if (battle.status !== 'playing') {
      setBanner(null);
      const won = battle.status === 'won';
      setTimeout(() => (won ? sfx.win : sfx.lose)(), won ? 450 : 200);
      if (won && !recorded.current) {
        recorded.current = true;
        recordWin(level.mode, level.number, starsFor(help));
        if (level.mode === 'daily') update(s => { s.daily[level.number] = { attempts: attempt, won: true, stars: starsFor(help) }; });
      }
      const t = setTimeout(() => setShowResult(true), won ? 1500 : 900);
      return () => clearTimeout(t);
    }
  }, [battle, moves.length, level, help, attempt]);

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => setBanner(null), 1300);
    return () => clearTimeout(t);
  }, [banner]);

  function play(m: number) {
    if (thinking || battle.status !== 'playing' || !battle.myTurn) return;
    setHint(null); setNote('');
    setMoves(ms => [...ms, m]);
  }

  function restart() {
    token.current++;
    setMoves([]); setHint(null); setNote(''); setShowResult(false); setThinking(false); setBanner(null);
    lastLen.current = 0; recorded.current = false;
    if (level.mode === 'daily') update(s => { const d = s.daily[level.number]; if (!d?.won) s.daily[level.number] = { attempts: attempt + 1, won: false, stars: 0 }; });
    setAttempt(a => a + 1);
    setHelp(0);
  }

  function undo() {
    if (!moves.length || thinking) return;
    token.current++;
    // Take back your last move and the enemy reply to it.
    const keep = moves.length % 2 === 0 ? moves.length - 2 : moves.length - 1;
    setMoves(moves.slice(0, Math.max(0, keep)));
    setHelp(h => h + 1); setHint(null); setNote(''); setShowResult(false); setBanner(null);
    lastLen.current = Math.max(0, keep); recorded.current = false;
  }

  async function askHint() {
    if (!battle.myTurn || battle.status !== 'playing' || thinking) return;
    setNote('Searching…');
    const t = token.current;
    const h = await ai('hint', level, moves);
    if (t !== token.current) return;
    if (h.kind === 'move') { setHint(h.move); setHelp(x => x + 1); setNote('Hint: play the highlighted move.'); }
    else if (h.kind === 'lost') setNote('There is no win from here any more. Undo or restart.');
    else setNote('No quick winning move found from here. Try undo.');
  }

  const stars = starsFor(help);
  const won = battle.status === 'won';
  const best = save.stars[level.mode][level.number] ?? 0;
  const goalDone = level.kind === 'regicide' ? (won ? 1 : 0) : battle.captures;
  const unlocked = level.mode === 'campaign' ? unlockedUpTo(save, 'campaign') : 100;
  const locked = level.mode !== 'daily' && level.number > unlocked;

  if (locked) {
    return (
      <main className="page narrow">
        <h1>Battle {level.number} is locked</h1>
        <p>You can play up to three battles past your furthest win. Right now that is battle {unlocked}.</p>
        <Link className="btn primary" href={`${backHref}`}>{backLabel}</Link>
      </main>
    );
  }

  return (
    <main className="game">
      <header className="game-top">
        <Link href={backHref} className="back" aria-label={backLabel}>←</Link>
        <div className="game-title">
          <span className="eyebrow">{title}</span>
          <h1>{level.name}</h1>
        </div>
        <Difficulty value={level.difficulty} />
      </header>

      <div className="game-body">
        <div className="board-area">
          <div className="hud" aria-live="polite">
            <div className="hud-item"><span className="hud-num">{battle.movesLeft}</span><span className="hud-label">moves left</span></div>
            <div className="hud-goal">{goalText(level)}</div>
            <div className="hud-item">
              {level.kind === 'regicide'
                ? <><span className="hud-num">{battle.captures}</span><span className="hud-label">kills</span></>
                : <><span className="hud-num">{goalDone}/{level.target}</span><span className="hud-label">kills</span></>}
            </div>
          </div>
          <div className="board-wrap">
            <Board
              battle={battle} ply={moves.length} legal={legal} interactive={!intro && !thinking && battle.myTurn && battle.status === 'playing'}
              showDanger={dangerOn} danger={danger} hint={hint} effects={effects} onMove={play}
              onSound={k => (k === 'capture' ? sfx.capture(battle.streak) : sfx.hit())}
              label={`Battlefield. ${battle.pieces.filter(p => p.mine).length} of your pieces against ${battle.pieces.filter(p => !p.mine).length} enemies.`}
            />
            {banner && <div key={banner.key} className={`banner ${banner.text === 'Piece lost' ? 'bad' : ''}`} role="status">{banner.text}</div>}
            {thinking && <div className="thinking" role="status">Enemy is moving…</div>}

            {intro && (
              <div className="overlay intro">
                <div className="odds"><span>{level.white.length}</span><small>vs</small><span>{level.black.length}</span></div>
                <p className="intro-goal">{goalText(level)}</p>
                <button className="btn primary big" type="button" autoFocus onClick={() => { sfx.click(); setIntro(false); }}>Attack</button>
              </div>
            )}

            {showResult && (
              <div className="overlay result" role="dialog" aria-label={won ? 'Victory' : 'Defeat'}>
                <h2>{won ? 'Victory' : 'Defeat'}</h2>
                {won ? (
                  <>
                    <div className="stars" aria-label={`${stars} of 3 stars`}>{[1, 2, 3].map(i => <span key={i} className={i <= stars ? 'on' : ''}>★</span>)}</div>
                    <p>{battle.captures} kills · best streak {battle.bestStreak}{battle.lost ? ` · ${battle.lost} sacrificed` : ''}</p>
                    {help > 0 && <p className="muted">Win without undo or hints for 3 stars.</p>}
                    {level.mode === 'campaign' && level.number === 100 && <p>You have won the war. All 100 battles are yours to replay.</p>}
                  </>
                ) : <p>{battle.reason && LOSS[battle.reason]}</p>}
                <div className="row">
                  {won && nextHref && <Link className="btn primary" href={nextHref} onClick={() => { if (save.wins % 4 === 0) void ads.interstitial(); }}>Next battle</Link>}
                  {!won && <button className="btn" type="button" onClick={undo}>Undo move</button>}
                  <button className={`btn ${won ? '' : 'primary'}`} type="button" onClick={restart}>{won ? 'Play again' : 'Retry'}</button>
                  {level.mode === 'daily' && won && <ShareButton level={level} attempts={attempt} kills={battle.captures} />}
                </div>
                <Link className="link" href={backHref}>{backLabel}</Link>
              </div>
            )}
          </div>
          <div className="controls">
            <button className="btn" type="button" onClick={undo} disabled={!moves.length || thinking}>Undo</button>
            <button className="btn" type="button" onClick={askHint} disabled={!battle.myTurn || battle.status !== 'playing' || thinking}>Hint</button>
            <button className="btn" type="button" onClick={restart} disabled={!moves.length}>Restart</button>
          </div>
          <p className="note" aria-live="polite">{note || (best ? `Best: ${'★'.repeat(best)}` : '\u00a0')}</p>
        </div>
      </div>
    </main>
  );
}

function ShareButton({ level, attempts, kills }: { level: Level; attempts: number; kills: number }) {
  const [done, setDone] = useState(false);
  async function share() {
    const text = `Chess War ${level.name}: ${level.white.length} vs ${level.black.length}, won with ${kills} kills on attempt ${attempts}.\n${location.origin}/daily/`;
    try {
      if (navigator.share) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); setDone(true); }
    } catch { /* closed the share sheet */ }
  }
  return <button className="btn" type="button" onClick={share}>{done ? 'Copied' : 'Share'}</button>;
}
