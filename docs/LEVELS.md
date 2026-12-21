# Chess War: 100 war battles

**Status:** waiting for your approval. To see real boards, open `levels.html` in a browser.

**The idea:** you are always outnumbered. A tiny elite squad attacks a huge army, the fight looks impossible, and there is always a way to win. Every piece moves exactly as in real chess.

## The two goals

- **Rampage (28 levels):** capture the target number of enemies before your moves run out. You usually need a capture on almost every move, so these are the kill streak levels.
- **Regicide (72 levels):** checkmate the king hidden inside his army. Ignore the crowd, crash through and finish him.

## Rules

1. You are White and move first. The computer plays Black. Standard chess moves apply, including the pawn double step and en passant. There is no castling and no passing.
2. Every level has a move limit. Run out of moves, or lose all your pieces, and the battle is lost.
3. You have no king, so you can never be checkmated. Sacrificing a piece is often the winning idea.
4. An enemy pawn that reaches row 1 becomes a queen.
5. If the enemy has no legal move and is not in check, it is a stalemate and the level is not won.

## What should create the excitement

These are presentation ideas for the game. None of them changes a chess rule.

- **Kill streak counter:** captures on consecutive moves build up: Double Kill, Triple Kill, Rampage, Unstoppable. Sound and screen shake grow with each one.
- **Sacrifice moment:** when you give up a piece and the attack still wins, play a short slow motion and a "Sacrifice!" banner.
- **King falls:** on checkmate, the whole enemy army collapses piece by piece.
- **Odds screen:** show "3 vs 17" in huge numbers before each battle.
- **Instant retry:** one tap, no loading. Most battles last 3 to 6 moves, so losing costs seconds.
- **Share card:** "I beat 16 rooks with 3 queens in 5 moves."

## Difficulty

| Difficulty | Levels | Score |
|---|---|---|
| Very Easy | 17 | below 11 |
| Easy | 18 | 11 to 16 |
| Medium | 10 | 16 to 20.5 |
| Hard | 12 | 20.5 to 24.5 |
| Very Hard | 23 | 24.5 to 28.5 |
| Extreme | 20 | 28.5 and up |

The score is calculated from how few winning moves there are, how many moves deep the win is, how much you must sacrifice, and how often a simulated casual player fails. It is an estimate, so real players should confirm it.

From level 21, every chapter hides one easy surprise and one hard surprise in random places.

| Chapter | Levels | Average of normal levels | Easy surprise | Hard surprise |
|---|---|---|---|---|
| 1. The Pawn Flood | 1-5 | 8.0 | - | - |
| 2. The Queen Unleashed | 6-10 | 9.8 | - | - |
| 3. Regicide | 11-15 | 12.7 | - | - |
| 4. Twin Queens | 16-20 | 15.1 | - | - |
| 5. The Knight Swarm | 21-25 | 17.6 | 22 (Very Easy) | 21 (Very Hard) |
| 6. Small Soldiers | 26-30 | 17.8 | 29 (Easy) | 28 (Very Hard) |
| 7. Towers on the Hunt | 31-35 | 19.1 | 32 (Very Easy) | 31 (Very Hard) |
| 8. Queen and Tower | 36-40 | 21.0 | 38 (Easy) | 36 (Very Hard) |
| 9. Horse Storm | 41-45 | 22.6 | 41 (Very Easy) | 43 (Extreme) |
| 10. War of the Queens | 46-50 | 23.1 | 47 (Easy) | 49 (Extreme) |
| 11. Stampede | 51-55 | 23.6 | 52 (Very Easy) | 54 (Very Hard) |
| 12. Bishops vs Elephants | 56-60 | 25.1 | 58 (Easy) | 57 (Very Hard) |
| 13. The Diagonal Legion | 61-65 | 25.4 | 62 (Very Easy) | 64 (Very Hard) |
| 14. Surrounded | 66-70 | 25.9 | 68 (Easy) | 69 (Extreme) |
| 15. Rook Assault | 71-75 | 26.2 | 71 (Very Easy) | 72 (Extreme) |
| 16. Three Towers | 76-80 | 27.2 | 78 (Easy) | 76 (Extreme) |
| 17. The Mixed Army | 81-85 | 28.8 | 84 (Very Easy) | 83 (Extreme) |
| 18. Encircled | 86-90 | 30.4 | 89 (Easy) | 88 (Extreme) |
| 19. Steel Storm | 91-95 | 30.6 | 93 (Very Easy) | 91 (Extreme) |
| 20. Sixteen Elephants | 96-100 | 32.2 | 96 (Easy) | 99 (Extreme) |

## How the battles were checked

- A solver proved that each battle can be won within its move limit **whatever the enemy plays**. A second solver, with its own separate rules code, confirmed all 100.
- In Regicide levels the proof uses a chain of checks. Other winning ways may exist too.
- **Total wipe-outs of the biggest armies are not possible in real chess.** Three queens cannot capture all 16 protected rooks, for example, because the rooks win. That is why the goals are Rampage and Regicide.
- Level 33 is your exact first idea: 2 rooks against two full rows of 16 pawns. The most that can be guaranteed there in 5 moves is 3 captures.

In the boards below, CAPITAL letters are yours and small letters are the enemy: K king, Q queen, R rook (elephant), B bishop, N knight, P pawn.

---

## Chapter 1: The Pawn Flood (levels 1-5)

2 rooks against 16 pawns. Your original idea, and the first taste of being outnumbered.

### Level 1: First Charge (2 vs 16)

**Very Easy** · score 6.1

- **You:** 2 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 5 enemies within 6 moves
- **Design note:** 3 of 23 opening moves work. Kill streak: 5 captures in a row.

```text
8  . . . . . . . .
7  p p p p p p p p
6  . . p . . p . .
5  . p . . . . p .
4  . . p p p p . .
3  . . . . . . . R
2  . . . . R . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh3xh7 c4-c3  2. Rh7xg7 c3-c2  3. Rg7xf7 c2-c1=Q  4. Rf7xe7 Qc1-d1  5. Re2xe4

</details>

### Level 2: Break the Line (2 vs 16)

**Very Easy** · score 8

- **You:** 2 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 5 enemies within 5 moves
- **Design note:** Only 1 of 2 opening captures works. Kill streak: 5 captures in a row.

```text
8  . . . . . . . .
7  p p p p p p p p
6  . p . p p . p .
5  p . . . . . . p
4  . . . . . . . .
3  . . . p p . . .
2  . . . . . . . .
1  . . . . R R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rf1xf7 d3-d2  2. Re1xe3 d2-d1=Q  3. Rf7xg7 Qd1-e1  4. Re3xe1 a5-a4  5. Rg7xh7

</details>

### Level 3: Two Against Sixteen (2 vs 16)

**Very Easy** · score 8.3

- **You:** 2 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 4 enemies within 6 moves
- **Design note:** 3 of 11 opening moves work. Kill streak: 4 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . p . p p . p .
6  p . . . . . . p
5  p . . p p . . p
4  . . . . . . . .
3  p p p . . p p p
2  R . R . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc2xc3 b3xa2  2. Rc3xf3 a2-a1=Q  3. Rf3xg3 Qa1-b1  4. Rg3xg7

</details>

### Level 4: Flood Gates (2 vs 16)

**Very Easy** · score 8.3

- **You:** 2 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** 2 of 4 opening captures work. Kill streak: 6 captures in a row.

```text
8  . . . . . . . .
7  . p . p p . p .
6  . p . . . . p .
5  . . p p p p . .
4  p . p . . p . p
3  . p . R . . p .
2  . . . . R . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd3xd5 b3-b2  2. Rd5xd7 b2-b1=Q  3. Rd7xe7 Qb1-c1  4. Re7xg7 Qc1-d1  5. Re2xe5 Qd1-e1  6. Re5xe1

</details>

### Level 5: Crush Hour (2 vs 16)

**Very Easy** · score 9.1

- **You:** 2 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** 2 of 4 opening captures work. Kill streak: 6 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . p p . . p
5  p p . p p . p p
4  . p . p p . p .
3  . p . R . . p .
2  . . . . . . . R
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh2xh5 e4xd3  2. Rh5xh6 b3-b2  3. Rh6xe6 b2-b1=Q  4. Re6xd6 Qb1-c1  5. Rd6xa6 Qc1-d1  6. Ra6xa5

</details>

---

## Chapter 2: The Queen Unleashed (levels 6-10)

One queen against 16 pawns. Every move should leave a body behind.

### Level 6: Royal Rampage (1 vs 16)

**Very Easy** · score 8.8

- **You:** 1 queen
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** Only 1 of 2 opening captures works. Kill streak: 6 captures in a row.

```text
8  . . . . . . . .
7  . . . p p . . .
6  p p . p p . p p
5  . p . p p . p .
4  p . . . . . . p
3  p . . . . . . p
2  . . Q . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc2xg6 a3-a2  2. Qg6xh6 a2-a1=Q  3. Qh6xg5 Qa1-b1  4. Qg5xe7 Qb1-c1  5. Qe7xd7 Qc1-d1  6. Qd7xe6

</details>

### Level 7: No Mercy (1 vs 16)

**Very Easy** · score 9

- **You:** 1 queen
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** Only 1 of 2 opening captures works. Kill streak: 6 captures in a row.

```text
8  . . . . . . . .
7  p p p . . p p p
6  . . . . . . . .
5  . . p p p p . .
4  p . . p p . . p
3  . . . p p . . .
2  . Q . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb2xb7 d3-d2  2. Qb7xc7 d2-d1=Q  3. Qc7xf7 Qd1-e1  4. Qf7xg7 Qe1-f1  5. Qg7xh7 Qf1-g1  6. Qh7xa7

</details>

### Level 8: Queen of Blades (1 vs 16)

**Very Easy** · score 9.4

- **You:** 1 queen
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** Every opening capture works, so attack! Kill streak: 6 captures in a row.

```text
8  . . . . . . . .
7  p . p p p p . p
6  p . . p p . . p
5  . . . p p . . .
4  . . p . . p . .
3  . . p . . p . .
2  . . . . . . . .
1  . . . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg1xa7 c3-c2  2. Qa7xc7 c2-c1=Q  3. Qc7xd7 Qc1-d1  4. Qd7xe7 Qd1-e1  5. Qe7xf7 Qe1-f1  6. Qf7xh7

</details>

### Level 9: The Harvest (1 vs 16)

**Very Easy** · score 10.1

- **You:** 1 queen
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 4 enemies within 6 moves
- **Design note:** 3 of 18 opening moves work.

```text
8  . . . . . . . .
7  . p p . . p p .
6  p . . p p . . p
5  p p p . . p p p
4  . . . . . . . .
3  . . p . . p . .
2  . . . Q . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd2xc3 g7-g6  2. Qc3xa5 c7-c6  3. Qa5-c7 f3-f2  4. Qc7xf7 f2-f1=Q  5. Qf7xb7

</details>

### Level 10: Sixteen Regrets (1 vs 16)

**Easy** · score 11.8

- **You:** 1 queen
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 7 moves
- **Design note:** Only 1 of 16 opening moves works. Kill streak: 6 captures in a row.

```text
8  . . . . . . . .
7  . p . p p . p .
6  p p . . . . p p
5  . . . p p . . .
4  . p p p p p p .
3  . . Q . . . . .
2  . . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc3xb4 c4-c3  2. Qb4xe7 c3-c2  3. Qe7xg7 c2-c1=Q  4. Qg7xd7 Qc1-d1  5. Qd7xb7 Qd1-e1  6. Qb7xb6

</details>

---

## Chapter 3: Regicide (levels 11-15)

New goal: kill the king hiding behind 16 pawns. Ignore the crowd and find him.

### Level 11: Find the King (2 vs 17)

**Easy** · score 11.6

- **You:** 2 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Every opening check works, so attack!

```text
8  . . . . . . . .
7  . . p p p p k .
6  p p . . . . p p
5  . p . . . . p .
4  p p . . . . p p
3  . p . . . R p .
2  . . . . . R . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rf3xf7 Kg7-g8  2. Rf7-f8 Kg8-g7  3. Rf2-f7

</details>

### Level 12: Behind the Wall (2 vs 17)

**Easy** · score 12

- **You:** 2 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 2 opening checks works.

```text
8  . . . . . k . .
7  . p . p p . p .
6  . p . p p . p .
5  . p . p p . p .
4  . . . . . . . .
3  . . p p p p R .
2  . . . . . . . .
1  . . . . . R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg3xf3 Kf8-g8  2. Rf3-f8 Kg8-h7  3. Rf1-h1

</details>

### Level 13: The Assassins (2 vs 17)

**Easy** · score 13

- **You:** 2 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 2 opening checks works.

```text
8  . . . . . . . .
7  p p p k . p p p
6  p . p . . p . p
5  p . p . . p . p
4  . . . . . . . .
3  . . R p p . . .
2  . . . R . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc3xd3 Kd7-e7  2. Rd3xe3 Ke7-f8  3. Rd2-d8

</details>

### Level 14: No Place to Hide (2 vs 17)

**Easy** · score 13.1

- **You:** 2 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Every opening check works, so attack!

```text
8  . k . . . . . .
7  p . . p p . . p
6  p . p p p p . p
5  . . . . . . . .
4  . p . . . . p .
3  p . . p p . . p
2  . R . . . . . .
1  . R . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rb2xb4 Kb8-c7  2. Rb4-b7 Kc7-c8  3. Rb7-b8 Kc8-c7  4. Rb1-b7

</details>

### Level 15: Crown Breaker (2 vs 17)

**Easy** · score 14

- **You:** 2 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 2 opening checks works.

```text
8  . . . . . . . k
7  . . p p p p . .
6  . . p p p p . .
5  . . . p p . . .
4  p . p . . p . p
3  . . p . . p . .
2  . R . . . . . .
1  . . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh1xh4 Kh8-g8  2. Rh4-g4 Kg8-h8  3. Rb2-h2

</details>

---

## Chapter 4: Twin Queens (levels 16-20)

Two or three queens tear through a full pawn army.

### Level 16: Double Trouble (2 vs 16)

**Easy** · score 14.1

- **You:** 2 queens
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 5 enemies within 5 moves
- **Design note:** 2 of 7 opening captures work. Kill streak: 5 captures in a row.

```text
8  . . . . . . . .
7  p . p . . p . p
6  p p . p p . p p
5  p . . . . . . p
4  . . . p p . . .
3  . p Q . . . p .
2  . . . . . . . .
1  . . . . . . . Q

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc3xc7 b3-b2  2. Qc7xf7 b2-b1=Q  3. Qh1xb1 g3-g2  4. Qf7xh7 g2-g1=Q  5. Qb1xg1

</details>

### Level 17: Sisters of War (2 vs 16)

**Easy** · score 14.4

- **You:** 2 queens
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 5 enemies within 6 moves
- **Design note:** 11 of 31 opening moves work. Kill streak: 5 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  p p p . . p p p
6  p p p . . p p p
5  . . . . . . . .
4  . . . . . . . .
3  p . . p p . . p
2  . Q . . . Q . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf2xf6 a3xb2  2. Qf6xg7 b2-b1=Q  3. Qg7xh7 Qb1-c1  4. Qh7xf7 Qc1-d1  5. Qf7xc7

</details>

### Level 18: Scorched Earth (3 vs 16)

**Easy** · score 14.8

- **You:** 3 queens
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 5 enemies within 5 moves
- **Design note:** 3 of 6 opening captures work. Kill streak: 5 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  p . . . . . . p
6  p p . . . . p p
5  p p . . . . p p
4  . p . . . . p .
3  p p . Q . Q p p
2  . . Q . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc2xb3 g4xf3  2. Qd3xf3 a3-a2  3. Qf3xg3 a2-a1=Q  4. Qg3xh3 Qa1-b1  5. Qb3xb1

</details>

### Level 19: Cleaning House (2 vs 16)

**Easy** · score 15.8

- **You:** 2 queens
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** 3 of 4 opening captures work. Kill streak: 6 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . p p . . .
5  . p . p p . p .
4  p . p p p p . p
3  p . p . . p . p
2  . Q . . . . . .
1  Q . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb2xb5 a3-a2  2. Qa1xa2 c3-c2  3. Qa2xc2 f3-f2  4. Qb5xa4 f2-f1=Q  5. Qc2xe4 d5xe4  6. Qa4xc4

</details>

### Level 20: Total Panic (2 vs 16)

**Medium** · score 16.3

- **You:** 2 queens
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** 2 of 3 opening captures work. Kill streak: 6 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . . p . . p . .
6  p . . . . . . p
5  p . p p p p . p
4  p . . p p . . p
3  . . p . . p . .
2  . Q . . . . . .
1  . . Q . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb2xc3 d4xc3  2. Qc1xh6 c3-c2  3. Qh6xa6 c2-c1=Q  4. Qa6xa5 Qc1-d1  5. Qa5xc7 Qd1-e1  6. Qc7xf7

</details>

---

## Chapter 5: The Knight Swarm (levels 21-25)

Two queens against a swarm of knights that can jump anywhere.

### Level 21: Hoofbeats (2 vs 11)

**Very Hard (surprise: hard)** · score 24.7

- **You:** 2 queens
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 11 opening checks works.

```text
8  n n n k . n n n
7  . . . . . . . .
6  . . . . . . . .
5  n . . . . . . n
4  n . . . . . . n
3  . . Q . . . . Q
2  . . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh3xc8 Kd8-e7  2. Qc3-e5 Ke7-f7  3. Qc8-e8

</details>

### Level 22: The Swarm (2 vs 11)

**Very Easy (surprise: easy)** · score 10.4

- **You:** 2 queens
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 3 opening checks works.

```text
8  . . . . . . . k
7  . . n . . n . .
6  . . n . . n . .
5  . . . n n . . .
4  n . n . . n . n
3  Q . . . . . . .
2  . . . . . . . .
1  . . . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa3-f8 Nf6-g8  2. Qf8xg8

</details>

### Level 23: Wild Horses (2 vs 12)

**Medium** · score 17.2

- **You:** 2 queens
- **Enemy:** 12 knights
- **Goal:** Rampage: capture 3 enemies within 3 moves
- **Design note:** Only 1 of 3 opening captures works. Kill streak: 3 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  n . n . . n . n
6  . . . n n . . .
5  . n . . . . n .
4  . . n n n n . .
3  . . Q . . . . .
2  . . Q . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc3xc4 Nd4xc2  2. Qc4xc2 Ne4-f6  3. Qc2xh7

</details>

### Level 24: Jump Scare (2 vs 11)

**Medium** · score 17.8

- **You:** 2 queens
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 2 opening checks works. Kill streak: 3 captures in a row.

```text
8  k . . n n . . .
7  n n . . . . n n
6  . . . . . . . .
5  . n . . . . n .
4  . n . . . . n .
3  . . . . . . . .
2  . . . Q . . . .
1  . . . . . . . Q

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd2xd8 Na7-c8  2. Qd8xc8 Ka8-a7  3. Qc8xb7

</details>

### Level 25: Break the Stampede (2 vs 12)

**Medium** · score 17.9

- **You:** 2 queens
- **Enemy:** 12 knights
- **Goal:** Rampage: capture 4 enemies within 4 moves
- **Design note:** Only 1 of 4 opening captures works. Kill streak: 4 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  n n n . . n n n
7  n . n . . n . n
6  . . . . . . . .
5  n . . . . . . n
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . Q . Q
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh2xh5 Na5-b7  2. Qh5xf7 Nh8xf7  3. Qf2xf7 Na7-b5  4. Qf7xg8

</details>

---

## Chapter 6: Small Soldiers (levels 26-30)

One rook, one bishop and one knight against 16 pawns and their king. No queen, no excuses.

### Level 26: Underdogs (3 vs 17)

**Medium** · score 17.2

- **You:** 1 rook + 1 bishop + 1 knight
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Every opening check works, so attack!

```text
8  . . . k . . . .
7  . p . p p . p .
6  . p . p p . p .
5  p p . p p . p p
4  . . . p p . . .
3  . . N . . R . .
2  . . . . . . . .
1  . . . . B . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rf3-f8 Kd8-c7  2. Nc3xb5 Kc7-c6  3. Nb5-a7 Kc6-c7  4. Rf8-c8

</details>

### Level 27: Humble Heroes (3 vs 17)

**Medium** · score 17.5

- **You:** 1 rook + 1 bishop + 1 knight
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 2 opening checks works. Kill streak: 3 captures in a row.

```text
8  . . k . . . . .
7  p p p . . p p p
6  . . . . . . . .
5  . p . . . . p .
4  . . p . . p . .
3  p p p . . p p p
2  . . N . . . . .
1  . . . R . B . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bf1xh3 g5-g4  2. Bh3xg4 f7-f5  3. Bg4xf5 Kc8-b8  4. Rd1-d8

</details>

### Level 28: Three Friends (3 vs 17)

**Very Hard (surprise: hard)** · score 25.8

- **You:** 1 rook + 1 bishop + 1 knight
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 3 opening checks works. Grabbing a piece on move one is a trap.

```text
8  . . . . . . k .
7  p . p p p p . p
6  p . p . . p . p
5  . . . p p . . .
4  p . p . . p . p
3  . . . B N . . .
2  . . . . . . . .
1  . R . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rb1-b8 Kg8-g7  2. Ne3-f5 Kg7-g6  3. Rb8-g8 Kg6-h5  4. Bd3-e2 f4-f3  5. Be2xf3

</details>

### Level 29: The Ambush (3 vs 17)

**Easy (surprise: easy)** · score 15

- **You:** 1 rook + 1 bishop + 1 knight
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Every opening check works, so attack!

```text
8  . k . . . . . .
7  . p p . . p p .
6  . p . p p . p .
5  . p p . . p p .
4  . p p . . p p .
3  N B . . . . . .
2  . . . . . . . .
1  . . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh1-h8 Kb8-a7  2. Na3xb5 Ka7-a6  3. Nb5xc7 Ka6-a7  4. Rh8-a8

</details>

### Level 30: David and Goliath (3 vs 17)

**Medium** · score 18.6

- **You:** 1 rook + 1 bishop + 1 knight
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Only 1 of 2 opening checks works. Grabbing a piece on move one is a trap. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . k .
7  p . p . . p . p
6  p . . . . . . p
5  p . p . . p . p
4  p p . . . . p p
3  . . p . . p N .
2  B . . . R . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Re2-e8 Kg8-g7  2. Ng3xh5 Kg7-g6  3. Re8-g8 Kg6xh5  4. Ba2xf7

</details>

---

## Chapter 7: Towers on the Hunt (levels 31-35)

Rooks lead small strike teams into a sea of pawns.

### Level 31: Strike Team (3 vs 17)

**Very Hard (surprise: hard)** · score 25.4

- **You:** 3 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 3 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  p k p . . p . p
6  p . . . . . . p
5  p . . p p . . p
4  . . . p p . . .
3  p . R p p . . p
2  . . . . . . . .
1  . . R . . . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc3xc7 Kb7-b6  2. Rc1-c6 Kb6-b5  3. Rg1-b1 Kb5-a4  4. Rc6-c4 d5xc4  5. Rc7xc4

</details>

### Level 32: Tower Hunters (2 vs 16)

**Very Easy (surprise: easy)** · score 10.1

- **You:** 1 rook + 1 knight
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 5 enemies within 5 moves
- **Design note:** Only 1 of 3 opening captures works. Kill streak: 5 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . p p . . .
5  p . p . . p . p
4  p . . . . . . p
3  p p p p p p p p
2  . . . . . . N R
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh2xh3 f3xg2  2. Rh3xh4 g2-g1=Q  3. Rh4xa4 Qg1-h1  4. Ra4xa5 Qh1-g1  5. Ra5xa3

</details>

### Level 33: The Original War (2 vs 16)

**Medium** · score 16.6

- **You:** 2 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 3 enemies within 5 moves
- **Design note:** 6 of 22 opening moves work. Grabbing a piece on move one is a trap. Kill streak: 3 captures in a row.

```text
8  . . . . . . . .
7  p p p p p p p p
6  p p p p p p p p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  R . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh1-h4 a6-a5  2. Rh4-a4 b6-b5  3. Ra4xa5 b5-b4  4. Ra5xa7 b4-b3  5. Ra7xb7

</details>

### Level 34: Battering Ram (2 vs 16)

**Medium** · score 20

- **You:** 1 rook + 1 knight
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 7 moves
- **Design note:** Only 1 of 14 opening moves works. Kill streak: 6 captures in a row.

```text
8  . . . . . . . .
7  . p p p p p p .
6  . p p . . p p .
5  . . . . . . . .
4  . p p . . p p .
3  . p . R . . p .
2  . N . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd3xd7 g3-g2  2. Nb2xc4 g2-g1=Q  3. Rd7xe7 Qg1-h1  4. Re7xf7 Qh1-g1  5. Rf7xg7 Qg1-h1  6. Rg7xc7

</details>

### Level 35: The Last Gate (3 vs 17)

**Hard** · score 20.7

- **You:** 3 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Every opening check works, so attack!

```text
8  . . . . . . . .
7  . p . . k . p .
6  . . p p p p . .
5  . . p . . p . .
4  . . p . . p . .
3  p . p p p p . p
2  . . . . . . R .
1  . . . . R . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2xg7 Ke7-d8  2. Rg7-g8 Kd8-c7  3. Rg1-g7 Kc7-b6  4. Re1-b1 Kb6-a7  5. Rg7xb7 Ka7-a6  6. Rg8-a8

</details>

---

## Chapter 8: Queen and Tower (levels 36-40)

A queen and a rook against 10 knights and their king.

### Level 36: Power Couple (2 vs 11)

**Very Hard (surprise: hard)** · score 25.5

- **You:** 1 queen + 1 rook
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 4 opening checks works.

```text
8  n . n n n n . n
7  k . . . . . . .
6  . . . . . . . .
5  n . n . . n . n
4  . . . . . . . .
3  . Q . . . . . .
2  . . . . . . . .
1  . R . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb3-b8 Ka7-a6  2. Qb8xc8 Ka6-a7  3. Qc8-b8 Ka7-a6  4. Qb8xa8

</details>

### Level 37: Hammer and Blade (2 vs 11)

**Medium** · score 20.2

- **You:** 1 queen + 1 rook
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 5 opening checks works.

```text
8  . n . n n . n .
7  k . . . . . . .
6  . . . n n . . .
5  n . . . . . . n
4  . . . n n . . .
3  . R Q . . . . .
2  . . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc3xa5 Nb8-a6  2. Qa5-b6 Ka7-a8  3. Qb6xa6

</details>

### Level 38: Through the Herd (2 vs 11)

**Easy (surprise: easy)** · score 15

- **You:** 1 queen + 1 rook
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 8 opening checks works. Grabbing a piece on move one is a trap.

```text
8  k . . . . . . .
7  . . . n n . . .
6  . . . n n . . .
5  . . n n n n . .
4  . . . n n . . .
3  . Q . . . . . .
2  . . . . . . . .
1  . . . . . . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg1-a1 Nc5-a6  2. Ra1xa6

</details>

### Level 39: Kill Order (2 vs 11)

**Hard** · score 20.9

- **You:** 1 queen + 1 rook
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 2 opening checks works. Kill streak: 4 captures in a row.

```text
8  . . n . . n . .
7  . . n . . n . k
6  . . . . . . . .
5  n . . . . . . n
4  . n . n n . n .
3  . . . . . . . .
2  Q . . . . . . .
1  . . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa2xf7 Kh7-h8  2. Rh1xh5 Ng4-h6  3. Qf7xf8 Kh8-h7  4. Rh5xh6

</details>

### Level 40: Last Rider (2 vs 11)

**Hard** · score 22

- **You:** 1 queen + 1 rook
- **Enemy:** 1 king + 10 knights
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 7 opening checks works.

```text
8  . n n . . n n .
7  . . . . . . . k
6  . . . n n . . .
5  . . n n n n . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . Q .
1  . . . . . . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg2xg8 Kh7-h6  2. Rg1-h1 Nf5-h4  3. Rh1xh4

</details>

---

## Chapter 9: Horse Storm (levels 41-45)

Your knights against rooks and pawn hordes. The weak attack the strong.

### Level 41: Four Riders (2 vs 16)

**Very Easy (surprise: easy)** · score 9.8

- **You:** 2 knights
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 5 enemies within 5 moves
- **Design note:** Only 1 of 6 opening captures works. Kill streak: 5 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . p p . . .
5  . p . . . . p .
4  . p p p p p p .
3  . p p p p p p .
2  . . . . N . . .
1  . . . N . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ne2xd4 b3-b2  2. Nd4xe6 b2-b1=Q  3. Ne6xg5 Qb1xd1  4. Ng5xe4 Qd1-e1  5. Ne4xd6

</details>

### Level 42: Night Raid (2 vs 16)

**Hard** · score 22.5

- **You:** 2 knights
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 4 enemies within 5 moves
- **Design note:** Only 1 of 12 opening moves works. Kill streak: 4 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . p p . . p p .
6  . . . p p . . .
5  . . p p p p . .
4  . p . . . . p .
3  . p . p p N p .
2  . . . . . . . .
1  . . N . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nf3xe5 d6xe5  2. Nc1xd3 b3-b2  3. Nd3xe5 b2-b1=Q  4. Ne5xf7

</details>

### Level 43: Giant Slayers (4 vs 9)

**Extreme (surprise: hard)** · score 28.6

- **You:** 4 knights
- **Enemy:** 1 king + 8 rooks
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Only 1 of 3 opening checks works.

```text
8  r k . . . . . r
7  . . . . . . . .
6  . . . . N . . .
5  . . . N N . . .
4  r . . N . . . r
3  r . . . . . . r
2  r . . . . . . r
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nd4-c6 Kb8-b7  2. Ne6-c5 Kb7-c8  3. Nc6-e7 Kc8-d8  4. Ne5-f7 Kd8-e8  5. Nf7-d6 Ke8-f8  6. Nc5-e6

</details>

### Level 44: Thunder Hooves (2 vs 16)

**Hard** · score 22.5

- **You:** 2 knights
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 4 enemies within 5 moves
- **Design note:** 2 of 7 opening moves work. Kill streak: 4 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  p . . . . . . p
6  . . p . . p . .
5  p p p . . p p p
4  p . p . . p . p
3  . . p . . p . .
2  . . . N . . . .
1  . N . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nb1xc3 f3-f2  2. Nd2xc4 b5xc4  3. Nc3xa4 f2-f1=Q  4. Na4xc5

</details>

### Level 45: Storm the Castle (4 vs 9)

**Hard** · score 22.7

- **You:** 4 knights
- **Enemy:** 1 king + 8 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 3 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . r . . . . r .
7  . . . r r . . .
6  . . . . N . . .
5  k . . N . . . .
4  . . . N . . . .
3  r . . . N . . r
2  r . . . . . . r
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ne3-c4 Ka5-a6  2. Ne6-c5 Ka6-a7  3. Nd4-c6 Ka7-a8  4. Nd5-b6 Rb8xb6  5. Nc4xb6

</details>

---

## Chapter 10: War of the Queens (levels 46-50)

3 queens against 8 queens. One quiet move and you are finished.

### Level 46: Queen Takes Queen (3 vs 9)

**Hard** · score 22.6

- **You:** 3 queens
- **Enemy:** 1 king + 8 queens
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 13 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . . k q q . . .
6  . . . q q . . .
5  q . . q q . . q
4  . . . . . . . .
3  . . . . Q . . .
2  . Q . . . . . .
1  . Q . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb2-b8 Kc7-c6  2. Qb8-b6 Qa5xb6  3. Qe3xb6

</details>

### Level 47: Eight Rivals (3 vs 9)

**Easy (surprise: easy)** · score 15.1

- **You:** 3 queens
- **Enemy:** 1 king + 8 queens
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 4 opening checks works. Grabbing a piece on move one is a trap. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . k
7  . . q . . q . .
6  . . . . . . . .
5  q . q . . q . q
4  . . . q q . . .
3  . . . . . . Q .
2  . . . . . . Q .
1  . . . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg3-g8 Qf7xg8  2. Qg2xg8

</details>

### Level 48: Poison Crowns (3 vs 9)

**Hard** · score 23.1

- **You:** 3 queens
- **Enemy:** 1 king + 8 queens
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 5 opening checks works.

```text
8  q k . . . . . q
7  . . . q q . . .
6  . . . q q . . .
5  . q . . . . q .
4  . . . . . . . .
3  Q . . . . . . .
2  . . . Q . . . .
1  Q . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa3xa8 Kb8-c7  2. Qa1-a7 Qb5-b7  3. Qa7xb7

</details>

### Level 49: The Throne War (3 vs 9)

**Extreme (surprise: hard)** · score 28.7

- **You:** 3 queens
- **Enemy:** 1 king + 8 queens
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 12 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . . . q q . . .
7  q . k . . . . q
6  . . . q q . . .
5  . . . . . . . .
4  . q . . . . q .
3  . . . . . Q . .
2  . Q . . . . . .
1  . . . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg1xa7 Kc7-c8  2. Qf3-a8 Qb4-b8  3. Qa8xb8 Qd6xb8  4. Qb2xb8

</details>

### Level 50: Last Queen Standing (3 vs 9)

**Hard** · score 23.7

- **You:** 3 queens
- **Enemy:** 1 king + 8 queens
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 10 opening checks works.

```text
8  q k . . . . . q
7  . . . q q . . .
6  . . . . . . . .
5  . . . . . . . .
4  . q q . . q q .
3  . . . . . . . .
2  . . . Q . . . .
1  Q . . . . . . Q

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh1xa8 Kb8-c7  2. Qa1-a7 Qb4-b7  3. Qa7xb7

</details>

---

## Chapter 11: Stampede (levels 51-55)

16 knights and a king. They jump over everything, so no line is ever safe.

### Level 51: The Ground Shakes (4 vs 17)

**Hard** · score 22.3

- **You:** 2 queens + 2 rooks
- **Enemy:** 1 king + 16 knights
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 7 opening checks works. Kill streak: 3 captures in a row.

```text
8  . n n . k n n .
7  . n . . . . n .
6  n . . . . . . n
5  n . . n n . . n
4  n . . n n . . n
3  . . . . . . . Q
2  . . Q . . R . .
1  . . . . . R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc2xc8 Nb7-d8  2. Rf2xf8 Ke8-e7  3. Qc8xd8

</details>

### Level 52: Sixteen Riders (3 vs 17)

**Very Easy (surprise: easy)** · score 7.9

- **You:** 3 queens
- **Enemy:** 1 king + 16 knights
- **Goal:** Regicide: checkmate the king within 2 moves
- **Design note:** Only 1 of 7 opening checks works.

```text
8  n n n k . n n n
7  . . . . . . . .
6  n . . . . . . n
5  n n . . . . n n
4  . n . n n . n .
3  . . . . . . . .
2  . Q . . . Q . .
1  . . Q . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf2xf8 Kd8-d7  2. Qc1xc8

</details>

### Level 53: Trampled (4 vs 17)

**Hard** · score 23.5

- **You:** 2 queens + 2 rooks
- **Enemy:** 1 king + 16 knights
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 4 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . . . n n . . k
7  . . n n n n . .
6  . . . n n . . .
5  n n . n n . n n
4  . . . n n . . .
3  . . . . . Q . .
2  . . . . . R . Q
1  . . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf3xh5 Kh8-g7  2. Qh5-h8 Nf7xh8  3. Qh2xh8 Kg7-g6  4. Qh8-h6

</details>

### Level 54: Into the Herd (3 vs 17)

**Very Hard (surprise: hard)** · score 27.9

- **You:** 3 queens
- **Enemy:** 1 king + 16 knights
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 8 opening checks works. Grabbing a piece on move one is a trap. The main line sacrifices 1 of your pieces.

```text
8  n . n n n n . n
7  k . n n n n . .
6  . . . n n . . .
5  . . n n n n . .
4  . . . . . . . .
3  . . . . Q . . .
2  . . . . . . . .
1  . Q . Q . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd1-a4 Nc7-a6  2. Qa4xa6 Ka7xa6  3. Qe3-a3 Nc5-a4  4. Qa3xa4

</details>

### Level 55: King of Horses (4 vs 17)

**Very Hard** · score 25.1

- **You:** 2 queens + 2 rooks
- **Enemy:** 1 king + 16 knights
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 4 opening checks works. Grabbing a piece on move one is a trap.

```text
8  n . . . . . k n
7  . n . . . . n .
6  n . . . . . . n
5  n n . n n . n n
4  n n . . . . n n
3  . . . Q . R . .
2  R . . . . . . .
1  . . Q . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc1-c8 Nb7-d8  2. Qc8xd8 Ng7-e8  3. Qd8xe8 Kg8-g7  4. Qe8-f8

</details>

---

## Chapter 12: Bishops vs Elephants (levels 56-60)

Bishops and a queen against up to 10 rooks, the elephants of the board.

### Level 56: Slanted Fury (3 vs 11)

**Hard** · score 24.1

- **You:** 1 queen + 2 bishops
- **Enemy:** 1 king + 10 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 6 opening checks works. Grabbing a piece on move one is a trap.

```text
8  k . r r r r . .
7  . . . r r . . .
6  . . . r r . . .
5  . r . . . . r .
4  . . . . . . . .
3  . . . . . . . .
2  B . . . . B . .
1  Q . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ba2-d5 Ka8-b8  2. Qa1-a8 Kb8-c7  3. Qa8-a7 Rb5-b7  4. Qa7xb7

</details>

### Level 57: Elephant Hunt (3 vs 8)

**Very Hard (surprise: hard)** · score 25.8

- **You:** 3 bishops
- **Enemy:** 8 rooks
- **Goal:** Rampage: capture 3 enemies within 4 moves
- **Design note:** Only 1 of 16 opening moves works. The main line sacrifices 2 of your pieces.

```text
8  . . r . . r . .
7  . . . . . . . .
6  . . . r r . . .
5  . . . r r . . .
4  . . . r r . . .
3  . . . . B . . .
2  . . . . . . B .
1  B . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ba1xd4 Re4xd4  2. Be3xd4 Rd5xd4  3. Bg2-h3 Rd4-e4  4. Bh3xe6

</details>

### Level 58: Knives in the Dark (3 vs 11)

**Easy (surprise: easy)** · score 15.2

- **You:** 1 queen + 2 bishops
- **Enemy:** 1 king + 10 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 3 opening checks works.

```text
8  r r . . . . r r
7  k . . . . . . .
6  . . . r r . . .
5  r . r . . r . r
4  . . . . . . . .
3  Q . . . . B . .
2  . . . . . . . .
1  . . . . . . B .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa3xa5 Rd6-a6  2. Qa5-c7 Rb8-b7  3. Qc7xb7

</details>

### Level 59: Crossfire (3 vs 8)

**Very Hard** · score 25.4

- **You:** 3 bishops
- **Enemy:** 8 rooks
- **Goal:** Rampage: capture 3 enemies within 4 moves
- **Design note:** Only 1 of 17 opening moves works. The main line sacrifices 2 of your pieces.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . . r r r r . .
4  . r . r r . r .
3  . . . . . . . .
2  B B . B . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bd2xb4 Rd4xb4  2. Ba2xd5 Re5xd5  3. Bb2-a3 Rb4-c4  4. Ba3xc5

</details>

### Level 60: Bring Down the Giants (3 vs 8)

**Very Hard** · score 25.9

- **You:** 3 bishops
- **Enemy:** 8 rooks
- **Goal:** Rampage: capture 3 enemies within 4 moves
- **Design note:** Only 1 of 15 opening moves works. The main line sacrifices 2 of your pieces.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . r . . . . r .
5  . r r . . r r .
4  . . r . . r . .
3  . . . . . . . .
2  . . B . . . . B
1  . . . . . B . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bh2xf4 Rc4xc2  2. Bf1xb5 Rf5xf4  3. Bb5-d3 Rc2-d2  4. Bd3xg6

</details>

---

## Chapter 13: The Diagonal Legion (levels 61-65)

16 bishops protect their king. Every diagonal is deadly.

### Level 61: Sixteen Daggers (3 vs 17)

**Very Hard** · score 24.7

- **You:** 2 queens + 1 rook
- **Enemy:** 1 king + 16 bishops
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 4 opening checks works. Kill streak: 5 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . b . . . . b .
7  . b . b b . b k
6  . b b b b b b .
5  . . . . . . . .
4  b . b . . b . b
3  . . . . . . Q .
2  . . Q . . . . R
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh2xh4 Bf4-h6  2. Rh4xh6 Bg7xh6  3. Qg3xg6 Kh7-h8  4. Qg6xh6 Bg8-h7  5. Qc2xh7

</details>

### Level 62: Web of Lines (3 vs 17)

**Very Easy (surprise: easy)** · score 10.2

- **You:** 2 queens + 1 rook
- **Enemy:** 1 king + 16 bishops
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** 2 of 15 opening checks work. Grabbing a piece on move one is a trap. The main line sacrifices 1 of your pieces.

```text
8  . b b b b b b .
7  b b k . . . b b
6  . b . . . . b .
5  . b . . . . b .
4  b . . . . . . b
3  Q . . . . . . .
2  . . . Q . . . .
1  . . . R . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa3-d6 Bf8xd6  2. Qd2xd6

</details>

### Level 63: Forbidden Squares (3 vs 17)

**Very Hard** · score 25.6

- **You:** 2 queens + 1 rook
- **Enemy:** 1 king + 16 bishops
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 6 opening checks works. Kill streak: 4 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  b . . . . . . b
7  b k b b b b . b
6  b . . b b . . b
5  . . . b b . . .
4  . b . . . . b .
3  Q . . Q . . . .
2  . . R . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd3xa6 Kb7-b8  2. Qa6xa7 Kb8-c8  3. Qa7xa8 Bd5xa8  4. Qa3xa8

</details>

### Level 64: Broken Ranks (3 vs 17)

**Very Hard (surprise: hard)** · score 27.6

- **You:** 2 queens + 1 rook
- **Enemy:** 1 king + 16 bishops
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 3 opening checks works.

```text
8  b . b b b b . b
7  . . . b b k . .
6  . . . b b . . .
5  b . b . . b . b
4  . . b . . b . .
3  . . . . . . R Q
2  . . . . . . Q .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh3xh5 Kf7-f6  2. Qh5xh8 Kf6-f7  3. Rg3-g7 Kf7-f6  4. Rg7-h7 Bf8-g7  5. Qh8xg7

</details>

### Level 65: Fall of the Legion (3 vs 17)

**Very Hard** · score 25.8

- **You:** 2 queens + 1 rook
- **Enemy:** 1 king + 16 bishops
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 4 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . . b b b b . .
7  b b k b b . b b
6  . . b . . b . .
5  b . . . . . . b
4  . . b . . b . .
3  Q . Q . . . . .
2  R . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc3xa5 Kc7-b8  2. Qa5xa7 Kb8-c7  3. Qa7-b6 Kc7xb6  4. Qa3-a5

</details>

---

## Chapter 14: Surrounded (levels 66-70)

You start in the middle. Enemy rooks stand all around you.

### Level 66: No Way Out (2 vs 9)

**Very Hard** · score 24.6

- **You:** 2 queens
- **Enemy:** 1 king + 8 rooks
- **Goal:** Regicide: checkmate the king within 3 moves
- **Design note:** Only 1 of 16 opening checks works. Grabbing a piece on move one is a trap.

```text
8  r . . . . . . r
7  . . . . . . . .
6  r . Q . . . . r
5  . . . . . . k .
4  . . . . . . . .
3  . . . Q . . . .
2  . . . . . . . .
1  r . r . . r . r

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd3-g3 Kg5-h5  2. Qc6-d5 Rf1-f5  3. Qd5xf5

</details>

### Level 67: Eye of the Storm (2 vs 9)

**Very Hard** · score 25.9

- **You:** 2 queens
- **Enemy:** 1 king + 8 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 16 opening checks works.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . r Q . . . r .
5  . . . . . . k .
4  . . . . Q . . .
3  . . . . . . . .
2  r . . . . . . r
1  r r . . . . r r

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qe4xg6 Kg5-h4  2. Qc6-e4 Kh4-h3  3. Qg6-h5 Kh3-g3  4. Qh5-f3

</details>

### Level 68: Ring of Iron (2 vs 9)

**Easy (surprise: easy)** · score 14.2

- **You:** 2 queens
- **Enemy:** 1 king + 8 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** 2 of 16 opening checks work.

```text
8  r . r . . r . r
7  . . r . . r . .
6  . r Q . . . r .
5  . . . . . . k .
4  . . . . Q . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qe4xg6 Kg5-h4  2. Qc6-h1

</details>

### Level 69: Back to Back (2 vs 9)

**Extreme (surprise: hard)** · score 29.9

- **You:** 2 queens
- **Enemy:** 1 king + 8 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 15 opening checks works.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . r Q . . . r .
5  . . . . . . k .
4  . . . . Q . . .
3  . r . . . . r .
2  . . . . . . . .
1  r . r . . r . r

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qe4xg6 Kg5-h4  2. Qg6-h6 Kh4-g4  3. Qc6-e4 Rf1-f4  4. Qe4xf4

</details>

### Level 70: Break the Circle (2 vs 9)

**Very Hard** · score 27.3

- **You:** 2 queens
- **Enemy:** 1 king + 8 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** 2 of 10 opening checks work.

```text
8  r . . . . . . r
7  . . . r r . . .
6  r . . . . . . r
5  . r . Q . . r .
4  . . . . . . . .
3  . . . Q . . . .
2  . . . . . . . k
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd3-d2 Kh2-h3  2. Qd5-f3 Rg5-g3  3. Qd2-g2 Kh3-h4  4. Qg2xg3

</details>

---

## Chapter 15: Rook Assault (levels 71-75)

Four rooks storm a fortress of 12 bishops.

### Level 71: All Guns (4 vs 13)

**Very Easy (surprise: easy)** · score 10.1

- **You:** 4 rooks
- **Enemy:** 1 king + 12 bishops
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Every opening check works, so attack!

```text
8  k . . b b . . .
7  b b b . . b b b
6  . . b b b b . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . R
2  R R . . . . . .
1  R . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ra2xa7 Ka8-b8  2. Ra7-a8

</details>

### Level 72: The Siege (4 vs 13)

**Extreme (surprise: hard)** · score 29.7

- **You:** 4 rooks
- **Enemy:** 1 king + 12 bishops
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Only 1 of 4 opening checks works. Grabbing a piece on move one is a trap. The main line sacrifices 2 of your pieces.

```text
8  b b . . . . b b
7  k b b . . b b .
6  . . . b b . . .
5  . . . . . . . .
4  . . . b b . . .
3  . R . . . . . .
2  . R . . . R . .
1  . . R . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc1-a1 Bb7-a6  2. Ra1xa6 Ka7xa6  3. Rb2-a2 Bd6-a3  4. Ra2xa3 Bc7-a5  5. Ra3xa5 Ka6xa5  6. Rf2-a2

</details>

### Level 73: Breach (4 vs 13)

**Very Hard** · score 25.7

- **You:** 4 rooks
- **Enemy:** 1 king + 12 bishops
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 2 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  b b . . . . b b
7  . . . b b . . k
6  . . . . . . . .
5  b b . b b . b b
4  . . . . . . . .
3  . . . . . . R .
2  . . . . . R R R
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh2xh5 Bg5-h6  2. Rh5xh6 Kh7xh6  3. Rg2-h2 Bd7-h3  4. Rh2xh3 Be7-h4  5. Rh3xh4

</details>

### Level 74: Wall of Fire (4 vs 13)

**Very Hard** · score 26.2

- **You:** 4 rooks
- **Enemy:** 1 king + 12 bishops
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 2 opening checks works. Kill streak: 3 captures in a row. The main line sacrifices 2 of your pieces.

```text
8  b b . . . . b b
7  . . b . . b . k
6  . . . b b . . .
5  b . . . . . . b
4  . . b . . b . .
3  . . . . . . R R
2  . . . . . R . R
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh3xh5 Bf7xh5  2. Rh2xh5 Bf4-h6  3. Rh5xh6 Kh7xh6  4. Rf2-h2 Be6-h3  5. Rh2xh3

</details>

### Level 75: Fortress Down (4 vs 13)

**Very Hard** · score 26.7

- **You:** 4 rooks
- **Enemy:** 1 king + 12 bishops
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Only 1 of 4 opening checks works. Kill streak: 5 captures in a row. The main line sacrifices 2 of your pieces.

```text
8  b . . . . . . b
7  . . b b b b . k
6  . . . b b . . .
5  . . b . . b . .
4  . . . b b . . .
3  . R . . . . R .
2  . . . . . . R .
1  . R . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rb1-h1 Bf5-h3  2. Rg3xh3 Be6xh3  3. Rb3xh3 Bd7xh3  4. Rh1xh3 Be7-h4  5. Rh3xh4 Bf7-h5  6. Rh4xh5

</details>

---

## Chapter 16: Three Towers (levels 76-80)

Three rooks crash into 16 pawns.

### Level 76: Triple Threat (3 vs 17)

**Extreme (surprise: hard)** · score 28.7

- **You:** 3 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Only 1 of 2 opening checks works.

```text
8  . . . . . . . .
7  . . . . . . . k
6  . . . . . . . .
5  p . . p p . . p
4  p p . p p . p p
3  p p . p p . p p
2  . . R . . . . .
1  . . R . . R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc2-c7 Kh7-g8  2. Rc7-c8 Kg8-g7  3. Rc1-c7 Kg7-h6  4. Rc8-h8 Kh6-g6  5. Rh8-g8 Kg6-h6  6. Rf1-f6

</details>

### Level 77: Steamroller (3 vs 16)

**Very Hard** · score 26.6

- **You:** 3 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 4 enemies within 5 moves
- **Design note:** Only 1 of 17 opening moves works. Kill streak: 4 captures in a row. The main line sacrifices 2 of your pieces.

```text
8  . . . . . . . .
7  . . p . . p . .
6  . p . . . . p .
5  . . p p p p . .
4  . p p p p p p .
3  . . . p p . . .
2  . . R R . . . .
1  . . R . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd2xd3 c4xd3  2. Rc2xc5 b6xc5  3. Rc1xc5 d3-d2  4. Rc5xc7

</details>

### Level 78: Iron Fist (3 vs 16)

**Easy (surprise: easy)** · score 14.8

- **You:** 3 rooks
- **Enemy:** 16 pawns
- **Goal:** Rampage: capture 6 enemies within 6 moves
- **Design note:** Only 1 of 4 opening captures works. Kill streak: 6 captures in a row. The main line sacrifices 1 of your pieces.

```text
8  . . . . . . . .
7  . . p . . p . .
6  . p . p p . p .
5  p p . . . . p p
4  p p . . . . p p
3  p . R . . . . p
2  . R . . . . . .
1  . R . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rb2xb4 a5xb4  2. Rb1xb4 a3-a2  3. Rc3xc7 a2-a1=Q  4. Rb4xb5 Qa1-b1  5. Rb5xb1 h3-h2  6. Rc7xf7

</details>

### Level 79: Wrecking Crew (3 vs 17)

**Very Hard** · score 27.2

- **You:** 3 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Only 1 of 2 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . k . . . . . .
7  . p p p p p p .
6  . . p p p p . .
5  . . . . . . . .
4  . . p p p p . .
3  . . . p p . . .
2  . R . . . . R R
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rb2xb7 Kb8-c8  2. Rb7-b8 Kc8xb8  3. Rg2-b2 Kb8-a8  4. Rb2-a2 Ka8-b8  5. Rh2-b2 Kb8-c8  6. Ra2-a8

</details>

### Level 80: Nothing Left Standing (3 vs 17)

**Very Hard** · score 27.8

- **You:** 3 rooks
- **Enemy:** 1 king + 16 pawns
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Only 1 of 2 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . . . . k . . .
7  p p . . . . p p
6  p p . . . . p p
5  . p . . . . p .
4  . p . . . . p .
3  . p . p p R p .
2  . R . R . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rf3xe3 Ke8-d8  2. Re3xd3 Kd8-e8  3. Rd3-e3 Ke8-f8  4. Rd2-f2 g3xf2  5. Rb2xf2 Kf8-g8  6. Re3-e8

</details>

---

## Chapter 17: The Mixed Army (levels 81-85)

Rooks, bishops and knights fight together against your small elite squad.

### Level 81: Elite Squad (3 vs 13)

**Very Hard** · score 27.3

- **You:** 1 queen + 1 rook + 1 bishop
- **Enemy:** 1 king + 4 rooks + 4 bishops + 4 knights
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 7 opening checks works.

```text
8  . r n b b n r .
7  . . . r r . k .
6  n . . b b . . n
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . Q . . . R
1  . . . B . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd2xh6 Kg7-f7  2. Rh2-f2 Bd6-f4  3. Rf2xf4 Be6-f5  4. Rf4xf5

</details>

### Level 82: Every Kind of Danger (3 vs 13)

**Extreme** · score 28.9

- **You:** 1 queen + 1 rook + 1 bishop
- **Enemy:** 1 king + 4 rooks + 4 bishops + 4 knights
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 5 opening checks works.

```text
8  n b . . . . b n
7  . k . r r . . .
6  . . . b b . . .
5  . n . . . . n .
4  r . . . . . . r
3  . . . . B . . .
2  . . . . . . . .
1  . . R . . Q . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf1xb5 Na8-b6  2. Qb5-c6 Kb7-a7  3. Be3xb6 Ka7-a6  4. Bb6-e3 Ka6-a5  5. Qc6-b6

</details>

### Level 83: Combined Arms (3 vs 13)

**Extreme (surprise: hard)** · score 31.6

- **You:** 1 queen + 1 rook + 1 bishop
- **Enemy:** 1 king + 4 rooks + 4 bishops + 4 knights
- **Goal:** Regicide: checkmate the king within 6 moves
- **Design note:** Every opening check works, so attack! The main line sacrifices 1 of your pieces.

```text
8  . . . . . . k .
7  . . n . . n . .
6  . . . r r . . .
5  r b . . . . b r
4  . n . b b . n .
3  . . . . . . . .
2  . . . . . Q B .
1  . . . . . R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf2xf7 Kg8-h8  2. Qf7-f8 Kh8-h7  3. Bg2xe4 Re6xe4  4. Rf1-f7 Kh7-g6  5. Qf8-g8 Bd4-g7  6. Qg8xg7

</details>

### Level 84: The Kill Zone (3 vs 13)

**Very Easy (surprise: easy)** · score 9.9

- **You:** 1 queen + 1 rook + 1 bishop
- **Enemy:** 1 king + 4 rooks + 4 bishops + 4 knights
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 5 opening checks works. Grabbing a piece on move one is a trap. Kill streak: 3 captures in a row.

```text
8  r r n n n n r r
7  k . . b b . . .
6  . b . . . . b .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . B . .
2  . . . . . . . Q
1  . . . R . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh2-a2 Be7-a3  2. Qa2xa3 Bd7-a4  3. Qa3xa4 Bb6-a5  4. Qa4xa5

</details>

### Level 85: Behind Enemy Lines (3 vs 13)

**Extreme** · score 30.3

- **You:** 1 queen + 1 rook + 1 bishop
- **Enemy:** 1 king + 4 rooks + 4 bishops + 4 knights
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 7 opening checks works. Kill streak: 4 captures in a row.

```text
8  n . r . k r . n
7  r . b . . b . r
6  b . . . . . . b
5  . . . . . . . .
4  n . . . . . . n
3  . Q . . . . . .
2  . . . R . B . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb3xa4 Ba6-b5  2. Qa4xb5 Ke8-e7  3. Bf2xh4 Bh6-g5  4. Bh4xg5 Ke7-e6  5. Qb5-d5

</details>

---

## Chapter 18: Encircled (levels 86-90)

12 rooks form a ring around two queens. Attack is the only escape.

### Level 86: The Iron Ring (2 vs 13)

**Extreme** · score 29.6

- **You:** 2 queens
- **Enemy:** 1 king + 12 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 17 opening checks works. Grabbing a piece on move one is a trap.

```text
8  . . r . . r . .
7  r . . . k . . r
6  . . . . . . . .
5  . . . . . . . .
4  r . Q Q . . . r
3  r . . . . . . r
2  r . . . . . . r
1  r . . . . . . r

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd4-e5 Ke7-d8  2. Qe5-d6 Kd8-e8  3. Qc4xc8 Ke8-f7  4. Qc8xf8

</details>

### Level 87: Twelve Cannons (2 vs 13)

**Extreme** · score 29.7

- **You:** 2 queens
- **Enemy:** 1 king + 12 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 14 opening checks works.

```text
8  . . . . . . . .
7  r r r . . r r r
6  . r . . . . r .
5  . . . . . . . .
4  . . . . . . . k
3  . . . Q Q . . .
2  . r . . . . r .
1  . r . . . . r .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qe3-h3 Kh4-g5  2. Qd3-e3 Rf7-f4  3. Qe3-e5 Rf4-f5  4. Qe5xf5

</details>

### Level 88: Closing In (2 vs 13)

**Extreme (surprise: hard)** · score 33.4

- **You:** 2 queens
- **Enemy:** 1 king + 12 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 15 opening checks works.

```text
8  . . r . k r . .
7  r . . . . . . r
6  . . . . . . . .
5  . . Q . . . . .
4  r . . . . . . r
3  . . . Q . . . .
2  r r . . . . r r
1  . r . . . . r .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc5xc8 Ke8-e7  2. Qd3-e3 Ra4-e4  3. Qe3-c5 Ke7-f7  4. Qc8xf8 Kf7-g6  5. Qc5-f5

</details>

### Level 89: Cut Through (2 vs 13)

**Easy (surprise: easy)** · score 15.2

- **You:** 2 queens
- **Enemy:** 1 king + 12 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 14 opening checks works. Grabbing a piece on move one is a trap.

```text
8  . . . r r . . .
7  . . . . . . . .
6  r . Q . . . . r
5  r . . . . . . r
4  . r . . . . r .
3  r . . . Q . . r
2  . k . . . . . .
1  r . . . . . . r

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qe3-f2 Re8-e2  2. Qf2xe2 Rd8-d2  3. Qe2xd2 Kb2-b3  4. Qc6-c2

</details>

### Level 90: Great Escape (2 vs 13)

**Extreme** · score 31.8

- **You:** 2 queens
- **Enemy:** 1 king + 12 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 11 opening checks works.

```text
8  . . r . k r . .
7  r r . . . . r r
6  . . . . . . . .
5  . . . . . . . .
4  . r . . . . r .
3  . . Q Q . . . .
2  . . . . . . . .
1  r r . . . . r r

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc3xc8 Ke8-e7  2. Qd3-e3 Rb4-e4  3. Qe3-c5 Ke7-f7  4. Qc8-f5 Kf7-g8  5. Qf5xf8

</details>

---

## Chapter 19: Steel Storm (levels 91-95)

Three queens against the heaviest armies on the board.

### Level 91: Heavy Metal (3 vs 17)

**Extreme (surprise: hard)** · score 32.6

- **You:** 3 queens
- **Enemy:** 1 king + 8 rooks + 8 bishops
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 7 opening checks works. Grabbing a piece on move one is a trap. The main line sacrifices 1 of your pieces.

```text
8  b r . . . k r b
7  . b . . . . b .
6  r . b . . b . r
5  r b . . . . b r
4  . r . . . . r .
3  . Q . . Q . . .
2  . . . . . . . .
1  . . . . . Q . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qe3-c5 Kf8-e8  2. Qb3-e6 Bf6-e7  3. Qc5xe7 Bg5xe7  4. Qf1-f7 Ke8-d8  5. Qf7xe7

</details>

### Level 92: Storm Front (3 vs 17)

**Extreme** · score 29.8

- **You:** 3 queens
- **Enemy:** 1 king + 8 rooks + 8 bishops
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 7 opening checks works.

```text
8  . . . . . . . .
7  . . k b b . . .
6  r r . . . . r r
5  b r . . . . r b
4  b r b . . b r b
3  . . . Q . . . .
2  . . . Q . Q . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd3xd7 Kc7-b8  2. Qd7-e8 Be7-d8  3. Qd2xd8 Kb8-b7  4. Qe8-e7 Bf4-c7  5. Qe7xc7

</details>

### Level 93: Unstoppable Force (3 vs 17)

**Very Easy (surprise: easy)** · score 10

- **You:** 3 queens
- **Enemy:** 1 king + 8 rooks + 8 bishops
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Every opening check works, so attack! The main line sacrifices 1 of your pieces.

```text
8  . r r . . r r k
7  r . . b b . . r
6  . b r b b r b .
5  . . . . . . . .
4  . b . . . . b .
3  . . . . . . . Q
2  . . . . . . . Q
1  . . . . . . . Q

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh3xh7 Bg6xh7  2. Qh2xh7

</details>

### Level 94: Red Dawn (3 vs 13)

**Extreme** · score 30.7

- **You:** 3 queens
- **Enemy:** 1 king + 4 queens + 8 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 5 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  r . . r r k . r
7  . . . q q . . .
6  . . . r r . . .
5  . . q . . q . .
4  . r . . . . r .
3  . . Q . . . . .
2  . . . . . . . Q
1  . . . . . . . Q

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh2xh8 Kf8-f7  2. Qh8-h7 Qf5xh7  3. Qh1xh7 Kf7-f8  4. Qc3-h8 Rg4-g8  5. Qh8xg8

</details>

### Level 95: The Reckoning (3 vs 17)

**Extreme** · score 31.4

- **You:** 3 queens
- **Enemy:** 1 king + 8 rooks + 8 bishops
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 7 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  b r b r r b r b
7  . . b r r b k .
6  . . . . . . . .
5  . b . . . . b .
4  . . r . . r . .
3  Q . . . . . . .
2  . . . . . . Q .
1  . . . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg2xg5 Kg7-h7  2. Qa3-h3 Rf4-h4  3. Qg5xg8 Bf7xg8  4. Qh3-f5 Kh7-h6  5. Qf5-g6

</details>

---

## Chapter 20: Sixteen Elephants (levels 96-100)

3 queens against 16 rooks and their king. The final war.

### Level 96: The Elephant Army (3 vs 17)

**Easy (surprise: easy)** · score 15.1

- **You:** 3 queens
- **Enemy:** 1 king + 16 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 4 opening checks works. Grabbing a piece on move one is a trap. The main line sacrifices 1 of your pieces.

```text
8  . r r . . r r .
7  k r r . . r r .
6  . r r r r r r .
5  . . . r r . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . Q .
1  . . . . Q . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg2-a2 Rd5-a5  2. Qa2xa5 Re5xa5  3. Qe1xa5

</details>

### Level 97: Earthquake (3 vs 17)

**Extreme** · score 29.5

- **You:** 3 queens
- **Enemy:** 1 king + 16 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 10 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  r r r r r r r r
7  r . . . . . k r
6  . . . r r . . .
5  . . . r r . . .
4  . . r . . r . .
3  . . . . . . . Q
2  . . Q . . . . .
1  . Q . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc2xh7 Rh8xh7  2. Qb1xh7 Kg7-f6  3. Qh3-h6 Rg8-g6  4. Qh6xg6

</details>

### Level 98: Sixteen Giants (3 vs 17)

**Extreme** · score 30.2

- **You:** 3 queens
- **Enemy:** 1 king + 16 rooks
- **Goal:** Regicide: checkmate the king within 4 moves
- **Design note:** Only 1 of 5 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  r r r . . r r r
7  . . . k . . . .
6  . . . r r . . .
5  r r . . . . r r
4  r r . . . . r r
3  . . . Q . . Q .
2  Q . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa2xe6 Kd7xe6  2. Qg3xd6 Ke6-f7  3. Qd6-d7 Kf7-f6  4. Qd3-d6

</details>

### Level 99: The Impossible Charge (3 vs 17)

**Extreme (surprise: hard)** · score 32.1

- **You:** 3 queens
- **Enemy:** 1 king + 16 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 10 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  . . . k . . . .
7  r . . . . . . r
6  r . r . . r . r
5  r . r . . r . r
4  r r r . . r r r
3  . . . . Q . . .
2  . . . . Q . . .
1  . . . . Q . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qe3-e8 Kd8-c7  2. Qe2-e7 Rh7xe7  3. Qe1xe7 Kc7-b6  4. Qe8-b8 Ra7-b7  5. Qb8xb7

</details>

### Level 100: Chess War (3 vs 17)

**Extreme** · score 36.8

- **You:** 3 queens
- **Enemy:** 1 king + 16 rooks
- **Goal:** Regicide: checkmate the king within 5 moves
- **Design note:** Only 1 of 11 opening checks works. The main line sacrifices 1 of your pieces.

```text
8  r r r r r r r r
7  r r . . . k r r
6  . . . . . . . .
5  . . r . . r . .
4  r . . . . . . r
3  Q . . . . Q . .
2  . . Q . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc2xf5 Kf7-e7  2. Qf5-e5 Ke7-d7  3. Qf3-d5 Rc5xd5  4. Qe5xd5 Kd7-c7  5. Qa3-c5

</details>
