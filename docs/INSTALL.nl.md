# CineLane installeren (APK van GitHub)

> De eerste openbare versie is nog niet beschikbaar. Deze stappen gelden zodra die onder **Releases** staat.
> Zodra CineLane in Google Play staat, is installeren via Play het makkelijkst en krijg je automatisch updates.

## 1. Downloaden

Download bij de nieuwste release:
- `CineLane-<versie>.apk`
- `SHA256SUMS.txt`

Download CineLane alleen via `github.com/KA-Development-NL/cinelane-releases` (of Google Play). Andere sites zijn niet van ons.

## 2. Controleren (aanbevolen)

**Windows (PowerShell):** `Get-FileHash .\CineLane-1.0.0.apk -Algorithm SHA256`
**macOS / Linux:** `shasum -a 256 CineLane-1.0.0.apk`

De uitkomst moet gelijk zijn aan de regel in `SHA256SUMS.txt`. Gevorderd: `apksigner verify --print-certs` moet dit certificaat tonen:

```
SHA-256: 17:39:D3:4B:FE:A0:10:86:21:33:05:97:A0:34:74:F3:6C:18:C0:69:DB:1D:89:00:9C:AA:5E:F0:44:11:20:A2
```

Wijkt iets af? Installeer het bestand dan niet en meld het via SECURITY.md.

## 3. Installeren op je telefoon

1. Open de APK op je telefoon (Bestanden / Downloads).
2. Android vraagt of je browser of bestandsapp apps mag installeren: sta dat **alleen voor die app** toe en ga terug.
3. Tik op **Installeren**. Daarna kun je die toestemming weer uitzetten.

Updates: installeer de nieuwere APK over de oude heen; je instellingen blijven bewaard. CineLane kan je desgewenst
op nieuwe versies wijzen (*Instellingen → Updates*, standaard uit). Het downloadt of installeert nooit zelf iets.

## 4. Android Auto (optioneel)

Android Auto toont alleen media-apps die uit Google Play komen, tenzij je andere bronnen toestaat:

1. Open de **Android Auto-instellingen** op je telefoon (Instellingen → Verbonden apparaten → Android Auto, of de Android Auto-app).
2. Scrol naar **Versie** en tik er ongeveer 10 keer op; bevestig om de ontwikkelaarsinstellingen aan te zetten.
3. Menu (⋮) → **Instellingen voor ontwikkelaars** → zet **Onbekende bronnen** aan.
4. Verbind met je auto. CineLane staat in de lijst met media-apps (via *Launcher aanpassen* als het verborgen is).

Ontwikkelaarsinstellingen zijn bedoeld om te testen; laat de rest ongewijzigd. Voor de Google Play-versie is deze stap niet nodig.

## Verwijderen

Houd CineLane ingedrukt → App-info → Verwijderen. Alles wat CineLane heeft opgeslagen gaat mee.
