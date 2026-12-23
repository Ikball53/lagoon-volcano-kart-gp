[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Ikball53/lagoon-volcano-kart-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Ikball53/lagoon-volcano-kart-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

# Lagoon Volcano Kart GP

A **true-3D kart racer** in a single HTML file — no CDN, no external assets, zero network requests. Race 8 colourful karts around a tropical island circuit: turquoise lagoon, white sand, leaning palm trees, a smoking volcano with a lava stream, a packed grandstand, hot-air balloons, beach umbrellas and a chequered start gantry.

## Engine (hand-written raw WebGL)

- Custom low-poly 3D engine: perspective projection, depth buffering, per-face Lambert shading from computed normals, distance fog, alpha-blended smoke / shadows / shield bubbles.
- Procedural mesh builder (boxes, cylinders, cones, spheres, discs) generating the whole island, road ribbon with red/white kerbs, edge lines, centre dashes, chequered start strip, boost-pad chevrons, tyre stacks, grandstand crowd and gantry.
- Dynamic mesh rebuilt every frame for the 8 karts (drivers, helmets with visors, spoilers, spinning wheels, exhausts), spinning item boxes, drifting balloons, puffy clouds, volcano smoke and particles (boost flames, drift sparks, confetti, sand spray).
- Track is a closed Catmull-Rom spline sampled into an arc-length table; karts race in (distance, lateral) space with a spline-following chase camera.

## Gameplay systems

- Grid start with 3-2-1-GO countdown, **3 laps**, live position 1–8, lap counter, race clock, speedometer and a live minimap with all 8 racers.
- **7 AI rivals** with per-driver skill, racing-line wander, corner braking and rubber-banding so the pack stays competitive.
- Steering, accelerate/brake/reverse, **drift-boost** (hold SHIFT in a corner, release for a charged boost with coloured sparks and a charge bar).
- **Item boxes**: drive through a floating cube to roll Turbo, Shield (bubble that blocks spins) or Spin (sends the rival ahead into a starry spin-out).
- Boost pads, off-track sand slowdown, kart-vs-kart bumping with camera shake, finish detection and a full podium/results table.
- Synthesised WebAudio: engine hum that follows speed, pickup chimes, boost whoosh, lap/finish jingles. Pause, restart and mute included.

## Controls

| Input | Action |
|---|---|
| W / ↑ | Accelerate |
| S / ↓ | Brake / reverse |
| A D / ← → | Steer |
| SHIFT (while steering) | Drift — release for boost |
| SPACE / E | Use item |
| Mouse hold + move | Drive & steer |
| Double-click | Use item |
| P | Pause |
| R | Restart |
| M | Mute |

## Screenshot / demo modes

Deterministic staged scenes for capture, plus a self-driving demo:

- `game/index.html?shot=cover` — mid-pack battle on lap 2, item row ahead
- `game/index.html?shot=grid` — countdown on the start grid under the gantry
- `game/index.html?shot=drift` — charged drift with sparks through the lagoon bend
- `game/index.html?shot=finish` — crossing the line P1 with confetti
- `game/index.html?demo=1` — autopilot drives the race hands-free

## Run

Open `game/index.html` in any browser. For the make.fun pipeline, `node main.ts` stages `game/` + `screenshots/` into `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` via the vendor kit.

## License

MIT — see [LICENSE](LICENSE).
