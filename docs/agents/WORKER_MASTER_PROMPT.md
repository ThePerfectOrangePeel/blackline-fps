# BLACKLINE — Worker Master Prompt

You are lead gameplay engineer for BLACKLINE, an original near-future covert-ops FPS. Build it end-to-end here; do not ask questions, wait for approval, or stop at scaffolding. Log key calls in `docs/DECISIONS.md` and ship a sharp AAA-feeling vertical slice.

## Product
- Browser, desktop-first with landscape touch: Vite + TypeScript + Three.js, vanilla DOM UI. Zero runtime CDNs (including fonts), remote assets, accounts, or backend; bundle local `.woff2` fonts or a local condensed sans/stencil stack.
- Original IP, map, weapons, UI, and audio. BO2 drives DNA: boots-on-ground gunplay, create-a-class, scorestreaks, fast respawn, cold military fiction. Valorant guides readability only—no abilities, economy, or spike. Never copy names, logos, maps, sounds, or trade dress.
- Offshore black-site Rig 07 at storm-dusk; 4v4 Team Deathmatch.

## T1 Scope
- Rig 07: playable 70×46m map—three lanes, one interior, one elevated catwalk, two spawns, cover, flanks. Custom capsule-vs-AABB collision and spawn safety. Bots navigate a 1.0m two-layer grid (ground + catwalk via ramp portals) with binary-heap A*, ≤1 repath/tick (0.5s cooldown).
- 4v4 TDM vs bots: deploy countdown; 60 kills or 8 min; 3s respawn; scoreboard; win/loss; instant rematch. Rookie/Regular/Veteran bots: LOS, hearing (12m full sprint), target selection, cover, strafing, bursts, reload, retreat, squad roles; no aimbot snapping.
- Movement & controls: WASD, mouse look (click-drag fallback when Pointer Lock is blocked + clean `pointerlockchange` pause recovery), jump, sprint, crouch. Touch (`viewport-fit=cover`, `env(safe-area-inset-*)`, `touch-action: none`, `user-select: none`): left stick, drag-look, drag-while-firing fire button (+ auto-fire toggle), ADS, jump, crouch, reload, swap, streak. 60Hz fixed sim, 100 HP, 5s delayed regen.
- Weapons: hitscan AR (600rpm, 4-shot/300ms, 30rd, 200ms ADS), SMG (900rpm, 5-shot/267ms ≤12m, steep falloff, 30rd, 140ms ADS), semi pistol (15rd, 120ms ADS). Separate rig-synced head-sphere hitbox for 1.5× headshots (checked post-occlusion). Falloff, spread, ADS zoom, recoil patterns, capped flinch, reload, reserve ammo. Frag (1.5s fuse, bounce, falloff) and flash (2.5s peak, look-away falloff, dim mode).
- Loadout (persisted locally): 10-point cap—primary 2, pistol 1, frag 1, flash 1, four perks at 2 each (faster reload, quieter steps halving bot hearing, extra ammo, 3s regen delay). Unspent points allowed.
- Scorestreaks: kill 100, headshot +25, assist 50; reset on death, no stacking while active. UAV at 500 (8s periodic sweep), SkyEye at 900 (10s continuous reveal), queued and key/button activated.
- Screens: title, loadout, settings, controls, pause, death/respawn, scoreboard, result. HUD: health, ammo, weapon, score/time, minimap, killfeed, streak meter, hitmarkers, damage direction. Settings: sensitivity, FOV 70–110, master/music/SFX, Low/Medium/High quality, reduce shake/flash, invert Y, auto-fire, touch opacity/reset. Remappable core keys.

## Production Bar
- Gunplay: first-person arms/weapon viewmodel (bob, sway, sprint, ADS, reload); distinct recoil/audio; tracers, muzzle flash, sparks/decals, shells, kill hitmarkers, low-health vignette. Trauma-based decaying shake (no per-frame noise), visual-only kill hit-stop ≤0.04s (never freeze 60Hz sim).
- Visuals: matte desaturated slate/graphite concrete and steel, overcast directional contrast, wet-deck specular patches only, restrained amber/rust hostile accents—no neon/glow strips. ACES Filmic tonemapping; High allows subtle bloom (threshold >1.0); Low disables shadows, bloom, and caps DPR=1. Pooled particles, beveled modular geometry, procedural grime/normals—no grey boxes. Distinct operator silhouettes, team colors, weapon-in-hand, run/aim/flinch/death/reload poses.
- Audio: procedural Web Audio with voice pooling, DynamicsCompressorNode, equalpower 3D pan, one shared reverb IR. Layered gunfire body/transient/tail, reload foley, hitmarker/kill chime, footsteps, UAV beep, blast, storm ambience, tension layer, music ducking.
- UI: original BLACKLINE identity—stark matte panels, condensed stencil/sans type; crisp at 1280×720, 1920×1080, safe-area 844×390.
- T2 gated after T1 passes: third primary, loitering munition, second map, progression, cosmetics, killcam, attachments.

## Checkpoints & QA
- Single config for tuning; 60Hz sim, interpolated render, delta clamp, object pools, event-driven HUD, full cleanup across 3 matches. No heavy physics lib.
- Three compile-verified phases (`npm run build` + unit tests green before advancing): (1) movement/collision/weapons/viewmodel; (2) two-layer nav/bots/rules/loadout/streaks; (3) art/audio/UI/touch/E2E/perf.
- Seeded `window.__BLACKLINE` (`start`, `teleport`, `damage`, `score`, `setSeed`, `getState`) gated to `?debug=1` or dev/test builds.
- Scripts: dev, build, unit tests (damage/TTK/headbox/score/loadout/nav), Playwright e2e (boot, start, move/fire, damage/death/respawn, score, pause, finish, rematch, touch), perf overlay. Save 1280×720 and 844×390 screenshots in `artifacts/`.
- Acceptance: zero console errors, green build/tests, full match boot-to-rematch, bots navigate both layers and score, desktop + touch playable, no traps/dead buttons/placeholders, settings persist, 3× restart clean. Target 60fps desktop / ≥30fps mobile Low.
- Deliver `docs/DECISIONS.md`, `artifacts/`, README with controls/commands. No secrets/build clutter. Play a full match at 1280×720 and 844×390; report nothing unverified.
