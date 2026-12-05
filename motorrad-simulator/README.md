# 🏁 Moto Sim – Fahr-Simulator

3D-Fahr-Simulator im Browser mit Anmeldung, Lobby/Showroom, Münzen, **218 Fahrzeugen**, **30 Leveln**, **11 Strecken**, Rennen gegen KI und **Online-Rennen mit Freunden**.

## Spielen
- **Offline:** Einfach `index.html` im Browser öffnen (Doppelklick genügt – kein Server nötig). Rennen gegen KI gehen immer.
- **Online mit Freunden:** Nur in der geteilten Claude-Version (Artefakt-Link). Freunde öffnen den Link (sie müssen bei Claude angemeldet und eingeladen sein), gehen auf **🌐 Online** und treten dem öffentlichen Server bei oder geben den Code deines privaten Servers ein.

## Features
- **Anmeldung** mit beliebigem Namen und Passwort – ein neuer Name legt automatisch ein Konto an (Spielstand wird lokal im Browser gespeichert)
- **Admin-Panel** für das Konto „Lassepro“: Münzen setzen/geben, alle Fahrzeuge freischalten, Münz-Multiplikator, Startguthaben, Spieler verwalten
- **218 Fahrzeuge** in 4 Kategorien:
  - 🏍️ **120 Motorräder** in 14 Klassen (Roller, Naked, Sport, Supersport, Cruiser, Chopper, Enduro, Motocross, Touring, Café Racer, Scrambler, Hyperbike, Supermoto, Elektro)
  - 🚗 **55 Autos**: Kleinwagen, Limousine, SUV, Pickup, Muscle-Car, Sportwagen, Supersportwagen, Rallye, Oldtimer, Elektroauto, Formelwagen
  - 🛴 **15 E-Scooter** (normal und Power)
  - 🚲 **28 Fahrräder**: Stadtrad, Mountainbike, Rennrad, E-Mountainbike, BMX
- **🎯 Level-Modus**: 30 Level, die immer länger und kurviger werden. Schaffe eine Runde im Zeitlimit → bis zu 3 Sterne, Münzen und das nächste Level wird freigeschaltet
- **11 freie Strecken**: Alpenring, Stadtkurs, Wüsten-Rallye, Waldweg, Schneepass (wenig Grip!), Kartbahn, Canyon-Run, Hafenstadt, Gletscher, Hügelland, Seenrunde
- **Rennen gegen KI**: 5 Gegner mit ähnlichen Fahrzeugen, Countdown, Platzierung, Preisgeld (600 / 350 / 200 / 100 🪙)
- **Online**: öffentlicher Server + private Server mit 5-stelligem Code; der Host wählt Strecke, Runden und Tageszeit und startet das Rennen für alle; man sieht die anderen mit Namensschild
- **Wheelies** mit allen Zweirädern (Motorrad, E-Scooter, Fahrrad) – nicht mit Autos
- **Freie Kamera**: Maus/Finger ziehen dreht die Kamera um das Fahrzeug, Mausrad zoomt bis weit raus, **V** zeigt die ganze Welt von oben
- **Fahrphysik** je Fahrzeugtyp: Zweiräder mit Schräglage, Autos mit Lenkung, Grip-Grenze und Handbremsen-Drift
- **Grafik**: Echtzeit-Schatten, Reflexionen, physikalischer Himmel, Tag / Abend / Nacht (mit Scheinwerfer)
- **Sound**: Motor, Elektro-Surren, Fahrrad-Freilauf (alles synthetisch), Minikarte, 3 Kameras, Gamepad- und Touch-Steuerung

## Steuerung
| Taste | Aktion |
|---|---|
| W / ↑ | Gas / Treten |
| S / ↓ | Bremse (im Stand: rückwärts) |
| A / D bzw. ← / → | Lenken |
| Leertaste | Hinterradbremse / Handbremse (Auto: Drift) |
| Shift | Wheelie (nicht mit Autos) |
| Maus ziehen / Q / E | Kamera drehen |
| Mausrad | Zoomen |
| V | Weltansicht |
| X | Kamera zurücksetzen |
| C | Kamera wechseln |
| R | Zurück auf die Strecke |
| M | Ton an/aus |
| Esc | Pause |

## Zusammen entwickeln
Der Quellcode liegt in `src/`. Nach Änderungen neu bauen:
```bash
npm install
npm run build     # erzeugt game.js
npm run watch     # baut automatisch bei jeder Änderung
```
| Datei | Inhalt |
|---|---|
| `src/bikes.js` | Daten der 120 Motorräder |
| `src/vehicles.js` | Autos, E-Scooter, Fahrräder + gemeinsame Physikwerte |
| `src/bikeModel.js` | 3D-Modelle der Motorräder + Fahrer |
| `src/vehicleModel.js` | 3D-Modelle der Autos, E-Scooter und Fahrräder |
| `src/tracks.js` | Strecken, Level-Generator und Landschafts-Themen |
| `src/world.js` | Strecke, Landschaft, Stadt, Wüste, Himmel, Münzen |
| `src/ride.js` | Fahrphysik, Rennen, KI-Gegner, Online-Mitspieler, Kamera, HUD |
| `src/net.js` | Online-Lobby und Server |
| `src/lobby3d.js` | Showroom in der Lobby |
| `src/main.js` | Anmeldung, Lobby, Händler, Online-Menü |

Alle Marken und Modelle sind frei erfunden. 3D-Engine: [three.js](https://threejs.org) (MIT, liegt in `vendor/`).
