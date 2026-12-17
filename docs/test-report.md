# Wohnsinn-Webshop – Testprotokoll

Testumgebung: Backend (`npm run start`) und Frontend (`npm run dev`), Chromium-Browser, Desktop-Ansicht 1280 × 900 und Mobile-Ansicht 375 × 812. Getestet wurde in einer Kopie des Projekts mit dem Backend auf Port 3001, damit keine Testbestellungen im Repository landen.

| Nr. | Szenario | Vorbedingung | Schritte | Erwartetes Ergebnis | Tatsächliches Ergebnis | Status |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | Produktliste laden | Backend läuft | Shop öffnen | Alle Produkte mit Bild, Name, Beschreibung und Preis (EUR) | Alle 8 Möbel erscheinen mit Bild und Preis, z. B. „Couch“ mit „€ 899,00“. | Bestanden |
| 2 | Fehlerfall: Backend nicht erreichbar | Backend gestoppt | Shop öffnen, danach Warenkorb öffnen | Verständliche Fehlermeldung, Seite bleibt bedienbar | „Produkte konnten nicht geladen werden“ mit der Browsermeldung „Failed to fetch“; der Warenkorb lässt sich öffnen. | Bestanden |
| 3 | Produkte hinzufügen | Backend läuft, Warenkorb leer | Couch 2× und Stehlampe 1× hinzufügen, Warenkorb öffnen | Gleiche Produkte erhöhen die Menge; Anzahl und Summe stimmen | 2 Positionen, „Warenkorb (3)“, Summe € 1.927,00. | Bestanden |
| 4 | Menge verringern | Couch 2× und Stehlampe 1× im Warenkorb | Bei der Stehlampe auf „−“ klicken | Position verschwindet; Anzahl und Summe passen sich an | 1 Position, „Warenkorb (2)“, Summe € 1.798,00. | Bestanden |
| 5 | Leerer Warenkorb | Warenkorb leer | Warenkorb öffnen | Hinweis, keine Schaltfläche „Zur Kasse“ | „Dein Warenkorb ist leer.“; nur „Weiter einkaufen“ ist sichtbar. | Bestanden |
| 6 | Fehlerfall: Leeres Formular | Produkt im Warenkorb, Kasse geöffnet | Ohne Eingaben auf „Bestellung absenden“ klicken | Browser verhindert das Absenden | Es wird nichts gesendet; der Fokus springt auf „Name“. | Bestanden |
| 7 | Gültige Bestellung | Backend läuft, Produkt im Warenkorb | Formular ausfüllen und absenden | Ladehinweis, danach Bestätigung; Bestellung wird gespeichert | „Bestellung wird gesendet...“, danach „Bestellung erfolgreich“; Eintrag in `orders.json` vorhanden. | Bestanden |
| 8 | Fehlerfall: Server lehnt Bestellung ab | Backend läuft, Produkt im Warenkorb | Bei Straße nur ein Leerzeichen eingeben, absenden, danach korrigieren und erneut absenden | Servermeldung; Eingaben und Warenkorb bleiben erhalten | „Missing data: …“ (Status 400); Eingaben und Warenkorb bleiben; nach der Korrektur erfolgreich. | Bestanden |
| 9 | Fehlerfall: Backend fällt beim Bestellen aus | Kasse geöffnet, dann Backend gestoppt | Formular ausfüllen und absenden | Fehlermeldung; Eingaben und Warenkorb bleiben erhalten | „Bestellung fehlgeschlagen“ mit „Failed to fetch“; Eingaben und Warenkorb bleiben. | Bestanden |
| 10 | Dialog mit Escape schließen | Kasse geöffnet | Escape drücken | Dialog schließt | Der Dialog ist geschlossen. | Bestanden |
| 11 | Erweiterung C: Neu laden | Couch 2× im Warenkorb | Seite neu laden | Warenkorb bleibt erhalten | Der Header zeigt weiterhin „Warenkorb (2)“. | Bestanden |
| 12 | Erweiterung C: Nach der Bestellung neu laden | Bestellung erfolgreich, „Fertig“ nicht geklickt | Seite neu laden | Warenkorb ist leer | Der Header zeigt „Warenkorb (0)“. | Bestanden |
| 13 | Erweiterung C, Fehlerfall: Ungültige gespeicherte Daten | Ungültige Werte unter `cart` im `localStorage` | Shop öffnen | Kein Absturz | Kein JSON, `null` und ein Objekt ergeben einen leeren Warenkorb; aus einer Liste werden nur gültige Artikel übernommen. | Bestanden |
| 14 | Design: Desktop und Mobile | Backend läuft | Shop, Warenkorb und Kasse bei 1280 px und 375 px Breite öffnen | Layout passt sich an, kein horizontales Scrollen | 1280 px: 4 Spalten; 375 px: 1 Spalte; kein horizontales Scrollen. | Bestanden |
| 15 | Design: Zustände der Buttons | Backend läuft | Maus auf Buttons bewegen, mit Tab fokussieren, Bestellung absenden | `hover`, `focus` und `disabled` sind sichtbar | Hover in Terrakotta bzw. Sand, Fokus mit 3 px breitem Rahmen, gesperrter Button in Grau. | Bestanden |
| 16 | Bedienbarkeit: Nur mit Tastatur | Backend läuft, 375 px Breite | Mit Tab und Enter ein Produkt hinzufügen, Warenkorb und Kasse öffnen | Alle Schritte ohne Maus möglich | Alle Schritte gelingen; in der Kasse steht der Fokus auf „Name“. | Bestanden |

## Automatische Prüfungen

- `npm run lint`: Bestanden, 0 Fehler und 0 Warnungen.
- `npm run build`: Bestanden, Produktions-Build in `frontend/dist/` erstellt.

## Offene Fehler oder Einschränkungen

- Die Backend-Adresse `http://localhost:3000` ist im Frontend fest eingetragen.
- Bei einem Netzwerkfehler steht unter der deutschen Überschrift die englische Browsermeldung „Failed to fetch“.
- Fehlermeldungen des Backends sind auf Englisch.
- Der Warenkorb ist nur in dem Browser gespeichert, in dem er gefüllt wurde.
- Produktbeschreibungen und Preise sind Beispieldaten.
- Abweichungen vom Tutorial-Code (bewusst korrigiert):
  - Der Dateiname lautet durchgehend `UserProgressContext.jsx` (im Tutorial teils `UserProgessContext`).
  - `createContext(null)` im `UserProgressContext`, damit die Prüfung im Hook greift.
  - Im Checkout bleiben die Formulardaten nach einem Fehler über `defaultValue` erhalten, weil React 19 Formulare nach einer Form-Action zurücksetzt.
  - Für `useCart`/`useUserProgress` ist die betreffende Lint-Regel mit begründetem Kommentar deaktiviert.
  - Statt des Hooks `useHttp` verwenden `Accessories` und `Checkout` direkt `fetch` nach dem Muster aus Abschnitt 5.1 des Tutorials, weil als Erweiterung Option C gewählt wurde.
  - `Error.jsx` wird in diesen beiden Dateien als `ErrorMessage` importiert, damit `new Error(...)` den JavaScript-Fehler erzeugt.
  - `Accessories` zeigt einen Hinweis, wenn keine Produkte vorhanden sind (Zustand „Empty“ aus Abschnitt 3.2).
  - Der Warenkorb wird direkt nach der erfolgreichen Bestellung geleert und nicht erst bei „Fertig“.
