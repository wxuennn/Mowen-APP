# 茉温 Mowen

> 🌐 Play online: https://wxuennn.github.io/Mowen-APP/ (sign in with Google; your little home is saved automatically)

A mobile-first management game for couples: farm together, decorate your home, stroll through the amusement park, play over 100 mini-game modes, keep a shared ledger, write letters and store photos.
Watercolor style, portrait phone layout, and two people on two phones stay in sync in real time. (The in-game text is Chinese.)

<p>
<img src="docs/img/map.jpg" width="190"> <img src="docs/img/anniversary.jpg" width="190"> <img src="docs/img/home.jpg" width="190">
</p>
<p>
<img src="docs/img/game-scratch.jpg" width="140"> <img src="docs/img/game-bubble.jpg" width="140"> <img src="docs/img/game-hop.jpg" width="140"> <img src="docs/img/game-fishing.jpg" width="140"> <img src="docs/img/weekly.jpg" width="140">
</p>

Artifact version: <https://claude.ai/artifact/24Y9dPvfcNG3rCyKsyxQeY> (requires a Claude login)

## Docs

| Doc | Contents |
|---|---|
| [How to play](docs/HOW-TO-PLAY.md) | Getting started, farming, playing together |
| [Game catalog](docs/GAMES.md) | All mini-games, jobs and shops |
| [Development guide](docs/DEVELOPMENT.md) | Code layout, data model, adding a game, commit conventions |
| [Roadmap](docs/ROADMAP.md) | Production plan (end-to-end encryption, dedicated hosting) |
| [Changelog](CHANGELOG.md) | What changed in each version |

## Features

- 🌱 **Farming**: 44 crops over levels 1–50, watering, growth tea, level rewards and titles, growth continues offline
- 🏠 **Home**: modern warm-wood style, furniture placement, wallpaper and flooring
- 🎡 **Park and shops**: 60 shops, parallel part-time jobs, shared warehouse, ship and dock orders, treats
- 🎮 **102 game modes**: solo and duo, played inside the shop that hosts them, how-to card before every game, high scores, star ratings, next-star goal after each round, partner visible in real time
- 🌟 **Daily featured mini-game**: one solo game a day gives double closeness (shown on the today board)
- 💞 **Couple interactions**: hugs and kisses (partner must accept), "miss you", emotes, partner location and status
- 📱 **Our phone**: ledger, mailbox (time capsule), daily question, anniversaries, album, weekly recap, wish list, love journal
- 🐾 **Pets** (adopt, feed, dress up, play), **boutique outfits**, **background music**, **sky and weather**, **minimap**, **adjustable display size**
- 🎲 **Daily variety**: shop deals, lucky crop, restaurant special, sky events, real-calendar seasonal decor
- 🔐 **Optional encryption**, 📦 data export / delete, 📲 installable (PWA) with notifications

## Local testing

```bash
npm i playwright && npx playwright install chromium
node tests/smoke-games.js
node tests/stress-monkey.js 390x780 300   # random and rapid taps with invariant checks
```

See the [development guide](docs/DEVELOPMENT.md) for details.

## Commit conventions

Everything in this repository (commit messages, code comments, docs, changelog) is written in English. Commit format: `type(scope): summary`, e.g. `fix(games): prevent HUD pills from overlapping`. Update the [changelog](CHANGELOG.md) with every release.

## Known limitations

End-to-end encryption is opt-in (Settings → 🔐 passphrase) and covers free text only (ledger notes, letters, journal, chat, daily answers, album captions); photos and ledger amounts are not encrypted. Weather is randomly generated.

## Releasing a new version

With every release, bump both `APPV` (in `src/39-script-tail.html`, then run `node tools/build.js`) and `v` in `version.json` to the same, larger number. Users who have not updated yet will see an "update available" banner.
