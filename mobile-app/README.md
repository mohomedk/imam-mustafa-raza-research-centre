# Noori Android app

Native Android companion for the Imam Mustafa Raza Research Centre website.

## Included

- Complete 358-book Noori catalogue with search and subject filters
- One-book and complete-library offline downloads for all 353 documents supplied by Noori
- Built-in offline PDF reader
- Nine approved Ala Hazrat kalaam recordings with offline playback
- Authentic Noori seal, heritage emblems, shrine artwork and Taajush Shariah crown
- No videos, portraits, lectures or rejected instrumented recordings

The APK stays small because books and recordings are downloaded to private app storage on demand. The complete-library action can be paused and resumed. The original catalogue currently has 352 PDFs, one DOCX and five records with no downloadable source file attached; all 358 records remain searchable in the app.

## Build

```powershell
npm install
npm test
npm run android:apk
```

The debug APK is generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Release note

The current shared APK is debug-signed for private testing and direct installation. A Play Store release needs a private production signing key and an Android App Bundle (`.aab`).
