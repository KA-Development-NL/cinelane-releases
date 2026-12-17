# Privacyverklaring

**Concept, versie 1 (16 december 2026). Nog te beoordelen door KA Development.**

CineLane is een Android-app van KA Development. Deze verklaring legt uit wat CineLane doet met informatie op je telefoon. Kort gezegd: CineLane heeft geen account, geen CineLane-server, geen advertenties en geen analytics.

## Wat op je telefoon blijft

- **Je instellingen**, zoals thema, taal, sortering en startscherm.
- **Je appkeuzes**: welke entertainment-apps je in CineLane beheert, favorieten, eigen namen, verborgen apps en volgorde.
- **Laatst geopende apps**, alleen als je die instelling aan laat. Je kunt dit altijd uitzetten of wissen.
- **Verwijzingen naar mediabestanden die je zelf hebt gekozen**, en waar je bent gestopt met afspelen.
- **Het adres en de gebruikersnaam van je Jellyfin-server**, als je er een koppelt. Het inlogtoken is versleuteld met de Android Keystore.

Niets hiervan wordt naar KA Development of iemand anders gestuurd.

## Geïnstalleerde apps herkennen

Om je streamingapps te tonen, vraagt CineLane aan Android of een vaste lijst bekende entertainment-apps is geïnstalleerd, en leest het hun naam, icoon, versie en of ze Android Auto-ondersteuning aangeven. Om media-apps voor te stellen die niet op die lijst staan, vraagt CineLane Android ook welke apps aangeven dat ze een tv-app zijn, een mediabibliotheek aanbieden of video- of audiobestanden openen, en kijkt het naar de categorie die die apps zichzelf geven. Zo'n voorstel wordt pas toegevoegd als jij erop tikt. Bekende apps van de lijst worden automatisch toegevoegd, tenzij je dat in Instellingen uitzet. Voeg je zelf een app toe, dan toont CineLane de apps die je vanaf je startscherm kunt openen, zodat je er een kunt kiezen. Deze lijsten worden alleen op je telefoon gelezen, nooit volledig opgeslagen, nooit geüpload en nooit gedeeld. CineLane gebruikt de machtiging voor "alle geïnstalleerde pakketten" niet.

## Internetgebruik

CineLane gebruikt internet alleen in deze gevallen, en alleen als jij ze start:

- **Je eigen Jellyfin-server.** CineLane praat rechtstreeks met het serveradres dat je invult, om in te loggen en je media te streamen. Een eventueel wachtwoord gaat één keer naar je eigen server en wordt nooit bewaard.
- **Updatecontrole.** Zet je die aan (standaard uit) of tik je op "Op updates controleren", dan vraagt CineLane GitHub (api.github.com) naar de nieuwste openbare versie. GitHub ontvangt een gewoon webverzoek, inclusief je IP-adres, onder de eigen privacyverklaring van GitHub. CineLane stuurt geen identificatiegegevens mee.

Een streamingapp openen gebeurt op je telefoon en wordt volledig door die app afgehandeld.

Heb je CineLane via Google Play geïnstalleerd, dan vraagt CineLane bij het openen aan de Play Store-app op je telefoon of er een nieuwere versie is. Downloaden begint pas als je in Instellingen op de update tikt en wordt door Google Play geregeld onder het eigen privacybeleid van Google; CineLane voegt zelf geen gegevens toe.

## Wat CineLane nooit doet

- Het vraagt nooit om wachtwoorden van Netflix, Disney+, HBO Max, KPN of andere streamingdiensten, en leest of kopieert nooit hun sessies.
- Het verzamelt geen locatie, contacten, foto's of andere persoonsgegevens.
- Het bevat geen advertentie-SDK's, trackers of analytics.
- Het maakt geen schermopnames.
- Het verkoopt of deelt geen persoonsgegevens.

## Back-ups en rapporten

- **CineLane-back-up.** Je kunt je instellingen en appkeuzes als bestand opslaan. Daarin staan geen wachtwoorden, tokens, mediabestanden of servergegevens. Jij bepaalt waar het bestand heen gaat.
- **Android-back-up.** CineLane doet niet mee aan Google-cloudback-up. Bij een directe overzetting van telefoon naar telefoon kunnen je instellingen mee, het versleutelde inlogtoken nooit.
- **Diagnoserapport.** Wordt alleen gemaakt als je erom vraagt, eerst aan jou getoond, en alleen gedeeld als jij het deelt. Het bevat geen wachtwoorden, tokens, serveradressen, bestandsnamen of locatie.

## Machtigingen

- **Internet**: alleen voor de gevallen hierboven.
- **Voorgrondservice / media afspelen en wake lock**: om audio door te laten spelen met het scherm uit en mediabediening te tonen, ook in Android Auto.

CineLane vraagt geen opslagmachtiging: je geeft per bestand toegang via de bestandskiezer van Android.

## Jouw controle

In Instellingen kun je geschiedenis wissen, apps verwijderen, Jellyfin ontkoppelen, instellingen herstellen of alle CineLane-gegevens wissen. Als je CineLane verwijdert, verdwijnt alles wat het op je telefoon had opgeslagen.

## Kinderen

CineLane is een algemene hulpapp en niet op kinderen gericht. Het verwerkt geen persoonsgegevens op een server.

## Wijzigingen

Verandert deze verklaring wezenlijk, dan toont CineLane de nieuwe versie en vraagt het je die te accepteren.

## Contact

Vragen over privacy: gebruik het supportkanaal onder "Ondersteuning" in de app (de openbare CineLane-issuetracker op GitHub). KA Development publiceert nog geen apart e-mailadres voor privacy.
