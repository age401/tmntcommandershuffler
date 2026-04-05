# tmntcommandershuffler

Shuffler for all possible combinations of commanders for the MTG preconstructed deck **Teenage Mutant Ninja Turtles Eternal** (`tmc`). Card art is loaded at runtime from [Scryfall](https://scryfall.com/docs/api) (set `tmc`, collector numbers matching card ids).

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
