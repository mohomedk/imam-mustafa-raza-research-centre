# Noori — Imam Mustafa Raza Research Centre

A modern digital home for the Imam Mustafa Raza Research Centre: authentic Sunni scholarship, free publications, devotional kalaam, and the spiritual and scholarly inheritance of the Awliya and Akabir-e-Ahl-e-Sunnat.

**Live website:** [noori-research-centre.mohomedk.chatgpt.site](https://noori-research-centre.mohomedk.chatgpt.site/)

**Android app:** [Download the latest APK](https://github.com/mohomedk/imam-mustafa-raza-research-centre/releases/latest)

## What is included

- Complete searchable catalogue of all 358 Noori publication records
- Dedicated Dutch works and Misguided Sects collections
- Ala Hazrat kalaam playlist with nine selected recordings
- Sacred-place galleries for Madinah al-Munawwarah, Baghdad Sharif and Bareilly Sharif
- Honoured stories of the Awliya and Akabir, including Huzoor Taajush Shariah
- The Centre's messages, services and organisational inheritance
- People-free visual presentation with no embedded video players
- Responsive, keyboard-accessible website design

## Android offline library

The Android app includes the complete 358-record catalogue and supports offline reading and listening:

- 352 PDFs available from Noori
- 1 DOCX publication with an offline reader
- 9 approved kalaam recordings
- Individual or complete-library downloads
- Pause-and-resume download progress
- Five catalogue records remain visible but cannot be downloaded because the original Noori site currently has no file attached to them

Install the APK, open **Take Noori offline**, and use Wi-Fi for the initial library download.

## Website development

Requirements: Node.js `>=22.13.0`.

```bash
npm install
npm run dev
npm test
```

The site is built with React, Vinext and Vite for the OpenAI Sites hosting environment.

## Android development

The Capacitor Android project is in [`mobile-app/`](mobile-app/).

```bash
cd mobile-app
npm install
npm test
npm run android:apk
```

The debug APK is generated at:

```text
mobile-app/android/app/build/outputs/apk/debug/app-debug.apk
```

A Play Store release requires a securely stored production signing key and an Android App Bundle (`.aab`).

## Content note

The site preserves Noori's religious material and Barelvi Sunni theological identity. Publication and recording rights remain with their respective owners and source organisations.
