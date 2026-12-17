# API-Vertrag Wohnsinn-Webshop

Basis-URL: `http://localhost:3000` (Backend mit `npm run start` im Ordner `backend/` gestartet).

| Request-Datei | Methode | Pfad | Request-Daten | Beobachtete Antwort | Art |
| --- | --- | --- | --- | --- | --- |
| `getAccessories.http` | GET | `/accessories` | keine | `200 OK`, JSON-Array mit 8 Produkten | liest Produkte |
| `getImage.http` | GET | `/images/couch.jpg` | keine | `200 OK`, `image/jpeg` | lädt ein Bild |
| `postOrder.http` | POST | `/orders` | JSON `{ "order": { "customer": {...}, "items": [...] } }` | `201 Created`, JSON mit `message` und `data` | verändert Daten |
| `getOrders_fail.http` | GET | `/data/orders.json` | keine | `404 Not Found`, `{"message":"Not found"}` | Negativtest |

## GET /accessories

- Zweck: Produktliste laden
- Erfolgsstatus: 200 OK
- Antwort: JSON-Array
- Felder eines Produkts: id, name, price, description, image
- Datentypen/Beobachtungen: Alle Felder sind Zeichenketten. `id` hat die Form `w1` bis `w8`.
  `price` kommt als String (z. B. `"899.00"`) und muss vor Berechnungen mit `Number(...)`
  umgewandelt werden. `image` ist ein relativer Pfad (z. B. `images/couch.jpg`);
  die Bild-URL entsteht durch Voranstellen von `http://localhost:3000/`.

Beispiel eines Produkts:

```json
{
  "id": "w1",
  "name": "Couch",
  "price": "899.00",
  "description": "Bequeme Couch für drei Personen mit hellgrauem Stoffbezug und zwei Zierkissen.",
  "image": "images/couch.jpg"
}
```

## GET /images/couch.jpg

- Zweck: Produktbild laden
- Erfolgsstatus: 200 OK
- Antworttyp: Bilddatei (`Content-Type: image/jpeg`)
- Bezug zum Produkt: `image` enthält `images/couch.jpg`
- Beobachtung: Das Bild wird statisch aus `backend/public/images/` ausgeliefert;
  Bild-URL = `http://localhost:3000/` + `image`.

## POST /orders

- Zweck: Bestellung absenden
- Erfolgsstatus: 201
- Request-Header: `Content-Type: application/json`
- Request-Form: `{ "order": { "customer": { ... }, "items": [ ... ] } }`
- Pflichtfelder customer: name, email, street, postal-code, city
- Pflichtfelder der Warenkorbposition: id, name, price, description, image, quantity
- Beobachtete Antwort: `201 Created` nach ca. 1 Sekunde Verzögerung mit
  `{ "message": "Order created!", "data": { "customer": {...}, "items": [...], "id": "<Zufallswert>" } }`.
  Fehlt `order` oder ist `items` leer: `400` mit `{ "message": "Missing data." }`.
  Fehlt ein Kundenfeld oder enthält `email` kein `@`: `400` mit
  `{ "message": "Missing data: Email, name, street, postal code or city is missing." }`.
- Seiteneffekt: Bestellung wird in `backend/data/orders.json` gespeichert

## Negativtest: GET /data/orders.json

- Beobachteter Status: 404 Not Found mit `{ "message": "Not found" }`
- Erklärung: Die Datei liegt nicht im statisch bereitgestellten `backend/public/`;
  außerdem existiert kein GET-Endpunkt zum Abrufen der Bestellungen.
  Die URL ist daher kein Teil der API und darf vom Frontend nicht verwendet werden.
