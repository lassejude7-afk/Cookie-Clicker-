# 🏝️ Inselstadt Online

Ein 3D-Open-World-Multiplayer-Spiel im Browser – mit Stadt, Meer, Strand, Bergen, Autos, **Segway Ninebot KickScootern**, Booten, Jetskis, Yacht, Helikoptern, Polizei-Jobs, Shops zum Reingehen und Häusern zum Kaufen.

## ▶️ Starten

Du brauchst [Node.js](https://nodejs.org) (Version 18 oder neuer).

```bash
npm install
npm start
```

Dann im Browser öffnen: **http://localhost:3000**

## 👫 Mit Freunden spielen

Im Startmenü gibt es drei Möglichkeiten:

| Knopf | Was passiert |
|---|---|
| 🌍 **Öffentlicher Server** | Alle, die auf diesem Server spielen, sind zusammen in einer Welt. |
| 🔒 **Privatserver erstellen** | Du bekommst einen **Code** (z.B. `K7XQ2`). Schick ihn deinen Freunden – nur wer den Code hat, kommt rein. |
| **Privatserver beitreten** | Code eingeben → in die Welt deines Freundes. |

**Im selben WLAN:** Beim Starten zeigt der Server eine Adresse wie `http://192.168.0.23:3000` an. Diese Adresse schickst du deinem Freund.

**Übers Internet (kostenlos):** Lade das Projekt z.B. bei [Render.com](https://render.com) hoch:
1. Neues „Web Service“ aus diesem GitHub-Repo erstellen
2. Build Command: `npm install` – Start Command: `npm start`
3. Du bekommst eine Adresse wie `https://inselstadt.onrender.com` – die kannst du jedem schicken!

Alternativ schnell testen mit einem Tunnel: `npx cloudflared tunnel --url http://localhost:3000`

## 🎮 Steuerung

| Taste | Aktion |
|---|---|
| **WASD** | Laufen / Fahren |
| **Maus** | Umsehen (ins Spiel klicken) • **Mausrad** = Zoom |
| **Shift** | Rennen (im Heli: sinken) |
| **Leertaste** | Springen / Handbremse (Drift!) / Heli steigen |
| **F** | Einsteigen – oder **klauen** 🔑 / Aussteigen |
| **E** | Shops betreten, Häuser kaufen, Schatztruhen öffnen, Festnehmen, Taschendiebstahl |
| **V** | Superhelden-Flugmodus 🦸 (C = runter) |
| **M** | Große Karte |
| **P** | Handy: Garage, Schnellreise, Einstellungen |
| **T** | Chat • **Tab** Spielerliste • **H** Hupe • **L** Sirene • **F1** Hilfe |

## 🌍 Was es gibt

- **Insel** mit Stadt, Hafen, Sandstrand, Wäldern, Bergen mit Schnee, Bergstraße, Leuchtturm, Gipfelkreuz, Aussichtspunkt
- **Tag & Nacht** (ein Spieltag = 24 Minuten), Sterne, Mond, beleuchtete Fenster & Laternen, echte Wellen, Schatten, Bloom
- **Fahrzeuge:** Kleinwagen, Limousine, SUV, Taxi, Sportwagen, Hypercar, Streifenwagen, Segway Ninebot KickScooter & Max, Jetski, Speedboot, Luxusyacht, Helikopter
- **Shops zum Reingehen:** 🍦 Eisdiele, 🚗 Autohaus, ⛵ Bootshop, 🚁 Heliport, 👕 Modeladen, 🏦 Bank, 👮 Polizeiwache
- **Jobs:** Polizist (Verdächtige festnehmen, Raser stoppen, gesuchte Spieler verhaften), Eis-Lieferant
- **Kriminell werden:** Autos klauen, Kassen & die Bank ausrauben, Taschendiebstahl → Fahndungssterne ★, die Polizei jagt dich!
- **Kaufen:** Autos, Boote, Helis, Häuser (Villenstraße im Osten) – alles wird im Browser gespeichert
- **Erkunden:** 14 versteckte Schatztruhen auf der ganzen Insel 💰
- **Grafik-Stufen** Niedrig bis Ultra (im Startmenü)

## 🛠️ Zusammen am Projekt arbeiten

1. Dein Freund braucht einen GitHub-Account. Lade ihn ein: Repo → **Settings → Collaborators → Add people**.
2. Er klont das Projekt: `git clone <repo-url>` und startet es mit `npm install && npm start`.
3. Jeder arbeitet auf einem eigenen Branch und macht Pull Requests.

### Wo ist was?

| Datei | Inhalt |
|---|---|
| `server.js` | Onlineserver (öffentlich + Privatserver, Synchronisation) |
| `public/js/main.js` | Spiellogik: Spieler, Kamera, Shops, Jobs, Fahndung, HUD, Netzwerk |
| `public/js/layout.js` | Insel-Höhen, Stadtplan, Shops, Häuser, Schätze |
| `public/js/env.js` | Himmel, Tag/Nacht, Gelände, Wasser-Shader |
| `public/js/city.js` | Gebäude, Straßen, Shop-Fassaden, Hafen, Leuchtturm |
| `public/js/nature.js` | Bäume, Palmen, Felsen |
| `public/js/models.js` | Menschen & Fahrzeugmodelle (+ Preise/Geschwindigkeit in `VEHICLES`) |
| `public/js/vehicles.js` | Fahrphysik & geparkte Fahrzeuge |
| `public/js/npcs.js` | Fußgänger, Verkehr, Polizei-KI |
| `public/js/interiors.js` | Innenräume der Shops |
| `public/js/audio.js` | Motor-, Sirenen- und Effekt-Sounds |
