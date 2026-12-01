<p align="center"><img src="icons/icon-512.png" width="180" alt="paceometer logo"></p>

# Paceometer

Tacho für Fahrrad und Auto, der statt km/h die Zeit pro Strecke zeigt: Minuten pro km
beim Fahrrad, Minuten pro 10 km beim Auto. Läuft als Web-App in Chrome auf Android:
**https://liebi-labs.github.io/paceometer/**

![Zwei Ansichten aus der Demo: Fahrrad im Nachtmodus und Auto im Tagmodus, jeweils mit Zifferblatt, Bordcomputer und Ankunftszeit](screenshots/ansichten.png)

**Stand 0.1.0 (01.12.2026):** Zifferblatt, Bordcomputer, Ziel mit Ankunftszeit, Tag- und
Nachtmodus, als App installierbar. Auf einem echten Handy mit echtem GPS noch nicht
erprobt. Was sich je Version geändert hat, steht in [CHANGELOG.md](CHANGELOG.md).

## Die Idee

Die Skala ist gleichmäßig in Zeit eingeteilt, nicht in km/h. Dadurch rücken hohe
Geschwindigkeiten eng zusammen, und man sieht direkt, was schneller fahren bringt:
Von 100 auf 130 km/h spart man auf 10 km nur 1:23 min, von 30 auf 50 km/h dagegen
8 min. Mit dem Rad bringt der Schritt von 15 auf 20 km/h eine Minute pro km, von 30 auf
35 km/h nur noch 17 s.

## Funktionen

- Rundinstrument: außen Pace, innen klein die km/h, Nadel mit ruhiger Dämpfung
- Bordcomputer: Strecke, Fahrzeit (nur in Bewegung), Ø-Pace, Ø-Tempo und eine Ø-Marke am
  Zifferblatt; nach 4 Stunden Pause beginnt eine neue Fahrt
- Ziel: Entfernung eingeben, dann zeigt es die Ankunftszeit beim aktuellen Tempo und was
  5 km/h (Fahrrad) bzw. 10 km/h (Auto) mehr bringen würden
- Tagmodus in LCD-Optik (gut lesbar in der Sonne), Nachtmodus mit bernsteinfarbener
  Beleuchtung, Vollbild, Display bleibt an
- Als App installierbar, läuft danach auch ohne Netz
- Demo ohne GPS: Menü › „Demo starten“ oder die Adresse mit `#demo` am Ende

## Auf dem Handy einrichten

1. https://liebi-labs.github.io/paceometer/ in Chrome öffnen, „Start“ tippen, Standort
   erlauben.
2. Im Chrome-Menü „Zum Startbildschirm hinzufügen“ bzw. „App installieren“ wählen. Dann
   startet das Paceometer im Vollbild.

## Warum https nötig ist

Chrome gibt den Standort nur an Seiten heraus, die über https (oder `localhost`) geladen
werden. Eine lokal geöffnete Datei (`file://`, auf Android `content://`) bekommt ihn nie;
Chrome meldet dann ohne Rückfrage „User denied Geolocation“. Die App erkennt das und
erklärt es. Deshalb liegt sie auf GitHub Pages, und deshalb ist dieses Repo öffentlich:
Im kostenlosen Plan gibt es Pages nur für öffentliche Repos.

## Entwickeln

Statische Seite ohne Build-Schritt. Lokal testen:

```sh
python3 -m http.server 8765
# dann http://localhost:8765/ bzw. http://localhost:8765/#demo
```

- Ein Push auf `main` veröffentlicht über GitHub Pages.
- Bei Änderungen an der App `VERSION` in `sw.js` hochzählen, sonst liefert der
  Offline-Speicher der installierten App die alte Fassung.
- Das Bild oben erzeugt `node dev/make-readme-image.mjs` (braucht Node ab 22 und
  Google Chrome). Es startet ein eigenes Headless-Chrome mit leerem Profil und
  fotografiert die Demo, zeigt also nichts vom eigenen Rechner.

## Schrift

Barlow und Barlow Semi Condensed von Jeremy Tribby, SIL Open Font License 1.1
(`fonts/OFL.txt`).
