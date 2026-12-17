# Development guide

## What this project is

The whole game is a single-file web page, `index.html` (HTML + CSS + JS, drawn with Canvas 2D), and it runs inside a Claude Artifact. Multiplayer relies on runtime capabilities provided by the Artifact, so no server of our own is needed:

| Capability | Purpose |
|---|---|
| `user` | Get the current account id |
| `db` | Shared database: farm, coins, ledger, letters, album, etc. |
| `room` | Real-time presence (position, current activity); presence only |
| `downloads` | Export the ledger as CSV |

## Layout

```
src/              Source of the game, split into ordered parts (00-…, 01-…)
tools/build.js    Concatenates src/* into index.html (index.html is a build output, kept in git because it is what gets deployed)
index.html        The built game (generated; do not edit by hand)
tests/            Playwright tests + a local mock of the Claude runtime
docs/             Docs (how to play, game catalog, roadmap, this file)
docs/img/         Doc screenshots
CHANGELOG.md      Release notes
```

## Editing the source

Edit the files in `src/` (they are joined in file-name order; add a new part with a letter suffix, e.g. `28b-my-game.js`, to keep the order), then run:

```bash
node tools/build.js          # regenerates index.html
node tools/build.js --check  # fails if index.html is out of date (CI runs this)
```

## Structure of index.html

From top to bottom the script is roughly:

1. **Data**: `CR` crops, `SH` shops, `SD` per-shop drawing and animation, `IT` furniture, `ACT` interactions.
2. **State**: `S` shared state (coins, fields, home), `LK` my character, `MY*` my own counters (quests, achievements, weekly stats).
3. **World rendering**: `bg` pre-renders the whole map to an offscreen canvas; `frame()` draws characters, animation, sky and minimap every frame.
4. **Input**: `cv.onpointer*` handles tap-to-walk, dragging, pinch zoom and minimap dragging.
5. **UI**: `ov()` popups; `hub()` the phone; `ledger() letters() qa() ann() album() weekly() guide()` and the other apps.
6. **Mini-game engine**: the `GAMES` registry, `gmStart / gmLoop / gmFinish`, and `scn()` animated scenes.
7. **Multiplayer**: `enter()` subscribes to `couples/{room code}`, `onSnap()` parses snapshots, `sendEv / handleEv` send and receive interaction requests.

### Data model (Firestore style)

- Document `couples/{code}`: every player's fields carry a `_{uid}` suffix so they never overwrite each other: `cn_` (coin delta), `sw_` (affection), `xp_`, `q_`, `dq_` (daily quests), `ac_` (achievements, high scores), `wk_` (weekly stats), `st_` (check-ins), `jb_` (part-time job), `ev_` (interaction event inbox). Shared fields: `p0..p11` (plots), `deco`, `inv`, `wall`, `floor`, `players`, `anniv`, `an`, `wl`, `pet`.
- Subcollections: `ledger`, `letters`, `qa`, `album`, `chat`, `journal`.
- Account level: `data/users/{uid}/me` remembers which room the user is in.
- Note: **snapshots are frozen objects**; deep-copy with `JSON.parse(JSON.stringify(...))` before modifying.

## Adding a solo mini-game

1. Register it in the mini-game section of `index.html`:

```js
GAMES.mygame = {
  n: "Game name", e: "🎮", again: 1, st: [20, 60],   // st = score needed for 2 and 3 stars
  init(G) {},                                         // G.w, G.h are the canvas size
  tap(G, x, y) {},  move(G, x, y) {},  up(G) {},      // tap / drag / release (optional)
  step(G, dt) { if (G.t < 0) return; /* G.t < 0 is the countdown */ },
  draw(c, w, h, t, G) { /* render; use ghud(c,G,"left","right") for the top bar */ },
  fin(G) { return { title: "🎮 Done", lines: ["Score " + G.score], coins: G.score, sweet: 0, xp: 2 }; }
};
```

2. Attach it to a shop in the `ADD` object (`src/34-fishing-master.js`): `wheel:[D("Game name","🎮","mygame","one-line description")]`.
3. Call `gmFinish(G)` when it ends; track points in `G.score`, spawn particles with `fxp(G,x,y,color)`, play a cue with `snd("coin")`.
4. To play it inside the shop (shop-window panorama at the top, score row, play area below), add `mygame:"shopid"` to `MAP` in `src/34p-room-skin.js`; use `NOSHIFT` for full-screen board games and `ZOOM` to enlarge a game inside its area. Work games that should pay coins go into `WORKG` (every other game turns coins into closeness) and games that cost nothing into `GMFREE` (`src/21f-game-fee.js`).
5. Do not draw emoji with a translucent `fillStyle` (the engine compensates, but an opaque style is safer).
6. `src/28p-game-lift.js` draws every game into an offscreen buffer and blits it ~12% smaller with a soft strip at the bottom, so bottom-edge controls sit higher; taps are remapped automatically. Layout your game against `G.w`/`G.h` as usual.
7. Avoid these names for custom `G` fields: `last t w h score pops par ended rnd def id duo`.

## One window at a time

`src/34q-exclusive-ui.js` makes sure only one popup is open at once: opening a modal closes the crop/plot popup, the emoji bar and decorate mode; crop/plot popups refuse to open over a modal or a running game; modals and partner requests that arrive during a game are queued and replayed afterwards. New popups should go through `ov()` so they get this for free.

## Testing

```bash
npm i playwright && npx playwright install chromium
node tests/smoke-games.js     # starts every mini-game and checks for page errors
node tests/audit-shots.js out # dev helper: screenshots every game (how-to card, start, idle, after play) into out/
node tests/audit-devices.js out # dev helper: opens every window and 30 games on 11 device sizes and reports size/overflow/small targets
node tests/flow-economy.js     # crops, shop jobs, XP curve, level rewards and challenges progress consistently
node tests/flow-logic.js      # farming / jobs / interaction requests
node tests/flow-touch.js      # real touch on plots and doors
node tests/flow-duo.js        # mocked partner: draw-and-guess sync, werewolf guest, encryption
node tests/screenshots-ui.js  # screenshots of each screen
node tests/stress-monkey.js 390x780 300   # random taps, rapid taps and invariant checks (coins, inventory, plots)
node tests/stress-exclusive.js            # popups never open on top of each other
node tests/stress-orders.js               # orders, warehouse, ships (random operations with invariants)
node tests/stress-farm.js                 # planting, watering, harvesting, levelling
node tests/stress-jobs.js                 # shop jobs: start, collect, double collect
node tests/stress-games.js 390 780        # start, interact with, interrupt and close random games
```

Other flow tests (`tests/flow-*.js`: bag, orders, shared warehouse, interiors, pets, costumes, sports, path, seats, layout, migrate, time travel) are listed in `.github/workflows/test.yml`, which also runs the build check and the Firestore rules tests.

`tests/mock-claude-runtime.js` mocks `claude.use("user"|"db"|"room"|"downloads")` in memory.

## Commit conventions

Everything in the repository (commit messages, code comments, docs, changelog) is in **English**. Commit format: `type(scope): summary`, imperative mood, lowercase start, no trailing period.

| type | Used for |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `style` | Visual / styling changes only |
| `refactor` | Refactoring without behavior change |
| `docs` | Documentation |
| `test` | Tests |
| `chore` | Miscellaneous |

Examples: `feat(album): add shared photo album`, `fix(games): prevent HUD pills from overlapping`.

## Release workflow

1. Edit `src/*`, run `node tools/build.js`, then the tests above.
2. Look at the real rendering (`tests/screenshots-ui.js` or a phone).
3. Update `CHANGELOG.md` (English).
4. Bump `APPV` (in `src/39-script-tail.html`) and `v` in `version.json` to the same, larger number, then rebuild.
5. `git commit` (English message) and push.
6. Publish to the Artifact (same link).

## Known limitations

- Optional end-to-end encryption (AES-GCM, key derived from a shared passphrase with PBKDF2) covers free-text fields only (`ENCF` in `index.html`); photos, ledger amounts and game state are stored in plain text. Without the passphrase set, everything is plain text.
- Album photos are compressed to JPEG and stored inside database documents; the newest 60 load first (search loads everything).
- Weather is random, not real.
- Opening the Artifact requires a Claude login; use the GitHub Pages site for friends without Claude (see the [roadmap](ROADMAP.md) for dedicated hosting).

## Deployment and Firebase

- Live site: GitHub Pages (repo Settings → Pages → branch `main` / root). About a minute after each `git push origin main`, everyone gets the latest version on refresh.
- Environment detection: the adapter at the top of `index.html` is only enabled on `github.io / web.app / firebaseapp.com / localhost` when there is no `window.claude`; inside Claude the Claude storage is used.
- The adapter maps `claude.use("user"|"db"|"room"|"downloads")` to Google sign-in (Firebase Auth), Firestore, Realtime Database (presence, path `rooms/{code}/{uid}`) and browser downloads.
- Firestore rules: `couples/**` is readable and writable by signed-in users (the room code acts as the key); `data/users/{uid}/**` is owner-only. Realtime Database rules: `rooms/{code}` is readable when signed in, `rooms/{code}/{uid}` is writable only by its owner.
- The rules live in `firestore.rules` and `database.rules.json`. Paste them into the Firebase console (Firestore Database → Rules, Realtime Database → Rules) or deploy with `firebase deploy --only firestore:rules,database`. The Firestore wildcard already covers the `journal` and `chat` subcollections.
- The Firebase web config (apiKey etc.) is public, not a secret; security comes from the rules above and the authorized domains.
- Test: `NODE_PATH=$(npm root -g) node tests/firebase-shim.js` (stubs Firebase).
