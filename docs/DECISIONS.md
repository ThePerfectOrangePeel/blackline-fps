# BLACKLINE — Engineering Decision Log

Vertical slice 1.0 · Rig 07 · 4v4 Team Deathmatch · Browser (Vite + TypeScript + Three.js).
This file records the consequential calls made while building the slice so they can be audited or overturned.

## Baseline

- The repository contained only `docs/agents/WORKER_MASTER_PROMPT.md` when work began. There was no prior code or build to reproduce; the "baseline" was reproduced as an empty Vite/TS/Three.js skeleton with CI green before gameplay work started.
- No shell exists on the build device. Verification therefore runs through GitHub Actions: typecheck, Vitest unit tests, production build and Playwright end-to-end in Chromium.
- Two repositories exist: a private `ThePerfectOrangePeel/blackline` (origin) and a public mirror `ThePerfectOrangePeel/blackline-fps` (`pub`) created because Actions on the private repo were blocked by the account billing state. Both receive every push.

## Product and stack

- **Original IP "BLACKLINE"**: offshore black-site Rig 07, storm-dusk. Teams are NIGHTJAR (player, slate/cyan) and EMBER (hostile, rust/amber). No names, maps or trade dress are borrowed from other games; BO2 informs the *structure* (boots-on-ground gunplay, create-a-class, scorestreaks, fast respawn), and Valorant only informs readability (team silhouettes, clear state, minimap presence).
- **Desktop-first with landscape touch**: keyboard + mouse with Pointer Lock, automatic click-drag fallback when Pointer Lock is rejected, and a complete on-screen touch layout for phones. Touch UI auto-appears on coarse pointers and can be forced with `?touch=1`.
- **Zero runtime network dependencies**: fonts are bundled local TTFs (Saira Stencil One, Barlow Condensed, Share Tech Mono, all OFL); every texture, mesh, sound and music cue is procedural.

## Simulation

- **60 Hz fixed timestep** (`SIM_DT = 1/60`), accumulator with a 0.2 s delta clamp and at most 12 catch-up steps per frame (keeps fixed-step simulation near real time down to roughly 5 fps without a spiral of death). Rendering interpolates actor transforms and the player camera between previous and current sim states. Visual-only hit-stop (≤ 0.04 s) scales the *rendered* animation clock and never touches the sim.
- **Coordinate/physics model**: yaw 0 faces −Z; forward = `(−sin yaw, 0, −cos yaw)`, right = `(cos yaw, 0, −sin yaw)`; +pitch looks up. Movement uses custom swept circle-vs-AABB collision (0.08 m sub-steps, no tunnelling), ramp surfaces as linear height fields, step height 0.55 m, gravity 19 m/s², jump 5.8 m/s (apex 0.885 m). No physics library.
- **Map Rig 07**: 70 × 46 m deck. Three lanes (west containers, central Control Module interior with S/N/W doors, east pump lane), an elevated catwalk at 3.2 m (x 12–16, z −14…14) with a 6 m ramp at each end, two spawn decks, 61 colliders. The perimeter bulwark is 1.25 m high so it blocks movement (jump apex 0.885 m) but keeps the sea visible.
- **Navigation**: 1.0 m grid, two layers (ground + catwalk), 61 colliders inflated by 0.30 m, 8-directional A* with no corner cutting, binary min-heap, octile heuristic with a layer penalty. Ramps are explicit portal edges connecting the foot cell (layer 0) to the catwalk cell (layer 1). A connectivity unit test asserts every walkable cell of both layers is reachable from the south spawn and that every role waypoint is reachable from both spawns.
- **Bots** steer their own `yaw/pitch` at a capped turn rate toward a target point plus a periodically re-rolled Gaussian error; shots follow that aim through the normal spread pipeline. There is no aimbot snap. Perception is throttled per bot (3–5 ticks), range-gated to a 27 m engagement envelope (24 m for the overwatch role so it actually climbs to the catwalk instead of duelling across the rig), and covers FOV cone, proximity, muzzle flashes, line of sight, plus event-driven hearing (footsteps 12 m sprinting / 5 m walking / 2.4 m crouched, halved by SILENT TREAD; gunfire 28 m). Being hit from outside the envelope registers as a heard contact and pulls the bot to investigate the shooter. The state machine is `patrol | engage | chase | investigate | cover`, with repathing capped at one A* per tick globally and a per-bot 0.35–0.75 s cooldown.
- **Weapon tuning** lives in `src/config.ts` and `src/sim/weapons.ts`:

| Weapon | RPM | Body TTK | Headshot TTK | Falloff | ADS | Zoom | Mag |
|---|---|---|---|---|---|---|---|
| VK-7 Carbine (AR) | 600 | 4 shots / 300 ms ≤ 32 m | 3 shots / 200 ms | 25 → 18 over 32–56 m | 200 ms | 0.70 | 30 / 120 |
| P-9 Wasp (SMG) | 900 | 5 shots / 267 ms ≤ 12 m | 4 shots / 200 ms | 20 → 9 over 12–28 m | 140 ms | 0.82 | 30 / 150 |
| M12 Sidearm (semi) | 460 | 3 shots / 260 ms ≤ 18 m | 2 shots / 130 ms | 34 → 22 over 18–40 m | 120 ms | 0.80 | 15 / 60 |

- **Hit detection**: one hitscan per round from the eye; world occlusion is resolved first, then each living enemy is tested with a vertical body capsule (r 0.30) and a separate head sphere (r 0.155, centre 1.62 m standing / 1.24 m crouched) — the head only counts if its entry distance beats the world hit (post-occlusion). Head multiplier 1.5×.
- **Aim model**: recoil from a deterministic per-weapon pitch/yaw pattern is added to the *aim* (not only the camera), with no recovery while the trigger is held and exponential recovery after 0.1 s. Spread = hip/ADS base + movement + airborne + per-shot bloom. Flinch from incoming fire is directional and hard-capped at 2.6° pitch / 1.9° yaw.
- **Health**: 100 HP, regen 22 HP/s after 5 s without damage (3 s with STIM PREP).
- **Grenades**: frag 1.5 s fuse, 6 m radius, 130 → 12 damage falloff, bounce 0.42, self-damage ×0.65, LOS-checked. Flash 1.15 s fuse, 10 m radius, 2.5 s peak blind with 55 % hold then fade; facing > 0.3 = full, side 0.35, back 0.15; REDUCE FLASH setting applies a 0.45 dim mode. Bots blinded by a flash lose target lock and stop firing.
- **Scorestreaks**: 100 per kill, +25 headshot, 50 assist (≥ 25 damage inside 5 s). UAV at 500 (8 s, sweep every 2 s, 1.25 s reveal), SKYEYE at 900 (10 s continuous reveal). Progress and earned flags reset on death; queued/active streaks persist. One active streak at a time — activation is refused while another is running, and earned streaks wait in FIFO queue. Only the player activates streaks; bots accrue points silently.
- **TDM rules**: 3 s deploy countdown, first to 60 kills or 8:00, 3 s respawn, 1.5 s spawn protection, spawn chosen to maximise distance from living enemies. Draws are possible when the clock expires level.

## Presentation

- **Art direction**: matte, desaturated slate/graphite concrete and steel; overcast storm-dusk sky with a low amber afterglow; wet-deck specular patches come from a procedural roughness map (not full gloss); restrained amber/rust accents only as practical lights, LEDs and EMBER identifiers. ACES Filmic tonemapping, exponential fog, PMREM environment from the sky texture on Medium/High.
- **Quality tiers**: High = shadows 2048, UnrealBloom (strength 0.32, threshold 1.0) via EffectComposer + OutputPass, DPR cap 2, 640 rain streaks. Medium = shadows 1024, no bloom, DPR cap 1.5. Low = no shadows, no bloom, DPR 1, 160 streaks, no env map. Quality can be changed live in Settings.
- **Lighting calibration pass**: a WebGL read-back captured from the deployed preview (debug fast-forward + `canvas.toDataURL`) showed the first lighting pass reading near-black and the viewmodel forearm crossing the near plane. Corrected in the same slice: procedural texture bases and material colour multipliers lifted, hemisphere light 1.4, sun 2.9, exposure 1.28, fog 0.0105, sky horizon raised; viewmodel hip anchor moved to (0.185, −0.20, −0.45) with shortened 0.22–0.30 m forearms so nothing clips the 0.06 m near plane; tracers shortened to 14 m segments; gunmetal lightened for silhouette readability. `__BLACKLINE.tick(seconds)` was added for deterministic fast-forward in tests and in the browser console.
- **Camera feel**: trauma-based shake (amplitude = trauma², continuous sine-mix noise, decays 1.7/s, scaled 0.4 by REDUCE SHAKE). Recoil, flinch, landing dip, ADS FOV zoom and weapon-swap dip are separate channels. Death drops and rolls the camera; there is no killcam in T1.
- **Viewmodel**: procedural first-person arms and weapon with hip/ADS anchors derived from each weapon's sight height, bob, look-lag sway, sprint pose, recoil kick, landing dip, swap dip and a four-phase reload choreography (dip, magazine out/in, seat, rack). A dedicated muzzle marker gives the tracer origin.
- **Operators**: procedural rigs (legs, torso, head, weapon+arms pivot) with walk cycle, aim, sprint lean, reload dip, fire kick and a 0.42 s backwards fall on death. NIGHTJAR = slim hooded helmet, cyan visor, stripe; EMBER = boxy helmet, crest, shoulder pads, amber visor. Friendly bots show name labels; hostiles do not.
- **Audio**: 100 % procedural Web Audio. Voice cap 28 with priority bypass, shared 1.9 s reverb impulse, equal-power stereo panning with distance attenuation, DynamicsCompressor on master, menu and match music sequencers (D-minor ostinato), storm ambience loop, tension drone driven by score closeness and clock pressure, music ducking on kills/streaks/end. Gunfire is layered transient + body + thump + tail per weapon family.
- **UI**: bundled stencil/condensed/mono type, matte near-black panels with hairline borders, notched buttons, amber as the single action colour. Screens: title (live orbit of Rig 07 behind), loadout, settings, controls, pause, result; HUD: score/timer, minimap, killfeed, vitals, weapon/ammo/gear, streak panel, crosshair, hitmarkers, damage arcs, popups, banner, respawn and deploy overlays, FPS overlay (debug or setting).

## Controls & input edge cases

- Keyboard bindings are remappable for 13 actions (click, press key, conflicts swap). Escape always pauses.
- Pointer Lock is requested on deploy/resume and on canvas click. `pointerlockchange` to unlocked during play pauses; `pointerlockerror` or a rejected `requestPointerLock()` promise sets drag mode, where holding the left button fires and moving the mouse aims. Both paths share the same input state.
- Touch: virtual stick (deadzone 0.14, pushed to the rim = sprint), full-screen drag-look layer, fire button that also accumulates look deltas while held (drag-while-firing), toggle ADS, jump, toggle crouch, reload, swap, frag, flash, streak, score toggle and pause. Safe-area insets are respected via `env(safe-area-inset-*)`; `touch-action: none` and `user-select: none` prevent scroll/zoom/selection. In touch mode the HUD reflows (vitals/ammo under the minimap, streak panel replaced by the STREAK button badge).

## Verification strategy

- **Unit (Vitest, node)**: weapons/TTK, loadout budget & perks, scorestreak economy, TDM rules, ballistics (ray-AABB, sphere, capsule, post-occlusion headshots), collision (sweeps, ramps, step height) and navigation (connectivity, portals, cross-map paths, heap order).
- **End-to-end (Playwright, Chromium + SwiftShader)**: boot with zero console errors, menu flows incl. over-budget rejection and persistence across reload, deploy via UI then move/fire/reload, debug damage → death → 3 s redeploy, scoreboard hold, score to cap → VICTORY → rematch ×3 clean, pause freezes sim, bots reach both layers and score, and a 844 × 390 touch run covering layout bounds, stick movement, drag-while-firing, action buttons, scoreboard and pause. Screenshots are written to `artifacts/`.
- **Debug surface** `window.__BLACKLINE` (`start`, `teleport`, `damage`, `score`, `finish`, `setSeed`, `getState`, `pause`, `resume`) is installed only for `?debug=1` or dev builds.

## Known limits / deliberate cuts (T1)

- Bots do not activate scorestreaks, do not throw flashbangs, and do not collide with each other (they separate by pathing, not physics).
- No killcam, attachments, progression or cosmetics (T2 per the master prompt).
- The container writes nothing back; if the target device throttles audio, Web Audio simply suspends.
- `artifacts/` screenshots are produced by the CI e2e job (uploaded as workflow artifacts) because the build device has no shell.

## T2 candidates (gated behind T1 acceptance)

Third primary, loitering munition, second map, operator progression, weapon cosmetics, killcam, attachments.
