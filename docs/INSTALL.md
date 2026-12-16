# Installing CineLane (APK from GitHub)

> The first public release is not available yet. These steps apply once it appears under **Releases**.
> When CineLane is available on Google Play, installing from Play is the easiest option and gives automatic updates.

## 1. Download

From the latest release, download:
- `CineLane-<version>.apk`
- `SHA256SUMS.txt`

Only download CineLane from `github.com/KA-Development-NL/cinelane-releases` (or Google Play). Other sites are not ours.

## 2. Verify (recommended)

**Windows (PowerShell):** `Get-FileHash .\CineLane-1.0.0.apk -Algorithm SHA256`
**macOS / Linux:** `shasum -a 256 CineLane-1.0.0.apk`

The value must match the line in `SHA256SUMS.txt`. Advanced: `apksigner verify --print-certs` must show the signing certificate

```
SHA-256: 17:39:D3:4B:FE:A0:10:86:21:33:05:97:A0:34:74:F3:6C:18:C0:69:DB:1D:89:00:9C:AA:5E:F0:44:11:20:A2
```

If anything differs, do not install the file and report it via SECURITY.md.

## 3. Install on your phone

1. Open the APK on your phone (Files / Downloads).
2. Android asks whether your browser or file app may install apps: allow it **for this app only**, then go back.
3. Tap **Install**. Afterwards you can turn the permission off again.

Updates: install the newer APK over the old one; your settings stay. CineLane can optionally tell you about new releases
(*Settings → Updates*, off by default). It never downloads or installs anything by itself.

## 4. Android Auto (optional)

Android Auto only shows media apps that were installed from Google Play, unless you allow other sources:

1. Open **Android Auto settings** on your phone (Settings → Connected devices → Android Auto, or the Android Auto app).
2. Scroll to **Version** and tap it about 10 times; confirm to enable developer settings.
3. Menu (⋮) → **Developer settings** → enable **Unknown sources**.
4. Connect to your car. CineLane appears in the list of media apps (*Customize launcher* if it is hidden).

Developer settings are meant for testing; leave everything else unchanged. This step is not needed for the Google Play version.

## Uninstall

Long-press CineLane → App info → Uninstall. Everything CineLane stored is removed with it.
