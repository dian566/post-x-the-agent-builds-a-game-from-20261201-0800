// Snake — a tiny browser game built from one prompt.
// Pure game logic, no DOM: the same step() drives the browser canvas
// (snake.html) and the headless frame renderer used for the entry video.
// One prompt in, one playable game out.
'use strict';

const COLS = 20;
const ROWS = 14;
const START_LEN = 3;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createGame(seed) {
  const rand = mulberry32(seed);
  const cy = Math.floor(ROWS / 2);
  const game = {
    cols: COLS,
    rows: ROWS,
    snake: [
      { x: 9, y: cy },
      { x: 8, y: cy },
      { x: 7, y: cy },
    ],
    dir: { x: 1, y: 0 },
    pendingDir: null,
    food: { x: 0, y: 0 },
    score: 0,
    eaten: 0,
    alive: true,
    tick: 0,
    rand,
  };
  placeFood(game);
  return game;
}

function placeFood(game) {
  const taken = new Set(game.snake.map((s) => s.x + ',' + s.y));
  let spot;
  do {
    spot = {
      x: Math.floor(game.rand() * game.cols),
      y: Math.floor(game.rand() * game.rows),
    };
  } while (taken.has(spot.x + ',' + spot.y));
  game.food = spot;
}

function setDirection(game, dx, dy) {
  // No reversing straight into the neck.
  if (game.dir.x === -dx && game.dir.y === -dy) return;
  if (game.dir.x === dx && game.dir.y === dy) return;
  game.pendingDir = { x: dx, y: dy };
}

function step(game) {
  if (!game.alive) return game;
  if (game.pendingDir) {
    game.dir = game.pendingDir;
    game.pendingDir = null;
  }
  const head = game.snake[0];
  const next = { x: head.x + game.dir.x, y: head.y + game.dir.y };
  game.tick += 1;

  const hitWall = next.x < 0 || next.y < 0 || next.x >= game.cols || next.y >= game.rows;
  // The tail cell frees up this tick unless we are about to eat.
  const willEat = next.x === game.food.x && next.y === game.food.y;
  const body = willEat ? game.snake : game.snake.slice(0, -1);
  const hitSelf = body.some((s) => s.x === next.x && s.y === next.y);

  if (hitWall || hitSelf) {
    game.alive = false;
    return game;
  }
  game.snake.unshift(next);
  if (willEat) {
    game.score += 10;
    game.eaten += 1;
    placeFood(game);
  } else {
    game.snake.pop();
  }
  return game;
}

// Autopilot: steer toward the food, never into a wall or the body.
// It only ever picks moves that are safe this tick, so a demo run survives.
function autopilot(game) {
  const head = game.snake[0];
  const dirs = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];
  let best = null;
  let bestScore = Infinity;
  for (const d of dirs) {
    if (game.dir.x === -d.x && game.dir.y === -d.y) continue;
    const nx = head.x + d.x;
    const ny = head.y + d.y;
    if (nx < 0 || ny < 0 || nx >= game.cols || ny >= game.rows) continue;
    const willEat = nx === game.food.x && ny === game.food.y;
    const body = willEat ? game.snake : game.snake.slice(0, -1);
    if (body.some((s) => s.x === nx && s.y === ny)) continue;
    const dist = Math.abs(nx - game.food.x) + Math.abs(ny - game.food.y);
    // Prefer keeping the current direction on ties: fewer turns, calmer play.
    const turnPenalty = d.x === game.dir.x && d.y === game.dir.y ? 0 : 0.4;
    const score = dist + turnPenalty;
    if (score < bestScore) {
      bestScore = score;
      best = d;
    }
  }
  if (best) setDirection(game, best.x, best.y);
}

// Run a headless demo: returns one snapshot per tick (for the video renderer).
function runDemo(seed, ticks) {
  const game = createGame(seed);
  const frames = [];
  for (let i = 0; i < ticks; i++) {
    autopilot(game);
    step(game);
    frames.push({
      tick: game.tick,
      snake: game.snake.map((s) => [s.x, s.y]),
      food: [game.food.x, game.food.y],
      score: game.score,
      eaten: game.eaten,
      alive: game.alive,
    });
    if (!game.alive) break;
  }
  return frames;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { COLS, ROWS, createGame, setDirection, step, autopilot, runDemo };
}
