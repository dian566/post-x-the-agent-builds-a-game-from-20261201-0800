[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/dian566/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/dian566/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

# The agent builds a game from one prompt

Entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100, top 50 share it). One prompt in — one playable game out.

## The prompt

> Build me a tiny Snake game I can play in my browser — arrow keys to
> steer, score when I eat. One HTML file.

## What the agent built

- `game/snake.html` + `game/snake.js` — a real, playable Snake game:
  arrow keys / WASD to steer, score +10 per food, best score saved,
  Space toggles an autopilot demo, R restarts. Open `game/snake.html`
  in any browser and play.
- `game/snake.js` is pure logic with no DOM in it, so the same `step()`
  that runs in the browser also drove the gameplay in the entry video —
  the snake you see playing itself is the game really running
  (60 ticks, 0 deaths, score 50 in the video's run).

## The video

`agent-builds-game.mp4` (12.5 s, 1280×720) in the work dir — prompt types
itself out, the agent builds and tests, the game runs, and it ends on
make.fun's referral end card from the press pack with referral code
`dh620psp`. Posted on X as a video; see `POST.json` for the post's
address (placeholder until the post is up).

## The entry

- `main.ts` (Node 22, standard library only) validates that `POST.json`
  holds a real X post address and copies it to `/output/POST.json`.
- Play code for this bounty: `makefun-rosemary-dingo-dove`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
