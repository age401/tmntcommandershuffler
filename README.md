# TMNT Turtle Power! Commander Shuffler

Fan made app to get a random commander or set of commanders from all the possible combinations of Legendary Creatures from the preconstructed deck.

Some combinations are illegal since they will have fewer colors in their color identity than the five colors of cards contained in the precon, but if you rule zero this with your friends, you can have a neat experience by playing the deck with a different setup of commander(s) every single time.

This was vibe-coded on a whim and it might be buggy, I welcome any comments / fixes / feedback.

Have fun and... COWABUNGA!

## Disclaimer

TMNT Commander Shuffler is unofficial Fan Content permitted under the Fan Content Policy. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards of the Coast. ©Wizards of the Coast LLC.

---

Card art is loaded at runtime from [Scryfall](https://scryfall.com/docs/api) (set `tmc`, collector numbers matching card ids).

## Development

- **Requirements:** Node.js 20+, [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npx expo`)
- **Install:** `npm install`
- **Run:** `npm start` then open in Expo Go or an emulator (`npm run android` / `npm run ios` after native prebuild if needed)

## Release (Android APK for GitHub Releases)

Binaries are **not** committed; attach the APK to a [GitHub Release](https://github.com/age401/tmntcommandershuffler/releases).

1. Install [EAS CLI](https://docs.expo.dev/build/setup/) and log in: `npm i -g eas-cli` → `eas login`
2. From the repo root: `npm run build:android:apk`
3. When the build finishes, download the **APK** from the Expo dashboard and upload it as a release asset.

For Play Store, use `npm run build:android:bundle` (AAB).

## License

See [LICENSE](LICENSE).
