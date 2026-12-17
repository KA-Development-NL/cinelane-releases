# Compatibility matrix

Status of CineLane 1.0.0 (catalog of known apps verified on Google Play: 2026-12-16).

## Status vocabulary

| Status | Meaning |
|---|---|
| **Proven** | Verified on a real device or emulator with a recorded test. |
| **Limited** | Works with conditions that are explained. |
| **Not supported** | Not possible with official Android / Android Auto features. |
| **Not tested** | Nobody has verified it yet. Not a claim that it works. |
| **Future rollout** | Depends on a Google platform rollout that CineLane cannot use today. |

## CineLane's own features

| Feature | Phone | Android Auto | Evidence |
|---|---|---|---|
| Detect known apps (package visibility) | Proven | — | Automated device test |
| Open an app from a tile | Proven | Not supported (Android Auto does not allow it) | Automated device test |
| Own audio playback + system media controls | Proven | Limited — not yet tested in a car or Desktop Head Unit | Manual and automated tests on an emulator |
| Media library browse and search (the interface Android Auto uses) | Proven | Not tested in a real head unit | Automated media-session tests |
| Voice search "play … on CineLane" | Proven on the phone (emulator) | Not tested | Phone tested; car needs a head unit test |
| Own video | Proven (phone only) | Not supported (blocked by design) | Automated tests |
| Video on the car screen while parked | — | Future rollout | Google partner program only |
| Jellyfin (Quick Connect / password) | Proven against a Jellyfin 12.4 test server (emulator) | Not tested | Sign-in both ways, streaming, disconnect, offline server message tested |
| Home-screen widget (favourites) | Proven (emulator, Android 9 and 17) | — | Placed, opens the app, follows favourite changes |
| Plex, Kodi, VLC | Opens the app | Depends on the app | — |
| Reconnect: restore place, never autoplay | Proven (automated) | Not tested in a car | Automated tests |

## Catalog apps

Columns: detected on a test device · opens on the phone from CineLane · opens on the car screen *from CineLane* ·
video on the car screen while parked · the app's **own** Android Auto support (shown live per phone in the app's compatibility centre).

| App | Package | Category | Detected | Opens on phone | Opens on car screen via CineLane | Parked video in the car | App's own Android Auto support | Evidence |
|---|---|---|---|---|---|---|---|---|
| Netflix | `com.netflix.mediaclient` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Disney+ | `com.disney.disneyplus` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| HBO Max | `com.wbd.stream` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Prime Video | `com.amazon.avod.thirdpartyclient` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| KPN TV+ | `com.kpn.epg` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Ziggo GO | `com.lgi.ziggotv` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Videoland | `nl.rtl.videoland.v2` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NPO Start | `nl.uitzendinggemist` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NLZIET | `nl.nlziet` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| SkyShowtime | `com.skyshowtime.skyshowtime.google` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Viaplay | `com.viaplay.android` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Pathé Thuis | `nl.pathe.thuis` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Apple TV | `com.apple.atve.androidtv.appletv` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Google TV | `com.google.android.videos` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| MUBI | `com.mubi` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| discovery+ | `com.discovery.discoveryplus.mobile` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Crunchyroll | `com.crunchyroll.crunchyroid` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Pluto TV | `tv.pluto.android` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| YouTube | `com.google.android.youtube` | Video | Proven | Proven | Not supported | Future rollout | Depends on the app | Detected + opened from a tile (instrumented test, emulator API 37, 16-12-2026) |
| YouTube Kids | `com.google.android.apps.youtube.kids` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Twitch | `tv.twitch.android.app` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| F1 TV | `com.formulaone.production` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| DAZN | `com.dazn` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NOS | `nl.nos.app` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| VRT MAX | `be.vrt.vrtnu` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Spotify | `com.spotify.music` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| YouTube Music | `com.google.android.apps.youtube.music` | Music | Proven | Not tested | Not supported | Not supported | Depends on the app | Detected (instrumented test + manual, emulator API 37, 16-12-2026) |
| Apple Music | `com.apple.android.music` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Deezer | `deezer.android.app` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| TIDAL | `com.aspiro.tidal` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Amazon Music | `com.amazon.mp3` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| SoundCloud | `com.soundcloud.android` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Audible | `com.audible.application` | Audiobooks | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Plex | `com.plexapp.android` | Media server | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Jellyfin | `org.jellyfin.mobile` | Media server | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Kodi | `org.xbmc.kodi` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| VLC | `org.videolan.vlc` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |

Notes
- *Opens on car screen via CineLane* is **Not supported** for every app: Android Auto does not allow one app to open another on the car display.
- The app's own Android Auto support is read on the user's phone from the app's manifest (`com.google.android.gms.car.application`) and shown in CineLane's compatibility centre; it can change with every app update.
- Package names were verified against Google Play listings; they can change. The catalog is shipped with the app and updated with releases.
