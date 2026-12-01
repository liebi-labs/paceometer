# Änderungen

Neueste Version oben. Zu jeder Version gibt es im Repo einen Tag (`v0.1.0` usw.).

## 0.1.0 (01.12.2026)

- Erste Version. Rundinstrument mit Pace außen (Fahrrad: min/km, Auto: min/10 km) und
  km/h innen. Die Skala ist gleichmäßig in Zeit eingeteilt.
- Die Geschwindigkeit kommt aus dem GPS-Tempo des Geräts. Fehlt es, rechnet die App sie
  aus den Positionen der letzten Sekunden. Unter 3 km/h (Fahrrad) bzw. 5 km/h (Auto)
  zeigt sie „Stillstand“.
- Bordcomputer mit Strecke, Fahrzeit, Ø-Pace und Ø-Tempo. Die Werte überstehen ein
  Neuladen; nach 4 Stunden Pause beginnt eine neue Fahrt.
- Ziel: Entfernung eingeben, dann zeigt die App die Ankunftszeit und den Zeitgewinn bei
  5 bzw. 10 km/h mehr.
- Tag- und Nachtmodus, Vollbild, Display bleibt an. Als App installierbar und danach auch
  ohne Netz nutzbar.
- Wird die Seite als Datei geöffnet, erklärt sie, warum Chrome den Standort verweigert
  („User denied Geolocation“). Bei gesperrter Freigabe nennt sie die Schritte zum
  Freigeben.

Für die Entwicklung:

- `dev/make-readme-image.mjs` erzeugt das Bild für die README aus der Demo, in einem
  eigenen Headless-Chrome ohne Reste vom eigenen Rechner.
- Die Adresse mit `#demo` am Ende startet direkt die Demo, ohne Standortabfrage.
