# Changelog

All notable changes to CineLane. Format: [Keep a Changelog](https://keepachangelog.com/), versions: [SemVer](https://semver.org/).

## [1.0.0] — 2026-12-16 (not yet published)

First release.

### Added
- **My apps**: automatic detection of 104 well-known entertainment apps from around the world (video, TV, sports, music, radio and podcasts,
  audiobooks, media servers, players) through Android package visibility; suggestions for other media apps from what they declare
  about themselves, never added without you; add any launcher app manually; favourites, own order, rename, hide, remove with undo;
  search, category filters, sorting, recently opened; launcher shortcuts for favourites.
- **Smart Launch**: opens apps with their own login and protection; clear messages when an app is missing, disabled or cannot be opened.
- **Media**: add your own audio and video through the system file picker (persistent, revocable access); Jellyfin server
  with Quick Connect or password (token encrypted with Android Keystore); audio player with seek, −10 s / +30 s.
- **Android Auto**: official media app with *Continue*, *Favourites*, *Audio* and *Jellyfin* tabs, search and voice search,
  system and steering-wheel controls. Never autoplays; video never appears on a car screen.
- **Voice search on the phone**: "play … on CineLane" through the Assistant plays your own matching audio.
- **Video player**: full screen in landscape.
- **Home-screen widget** with your favourite apps (light and dark, resizable); it follows your favourites right away and never refreshes on a timer.
- **Car safety**: passenger confirmation before video on the phone while a car is connected; video pauses when a car connects.
- **Compatibility centre** with honest statuses (*Proven, Limited, Not supported, Not tested, Future rollout*) per app.
- **Settings**: theme (system/dark/light), language (system/English/Dutch), reduce motion, start screen, history,
  backup & restore (validated, no secrets), reset, erase all data, opt-in update check via public GitHub releases; copies installed from Google Play
  use Google Play's own in-app update.
- **Diagnostics report**: created on the phone, sanitised (no passwords, tokens, addresses, file names or location), shared only by the user.
- Onboarding with privacy summary and required acceptance of terms and safety notice; draft legal texts in English and Dutch.
- Branding: mark, wordmark, adaptive and monochrome launcher icon, splash screen, Play graphics.

### Security
- No `QUERY_ALL_PACKAGES`, no accounts, no analytics, no ads. Cloud backup disabled; device-transfer only for settings.
- Plain HTTP allowed only to servers on the local network; system CAs only.
