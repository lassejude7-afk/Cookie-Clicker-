# 🏍️ Moto Sim – Motorrad-Simulator

3D-Motorrad-Simulator im Browser mit Anmeldung, Lobby/Showroom, Münzen und **100 Motorrädern** zum Kaufen.

## Spielen
Einfach `index.html` im Browser öffnen (Doppelklick genügt – kein Server nötig).

## Features
- **Anmeldung** mit beliebigem Namen und Passwort – ein neuer Name legt automatisch ein Konto an (Spielstand wird lokal im Browser gespeichert)
- **Admin-Panel** für das Konto „Lassepro“: Münzen setzen/geben, alle Motorräder freischalten, Münz-Multiplikator, Startguthaben, Spieler verwalten
- **Lobby mit 3D-Showroom**: Motorrad drehen (ziehen) und zoomen (Mausrad)
- **Händler mit 100 Motorrädern** in 12 Klassen: Roller, Naked Bike, Sport, Supersport, Cruiser, Chopper, Enduro, Motocross, Touring, Café Racer, Scrambler, Hyperbike
- **Münzen verdienen**: Münzen auf der Strecke, Runden, Bestzeiten, Tempo, Wheelies, täglicher Bonus
- **Realistische Fahrphysik**: Leistung, Gewicht, Luftwiderstand, Schräglage, Grip, Gelände, Automatikgetriebe
- **Grafik**: Echtzeit-Schatten, Reflexionen, physikalischer Himmel, Tag / Abend / Nacht (mit Scheinwerfer)
- **Motorsound** (synthetisch), Minikarte, Rundenzeiten, 3 Kameras, Gamepad- und Touch-Steuerung

## Steuerung
| Taste | Aktion |
|---|---|
| W / ↑ | Gas |
| S / ↓ | Bremse (im Stand: rückwärts) |
| A / D bzw. ← / → | Lenken |
| Leertaste | Hinterradbremse |
| Shift | Wheelie |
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
| `src/bikes.js` | Daten der 100 Motorräder |
| `src/bikeModel.js` | 3D-Modelle der Motorräder + Fahrer |
| `src/world.js` | Strecke, Landschaft, Himmel, Münzen |
| `src/ride.js` | Fahrphysik, Kamera, HUD |
| `src/lobby3d.js` | Showroom in der Lobby |
| `src/main.js` | Anmeldung, Lobby, Händler |

Alle Marken und Modelle sind frei erfunden. 3D-Engine: [three.js](https://threejs.org) (MIT, liegt in `vendor/`).
