# BLACKLINE — Rig 07 (vertical slice 1.0)

An original near-future covert-ops FPS built for the browser. Four operators of **NIGHTJAR** hold an offshore black-site against four **EMBER** operators in Team Deathmatch on **Rig 07** — boots-on-ground gunplay, point-buy create-a-class and scorestreaks, with BO2 as the structural DNA and Valorant only as a readability reference.

Everything is procedural and offline-capable: no runtime CDNs, remote assets, accounts or backend. Textures, meshes, operator rigs, UI, audio and music are generated locally at boot from seeded code and bundled local fonts.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit && vite build  -> dist/
npm run preview    # serve the production build on :4173
```

The repository root is the web app root (`index.html` at top level, built with Vite). `npm run build` is the exact command the FreeMilk preview runs.

## Quality gates

```bash
npm run typecheck  # tsc --noEmit
npm run test       # Vitest unit tests (weapons/TTK, headbox, scoring, loadout, match rules, collision, nav)
npm run test:e2e   # Playwright (Chromium) against the production build; writes artifacts/*.png
```

CI (`.github/workflows/ci.yml`) runs verify → build → Playwright on every push. The e2e suite covers: boot with zero console errors, title/loadout/settings/controls navigation, over-budget rejection and persistence, deploy via UI, move/fire/reload, damage → death → 3 s redeploy, scoreboard, score to the cap → VICTORY → rematch ×3, pause freezing the sim, bots reaching both nav layers and scoring, and a full 844 × 390 touch pass.

## Controls

| Action | Keyboard / mouse |
|---|---|
| Move | `W` `A` `S` `D` |
| Look | Mouse (Pointer Lock; click-drag fallback if lock is blocked) |
| Fire / ADS | LMB / RMB |
| Jump · Sprint · Crouch (toggle) | `Space` · `Shift` · `C` |
| Reload · Swap weapon | `R` · `Q` (or `1`/`2`) |
| Frag · Flash | `G` · `F` |
| Activate scorestreak | `X` (or the DEPLOY button / touch STREAK) |
| Scoreboard | hold `Tab` |
| Pause | `Esc` (or `P`) |

All 13 core bindings are remappable in **Controls** (click a row, press a key; conflicts swap; Reset restores defaults).

**Touch (landscape)**: left stick to move (push to the rim to sprint), drag on the right side to look, hold FIRE to shoot and keep dragging on it to aim (enable *Auto-fire on hold* for semi-autos), ADS toggle, JUMP, CROUCH, RELOAD, SWAP, FRAG, FLASH, STREAK, SCORE toggle and pause (II). Touch UI appears automatically on touch devices and can be forced with `?touch=1`.

## Gameplay summary

- **Rig 07** — 70 × 46 m storm-dusk deck: west container lane, central Control Module interior (three doors), east pump lane with an elevated catwalk (3.2 m) reached by ramps at both ends, two spawn decks, 61 colliders and a fully connected two-layer 1 m navigation grid.
- **4v4 TDM vs bots** — first to 60 kills or 8:00; 3 s deploy countdown, 3 s respawn, 1.5 s spawn protection. Rookie / Regular / Veteran tune reaction (0.6 / 0.36 / 0.21 s), aim error, turn rate, burst length, healing threshold and repath cadence. Bots use squad roles (assault, flank, east lane, overwatch on the catwalk), FOV + LOS + muzzle-flash perception, event-driven hearing, cover selection, strafing and burst fire along their own smoothly-turned aim.
- **Weapons** — VK-7 Carbine (AR: 600 rpm, 4-shot / 300 ms to 32 m, 200 ms ADS), P-9 Wasp (SMG: 900 rpm, 5-shot / 267 ms inside 12 m, steep falloff, 140 ms ADS), M12 Sidearm (semi, 15 rounds, 120 ms ADS). 1.5× headshots on a rig-synced head sphere checked after world occlusion; deterministic recoil patterns, spread/bloom, capped directional flinch, reload/reserve ammo.
- **Lethal & tactical** — Frag (1.5 s fuse, bounce, 6 m falloff) and Flash (2.5 s peak blind, look-away falloff, dim mode under REDUCE FLASH).
- **Create-a-class (10 points, saved locally)** — primary 2, M12 1, frag 1, flash 1, four perks at 2: QUICK HANDS (reload ×0.7), SILENT TREAD (bot hearing of your steps ×0.5), BANDOLIER (reserve ×1.5), STIM PREP (regen delay 3 s). Unspent points are allowed; over-budget edits are rejected.
- **Scorestreaks** — 100 per kill, +25 headshot, 50 assist; progress resets on death. **UAV · ARGUS** at 500 (8 s, periodic sweep) and **SKYEYE** at 900 (10 s, continuous reveal). One active at a time; earned streaks queue and are deployed with `X` / the HUD or touch button.
- **Settings (persisted)** — sensitivity, FOV 70–110, master/music/SFX volume, Low/Medium/High quality (live), reduce shake, reduce flash, invert Y, auto-fire, touch opacity, difficulty, FPS overlay, keybinds, reset bindings.

## Debug surface

With `?debug=1` (or any dev build) `window.__BLACKLINE` exposes:

```js
__BLACKLINE.start({ difficulty: 'veteran', seed: 42, skipCountdown: true, killsToWin: 60, durationSec: 480 })
__BLACKLINE.teleport(x, z, layer)        // layer 0 ground / 1 catwalk
__BLACKLINE.damage('player' | botId, amount, { head, killer })
__BLACKLINE.score(0 | 1, kills)          // add kills to a team (ends the match at the cap)
__BLACKLINE.finish()                     // force-finish the current match
__BLACKLINE.tick(seconds)                // synchronously advance the simulation (testing fast-forward)
__BLACKLINE.setSeed(seed)
__BLACKLINE.getState()                   // full snapshot: phase, scores, timer, player, bots, streak, board
```

## Project layout

```
index.html               DOM for every screen, HUD, scoreboard and touch layer
src/main.ts              boot entry (imports style.css, starts Game)
src/style.css            BLACKLINE visual identity (bundled local fonts)
src/config.ts            all tuning constants (match, player, flinch, grenades, streaks, bots, quality)
src/util.ts              math, seeded RNG, angle helpers
src/sim/                 pure, DOM-free simulation core (unit tested)
  weapons.ts             weapon table, falloff, TTK, spread, recoil pattern
  loadout.ts             point-buy rules and perk effects
  scoring.ts             scorestreak economy/queue/activation
  match.ts               TDM rules, scoreboard, kill feed records
  mapData.ts             Rig 07 colliders, ramps, spawns, role waypoints
  nav.ts                 two-layer 1 m grid, binary-heap A*, ramp portals
  collision.ts           swept capsule-vs-AABB movement, ramps, step height, ground query
  ballistics.ts          ray-AABB/sphere/capsule, occlusion-aware shot resolution
src/game/                Three.js runtime
  game.ts                renderer, post-processing, state machine, fixed-step loop, debug API host
  world.ts               Rig 07 meshes, sky, sea, lighting, rain, lightning, quality switches
  assets.ts              procedural textures, normal maps, beveled geometry helpers
  actors.ts              operator rigs + procedural weapon models
  viewmodel.ts           first-person arms/weapon animation
  effects.ts             pooled particles, tracers, decals, shells, muzzle flashes, explosions
  audio.ts               procedural Web Audio engine, spatialisation, music, ambience, tension
  input.ts               keyboard/mouse, Pointer Lock + drag fallback
  touch.ts               landscape touch controls
  bots.ts                bot AI (perception, states, nav, cover, bursts, roles)
  match.ts               60 Hz match simulation (combat, damage, respawn, projectiles, streaks)
  hud.ts / minimap.ts / scoreboard.ts / ui.ts / settings.ts / debug.ts
tests/unit/              Vitest specs for src/sim/*
tests/e2e/               Playwright specs (desktop flow + 844×390 touch)
docs/DECISIONS.md        engineering decision log (tuning, cuts, verification)
docs/agents/             supervisor master prompt
artifacts/               e2e screenshots (produced by CI)
```

## T2 backlog (not built in this slice)

Third primary, loitering munition scorestreak, a second map, progression, operator cosmetics, killcam and weapon attachments.
