# Paceometer

Tacho für Fahrrad und Auto, der statt km/h die Zeit pro Strecke zeigt: Minuten pro km (Fahrrad) bzw. Minuten pro 10 km (Auto). Die Skala ist gleichmäßig in Zeit eingeteilt. Dadurch sieht man direkt, dass 100 → 130 km/h auf 10 km nur 1:23 min spart, 30 → 50 km/h dagegen 8 min.

## Funktionen

- Rundinstrument mit Pace außen und km/h innen, Nadel mit ruhiger Dämpfung
- Bordcomputer: Strecke, Fahrzeit (nur in Bewegung), Ø-Pace, Ø-Tempo, Ø-Marke am Zifferblatt
- Ziel: Entfernung eingeben, Ankunftszeit beim aktuellen Tempo und Zeitgewinn bei +5/+10 km/h
- Tag- (LCD-Optik, sonnentauglich) und Nachtmodus, Vollbild, Display bleibt an (Wake Lock)
- PWA: auf dem Startbildschirm installierbar, läuft danach auch ohne Netz
- Demo ohne GPS: `index.html#demo` oder Menü › „Demo starten“

## Warum https nötig ist

Chrome gibt den Standort nur an Seiten heraus, die über https (oder `localhost`) geladen werden. Eine lokal geöffnete Datei (`file://`, Android: `content://`) bekommt ihn nie, Chrome meldet dann ohne Rückfrage „User denied Geolocation“. Die App erkennt das und erklärt es.

## Lokal testen

```sh
python3 -m http.server 8765
# dann http://localhost:8765/ bzw. http://localhost:8765/#demo
```

## Veröffentlichen

Der Ordner ist eine statische Seite ohne Build-Schritt, z. B. für GitHub Pages. Nach Änderungen in `sw.js` die `VERSION` hochzählen, sonst liefert der Offline-Speicher die alte Fassung aus.

## Schrift

Barlow und Barlow Semi Condensed von Jeremy Tribby, SIL Open Font License 1.1 (`fonts/OFL.txt`).
