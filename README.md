# Chess War

Outnumbered chess battles: real chess moves, impossible-looking odds, and always a way to win.

- **Campaign:** 100 battles in 20 chapters (`src/data/campaign.json`, design notes in `docs/LEVELS.md`).
- **Daily battle:** one battle per day from a pool of 227 extra battles (`src/data/daily.json`).
- **Practice:** 100 smaller puzzles (`src/data/practice.json`, design notes in `docs/training/LEVELS.md`).

Every battle was proven winnable by two separate solvers, and the tests replay each one.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000. To try it on your phone, open `http://<your computer's IP>:3000` on the same Wi-Fi.

While developing, Settings has **Unlock all battles (testing)**. It does not appear in the published build.

## Check it

```
npm test            # every stored solution wins, rules and daily rotation
node --test tests/ai.test.ts   # the enemy AI against a perfect player (slower, about a minute per part)
npm run typecheck
```

## Publish it

`npm run build` writes a complete static site to `out/`. Upload that folder to any static host or a game portal.
On Vercel the live address is used automatically. Elsewhere, set `NEXT_PUBLIC_SITE_URL` to your real address before building, so the sitemap and search tags use it.

## Where things are

| Path | What it does |
|---|---|
| `src/game/engine.mjs` | Chess rules and the exact solver |
| `src/game/battle.ts` | Replays a battle and decides win or loss |
| `src/game/ai.ts` | The enemy and the hint search (runs in a web worker) |
| `src/game/ads.ts` | Ad hooks, called at the right moments; empty until an ad network is connected |
| `src/components/Board.tsx` | The board, dragging, keyboard play and capture effects |
| `src/components/GameScreen.tsx` | A whole battle: intro, kill streaks, hints, undo, results |
