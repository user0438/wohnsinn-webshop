# Gaming-Accessoires-Webshop – Testprotokoll

Testumgebung: Backend (`npm run start`) und Frontend (`npm run dev`), Chromium-Browser, Desktop-Ansicht und Mobile-Ansicht 375 × 812. Getestet wurde in einer Kopie des Projekts mit dem Backend auf Port 3001, damit keine Testbestellungen im Repository landen.

| Nr. | Prüffall | Erwartetes Ergebnis | Ergebnis (Bestanden/Fehler) | Notiz |
| ---: | --- | --- | --- | --- |
| 1 | Produktliste bei laufendem Backend | Produkte erscheinen | Bestanden | Alle 12 Produkte werden angezeigt. |
| 2 | Produktliste bei gestopptem Backend | Verständlicher Fehlerhinweis | Bestanden | „Produkte konnten nicht geladen werden“ mit „Failed to fetch“; der Warenkorb lässt sich öffnen. |
| 3 | Produktbilder und Preisformat | Passendes Bild, EUR-Format | Bestanden | Alle Bilder geladen; Preise z. B. „€ 49,99“. |
| 4 | Produkt wiederholt hinzufügen | Menge erhöht sich | Bestanden | Maus 2× und Tastatur 1×: „Warenkorb (3)“, Summe € 189,97. |
| 5 | Menge auf 1 verringern | Position wird entfernt | Bestanden | „−“ bei Menge 1 entfernt die Tastatur; Summe € 99,98. |
| 6 | Warenkorb leer | Leerhinweis; kein Checkout | Bestanden | „Dein Warenkorb ist leer.“; nur „Weiter einkaufen“. |
| 7 | Checkout mit leeren Pflichtfeldern | Browser verhindert Submit | Bestanden | Der Fokus springt auf „Name“. |
| 8 | Gültige Bestellung absenden | Erfolgsbestätigung; Server speichert | Bestanden | „Bestellung wird gesendet...“, danach „Bestellung erfolgreich“; „Fertig“ leert den Warenkorb. |
| 9 | Backend während Checkout stoppen | Fehler; Warenkorb bleibt erhalten | Bestanden | „Bestellung fehlgeschlagen“; Eingaben und Warenkorb bleiben erhalten. |
| 10 | Dialog mit Escape schließen | Dialogzustand wird geschlossen | Bestanden | Der Warenkorb lässt sich danach erneut öffnen. |
| 11 | Tastatur und schmaler Viewport | Controls erreichbar; kein horizontales Scrollen | Bestanden | Bei 375 px kein horizontales Scrollen; Hinzufügen und Öffnen mit Tab und Enter möglich. |

## Automatische Prüfungen

- `npm run lint`: Bestanden, 0 Fehler und 0 Warnungen.
- `npm run build`: Bestanden, Produktions-Build in `frontend/dist/` erstellt.

## Offene Fehler oder Einschränkungen

- Die Backend-Adresse `http://localhost:3000` ist im Frontend fest eingetragen.
- Die Produkttexte kommen vom Backend auf Englisch; die Oberfläche ist auf Deutsch.
