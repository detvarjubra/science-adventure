# 001 — Initialize Phaser 3 project foundation

Implements: [Issue #1 — Initialize Phaser 3 project foundation](https://github.com/detvarjubra/science-adventure/issues/1)

## Goal

Set up a clean, working Phaser 3 + TypeScript + Vite project that runs locally
and renders a single empty scene with a background color. No gameplay,
assets, or systems beyond this baseline.

**Out of scope (per issue):** player, tilemaps, camera logic, input, NPCs,
collision, assets, audio, UI, dialogue, save system.

## Recommended setup

- **Vite** as the dev server / bundler, using the `vanilla-ts` template as a
  starting point (fastest path to a working TS + HMR setup; strip out the
  template's demo content rather than hand-rolling config from scratch).
- **TypeScript** in strict mode, targeting ES2020+, module resolution set
  for bundler use (`moduleResolution: "bundler"`).
- **Phaser 3** installed as a normal npm dependency (`phaser`), imported as
  an ES module — no CDN script tag.
- Single `Phaser.Game` instance created in `src/main.ts`, configured with:
  - `type: Phaser.AUTO`
  - a fixed logical resolution (e.g. 800×600) rather than full-window fill,
    since this is a pixel-art game — see open question below on scaling
  - `pixelArt: true` (hand-drawn pixel art per the README's stated art
    direction; this flag affects texture filtering and should be decided at
    setup time rather than retrofitted)
  - one scene registered: a minimal `MainScene`
- No physics system configured yet (Arcade/Matter physics belong to the
  future Player/Collision work, not this task).
- No ESLint/Prettier setup included — not mentioned in the issue; flagged
  below as a decision to make separately rather than assumed here.

## Files and folders to create

```
index.html                     # Vite entry HTML, single <div id="app">
package.json                   # npm project manifest
tsconfig.json                  # strict TS config
vite.config.ts                 # minimal Vite config (default is likely sufficient)
public/
  .gitkeep                     # placeholder, no assets yet
src/
  main.ts                      # creates the Phaser.Game instance
  config/
    gameConfig.ts              # Phaser.Types.Core.GameConfig object
  scenes/
    MainScene.ts               # single empty scene with background color
README.md                      # updated: prerequisites + run instructions
.gitignore                     # already present; verify dist/ and node_modules/ covered (they are)
```

Nothing outside this list should be touched. In particular, no `assets/`,
`maps/`, or `entities/`-style folders yet — those belong to later roadmap
items and would be speculative here.

## npm dependencies and scripts

**Dependencies**
- `phaser` (latest 3.x)

**Dev dependencies**
- `typescript`
- `vite`

**package.json scripts**
- `dev` → `vite` (starts dev server with HMR)
- `build` → `tsc && vite build` (type-check, then production bundle)
- `preview` → `vite preview` (serve the production build locally)

No test runner, linter, or CI config is introduced in this task.

## Minimal Phaser scene and game configuration

`src/scenes/MainScene.ts`:
- Extends `Phaser.Scene`, constructed with a scene key (e.g. `"MainScene"`).
- `create()` sets the background color via `this.cameras.main.setBackgroundColor(...)`
  (or `backgroundColor` in the game config directly — pick one, not both;
  see open question).
- No `preload()` logic beyond what's needed to prove the scene runs (no
  assets to load).
- No `update()` logic needed for a static empty scene.

`src/config/gameConfig.ts`:
- Exports a `Phaser.Types.Core.GameConfig` object with `type`, `width`,
  `height`, `pixelArt`, `backgroundColor`, `parent` (the `#app` div id), and
  `scene: [MainScene]`.

`src/main.ts`:
- Imports `Phaser`, the config, and instantiates `new Phaser.Game(gameConfig)`.
- No other logic.

This is intentionally the smallest possible slice that satisfies "an empty
Phaser window, no gameplay."

## Verification

1. `npm install` completes with no errors.
2. `npm run dev` starts a local Vite server without errors.
3. Opening the printed local URL in a browser shows a canvas filling the
   configured game area with the chosen background color (not a blank page,
   not a console error).
4. Editing `MainScene.ts` (e.g. changing the background color) triggers Vite
   HMR and the browser updates without a full manual reload.
5. `npm run build` completes successfully and `npm run preview` serves the
   built output with the same visual result as step 3.
6. Browser console has no errors or Phaser warnings on load.
7. README's updated "Getting started" instructions are followed literally,
   end-to-end, to confirm they're accurate for someone with a clean clone.

## Decisions to resolve before implementation

- **Scaling strategy**: fixed canvas size vs. Phaser's `Scale Manager` in
  `FIT`/`RESIZE` mode. Given the pixel-art direction, a fixed logical
  resolution with integer zoom (`Phaser.Scale.NONE` or `FIT` with
  `pixelArt: true`) is recommended over a fluid `RESIZE`, but this affects
  how the camera/scene work later and should be a deliberate choice, not a
  default left over from a template.
- **Canvas target dimensions**: no size is specified anywhere (issue, README).
  Needs a concrete value (e.g. 800×600, 960×540) before `gameConfig.ts` can
  be written.
- **Background color value**: needs an actual placeholder color (e.g. a
  dark neutral) — currently unspecified.
- **Scene structure**: single `MainScene` now vs. splitting into
  `BootScene`/`PreloadScene`/`MainScene` up front. Recommendation: keep it
  to one scene for this task and split when the Preload/asset-loading work
  actually starts, to avoid speculative structure.
- **Where `backgroundColor` is set**: game config vs. camera call in
  `create()` — functionally similar, pick one convention now since later
  scenes will follow it.
- **Linting/formatting**: not mentioned in the issue. Decide whether
  ESLint/Prettier setup is part of "project foundation" or a separate task.
- **Node version pin**: whether to add an `engines` field / `.nvmrc` for
  contributor consistency.
- **Package manager**: issue explicitly references `npm install`/`npm run
  dev`; confirm npm (not pnpm/yarn) is the intended manager for this repo
  before adding a lockfile.
