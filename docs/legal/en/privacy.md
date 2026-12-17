# Privacy Policy

**Draft, version 1 (16 December 2026). Pending review by KA Development.**

CineLane is an Android app made by KA Development. This policy explains what CineLane does with information on your phone. In short: CineLane has no account, no CineLane server, no advertising and no analytics.

## What stays on your phone

- **Your settings**, such as theme, language, sort order and start screen.
- **Your app choices**: which entertainment apps you manage in CineLane, favourites, custom names, hidden apps and order.
- **Recently opened apps**, only if you leave this setting on. You can turn it off or clear it at any time.
- **Links to media files you picked yourself**, and where you stopped playing them.
- **Your Jellyfin server address and user name**, if you connect one. The sign-in token is encrypted with the Android Keystore.

None of this is sent to KA Development or anyone else.

## Recognising installed apps

To show your streaming apps, CineLane asks Android whether a fixed list of known entertainment apps is installed, and reads their name, icon, version and whether they declare Android Auto support. To suggest media apps that are not on that list, CineLane also asks Android which apps declare that they are a TV app, offer a media library or open video or audio files, and looks at the category those apps give themselves. Such a suggestion is only added when you tap it. Known apps from the list are added automatically, unless you turn that off in Settings. When you add an app by hand, CineLane shows the apps that can be opened from your home screen so you can pick one. These lists are read on your phone only. They are never stored in full, never uploaded and never shared. CineLane does not use the "all installed packages" permission.

## Internet use

CineLane uses the internet only in these cases, and only when you start them:

- **Your own Jellyfin server.** CineLane talks directly to the server address you enter, to sign in and to stream your media. The password, if you use one, is sent once to your own server and never stored.
- **Update check.** If you turn it on (off by default) or tap "Check for updates", CineLane asks GitHub (api.github.com) for the latest public CineLane version. GitHub receives a normal web request, including your IP address, under GitHub's own privacy statement. CineLane sends no identifiers.

Opening a streaming app happens on your phone and is handled entirely by that app.

If you installed CineLane from Google Play, CineLane asks the Play Store app on your phone, when you open CineLane, whether a newer version exists. Downloading it starts only when you tap the update in Settings and is handled by Google Play under Google's own privacy policy; CineLane adds no data of its own.

## What CineLane never does

- It never asks for passwords of Netflix, Disney+, HBO Max, KPN or other streaming services, and never reads or copies their sessions.
- It does not collect location, contacts, photos or other personal data.
- It contains no advertising SDKs, trackers or analytics.
- It does not record the screen.
- It does not sell or share personal data.

## Backups and reports

- **CineLane backup.** You can save your settings and app choices as a file. It contains no passwords, tokens, media files or server details. You decide where the file goes.
- **Android backup.** CineLane opts out of Google cloud backup. A direct phone-to-phone transfer may copy your settings, never the encrypted sign-in token.
- **Diagnostics report.** Only created when you ask for it, shown to you first, and only shared if you share it yourself. It contains no passwords, tokens, server addresses, file names or location.

## Permissions

- **Internet**: only for the cases above.
- **Foreground service / media playback and wake lock**: to keep your audio playing with the screen off and to show media controls, including in Android Auto.

CineLane asks no storage permission: you grant access per file through Android's file picker.

## Your control

You can clear history, remove apps, disconnect Jellyfin, reset settings or erase all CineLane data in Settings. Uninstalling CineLane removes all data it stored on your phone.

## Children

CineLane is a general utility and is not directed at children. It processes no personal data on a server.

## Changes

If this policy changes materially, CineLane will show the new version and ask you to accept it.

## Contact

Questions about privacy: use the support channel described under "Support" in the app (the public CineLane issue tracker on GitHub). KA Development does not yet publish a separate privacy email address.
