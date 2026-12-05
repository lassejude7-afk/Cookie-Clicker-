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
| S / ↓ | Bremsen |
| A / D, ← / → | Lenken |
| Leertaste (halten) | Wheelie – hält die Balance automatisch |
| F | Vollbild |
| Q | Grafik: Ultra / Schnell |
| C | Kamera wechseln |
| G | Garage (Scooter kaufen und wechseln) |
| R | Neustart am Skatepark |
| N | Tag / Abend / Nacht |
| M / H | Ton an/aus / Steuerung anzeigen |
| Maus ziehen | Kamera drehen |

Auf dem Handy gibt es Touch-Buttons.

**Ohne Server spielen:** `E-Scooter-Simulator.html` einfach per Doppelklick öffnen.
Nach Code-Änderungen muss diese Datei neu gebaut werden (alles in eine Datei gebündelt, z. B. mit esbuild).

## 🌐 Mehrspieler

Über den Link auf claude.ai fahren alle, die das Spiel gleichzeitig offen haben, zusammen in derselben Stadt
(Namen über den Köpfen, Spielerliste mit Kontostand, Punkte auf der Minikarte). Dafür muss das Spiel auf
claude.ai mit den Freunden geteilt werden, und sie müssen bei claude.ai angemeldet sein.
Die heruntergeladene Einzeldatei läuft als Einzelspieler.

## Spielmechanik

- **Geld:** 1,50 € pro Meter. 💵 Geldscheine (150–1.000 €) und 💰 Goldmünzen (2.500–7.500 €)
  liegen überall auf den Straßen – erkennbar an den Lichtsäulen. Im Wheelie eingesammelt = doppelter Wert!
- **Wheelie:** Leertaste halten. Der Multiplikator steigt bis ×25 (plus Scooter-Bonus bis ×3).
- **Sprünge:** Rampen im Skatepark geben Air-Time-Bonus.
- **Akku:** An grünen ⚡-Stationen stehen bleiben zum Aufladen.
- Spielstand wird automatisch im Browser gespeichert.

## Scooter (40 Modelle, 22 Marken)

Xiaomi (4 Lite, 4 Pro, 4 Ultra) · Segway-Ninebot (E2 Plus, Max G30, P100, GT2) · Kukirin (G2 Pro, G2 Max, G4 Max) ·
Joyor (A5, Y10, S10-S) · NIU (KQi3 Pro) · Hiboy (S2 Pro) · Navee (N65) · Apollo (Phantom V3) · Vsett (10+) ·
Kaabo (Mantis 10 Pro, Wolf Warrior 11) · Dualtron (Thunder 3, X Limited) · Inokim (OX Super) · Unagi (Model One) ·
Xiaomi 5 Pro · Segway F2 Pro, ZT3 Pro, GT3 Pro · Kukirin G3 Pro · Joyor Y8-S · Teverun Fighter Supreme · Nami Burn-E 2 Max ·
Inmotion RS, Air Pro · Zero 10X · Egret Pro · SoFlow SO4 Pro · ePowerFun ePF-2 XT · Gotrax GX2 · Mercane MX60

Die 3D-Modelle sind prozedural nachgebaut und an die echten Scooter angelehnt (Farben, Federung, Gabel,
Lichter, Reifen) – keine offiziellen Herstellermodelle.

## Code-Struktur (zum gemeinsamen Weiterentwickeln)

| Datei | Inhalt |
|---|---|
| `js/main.js` | Renderer, Spieler-Physik, Wheelie-Logik, Kamera, HUD, Garage |
| `js/scooters.js` | Scooter-Daten (`SCOOTERS`) und 3D-Modelle – neue Scooter hier hinzufügen |
| `js/human.js` | Fahrer/Fußgänger-Modell mit IK-Posen |
| `js/world.js` | Stadtgenerator: Straßen, Gebäude, Bäume, Skatepark, Ladestationen |
| `js/traffic.js` | Autoverkehr und Fußgänger |
| `js/multiplayer.js` | Mehrspieler (andere Fahrer anzeigen, Zustand teilen) |
| `js/audio.js` | Synthetische Sounds (Motor, Wind, Effekte) |
| `vendor/three/` | Three.js r170 (MIT-Lizenz) |
