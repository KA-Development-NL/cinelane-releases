# Compatibility matrix

Status of CineLane 1.0.0 (catalog of 104 known apps verified on Google Play: 2026-12-17).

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
| Suggest other media apps from what they declare | Proven (emulator, Android 9) | — | Automated device test with stand-in apps |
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
| Videoland | `nl.rtl.videoland.v2` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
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
| Paramount+ | `com.cbs.app` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Peacock | `com.peacocktv.peacockandroid` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Hulu | `com.hulu.plus` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Rakuten TV | `tv.wuaki` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Tubi | `com.tubitv` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Kanopy | `com.kanopy` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Curiosity Stream | `com.curiosity.curiositystream` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| BritBox | `com.britbox.us` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Streamz | `be.dpgmedia.streamz` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Globoplay | `com.globo.globotv` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| JioHotstar | `in.startv.hotstar` | Video | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| KPN TV+ | `com.kpn.epg` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Ziggo GO | `com.lgi.ziggotv` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NPO Start | `nl.uitzendinggemist` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NLZIET | `nl.nlziet` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NOS | `nl.nos.app` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| VRT MAX | `be.vrt.vrtnu` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| CANAL+ | `com.canal.android.canal` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Sky Go (UK) | `com.bskyb.skygo` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Sky Go (DE) | `de.sky.bw` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| BBC iPlayer | `bbc.iplayer.android` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| ITVX | `air.ITVMobilePlayer` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Channel 4 | `com.channel4.ondemand` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| ZDF | `com.zdf.android.mediathek` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Joyn | `de.prosiebensat1digital.seventv` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| france.tv | `fr.francetv.pluzz` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| ARTE | `tv.arte.plus7` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| SVT Play | `se.svt.android.svtplay` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NRK TV | `no.nrk.tv` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Yle Areena | `com.yle.webtv` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| TV 2 Play | `no.tv2.sumo` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| VTM GO | `be.vmma.vtm.zenderapp` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Play (BE) | `be.goplay.app` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| waipu.tv | `de.exaring.waipu` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Zattoo | `com.zattoo.player` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Sunrise TV | `com.lgi.upcch` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Movistar Plus+ | `es.plus.yomvi` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| atresplayer | `com.a3.sgt` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| YouTube TV | `com.google.android.apps.youtube.unplugged` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Sling TV | `com.sling` | TV | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| F1 TV | `com.formulaone.production` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| DAZN | `com.dazn` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Fubo | `com.fubo.firetv.screen` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| ESPN | `com.espn.score_center` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Eurosport | `com.eurosport` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Sky Sports | `com.bskyb.sportnews` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| FOX Sports | `com.foxsports.android` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| UEFA.tv | `com.uefa.uefatv` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NBA | `com.nbaimd.gametime.nba2011` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NFL | `com.gotv.nflgamecenter.us.lite` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NHL | `com.nhl.gc1112.free` | Sports | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Spotify | `com.spotify.music` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| YouTube Music | `com.google.android.apps.youtube.music` | Music | Proven | Not tested | Not supported | Not supported | Depends on the app | Detected (instrumented test + manual, emulator API 37, 16-12-2026) |
| Apple Music | `com.apple.android.music` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Deezer | `deezer.android.app` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| TIDAL | `com.aspiro.tidal` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Amazon Music | `com.amazon.mp3` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| SoundCloud | `com.soundcloud.android` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Qobuz | `com.qobuz.music` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Pandora | `com.pandora.android` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| JioSaavn | `com.jio.media.jiobeats` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Gaana | `com.gaana` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Plexamp | `tv.plex.labs.plexamp` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Finamp | `com.unicornsonlsd.finamp` | Music | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| TuneIn Radio | `tunein.player` | Radio & podcasts | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| iHeart | `com.clearchannel.iheartradio.controller` | Radio & podcasts | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| radio.net | `de.radio.android` | Radio & podcasts | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| ARD Sounds | `de.ard.audiothek` | Radio & podcasts | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Pocket Casts | `au.com.shiftyjelly.pocketcasts` | Radio & podcasts | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Podcast Addict | `com.bambuna.podcastaddict` | Radio & podcasts | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Audible | `com.audible.application` | Audiobooks | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Storytel | `grit.storytel.app` | Audiobooks | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| BookBeat | `com.bookbeat.android` | Audiobooks | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Kobo | `com.kobobooks.android` | Audiobooks | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Libby | `com.overdrive.mobile.android.libby` | Audiobooks | Not tested | Not tested | Not supported | Not supported | Depends on the app | — |
| Plex | `com.plexapp.android` | Media server | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Jellyfin | `org.jellyfin.mobile` | Media server | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Emby | `com.mb.android` | Media server | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Findroid | `dev.jdtech.jellyfin` | Media server | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Kodi | `org.xbmc.kodi` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| VLC | `org.videolan.vlc` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| MX Player | `com.mxtech.videoplayer.ad` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Just Player | `com.brouken.player` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| NOVA Video Player | `org.courville.nova` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Stremio | `com.stremio.one` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Poweramp | `com.maxmpz.audioplayer` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |
| Symfonium | `app.symfonik.music.player` | Player | Not tested | Not tested | Not supported | Future rollout | Depends on the app | — |

Notes
- *Opens on car screen via CineLane* is **Not supported** for every app: Android Auto does not allow one app to open another on the car display.
- The app's own Android Auto support is read on the user's phone from the app's manifest (`com.google.android.gms.car.application`) and shown in CineLane's compatibility centre; it can change with every app update.
- Package names were verified against Google Play listings; they can change. The catalog is shipped with the app and updated with releases.
