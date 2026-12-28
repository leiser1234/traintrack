# TrainTracks

Lay a railway from town to town across 3D land, build the train, then see if it makes it.

**Play online:** https://leiser1234.github.io/traintrack/

**Play on this computer:** double-click `index.html`. No server, install or internet needed.

## Controls

| | Mouse and keyboard | Touch |
|---|---|---|
| Try a piece | Point at a glowing end, or Left / Right | Tap a glowing end |
| Lay it | Click, or Space | Tap it again, or Lay |
| Slope up or down | Up / Down | ▲ ▼ |
| Follow the land / hold level | G / B | Fit / Level |
| Banks or retaining walls | W | Banks / Walls button |
| Lift last piece | Z | Undo arrow |
| Move, turn, zoom the view | Drag, right-drag, wheel | One finger, two fingers |
| Lay from the other station (the two ends can meet anywhere) | X | ⇄ button |
| End of track / whole map | F / O | Buttons on the right |
| Adjust a joint you already laid | Click a white joint, on the line or in the side view (or J) | Tap it |
| Change its height | Drag it in the side view, or Up / Down | Drag it, or ▲ ▼ |
| Next joint / same slope both sides / finish | Left and Right / E / Esc | ◀ ▶ / Even out / Done |

The light bulb asks the surveyor for the next piece on a working route.

**In a city** the line runs over the street or under it. Press Over or Under, then lay. Ramps through town blocks always get retaining walls. Elsewhere you choose: sloping banks are cheap but wide, walls are narrow but cost more.

## The New York network

One railway from Newark to Stamford, in four stages. Every stage uses the track you already have.

- Tap a green dot at a station to start a line. Lay one, two or three tracks side by side.
- Tap a white joint to branch off, change its height, or change the number of tracks on that stretch.
- You can start at either station, or at both and meet in the middle.
- The light bulb lays a whole stretch for you.
- Timetable sets trains an hour, cars and the first departure. Then start the day and watch, follow a train, or skip to the result.
- Stars: every service runs; all goals met with trains under 4 minutes late on average; built within budget.

## Saving

The game saves itself in the browser as you play. **Saved games** (disk button) keeps named copies, and can save everything to a file or open one. A file is the way to move your game to another computer or phone.

## Working on it

```
npm install
npm test          core rules, signals, and proof that every contract and stage can earn 3 stars
npm run build     rebuilds dist/traintracks.js, which index.html loads
npm run dev       live build at http://localhost:8123
npm run net       lays the New York network, runs all stages, rewrites src/core/netbudget.js
npm run maps      surveys every land again and rewrites src/core/maps.js (a few minutes)
```

After any change in `src/`, run `npm run build` or the game will not change.

- `docs/DESIGN.md`: the rules, numbers and why the track set is what it is
- `docs/BUILD_LOG.md`: each step, each problem found, and its fix
- `docs/ANDROID.md`: how to turn this into the Pixel app
