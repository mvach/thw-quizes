# THW Taktische Zeichen – Quiz

Interaktive Quiz-App zum Lernen der Taktischen Zeichen aus dem THW-Handbuch
**„FüUF26 – Taktische Zeichen Grundlagen“ (Version 1.5, Stand November 2021)**.

Live: <https://mvach.github.io/thw-quizes/>

## Features

- **Zwei Richtungen:** Zeichen → Bedeutung und Bedeutung → Zeichen,
  die Richtung wird pro Frage zufällig gewählt
- **Quiz-Setup:** Kategorien per Checkbox wählbar, Fragenanzahl einstellbar
  (leer = alle Fragen der gewählten Kategorien)
- **11 Kategorien** entsprechend der Kapitelstruktur des Handbuchs,
  **223 Fragen**
- Alle Zeichenbilder wurden direkt aus dem Handbuch-PDF extrahiert
- Komplett statisch (HTML/CSS/JS) – kein Build-Schritt, kein Backend

## Kategorien

Derzeit freigeschaltet sind die Kategorien **1 (Grundzeichen)**,
**2 (Fahrzeuge)** und **2.1 (Personen)**. Weitere Kategorien folgen.

## Lokal starten

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Quellenangabe

Alle Zeichen und Fragen basieren auf dem THW-Handbuch „FüUF26 – Taktische
Zeichen Grundlagen“. Das Handbuch ist beim THW erhältlich.
