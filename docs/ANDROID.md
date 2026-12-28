# Taking it to Android

**Recommended route:** wrap this same build in a WebView app (Capacitor). The game is already offline, touch-first and one folder. A native rewrite would mean redoing all of `src/render` for no gain the player would see.

## What is already done for Android
- Landscape and portrait layouts at Pixel 9 Pro size, with notch and gesture-bar insets.
- Tap to try, tap again to lay. One finger moves the view, two fingers zoom and turn it.
- No network, no web fonts, no audio or model files.
- Drops resolution by itself if frames run slow (`pace()` in `main.js`).
- Short buzz when a piece is laid (needs the VIBRATE permission).

## Steps
1. `npm install @capacitor/core @capacitor/cli @capacitor/android`, then `npx cap init`.
2. Copy `index.html`, `style.css`, `dist/` and `assets/` into the web folder (`www`), then `npx cap add android`.
3. Lock to landscape or allow both. Both layouts exist; landscape shows more of the land.
4. Go full screen and keep the screen on during a run.
5. Map the Back button: close card, then back to track, then menu.
6. Pause sound when the app goes to the background. The page already stops drawing when hidden.
7. Swap `store` in `src/core/save.js` for Capacitor Preferences. It is the only storage code.

## Check first on the phone
- [ ] Frame rate in Harbor City with the whole map in view, the heaviest case (about 2.4 million triangles with shadows; about 1 million while building)
- [ ] Heat and battery after 15 minutes
- [ ] Glowing ends easy to hit with a thumb; reach is 62 px in `input()`
- [ ] Sound starts after the first tap

If it is slow, in this order: tree counts in `scenery.js`, shadow map 2048 to 1024 in `world.js`, then ground cell size 4 to 5 in `config.js` (this changes the maps, so so run `npm run maps` and `npm test`).

## If you ever go native
`src/core` is the whole game with no graphics. Port it first and check it against `tests/core.test.mjs`.

## Added in 0.4
- Saved games use `localStorage` (`src/core/save.js`). "Save to a file" uses a browser download and "Open a file" a file picker: a WebView needs a download listener and `onShowFileChooser` for those two buttons.
- The New York map takes about 1.5 s to build on a desktop. Expect longer on the phone; it sits behind the "Drawing the coastline" screen.

## Added in 0.5
- Towns are planned when the map loads (`src/core/plan.js`). See the load times in the build log, and expect several times longer on the phone.
- The opening cut for the railway is a render target with one red channel and MAX blending. That is standard WebGL2, so any phone with a current WebView has it.
- The street picture is 2,701 × 1,651 dots for New York, well under the usual 4,096 limit.
