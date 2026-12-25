# tablogames.online

Static placeholder page for tablogames.online (English at `/`, Greek at `/el/`), served by GitHub Pages. Something new is being prepared here; the domain is not for sale.

Contact: koulaxizis@glarolykoi.net

## News feeds

`/el/feed.xml` (Greek) and `/feed.xml` (English) are hand-written RSS 2.0 feeds. Until the first games are published (Chris, 2026-12-25) they stay hidden: nothing on the site links to or declares them, and orOS does not suggest them. The Greek one is read by koulaxizis.gr (format: `tools/FEEDS.md` in the koulaxizis repo). Add an item only for news a visitor notices, give it a new `guid` that never changes, and update `lastBuildDate`. Every Greek item also needs a `<kx:summary>`: Greek, at most 280 characters (code points) including exactly one link, no emoji (koulaxizis.gr adds 🎲 from the source tags). While the games stay at hidden links, the feeds must not name, describe or link to them.

## Prototype: «Σταμάτα και Πάμε»

`/el/stamata/` is a first prototype of a calm self-regulation game for a child aged 4 to 6 and a parent (Greek only, `noindex`, not linked from the home page yet). Printable cards for the off-screen round are at `/el/stamata/kartes/`. No data is collected; the only stored item is the settings choice, in the browser's localStorage.

## Offline games and mobile install

Each game folder has its own service worker (`sw.js`, scope = the game's folder), a `manifest.webmanifest` and icons, so a game opens without internet after the first visit and can be added to a phone's home screen. For a new game, copy `el/stamata/sw.js` and `manifest.webmanifest`, then change `GAME`, `VERSION`, `FILES` and the names. Bump `VERSION` whenever a listed file changes.

Game caches are named `tablo-game-<game>-v<n>`. The root `/sw.js` is only a cleanup worker for visitors of the old app: it deletes every other cache and unregisters itself, but leaves `tablo-game-*` caches alone.

## Music

`el/stamata/music/` holds two pieces made in orOS Studio with NULL JSFX (CC BY-NC-SA 4.0, see `LICENCE.txt` there): a 52.17 s seamless loop that plays only during "go" cues and fades out in 0.25 s on "stop", and a 51.4 s closing piece for the three breaths. Music is off by default and follows the sound setting. MP3 at 128 kbps, encoded from the 48 kHz WAV masters.
