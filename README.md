# House Rules Curling

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/liaoyang0320-droid/house-rules-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/liaoyang0320-droid/house-rules-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

Entry for [Make the best curling game](https://make.fun/bounty/best-curling-game-20261228-2125) on make.fun.

A complete, original curling game that plays offline in a desktop browser
from static files — no network requests, no dependencies.

## Play

Open `game/index.html` in Chrome. You (yellow) play 4 ends against the AI
(red), 8 stones per end, alternating throws; the hammer (last stone) goes
to the team that did not score, as in real curling.

- Aim with the mouse (←/→ for fine aim)
- Hold and release SPACE or the mouse button to set throw power
- While your stone slides, hold S or click-drag to sweep: sweeping cuts
  friction and straightens the curl, with a visible brush trail
- Stones curl as they slow, collide with momentum transfer, and can take
  out opponent stones; scoring counts only the closest team's consecutive
  stones in the house
- The AI draws to the button and attempts takeouts of your best stone
- HUD shows score, end, hammer and throw count; R restarts the match

## Build / verify

- `node main.ts` (Node 22.18+) copies `game/` to `out/` and checks deliverables
- `node tests/logic.test.mjs` tests scoring, friction/sweeping distance,
  draw weight, collisions, and that the game makes no network references

## Entry notes (make.fun "Make the best curling game")

- `game/` — playable static game; `main.ts` — entry builder at repo root
- `screenshots/` — 4 renders of game states (aim, sweep, house close-up, score)
- Still needed before submitting: `vendor/makefun-game.ts` copied unchanged
  from the bounty kit, AI session transcripts bundled by the kit, and a
  public GitHub repository owned by the entrant, created after the
  competition opened, at one commit

MIT licensed. All art, names and code are original.
