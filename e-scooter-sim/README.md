# 🛴 E-Scooter City Simulator

3D-Browser-Spiel (Three.js): Fahr mit einem E-Scooter durch eine Stadt, verdiene Geld pro Meter
und kassiere mit **Wheelies** einen Multiplikator bis **×10**.

## Starten

Das Spiel nutzt JavaScript-Module, deshalb braucht es einen kleinen lokalen Webserver
(einfaches Doppelklicken auf `index.html` funktioniert nicht):

```bash
cd e-scooter-sim
python3 -m http.server 8000
# dann im Browser öffnen: http://localhost:8000
```

(Alternativ: `npx serve .`)

## Steuerung

| Taste | Aktion |
|---|---|
| W / ↑ | Gas |
| S / ↓ | Bremsen (fängt auch einen zu steilen Wheelie ab) |
| A / D, ← / → | Lenken |
| Leertaste | Wheelie – antippen, um den Balken im grünen Bereich zu halten |
| C | Kamera wechseln (Verfolger / Nah / Ego-Perspektive) |
| G | Garage (Scooter kaufen und wechseln) |
| R | Neustart am Skatepark |
| M / H | Ton an/aus / Hilfe ein-/ausblenden |
| Maus ziehen | Kamera drehen |

Auf dem Handy gibt es Touch-Buttons.

## Spielmechanik

- **Geld:** 0,25 € pro gefahrenem Meter.
- **Wheelie:** Während eines Wheelies steigt der Multiplikator (bis ×10, plus Scooter-Bonus).
  Das Wheelie-Geld wird erst beim sauberen Aufsetzen ausgezahlt – bei einem Sturz ist es weg!
- **Sprünge:** Rampen im Skatepark (Startpunkt) geben Air-Time-Bonus.
- **Akku:** Leert sich beim Fahren. An grünen ⚡-Ladestationen stehen bleiben zum Aufladen.
- **Unfälle:** Autos, Fußgänger und Wände – Vorsicht!
- Spielstand wird automatisch im Browser gespeichert (localStorage).

## Scooter

| Marke | Modell | Preis | Speed |
|---|---|---|---|
| Xiaomi | Electric Scooter 4 Lite | gratis | 25 km/h |
| Segway | Ninebot Max G30 | 1.200 € | 30 km/h |
| Xiaomi | Electric Scooter 4 Ultra | 2.800 € | 35 km/h |
| Kukirin | G2 Max | 5.500 € | 45 km/h |
| Segway | SuperScooter GT2 | 16.000 € | 70 km/h |
| Kukirin | G4 Max | 32.000 € | 80 km/h |

Die Modelle sind vereinfachte, prozedural erzeugte Nachbauten – keine offiziellen Markenmodelle.

## Code-Struktur (zum gemeinsamen Weiterentwickeln)

| Datei | Inhalt |
|---|---|
| `js/main.js` | Renderer, Spieler-Physik, Wheelie-Logik, Kamera, HUD, Garage |
| `js/scooters.js` | Scooter-Daten (`SCOOTERS`) und 3D-Modelle – neue Scooter hier hinzufügen |
| `js/human.js` | Fahrer/Fußgänger-Modell mit IK-Posen |
| `js/world.js` | Stadtgenerator: Straßen, Gebäude, Bäume, Skatepark, Ladestationen |
| `js/traffic.js` | Autoverkehr und Fußgänger |
| `js/audio.js` | Synthetische Sounds (Motor, Wind, Effekte) |
| `vendor/three/` | Three.js r170 (MIT-Lizenz) |
