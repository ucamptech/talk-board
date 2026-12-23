# Talk board

A one-handed talk board for someone who cannot speak: big picture buttons, a 0 to 10 pain scale, and a letter board with built-in phrase suggestions that learn from use. Laid out for the left hand, with a mirror option for the right.

## Use it on an iPad or phone

1. Open the site in Safari while online.
2. Tap Share, then **Add to Home Screen**.
3. Open it from the Home Screen icon. After the first visit it works with no internet, and it picks up the newest version the next time it opens online.

## What stays on the device

Settings, notes typed in Settings, recent messages and what the board learns are kept in the browser on that device only. Nothing is sent anywhere from this version.

## Files

- `index.html`: the whole board
- `sw.js`: keeps a copy on the device for offline use
- `manifest.json`, `icon-*.png`: home screen app details
- `src/index.html`: the readable source. `index.html` is built from it with `tools/build.js` (Babel), so the board also runs in older Safari. Edit the source, then rebuild: `node tools/build.js src/index.html index.html` (needs `@babel/core` and `@babel/preset-env`), and change the cache name in `sw.js`.
