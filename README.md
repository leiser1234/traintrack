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
| Lift last piece | Z | Undo arrow |
| Move, turn, zoom the view | Drag, right-drag, wheel | One finger, two fingers |
| End of track / whole map | F / O | Buttons on the right |
| Adjust a joint you already laid | Click a white joint, on the line or in the side view (or J) | Tap it |
| Change its height | Drag it in the side view, or Up / Down | Drag it, or ▲ ▼ |
| Next joint / same slope both sides / finish | Left and Right / E / Esc | ◀ ▶ / Even out / Done |

The light bulb asks the surveyor for the next piece on a working route.

## Working on it

```
npm install
npm test          core rules, and proof that every contract can earn 3 stars
npm run build     rebuilds dist/traintracks.js, which index.html loads
npm run dev       live build at http://localhost:8123
npm run maps      surveys every land again and rewrites src/core/maps.js (a few minutes)
```

After any change in `src/`, run `npm run build` or the game will not change.

- `docs/DESIGN.md`: the rules, numbers and why the track set is what it is
- `docs/BUILD_LOG.md`: each step, each problem found, and its fix
- `docs/ANDROID.md`: how to turn this into the Pixel app
