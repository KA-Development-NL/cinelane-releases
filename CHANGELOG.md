# Changelog

All notable changes to CineLane. Format: [Keep a Changelog](https://keepachangelog.com/), versions: [SemVer](https://semver.org/).

## [2.0.0] — in development (not available yet)

"Made for the car".

### Added
- Car tabs rebuilt around driving: *Continue* (Trip mix + everything you were halfway through), *Radio*, *Podcasts* (news first), *Library*.
- Radio: 38 curated Dutch and Flemish stations (HTTPS streams, highest available bitrate), grouped by genre, favourites, voice search.
- Podcasts and news: follow podcasts (search through the public Apple Podcasts directory), pick a news source (BNR, NRC, NOS, VRT NWS or none);
  feeds refresh every 4 hours; offline episodes over Wi-Fi only (switchable); 30-second skips and playback speed for spoken audio.
- Trip mix of 20, 40 or 60 minutes.
- Keep watching as audio: a video started on the phone continues in the car as sound only.
- Navidrome / Subsonic music server: password encrypted with the Android Keystore, salted one-time tokens per request.
- Cars with Google built-in (Android Automotive OS): video on the car screen only while the car's own driving restrictions allow it,
  and on passenger displays the car reports; when the car revokes video, playback continues as sound or pauses (your choice).

### Changed
- Privacy policy and safety text version 2 will ship with 2.0 (new network contacts: broadcasters, podcast publishers,
  Apple Podcasts search, your own music server). The texts in `docs/legal` describe 1.0.0 until 2.0 is released.

### Not included
- Video in Android Auto while driving, for anyone. Plex. Audiobook chapters.

## [1.0.0] — 2026-12-19

First release, published on GitHub on 19 December 2026 (built from release candidate `v1.0.0-rc.4`).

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
