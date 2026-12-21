# Chess War: 100 level script

**Status:** waiting for your approval. To see real boards, open `levels.html` in a browser.

## Rules used in every level

1. White (the player) moves first, then Black (the computer) moves. All pieces move as in real chess, including the pawn double step and en passant. There is no castling and no passing.
2. There are two goals. **Capture every enemy piece**, or, in chapters 9 and 11, **checkmate the enemy king**.
3. **Every level has a move limit.** You lose if you run out of moves, or if all your pieces are captured.
4. Losing a piece is allowed. Sometimes a sacrifice is the answer.
5. An enemy pawn that reaches row 1 becomes a queen, and you must then capture that too. Your own pawns can promote to any piece.
6. If the enemy has no legal move left, it is a stalemate and the level is not won.
7. Where there is no king on a side, check does not apply to that side. In chapter 15 your own king is on the board, so you must obey check and can be checkmated.

## How difficulty works

| Difficulty | Levels | Score |
|---|---|---|
| Very Easy | 14 | 0 to 10 |
| Easy | 22 | 10 to 18 |
| Medium | 11 | 18 to 25 |
| Hard | 13 | 25 to 31 |
| Very Hard | 22 | 31 to 38 |
| Extreme | 18 | 38 and up |

The score is calculated, not guessed. It combines how unlikely it is to win with random moves and how often a simulated casual player fails. That casual player grabs safe pieces and thinks only one move ahead. It is an estimate, so real players should confirm it.

**The curve:** normal levels get harder with each chapter of 5. From level 21, every chapter also hides two surprises in random places: one easy level and one very hard or extreme level.

| Chapter | Levels | Average of normal levels | Easy surprise | Hard surprise |
|---|---|---|---|---|
| 1. The Lone Rook | 1-5 | 4.9 | - | - |
| 2. The Bishops | 6-10 | 9.4 | - | - |
| 3. The Lone Knight | 11-15 | 12.6 | - | - |
| 4. The Queen Alone | 16-20 | 16.1 | - | - |
| 5. Twin Rooks | 21-25 | 19.3 | 23 (Very Easy) | 22 (Very Hard) |
| 6. Twin Bishops | 26-30 | 20.5 | 29 (Easy) | 26 (Extreme) |
| 7. Twin Knights | 31-35 | 23.6 | 32 (Very Easy) | 33 (Very Hard) |
| 8. Rook and Bishop | 36-40 | 24.6 | 38 (Easy) | 39 (Extreme) |
| 9. Hunt the King | 41-45 | 25.5 | 41 (Easy) | 43 (Very Hard) |
| 10. Rook and Knight | 46-50 | 27.6 | 47 (Easy) | 49 (Extreme) |
| 11. The Guarded King | 51-55 | 28.6 | 53 (Very Easy) | 54 (Very Hard) |
| 12. Minor Pieces | 56-60 | 30.2 | 56 (Easy) | 57 (Extreme) |
| 13. Pawns of Your Own | 61-65 | 32.7 | 62 (Very Easy) | 61 (Extreme) |
| 14. The Queen's Escort | 66-70 | 33.6 | 66 (Easy) | 67 (Extreme) |
| 15. The King Marches | 71-75 | 34.1 | 73 (Very Easy) | 72 (Extreme) |
| 16. Enemy Cavalry | 76-80 | 34.3 | 78 (Easy) | 77 (Extreme) |
| 17. Enemy Bishops | 81-85 | 36.0 | 81 (Very Easy) | 84 (Extreme) |
| 18. Enemy Rooks | 86-90 | 36.3 | 86 (Easy) | 89 (Extreme) |
| 19. The Grand Army | 91-95 | 40.6 | 91 (Very Easy) | 93 (Extreme) |
| 20. The Last War | 96-100 | 42.8 | 96 (Easy) | 98 (Extreme) |

## How the levels were checked

- A solver proved that every level can be won within its move limit, **whatever the enemy plays**, and that its "fastest win" cannot be beaten against best defence.
- A second, separately written solver confirmed 98 of the 100. It ran out of time on levels 54 and 100, so those rest on the first solver alone.
- **Your original idea, 2 rooks against 16 pawns, cannot be won in 21 moves or fewer.** Longer wins were not settled. Level 100 is the version with one full row of pawns, which can be won in 11.

In the boards below, CAPITAL letters are yours and small letters are the enemy: K king, Q queen, R rook, B bishop, N knight, P pawn.

---

## Chapter 1: The Lone Rook (levels 1-5)

Rooks slide in straight lines. Learn to reach pawns safely and attack from the side or from behind.

### Level 1: First Charge

**Very Easy** · score 2

- **You:** rook b2
- **Enemy:** 2 pawns b7, g7
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 3)
- **Design note:** 13 of 13 opening moves win.

```text
8  . . . . . . . .
7  . p . . . . p .
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . R . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rb2xb7 g7-g6  2. Rb7-g7 g6-g5  3. Rg7xg5

</details>

### Level 2: Open Road

**Very Easy** · score 4.7

- **You:** rook c2
- **Enemy:** 4 pawns a5, h5, a6, h6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 6)
- **Design note:** 14 of 14 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . . . . . p
5  p . . . . . . p
4  . . . . . . . .
3  . . . . . . . .
2  . . R . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc2-c6 a5-a4  2. Rc6xh6 a4-a3  3. Rh6xa6 a3-a2  4. Ra6xa2 h5-h4  5. Ra2-a3 h4-h3  6. Ra3xh3

</details>

### Level 3: Side Street

**Very Easy** · score 5.3

- **You:** rook g1
- **Enemy:** 4 pawns b7, g7, b4, g4
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 5)
- **Design note:** 4 of 10 opening moves win.

```text
8  . . . . . . . .
7  . p . . . . p .
6  . . . . . . . .
5  . . . . . . . .
4  . p . . . . p .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . . . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg1xg4 g7-g5  2. Rg4xg5 b7-b6  3. Rg5-b5 b4-b3  4. Rb5xb6 b3-b2  5. Rb6xb2

</details>

### Level 4: Two at Once

**Very Easy** · score 6.2

- **You:** rook e1
- **Enemy:** 4 pawns b5, g5, b6, g6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 6)
- **Design note:** 14 of 14 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . p . . . . p .
5  . p . . . . p .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . R . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Re1-e6 b5-b4  2. Re6xg6 b4-b3  3. Rg6xb6 b3-b2  4. Rb6xb2 g5-g4  5. Rb2-b3 g4-g3  6. Rb3xg3

</details>

### Level 5: The Long Corridor

**Very Easy** · score 6.5

- **You:** rook d1
- **Enemy:** 4 pawns c5, f5, c7, f7
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 6)
- **Design note:** 12 of 14 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . p . . p . .
6  . . . . . . . .
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . R . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd1-d7 c5-c4  2. Rd7xf7 c4-c3  3. Rf7xc7 c3-c2  4. Rc7xc2 f5-f4  5. Rc2-c3 f4-f3  6. Rc3xf3

</details>

---

## Chapter 2: The Bishops (levels 6-10)

Bishops only travel on diagonals and can never leave their colour. Some pawns can only be taken after they step onto it.

### Level 6: Slanted Steps

**Very Easy** · score 6.1

- **You:** 2 bishops a2, c1
- **Enemy:** 2 pawns c4, f4
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 3)
- **Design note:** 7 of 8 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . . . . . . . .
4  . . p . . p . .
3  . . . . . . . .
2  B . . . . . . .
1  . . B . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bc1xf4 c4-c3  2. Ba2-b3 c3-c2  3. Bb3xc2

</details>

### Level 7: The Other Colour

**Very Easy** · score 8.3

- **You:** 2 bishops e2, e1
- **Enemy:** 3 pawns a6, h6, e5
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 5)
- **Design note:** 13 of 16 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . . . . . p
5  . . . . p . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . B . . .
1  . . . . B . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Be2xa6 e5-e4  2. Ba6-b7 e4-e3  3. Bb7-f3 h6-h5  4. Bf3xh5 e3-e2  5. Bh5xe2

</details>

### Level 8: Crossfire

**Easy** · score 10.1

- **You:** 2 bishops d1, d2
- **Enemy:** 3 pawns b5, g5, d5
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** 12 of 15 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . p . p . . p .
4  . . . . . . . .
3  . . . . . . . .
2  . . . B . . . .
1  . . . B . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bd2xg5 d5-d4  2. Bg5-e7 b5-b4  3. Be7xb4 d4-d3  4. Bd1-h5 d3-d2  5. Bb4xd2

</details>

### Level 9: Patience

**Easy** · score 10.6

- **You:** 2 bishops a1, d1
- **Enemy:** 3 pawns b7, g7, d5
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** Only 1 of 13 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . p . . . . p .
6  . . . . . . . .
5  . . . p . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  B . . B . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ba1xg7 b7-b5  2. Bg7-h8 d5-d4  3. Bh8xd4 b5-b4  4. Bd4-h8 b4-b3  5. Bd1xb3

</details>

### Level 10: Long Diagonal

**Easy** · score 11.7

- **You:** 2 bishops f1, h2
- **Enemy:** 3 pawns c7, f7, e7
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** 2 of 13 opening moves win.

```text
8  . . . . . . . .
7  . . p . p p . .
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . B
1  . . . . . B . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bh2xc7 f7-f6  2. Bc7-d8 e7-e5  3. Bd8xf6 e5-e4  4. Bf6-g5 e4-e3  5. Bg5xe3

</details>

---

## Chapter 3: The Lone Knight (levels 11-15)

The knight jumps and always changes square colour. Plan two jumps ahead, because the pawns will not wait.

### Level 11: First Jump

**Easy** · score 11

- **You:** knight f2
- **Enemy:** 2 pawns f5, h4
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 3)
- **Design note:** Only 1 of 6 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . . . . . p . .
4  . . . . . . . p
3  . . . . . . . .
2  . . . . . N . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nf2-h3 f5-f4  2. Nh3xf4 h4-h3  3. Nf4xh3

</details>

### Level 12: Hop and Strike

**Easy** · score 11.6

- **You:** knight h2
- **Enemy:** 2 pawns f4, e6
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 3)
- **Design note:** 2 of 3 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . p . . .
5  . . . . . . . .
4  . . . . . p . .
3  . . . . . . . .
2  . . . . . . . N
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nh2-f3 e6-e5  2. Nf3xe5 f4-f3  3. Ne5xf3

</details>

### Level 13: The Crooked Path

**Easy** · score 13.1

- **You:** knight e1
- **Enemy:** 2 pawns c7, c6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 4)
- **Design note:** Only 1 of 4 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . p . . . . .
6  . . p . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . N . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ne1-d3 c6-c5  2. Nd3xc5 c7-c6  3. Nc5-d7 c6-c5  4. Nd7xc5

</details>

### Level 14: Chasing Shadows

**Easy** · score 13.4

- **You:** knight d2
- **Enemy:** 2 pawns e6, c5
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 3)
- **Design note:** 3 of 6 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . p . . .
5  . . p . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . N . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nd2-c4 e6-e5  2. Nc4xe5 c5-c4  3. Ne5xc4

</details>

### Level 15: Horse Sense

**Easy** · score 14.1

- **You:** knight d1
- **Enemy:** 2 pawns h6, f4
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 6)
- **Design note:** 3 of 4 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . p
5  . . . . . . . .
4  . . . . . p . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . N . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nd1-c3 f4-f3  2. Nc3-e4 f3-f2  3. Ne4xf2 h6-h5  4. Nf2-e4 h5-h4  5. Ne4-g5 h4-h3  6. Ng5xh3

</details>

---

## Chapter 4: The Queen Alone (levels 16-20)

The strongest piece on the board, with too many tempting choices. The right capture matters more than the first capture.

### Level 16: Royal Entrance

**Easy** · score 13.9

- **You:** queen f1
- **Enemy:** 4 pawns c4, f4, b7, g7
- **Goal:** Capture every enemy piece within **9 moves** (fastest win: 7)
- **Design note:** 14 of 15 opening moves win.

```text
8  . . . . . . . .
7  . p . . . . p .
6  . . . . . . . .
5  . . . . . . . .
4  . . p . . p . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . . Q . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf1xf4 b7-b5  2. Qf4-b8 c4-c3  3. Qb8xb5 c3-c2  4. Qb5-c6 c2-c1=Q  5. Qc6xc1 g7-g6  6. Qc1-h6 g6-g5  7. Qh6xg5

</details>

### Level 17: Too Many Targets

**Easy** · score 15.5

- **You:** queen a2
- **Enemy:** 4 pawns d5, e5, a6, h6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 6)
- **Design note:** 2 of 16 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . . . . . p
5  . . . p p . . .
4  . . . . . . . .
3  . . . . . . . .
2  Q . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa2xa6 d5-d4  2. Qa6xh6 d4-d3  3. Qh6-d6 d3-d2  4. Qd6xd2 e5-e4  5. Qd2-h6 e4-e3  6. Qh6xe3

</details>

### Level 18: Order of Attack

**Easy** · score 16.9

- **You:** queen h2
- **Enemy:** 4 pawns c7, f7, a6, h6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 7)
- **Design note:** 12 of 18 opening moves win.

```text
8  . . . . . . . .
7  . . p . . p . .
6  p . . . . . . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . Q
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh2xc7 f7-f5  2. Qc7-d8 h6-h5  3. Qd8-h8 h5-h4  4. Qh8xh4 a6-a5  5. Qh4-f4 a5-a4  6. Qf4xa4 f5-f4  7. Qa4xf4

</details>

### Level 19: The Greedy Queen

**Easy** · score 16.9

- **You:** queen a2
- **Enemy:** 4 pawns d7, e7, c4, f4
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 7)
- **Design note:** 5 of 17 opening moves win.

```text
8  . . . . . . . .
7  . . . p p . . .
6  . . . . . . . .
5  . . . . . . . .
4  . . p . . p . .
3  . . . . . . . .
2  Q . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa2xc4 f4-f3  2. Qc4-f7 f3-f2  3. Qf7xf2 d7-d6  4. Qf2-f8 d6-d5  5. Qf8xe7 d5-d4  6. Qe7-d8 d4-d3  7. Qd8xd3

</details>

### Level 20: One Against Many

**Easy** · score 17.4

- **You:** queen a2
- **Enemy:** 4 pawns b7, g7, a6, h6
- **Goal:** Capture every enemy piece within **9 moves** (fastest win: 8)
- **Design note:** 17 of 19 opening moves win. The capture on move one is a trap: it loses.

```text
8  . . . . . . . .
7  . p . . . . p .
6  p . . . . . . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  Q . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa2-f7 b7-b6  2. Qf7xg7 h6-h5  3. Qg7-h8 a6-a5  4. Qh8xh5 a5-a4  5. Qh5-f7 a4-a3  6. Qf7-a2 b6-b5  7. Qa2xa3 b5-b4  8. Qa3xb4

</details>

---

## Chapter 5: Twin Rooks (levels 21-25)

Two rooks protect each other and share the work. This is the idea that started Chess War.

### Level 21: Brothers in Arms

**Medium** · score 18.4

- **You:** 2 rooks d2, f1
- **Enemy:** 4 pawns d6, e6, c4, f4
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 6)
- **Design note:** 11 of 22 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . p p . . .
5  . . . . . . . .
4  . . p . . p . .
3  . . . . . . . .
2  . . . R . . . .
1  . . . . . R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd2xd6 e6-e5  2. Rf1xf4 e5xf4  3. Rd6-f6 c4-c3  4. Rf6xf4 c3-c2  5. Rf4-c4 c2-c1=Q  6. Rc4xc1

</details>

### Level 22: Split the Field

**Very Hard (surprise: hard)** · score 34.3

- **You:** 2 rooks f2, a1
- **Enemy:** 5 pawns d7, e7, d6, e6, e5
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 28 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . p p . . .
6  . . . p p . . .
5  . . . . p . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . R . .
1  R . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ra1-a7 d6-d5  2. Ra7xd7 d5-d4  3. Rd7xe7 e5-e4  4. Re7xe6 e4-e3  5. Re6xe3 d4xe3  6. Rf2-h2 e3-e2  7. Rh2xe2

</details>

### Level 23: Back to Back

**Very Easy (surprise: easy)** · score 9.3

- **You:** 2 rooks e1, c1
- **Enemy:** 4 pawns a6, h6, c6, f6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** 4 of 19 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . p . . p . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . R . R . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc1xc6 a6-a5  2. Rc6xf6 a5-a4  3. Rf6xh6 a4-a3  4. Rh6-a6 a3-a2  5. Ra6xa2

</details>

### Level 24: Hold the Line

**Medium** · score 19.2

- **You:** 2 rooks e1, c1
- **Enemy:** 3 pawns d4, e4, d7
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 4)
- **Design note:** 6 of 17 opening moves win.

```text
8  . . . . . . . .
7  . . . p . . . .
6  . . . . . . . .
5  . . . . . . . .
4  . . . p p . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . R . R . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Re1xe4 d7-d5  2. Re4-e5 d4-d3  3. Re5xd5 d3-d2  4. Rd5xd2

</details>

### Level 25: Side by Side

**Medium** · score 20.4

- **You:** 2 rooks h1, d2
- **Enemy:** 3 pawns a7, h7, d7
- **Goal:** Capture every enemy piece within **4 moves** (fastest win: 4)
- **Design note:** 2 of 26 opening moves win.

```text
8  . . . . . . . .
7  p . . p . . . p
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . R . . . .
1  . . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh1xh7 a7-a6  2. Rh7xd7 a6-a5  3. Rd7-a7 a5-a4  4. Ra7xa4

</details>

---

## Chapter 6: Twin Bishops (levels 26-30)

Together they cover both colours, but each has its own half of the job.

### Level 26: Light and Dark

**Extreme (surprise: hard)** · score 39

- **You:** 2 bishops g2, h2
- **Enemy:** 4 pawns a6, h6, d6, e6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 14 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . p p . . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . B B
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bh2xd6 a6-a5  2. Bd6-e5 a5-a4  3. Bg2-h3 a4-a3  4. Bh3xe6 h6-h5  5. Be5-f6 a3-a2  6. Be6xa2 h5-h4  7. Bf6xh4

</details>

### Level 27: Scissors

**Medium** · score 19.1

- **You:** 2 bishops c2, b2
- **Enemy:** 3 pawns a7, h7, d5
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** 2 of 18 opening moves win.

```text
8  . . . . . . . .
7  p . . . . . . p
6  . . . . . . . .
5  . . . p . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . B B . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bc2xh7 a7-a6  2. Bb2-h8 a6-a5  3. Bh7-c2 a5-a4  4. Bc2xa4 d5-d4  5. Bh8xd4

</details>

### Level 28: Shared Duty

**Medium** · score 20.7

- **You:** 2 bishops c1, e2
- **Enemy:** 4 pawns b6, g6, b5, g5
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 7)
- **Design note:** 9 of 14 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . p . . . . p .
5  . p . . . . p .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . B . . .
1  . . B . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bc1xg5 b5-b4  2. Be2-a6 b4-b3  3. Ba6-d3 b3-b2  4. Bd3xg6 b2-b1=Q  5. Bg6xb1 b6-b5  6. Bg5-e7 b5-b4  7. Be7xb4

</details>

### Level 29: The Cross

**Easy (surprise: easy)** · score 15.5

- **You:** 2 bishops e2, a1
- **Enemy:** 3 pawns c7, f7, e5
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** 2 of 13 opening moves win.

```text
8  . . . . . . . .
7  . . p . . p . .
6  . . . . . . . .
5  . . . . p . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . B . . .
1  B . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ba1xe5 c7-c6  2. Be5-f6 c6-c5  3. Be2-h5 c5-c4  4. Bh5xf7 c4-c3  5. Bf6xc3

</details>

### Level 30: Silent Archers

**Medium** · score 21.6

- **You:** 2 bishops b2, c2
- **Enemy:** 3 pawns d7, e7, d6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 6)
- **Design note:** 17 of 18 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . p p . . .
6  . . . p . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . B B . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bc2-f5 e7-e6  2. Bf5xe6 d7xe6  3. Bb2-a3 d6-d5  4. Ba3-b2 e6-e5  5. Bb2xe5 d5-d4  6. Be5xd4

</details>

---

## Chapter 7: Twin Knights (levels 31-35)

Slow but tricky. Coordinate both horses so no pawn slips past.

### Level 31: Two Riders

**Medium** · score 23.1

- **You:** 2 knights c2, h2
- **Enemy:** 2 pawns b5, g5
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 6)
- **Design note:** 4 of 9 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . p . . . . p .
4  . . . . . . . .
3  . . . . . . . .
2  . . N . . . . N
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nh2-f1 g5-g4  2. Nc2-e3 b5-b4  3. Ne3xg4 b4-b3  4. Ng4-h6 b3-b2  5. Nf1-d2 b2-b1=Q  6. Nd2xb1

</details>

### Level 32: The Pincer

**Very Easy (surprise: easy)** · score 8.1

- **You:** 2 knights g1, b2
- **Enemy:** 3 pawns c4, f4, d4
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 4)
- **Design note:** 2 of 7 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . . . . . . . .
4  . . p p . p . .
3  . . . . . . . .
2  . N . . . . . .
1  . . . . . . N .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nb2xc4 f4-f3  2. Ng1xf3 d4-d3  3. Nc4-d6 d3-d2  4. Nf3xd2

</details>

### Level 33: Out of Step

**Very Hard (surprise: hard)** · score 35.2

- **You:** 2 knights d2, c2
- **Enemy:** 4 pawns d6, e6, b6, g6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 12 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . p . p p . p .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . N N . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nd2-c4 b6-b5  2. Nc4xd6 g6-g5  3. Nd6-e4 g5-g4  4. Nc2-b4 g4-g3  5. Ne4xg3 e6-e5  6. Nb4-c6 b5-b4  7. Nc6xb4 e5-e4  8. Ng3xe4

</details>

### Level 34: Forked Roads

**Medium** · score 23.9

- **You:** 2 knights e2, b2
- **Enemy:** 4 pawns a4, h4, c5, f5
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 7)
- **Design note:** Only 1 of 10 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . . p . . p . .
4  p . . . . . . p
3  . . . . . . . .
2  . N . . N . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nb2xa4 h4-h3  2. Na4xc5 h3-h2  3. Ne2-g3 h2-h1=Q  4. Ng3xh1 f5-f4  5. Nc5-d7 f4-f3  6. Nd7-f8 f3-f2  7. Nh1xf2

</details>

### Level 35: Cavalry Night

**Medium** · score 23.9

- **You:** 2 knights a1, c2
- **Enemy:** 2 pawns d7, e7
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** 2 of 6 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . p p . . .
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . N . . . . .
1  N . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nc2-e3 d7-d6  2. Ne3-f5 d6-d5  3. Nf5xe7 d5-d4  4. Ne7-g8 d4-d3  5. Na1-b3 d3-d2  6. Nb3xd2

</details>

---

## Chapter 8: Rook and Bishop (levels 36-40)

Straight lines and diagonals together. Decide which piece should chase and which should wait.

### Level 36: Odd Couple

**Medium** · score 23.6

- **You:** rook d2 · bishop c2
- **Enemy:** 3 pawns c4, f4, d5
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 5)
- **Design note:** 3 of 17 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . . . p . . . .
4  . . p . . p . .
3  . . . . . . . .
2  . . B R . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd2xd5 f4-f3  2. Rd5-f5 f3-f2  3. Rf5xf2 c4-c3  4. Bc2-h7 c3-c2  5. Bh7xc2

</details>

### Level 37: Line and Slant

**Medium** · score 24.1

- **You:** rook h2 · bishop c1
- **Enemy:** 2 pawns d7, e7
- **Goal:** Capture every enemy piece within **4 moves** (fastest win: 4)
- **Design note:** 2 of 21 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . p p . . .
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . R
1  . . B . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh2-h7 e7-e6  2. Rh7xd7 e6-e5  3. Rd7-e7 e5-e4  4. Re7xe4

</details>

### Level 38: Covering Fire

**Easy (surprise: easy)** · score 14.1

- **You:** rook c2 · bishop e1
- **Enemy:** 3 pawns a6, h6, e4
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** 18 of 21 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . . . . . p
5  . . . . . . . .
4  . . . . p . . .
3  . . . . . . . .
2  . . R . . . . .
1  . . . . B . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc2-c6 a6-a5  2. Rc6xh6 e4-e3  3. Be1xa5 e3-e2  4. Rh6-h8 e2-e1=Q  5. Ba5xe1

</details>

### Level 39: The Handover

**Extreme (surprise: hard)** · score 41.1

- **You:** rook a1 · bishop e2
- **Enemy:** 4 pawns f6, c5, e7, d6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 23 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . p . . .
6  . . . p . p . .
5  . . p . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . B . . .
1  R . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Be2-c4 f6-f5  2. Ra1-f1 e7-e5  3. Rf1xf5 e5-e4  4. Rf5-d5 e4-e3  5. Rd5xd6 e3-e2  6. Bc4xe2 c5-c4  7. Be2xc4

</details>

### Level 40: Iron Angle

**Hard** · score 26

- **You:** rook g2 · bishop f2
- **Enemy:** 3 pawns c6, f6, d5
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 5)
- **Design note:** 11 of 17 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . p . . p . .
5  . . . p . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . B R .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2-g8 f6-f5  2. Rg8-f8 f5-f4  3. Rf8xf4 c6-c5  4. Bf2xc5 d5-d4  5. Bc5xd4

</details>

---

## Chapter 9: Hunt the King (levels 41-45)

New goal: checkmate the enemy king. Pawns no longer have to be captured, so do not get distracted.

### Level 41: Crown in Sight

**Easy (surprise: easy)** · score 11

- **You:** queen b2 · rook f2
- **Enemy:** 3 pawns c6, f6, e6 · king h8
- **Goal:** Checkmate the enemy king within **5 moves** (fastest win: 3)
- **Design note:** 24 of 28 opening moves win.

```text
8  . . . . . . . k
7  . . . . . . . .
6  . . p . p p . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . Q . . . R . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb2xf6 Kh8-h7  2. Qf6-g5 c6-c5  3. Rf2-h2

</details>

### Level 42: No Escape

**Hard** · score 25.3

- **You:** queen c2 · rook g2
- **Enemy:** 3 pawns b7, g7, e5 · king b8
- **Goal:** Checkmate the enemy king within **3 moves** (fastest win: 3)
- **Design note:** Only 1 of 31 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . k . . . . . .
7  . p . . . . p .
6  . . . . . . . .
5  . . . . p . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . Q . . . R .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2xg7 Kb8-a7  2. Qc2-c6 Ka7-a8  3. Qc6xb7

</details>

### Level 43: The Net

**Very Hard (surprise: hard)** · score 32.9

- **You:** queen g1 · rook e2
- **Enemy:** 3 pawns e7, d6, e6 · king d7
- **Goal:** Checkmate the enemy king within **5 moves** (fastest win: 5)
- **Design note:** 2 of 33 opening moves win. The capture on move one is a trap: it loses.

```text
8  . . . . . . . .
7  . . . k p . . .
6  . . . p p . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . R . . .
1  . . . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg1-b6 e6-e5  2. Qb6-b5 Kd7-c7  3. Re2-c2 Kc7-d8  4. Qb5-b8 Kd8-d7  5. Qb8-c8

</details>

### Level 44: Quiet Before Mate

**Hard** · score 25.6

- **You:** queen b2 · bishop d2
- **Enemy:** 3 pawns d7, e7, e4 · king a8
- **Goal:** Checkmate the enemy king within **4 moves** (fastest win: 4)
- **Design note:** 3 of 27 opening moves win.

```text
8  k . . . . . . .
7  . . . p p . . .
6  . . . . . . . .
5  . . . . . . . .
4  . . . . p . . .
3  . . . . . . . .
2  . Q . B . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb2-b6 d7-d5  2. Qb6-a6 Ka8-b8  3. Bd2-f4 e7-e5  4. Bf4xe5

</details>

### Level 45: King's Last Walk

**Hard** · score 25.6

- **You:** queen e2 · rook a1
- **Enemy:** bishop f7 · 2 pawns a7, h7 · king c8
- **Goal:** Checkmate the enemy king within **3 moves** (fastest win: 3)
- **Design note:** Only 1 of 36 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . k . . . . .
7  p . . . . b . p
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . Q . . .
1  R . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ra1xa7 Bf7-e6  2. Qe2-f3 Kc8-d8  3. Qf3-f8

</details>

---

## Chapter 10: Rook and Knight (levels 46-50)

The rook controls, the knight surprises. One loose move lets a pawn run.

### Level 46: Tower and Horse

**Hard** · score 27

- **You:** rook e1 · knight d2
- **Enemy:** 4 pawns c6, f6, c5, f5
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** 3 of 20 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . p . . p . .
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . N . . . .
1  . . . . R . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Re1-e6 c5-c4  2. Nd2xc4 f5-f4  3. Re6xf6 f4-f3  4. Rf6xc6 f3-f2  5. Rc6-f6 f2-f1=Q  6. Rf6xf1

</details>

### Level 47: Strange Allies

**Easy (surprise: easy)** · score 10.6

- **You:** rook g1 · knight e1
- **Enemy:** 3 pawns c5, f5, d7
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 5)
- **Design note:** 12 of 13 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . p . . . .
6  . . . . . . . .
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . N . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg1-g5 d7-d6  2. Rg5xf5 c5-c4  3. Rf5-d5 c4-c3  4. Rd5xd6 c3-c2  5. Ne1xc2

</details>

### Level 48: The Long Way Round

**Hard** · score 27.7

- **You:** rook e2 · knight c1
- **Enemy:** 4 pawns b4, g4, d7, e7
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 16 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . p p . . .
6  . . . . . . . .
5  . . . . . . . .
4  . p . . . . p .
3  . . . . . . . .
2  . . . . R . . .
1  . . N . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Re2xe7 b4-b3  2. Nc1xb3 d7-d6  3. Re7-g7 g4-g3  4. Rg7xg3 d6-d5  5. Rg3-g8 d5-d4  6. Nb3xd4

</details>

### Level 49: Cut the Road

**Extreme (surprise: hard)** · score 39.4

- **You:** rook g1 · knight b1
- **Enemy:** 4 pawns a7, h7, d4, e4
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** 2 of 15 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  p . . . . . . p
6  . . . . . . . .
5  . . . . . . . .
4  . . . p p . . .
3  . . . . . . . .
2  . . . . . . . .
1  . N . . . . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg1-g4 e4-e3  2. Rg4xd4 e3-e2  3. Rd4-e4 e2-e1=Q  4. Re4xe1 h7-h5  5. Re1-h1 h5-h4  6. Rh1xh4 a7-a6  7. Rh4-h5 a6-a5  8. Rh5xa5

</details>

### Level 50: Midnight Raid

**Hard** · score 28.2

- **You:** rook d1 · knight c1
- **Enemy:** 5 pawns c6, f6, a6, h6, d6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 13 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . p p . p . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . N R . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd1xd6 c6-c5  2. Rd6xf6 h6-h5  3. Rf6xa6 h5-h4  4. Ra6-h6 h4-h3  5. Rh6xh3 c5-c4  6. Rh3-g3 c4-c3  7. Rg3xc3

</details>

---

## Chapter 11: The Guarded King (levels 51-55)

Checkmate again, but now the king has bodyguards that can block, capture and fight back.

### Level 51: Palace Guard

**Hard** · score 28.2

- **You:** queen d1 · rook e2 · bishop d2
- **Enemy:** bishop f8 · knight g7 · 2 pawns d7, e7 · king a7
- **Goal:** Checkmate the enemy king within **4 moves** (fastest win: 4)
- **Design note:** 4 of 28 opening moves win. The capture on move one is a trap: it loses.

```text
8  . . . . . b . .
7  k . . p p . n .
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . B R . . .
1  . . . Q . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bd2-f4 Ka7-b6  2. Qd1-b3 Kb6-c5  3. Bf4-e5 Ng7-e8  4. Re2-c2

</details>

### Level 52: Behind the Shield

**Hard** · score 28.4

- **You:** queen c1 · rook b1 · bishop e2
- **Enemy:** bishop e6 · knight d6 · 2 pawns c5, f5 · king h8
- **Goal:** Checkmate the enemy king within **4 moves** (fastest win: 4)
- **Design note:** Only 1 of 33 opening moves wins. The capture on move one is a trap: it loses.

```text
8  . . . . . . . k
7  . . . . . . . .
6  . . . n b . . .
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . B . . .
1  . R Q . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc1-g5 Be6-d5  2. Rb1-g1 Bd5-g2  3. Rg1xg2 Nd6-f7  4. Qg5-g8

</details>

### Level 53: The Bodyguard

**Very Easy (surprise: easy)** · score 5.7

- **You:** queen d1 · rook e2 · bishop f1
- **Enemy:** bishop e7 · 2 pawns a6, h6 · king h8
- **Goal:** Checkmate the enemy king within **3 moves** (fastest win: 2)
- **Design note:** Only 1 of 29 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . k
7  . . . . b . . .
6  p . . . . . . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . R . . .
1  . . . Q . B . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Re2xe7 Kh8-g8  2. Qd1-d8

</details>

### Level 54: Break the Ring

**Very Hard (surprise: hard)** · score 34.2

- **You:** queen d2 · bishop f1 · knight h2
- **Enemy:** knight b7 · 3 pawns d4, e4, e6 · king h8
- **Goal:** Checkmate the enemy king within **5 moves** (fastest win: 5)
- **Design note:** Only 1 of 27 opening moves wins. The capture on move one is a trap: it loses.

```text
8  . . . . . . . k
7  . n . . . . . .
6  . . . . p . . .
5  . . . . . . . .
4  . . . p p . . .
3  . . . . . . . .
2  . . . Q . . . N
1  . . . . . B . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qd2-g5 Nb7-d8  2. Nh2-g4 Nd8-f7  3. Qg5-g6 e6-e5  4. Ng4-f6 Nf7-g5  5. Qg6-g8

</details>

### Level 55: The Throne Room

**Hard** · score 29.1

- **You:** queen g1 · rook a2 · bishop g2
- **Enemy:** rook f8 · 2 pawns a7, h7 · king c7
- **Goal:** Checkmate the enemy king within **4 moves** (fastest win: 4)
- **Design note:** 5 of 34 opening moves win.

```text
8  . . . . . r . .
7  p . k . . . . p
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  R . . . . . B .
1  . . . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ra2xa7 Kc7-d6  2. Qg1-e3 Rf8-e8  3. Qe3-d4 Kd6-e6  4. Bg2-h3

</details>

---

## Chapter 12: Minor Pieces (levels 56-60)

No rooks and no queen. Bishops and knights must win with teamwork.

### Level 56: Small Soldiers

**Easy (surprise: easy)** · score 14.1

- **You:** bishop c1 · 2 knights e2, b2
- **Enemy:** 2 pawns d6, e6
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 4)
- **Design note:** 14 of 14 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . p p . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . N . . N . . .
1  . . B . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bc1-h6 e6-e5  2. Nb2-c4 d6-d5  3. Nc4xe5 d5-d4  4. Ne2xd4

</details>

### Level 57: Humble Army

**Extreme (surprise: hard)** · score 42.6

- **You:** bishop e1 · 2 knights d2, f2
- **Enemy:** 5 pawns a6, h6, c5, f5, d6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 12 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . p . . . p
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . N . N . .
1  . . . . B . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Nd2-f3 c5-c4  2. Nf2-h3 a6-a5  3. Be1xa5 d6-d5  4. Nh3-f4 d5-d4  5. Nf3xd4 c4-c3  6. Ba5xc3 h6-h5  7. Nf4xh5 f5-f4  8. Nh5xf4

</details>

### Level 58: Every Step Counts

**Hard** · score 30

- **You:** bishop c1 · knight h1
- **Enemy:** 4 pawns b4, g4, a6, h6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 9 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . . . . . p
5  . . . . . . . .
4  . p . . . . p .
3  . . . . . . . .
2  . . . . . . . .
1  . . B . . . . N

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bc1xh6 g4-g3  2. Nh1xg3 b4-b3  3. Bh6-g7 b3-b2  4. Bg7xb2 a6-a5  5. Bb2-h8 a5-a4  6. Bh8-b2 a4-a3  7. Bb2xa3

</details>

### Level 59: Tight Formation

**Hard** · score 30.3

- **You:** bishop g1 · 2 knights e2, d1
- **Enemy:** 4 pawns c4, f4, a7, h7
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** 2 of 16 opening moves win.

```text
8  . . . . . . . .
7  p . . . . . . p
6  . . . . . . . .
5  . . . . . . . .
4  . . p . . p . .
3  . . . . . . . .
2  . . . . N . . .
1  . . . N . . B .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bg1xa7 c4-c3  2. Ne2xc3 f4-f3  3. Nc3-d5 h7-h5  4. Ba7-f2 h5-h4  5. Bf2xh4 f3-f2  6. Bh4xf2

</details>

### Level 60: No Heavy Guns

**Hard** · score 30.3

- **You:** bishop f1 · 2 knights b2, g2
- **Enemy:** 4 pawns c7, f7, c6, f6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 13 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . p . . p . .
6  . . p . . p . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . N . . . . N .
1  . . . . . B . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bf1-c4 f6-f5  2. Bc4xf7 f5-f4  3. Ng2xf4 c6-c5  4. Bf7-g8 c5-c4  5. Bg8xc4 c7-c6  6. Nf4-e6 c6-c5  7. Ne6xc5

</details>

---

## Chapter 13: Pawns of Your Own (levels 61-65)

Your own pawns join the war. Promote one at the right moment and the battle turns.

### Level 61: New Recruits

**Extreme (surprise: hard)** · score 40.9

- **You:** rook h1 · 2 pawns c6, e6
- **Enemy:** 4 pawns d4, e4, d5, e5
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 16 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . P . P . . .
5  . . . p p . . .
4  . . . p p . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. e6-e7 e4-e3  2. e7-e8=Q e5-e4  3. Qe8-g8 e3-e2  4. Qg8xd5 e4-e3  5. Qd5xd4 e2-e1=Q  6. Rh1xe1 e3-e2  7. Re1xe2

</details>

### Level 62: The Runner

**Very Easy (surprise: easy)** · score 8

- **You:** bishop f1 · pawn h5
- **Enemy:** 2 pawns c6, f6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 6)
- **Design note:** 8 of 8 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . p . . p . .
5  . . . . . . . P
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . . . B . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. h5-h6 c6-c5  2. h6-h7 c5-c4  3. Bf1xc4 f6-f5  4. h7-h8=Q f5-f4  5. Qh8-f8 f4-f3  6. Qf8xf3

</details>

### Level 63: Race to the Top

**Very Hard** · score 31.9

- **You:** bishop e2 · 2 pawns g6, h4
- **Enemy:** 4 pawns c6, f6, a6, h6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 11 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . p . . p P p
5  . . . . . . . .
4  . . . . . . . P
3  . . . . . . . .
2  . . . . B . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Be2xa6 c6-c5  2. g6-g7 c5-c4  3. Ba6xc4 f6-f5  4. g7-g8=Q f5-f4  5. Qg8-f7 f4-f3  6. Qf7xf3 h6-h5  7. Qf3xh5

</details>

### Level 64: Promotion Day

**Very Hard** · score 31.9

- **You:** knight a2 · pawn a6
- **Enemy:** 4 pawns d6, e6, b5, g5
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 4 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  P . . p p . . .
5  . p . . . . p .
4  . . . . . . . .
3  . . . . . . . .
2  N . . . . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. a6-a7 b5-b4  2. Na2xb4 g5-g4  3. a7-a8=Q g4-g3  4. Qa8-g8 g3-g2  5. Qg8xg2 e6-e5  6. Qg2-a8 e5-e4  7. Qa8xe4 d6-d5  8. Qe4xd5

</details>

### Level 65: From Pawn to Power

**Very Hard** · score 34.2

- **You:** bishop a1 · pawn f6
- **Enemy:** 4 pawns d6, e6, b5, g5
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 5 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . p p P . .
5  . p . . . . p .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  B . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. f6-f7 g5-g4  2. f7-f8=Q e6-e5  3. Qf8xd6 e5-e4  4. Qd6-b8 e4-e3  5. Qb8xb5 e3-e2  6. Qb5xe2 g4-g3  7. Ba1-h8 g3-g2  8. Qe2xg2

</details>

---

## Chapter 14: The Queen's Escort (levels 66-70)

A queen with a bishop or knight. The escort often has the most important move.

### Level 66: Royal Guard

**Easy (surprise: easy)** · score 14.9

- **You:** queen f1 · knight d2
- **Enemy:** 3 pawns d6, e6, e7
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 5)
- **Design note:** 24 of 26 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . p . . .
6  . . . p p . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . N . . . .
1  . . . . . Q . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf1-f8 d6-d5  2. Qf8xe7 d5-d4  3. Qe7xe6 d4-d3  4. Nd2-e4 d3-d2  5. Ne4xd2

</details>

### Level 67: The Helper

**Extreme (surprise: hard)** · score 43.3

- **You:** queen f1 · bishop e2
- **Enemy:** 6 pawns d6, e6, c6, f6, a4, h4
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 22 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . p p p p . .
5  . . . . . . . .
4  p . . . . . . p
3  . . . . . . . .
2  . . . . B . . .
1  . . . . . Q . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf1xf6 a4-a3  2. Qf6xe6 a3-a2  3. Qe6xa2 h4-h3  4. Qa2-a6 d6-d5  5. Qa6xc6 d5-d4  6. Qc6-c7 h3-h2  7. Qc7xh2 d4-d3  8. Be2xd3

</details>

### Level 68: Shadow of the Queen

**Very Hard** · score 32.9

- **You:** queen f2 · knight c1
- **Enemy:** 4 pawns d4, e4, c6, f6
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 5)
- **Design note:** Only 1 of 22 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . p . . p . .
5  . . . . . . . .
4  . . . p p . . .
3  . . . . . . . .
2  . . . . . Q . .
1  . . N . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf2xd4 f6-f5  2. Nc1-b3 e4-e3  3. Qd4xe3 f5-f4  4. Qe3xf4 c6-c5  5. Nb3xc5

</details>

### Level 69: Double Threat

**Very Hard** · score 33.7

- **You:** queen g1 · knight b1
- **Enemy:** 6 pawns c4, f4, b6, g6, c6, f6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** 2 of 19 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . p p . . p p .
5  . . . . . . . .
4  . . p . . p . .
3  . . . . . . . .
2  . . . . . . . .
1  . N . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg1xg6 c4-c3  2. Nb1xc3 f4-f3  3. Qg6xf6 f3-f2  4. Qf6xf2 b6-b5  5. Nc3xb5 c6xb5  6. Qf2-f8 b5-b4  7. Qf8xb4

</details>

### Level 70: Perfect Partners

**Very Hard** · score 34.2

- **You:** queen a2 · knight b1
- **Enemy:** 5 pawns b7, g7, d7, e7, d5
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 20 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . p . p p . p .
6  . . . . . . . .
5  . . . p . . . .
4  . . . . . . . .
3  . . . . . . . .
2  Q . . . . . . .
1  . N . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa2xd5 b7-b6  2. Qd5xd7 e7-e5  3. Qd7xg7 e5-e4  4. Qg7-f8 b6-b5  5. Qf8-b4 e4-e3  6. Qb4xb5 e3-e2  7. Qb5xe2

</details>

---

## Chapter 15: The King Marches (levels 71-75)

Your own king is on the board. He can fight, but he may never step into check.

### Level 71: The King Steps Out

**Very Hard** · score 32.7

- **You:** rook g2 · bishop a1 · king c1
- **Enemy:** 4 pawns b4, g4, a6, h6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 22 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . . . . . p
5  . . . . . . . .
4  . p . . . . p .
3  . . . . . . . .
2  . . . . . . R .
1  B . K . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2xg4 a6-a5  2. Rg4xb4 a5xb4  3. Ba1-f6 b4-b3  4. Kc1-b2 h6-h5  5. Kb2xb3 h5-h4  6. Bf6xh4

</details>

### Level 72: Brave Crown

**Extreme (surprise: hard)** · score 40.7

- **You:** queen g1 · king b1
- **Enemy:** 5 pawns c6, f6, d6, e6, e5
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** 3 of 24 opening moves win. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . p p p p . .
5  . . . . p . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . K . . . . Q .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg1-g8 e5-e4  2. Qg8xe6 e4-e3  3. Qe6xe3 d6-d5  4. Qe3-e6 f6-f5  5. Qe6xf5 d5-d4  6. Kb1-c2 c6-c5  7. Qf5xc5 d4-d3  8. Kc2xd3

</details>

### Level 73: Danger Squares

**Very Easy (surprise: easy)** · score 9.5

- **You:** queen c1 · king d1
- **Enemy:** 3 pawns b5, g5, d4
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 4)
- **Design note:** 5 of 19 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . . . .
5  . p . . . . p .
4  . . . p . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . Q K . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc1xg5 b5-b4  2. Qg5-d8 b4-b3  3. Qd8xd4 b3-b2  4. Qd4xb2

</details>

### Level 74: Leading From the Front

**Very Hard** · score 34.2

- **You:** rook g2 · bishop e1 · king e2
- **Enemy:** 4 pawns d5, e5, a6, h6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 23 opening moves wins. Nothing can be captured on move one, so the right square matters.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . . . . . p
5  . . . p p . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . K . R .
1  . . . . B . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2-h2 a6-a5  2. Be1xa5 d5-d4  3. Rh2xh6 e5-e4  4. Rh6-h3 e4-e3  5. Rh3xe3 d4xe3  6. Ke2xe3

</details>

### Level 75: Crown and Sword

**Very Hard** · score 35.3

- **You:** rook g2 · bishop h2 · king e2
- **Enemy:** 5 pawns c7, f7, b7, g7, e4
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 19 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . p p . . p p .
6  . . . . . . . .
5  . . . . . . . .
4  . . . . p . . .
3  . . . . . . . .
2  . . . . K . R B
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2xg7 c7-c5  2. Rg7xf7 b7-b6  3. Rf7-c7 c5-c4  4. Rc7xc4 e4-e3  5. Ke2xe3 b6-b5  6. Rc4-h4 b5-b4  7. Rh4xb4

</details>

---

## Chapter 16: Enemy Cavalry (levels 76-80)

The enemy now has knights. Their forks can undo a perfect plan in one jump.

### Level 76: Hoofbeats

**Very Hard** · score 33.6

- **You:** rook d1 · bishop h1
- **Enemy:** knight d7 · 3 pawns b5, g5, e6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 19 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . n . . . .
6  . . . . p . . .
5  . p . . . . p .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . . R . . . B

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd1xd7 b5-b4  2. Rd7-b7 b4-b3  3. Rb7xb3 g5-g4  4. Rb3-g3 e6-e5  5. Rg3xg4 e5-e4  6. Bh1xe4

</details>

### Level 77: The Fork

**Extreme (surprise: hard)** · score 44.7

- **You:** 2 rooks c1, f1
- **Enemy:** knight h8 · 4 pawns b6, g6, c7, f7
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 20 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . n
7  . . p . . p . .
6  . p . . . . p .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  . . R . . R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc1xc7 g6-g5  2. Rf1-f6 g5-g4  3. Rc7xf7 g4-g3  4. Rf7-g7 g3-g2  5. Rg7xg2 Nh8-f7  6. Rf6xf7 b6-b5  7. Rf7-b7 b5-b4  8. Rb7xb4

</details>

### Level 78: Loose Horses

**Easy (surprise: easy)** · score 11

- **You:** rook c1 · bishop g2
- **Enemy:** knight c6 · 3 pawns d5, e5, e7
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 6)
- **Design note:** Only 1 of 18 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . p . . .
6  . . n . . . . .
5  . . . p p . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . B .
1  . . R . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rc1xc6 e5-e4  2. Bg2xe4 d5-d4  3. Rc6-c8 d4-d3  4. Be4xd3 e7-e5  5. Rc8-h8 e5-e4  6. Bd3xe4

</details>

### Level 79: Trample

**Very Hard** · score 34.2

- **You:** rook b2 · bishop b1
- **Enemy:** knight g6 · 3 pawns d7, e7, d5
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 19 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . p p . . .
6  . . . . . . n .
5  . . . p . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . R . . . . . .
1  . B . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bb1xg6 d5-d4  2. Rb2-b7 d7-d6  3. Rb7xe7 d6-d5  4. Re7-d7 d4-d3  5. Bg6xd3 d5-d4  6. Rd7xd4

</details>

### Level 80: Storm of Hooves

**Very Hard** · score 35.2

- **You:** queen b2 · rook g2
- **Enemy:** 2 knights g6, e8 · 2 pawns c5, b6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 29 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . n . . .
7  . . . . . . . .
6  . p . . . . n .
5  . . p . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . Q . . . . R .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2xg6 Ne8-c7  2. Rg6xb6 Nc7-d5  3. Qb2-e5 c5-c4  4. Qe5xd5 c4-c3  5. Rb6-c6 c3-c2  6. Rc6xc2

</details>

---

## Chapter 17: Enemy Bishops (levels 81-85)

Long diagonals are dangerous now. Check every line before you land.

### Level 81: Long Shadows

**Very Easy (surprise: easy)** · score 7

- **You:** rook d1 · knight a1
- **Enemy:** bishop d6 · 2 pawns b6, g6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 4)
- **Design note:** Only 1 of 13 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . p . b . . p .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  N . . R . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rd1xd6 b6-b5  2. Rd6xg6 b5-b4  3. Rg6-g8 b4-b3  4. Na1xb3

</details>

### Level 82: Sniper on the Hill

**Very Hard** · score 35.2

- **You:** 2 rooks d2, a2
- **Enemy:** bishop a6 · 4 pawns e4, a7, b6, b5
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 20 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  p . . . . . . .
6  b p . . . . . .
5  . p . . . . . .
4  . . . . p . . .
3  . . . . . . . .
2  R . . R . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ra2xa6 b5-b4  2. Ra6xa7 e4-e3  3. Rd2-h2 b4-b3  4. Ra7-b7 b6-b5  5. Rb7xb5 e3-e2  6. Rh2xe2 b3-b2  7. Rb5xb2

</details>

### Level 83: The Hidden Line

**Very Hard** · score 36.1

- **You:** 2 rooks e2, f2
- **Enemy:** bishop e7 · 5 pawns a6, f6, g6, h7, c7
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 17 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . p . b . . p
6  p . . . . p p .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . R R . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Re2xe7 c7-c6  2. Re7xh7 f6-f5  3. Rh7-g7 a6-a5  4. Rg7xg6 c6-c5  5. Rf2xf5 c5-c4  6. Rf5xa5 c4-c3  7. Rg6-c6 c3-c2  8. Rc6xc2

</details>

### Level 84: Cross the Diagonal

**Extreme (surprise: hard)** · score 39.6

- **You:** 2 rooks h2, c1
- **Enemy:** 2 bishops c7, h8 · 3 pawns b6, g6, d6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 27 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . b
7  . . b . . . . .
6  . p . p . . p .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . R
1  . . R . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh2xh8 b6-b5  2. Rc1xc7 b5-b4  3. Rh8-g8 b4-b3  4. Rg8xg6 b3-b2  5. Rc7-b7 b2-b1=Q  6. Rb7xb1 d6-d5  7. Rg6-d6 d5-d4  8. Rd6xd4

</details>

### Level 85: Broken Glass

**Very Hard** · score 36.8

- **You:** queen g2 · knight f1
- **Enemy:** bishop g8 · 5 pawns d5, e5, a5, h5, e6
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 23 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . b .
7  . . . . . . . .
6  . . . . p . . .
5  p . . p p . . p
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . Q .
1  . . . . . N . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg2xg8 a5-a4  2. Qg8xe6 d5-d4  3. Qe6xe5 a4-a3  4. Qe5xh5 a3-a2  5. Qh5-a5 a2-a1=Q  6. Qa5xa1 d4-d3  7. Qa1-h8 d3-d2  8. Nf1xd2

</details>

---

## Chapter 18: Enemy Rooks (levels 86-90)

The enemy has heavy weapons. Remove them, or use their forced moves against them.

### Level 86: Cannon Fire

**Easy (surprise: easy)** · score 13.4

- **You:** queen h2 · bishop e1
- **Enemy:** rook d6 · 2 pawns a6, h6
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 4)
- **Design note:** Only 1 of 24 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  p . . r . . . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . Q
1  . . . . B . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qh2xd6 a6-a5  2. Be1xa5 h6-h5  3. Qd6-d8 h5-h4  4. Qd8xh4

</details>

### Level 87: Siege

**Very Hard** · score 35.3

- **You:** 2 rooks g2, g1 · bishop b1
- **Enemy:** rook a6 · 3 pawns b6, g6, e6
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 22 opening moves wins. Every capture on move one is a trap: it loses.

```text
8  . . . . . . . .
7  . . . . . . . .
6  r p . . p . p .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . R .
1  . B . . . . R .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rg2-a2 Ra6-a8  2. Ra2xa8 b6-b5  3. Rg1xg6 b5-b4  4. Rg6xe6 b4-b3  5. Ra8-b8 b3-b2  6. Rb8xb2

</details>

### Level 88: Open File

**Very Hard** · score 36.1

- **You:** queen a1 · bishop f2
- **Enemy:** rook h8 · 3 pawns c5, f5, e7
- **Goal:** Capture every enemy piece within **6 moves** (fastest win: 6)
- **Design note:** Only 1 of 28 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . r
7  . . . . p . . .
6  . . . . . . . .
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . B . .
1  Q . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa1xh8 c5-c4  2. Bf2-c5 e7-e6  3. Bc5-e3 c4-c3  4. Qh8xc3 f5-f4  5. Be3xf4 e6-e5  6. Bf4xe5

</details>

### Level 89: Tower Duel

**Extreme (surprise: hard)** · score 44.8

- **You:** queen g2 · bishop d2
- **Enemy:** rook b7 · 5 pawns a6, h6, a5, h5, e7
- **Goal:** Capture every enemy piece within **8 moves** (fastest win: 8)
- **Design note:** Only 1 of 27 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . r . . p . . .
6  p . . . . . . p
5  p . . . . . . p
4  . . . . . . . .
3  . . . . . . . .
2  . . . B . . Q .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qg2xb7 h5-h4  2. Bd2xh6 h4-h3  3. Qb7xe7 h3-h2  4. Qe7-h4 h2-h1=Q  5. Qh4xh1 a5-a4  6. Qh1-a8 a6-a5  7. Qa8xa5 a4-a3  8. Qa5xa3

</details>

### Level 90: The Wall Falls

**Very Hard** · score 37.4

- **You:** queen d2 · bishop b2
- **Enemy:** rook f6 · 4 pawns d7, e7, a6, h6
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 27 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . p p . . .
6  p . . . . r . p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . B . Q . . . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bb2xf6 e7xf6  2. Qd2xd7 a6-a5  3. Qd7-a4 f6-f5  4. Qa4xa5 f5-f4  5. Qa5-h5 f4-f3  6. Qh5xf3 h6-h5  7. Qf3xh5

</details>

---

## Chapter 19: The Grand Army (levels 91-95)

Three strong pieces against a mixed army. Every move must capture, threaten or prepare.

### Level 91: Full Muster

**Very Easy (surprise: easy)** · score 7.2

- **You:** queen d1 · rook a1 · knight f2
- **Enemy:** 4 pawns c5, f5, a7, h7
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 5)
- **Design note:** 32 of 33 opening moves win.

```text
8  . . . . . . . .
7  p . . . . . . p
6  . . . . . . . .
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . N . .
1  R . . Q . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Ra1xa7 c5-c4  2. Ra7xh7 c4-c3  3. Rh7-f7 c3-c2  4. Qd1xc2 f5-f4  5. Rf7xf4

</details>

### Level 92: Three Generals

**Extreme** · score 39.2

- **You:** queen c2 · 2 rooks e2, f1
- **Enemy:** bishop c6 · 5 pawns a6, h6, b6, g6, e7
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 40 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . p . . .
6  p p b . . . p p
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . Q . R . . .
1  . . . . . R . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qc2xc6 g6-g5  2. Qc6xh6 e7-e6  3. Qh6xg5 a6-a5  4. Re2xe6 a5-a4  5. Re6xb6 a4-a3  6. Qg5-g8 a3-a2  7. Qg8xa2

</details>

### Level 93: War Council

**Extreme (surprise: hard)** · score 41

- **You:** queen f2 · rook c2 · knight e2
- **Enemy:** 6 pawns a5, b6, b5, c5, c6, c4
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** 3 of 28 opening moves win. Every capture on move one is a trap: it loses.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . p p . . . . .
5  p p p . . . . .
4  . . p . . . . .
3  . . . . . . . .
2  . . R . N Q . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf2-f6 a5-a4  2. Qf6xc6 b5-b4  3. Qc6xa4 b4-b3  4. Qa4xc4 b3-b2  5. Rc2xb2 b6-b5  6. Qc4xc5 b5-b4  7. Rb2xb4

</details>

### Level 94: The Knife Edge

**Extreme** · score 40.8

- **You:** queen g2 · rook f2 · bishop c2
- **Enemy:** bishop f6 · 4 pawns e7, d6, c5, a7
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 33 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  p . . . p . . .
6  . . . p . b . .
5  . . p . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . B . . R Q .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rf2xf6 e7xf6  2. Qg2-a8 a7-a5  3. Qa8xa5 f6-f5  4. Bc2xf5 c5-c4  5. Bf5-e6 c4-c3  6. Qa5xc3 d6-d5  7. Be6xd5

</details>

### Level 95: Storm the Gates

**Extreme** · score 41.9

- **You:** queen f2 · rook b1 · knight g2
- **Enemy:** 6 pawns a5, h5, b4, g4, a7, h7
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 35 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  p . . . . . . p
6  . . . . . . . .
5  p . . . . . . p
4  . p . . . . p .
3  . . . . . . . .
2  . . . . . Q N .
1  . R . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qf2xa7 h5-h4  2. Ng2xh4 a5-a4  3. Rb1xb4 a4-a3  4. Rb4xg4 a3-a2  5. Qa7xa2 h7-h6  6. Qa2-f7 h6-h5  7. Qf7xh5

</details>

---

## Chapter 20: The Last War (levels 96-100)

Everything you have learned, with no room for mistakes.

### Level 96: The Final Road

**Easy (surprise: easy)** · score 13.9

- **You:** queen b2 · bishop e2 · knight f2
- **Enemy:** 4 pawns c6, f6, d6, e6
- **Goal:** Capture every enemy piece within **5 moves** (fastest win: 4)
- **Design note:** Only 1 of 32 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . p p p p . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . Q . . B N . .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qb2xf6 c6-c5  2. Qf6xe6 d6-d5  3. Qe6xd5 c5-c4  4. Be2xc4

</details>

### Level 97: No Second Chance

**Extreme** · score 42.4

- **You:** 2 rooks f1, h2 · bishop g1 · knight a2
- **Enemy:** knight b6 · 5 pawns c6, f6, a7, h7, e4
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 30 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . . . .
7  p . . . . . . p
6  . n p . . p . .
5  . . . . . . . .
4  . . . . p . . .
3  . . . . . . . .
2  N . . . . . . R
1  . . . . . R B .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Bg1xb6 a7xb6  2. Rf1xf6 c6-c5  3. Rf6xb6 e4-e3  4. Rb6-h6 c5-c4  5. Rh6xh7 c4-c3  6. Na2xc3 e3-e2  7. Nc3xe2

</details>

### Level 98: Eye of the Storm

**Extreme (surprise: hard)** · score 42.2

- **You:** queen b2 · rook f2 · bishop g2 · knight a2
- **Enemy:** 6 pawns g6, h6, f6, a5, g5, c4
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** 2 of 37 opening moves win.

```text
8  . . . . . . . .
7  . . . . . . . .
6  . . . . . p p p
5  p . . . . . p .
4  . . p . . . . .
3  . . . . . . . .
2  N Q . . . R B .
1  . . . . . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rf2xf6 g5-g4  2. Rf6xg6 h6-h5  3. Qb2-b5 a5-a4  4. Qb5xh5 g4-g3  5. Rg6xg3 a4-a3  6. Rg3xa3 c4-c3  7. Na2xc3

</details>

### Level 99: The Impossible Stand

**Extreme** · score 43.1

- **You:** queen a2 · 2 rooks d1, c2
- **Enemy:** knight f8 · 6 pawns c6, f6, c5, f5, c7, f7
- **Goal:** Capture every enemy piece within **7 moves** (fastest win: 7)
- **Design note:** Only 1 of 38 opening moves wins. It is a capture, but the follow-up must be exact.

```text
8  . . . . . n . .
7  . . p . . p . .
6  . . p . . p . .
5  . . p . . p . .
4  . . . . . . . .
3  . . . . . . . .
2  Q . R . . . . .
1  . . . R . . . .

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Qa2xf7 Nf8-h7  2. Qf7xh7 f5-f4  3. Rc2xc5 f4-f3  4. Rc5xc6 f3-f2  5. Rc6xc7 f2-f1=Q  6. Rd1xf1 f6-f5  7. Rf1xf5

</details>

### Level 100: Chess War

**Extreme** · score 43.8

- **You:** 2 rooks a1, h1
- **Enemy:** 8 pawns a7, b7, c7, d7, e7, f7, g7, h7
- **Goal:** Capture every enemy piece within **11 moves** (fastest win: 11)
- **Design note:** 2 of 24 opening moves win.

```text
8  . . . . . . . .
7  p p p p p p p p
6  . . . . . . . .
5  . . . . . . . .
4  . . . . . . . .
3  . . . . . . . .
2  . . . . . . . .
1  R . . . . . . R

   a b c d e f g h
```

<details><summary>Solution (one winning line)</summary>

1. Rh1xh7 c7-c6  2. Rh7xg7 f7-f6  3. Rg7xe7 f6-f5  4. Re7xd7 b7-b6  5. Rd7xa7 f5-f4  6. Ra7-f7 f4-f3  7. Rf7xf3 b6-b5  8. Ra1-a8 c6-c5  9. Ra8-a5 b5-b4  10. Ra5xc5 b4-b3  11. Rf3xb3

</details>
