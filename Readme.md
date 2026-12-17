# Wohnsinn Möbelshop

## Description

This repository contains a webshop for furniture with a React frontend and an Express backend. The REST API returns the products and accepts orders. The shop was first built as a gaming-accessories shop by following the tutorial and then changed to the furniture brand "Wohnsinn", using the design delivered by the designers.

## Installation

1. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/user0438/wohnsinn-webshop.git
   cd wohnsinn-webshop
   ```

2. Install the dependencies of the backend and the frontend:

   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

## Start

The backend and the frontend run in two separate terminals. Start both from the main folder of the repository.

1. Start the backend. It runs on `http://localhost:3000`.

   ```bash
   cd backend
   npm run start
   ```

2. Start the frontend in a second terminal:

   ```bash
   cd frontend
   npm run dev
   ```

3. Open the URL shown by Vite (usually `http://localhost:5173`) to view the webshop and place orders.

The HTTP request files in `backend/tests/` can be used to test the API. In VS Code, install the REST Client extension and select **Send Request** above a request. The test scenarios and their results are documented in [docs/test-report.md](docs/test-report.md).

## Extension: Option C – cart in localStorage

The cart is stored in the browser and is still there after reloading the page. The code is in `frontend/src/store/CartContext.jsx`:

- `loadCart` reads the saved cart as the initial value of the reducer. Missing or invalid data results in an empty cart.
- A `useEffect` saves the items after every change. This does not happen in the reducer because reducers must not have side effects.
- After a successful order, the cart is cleared immediately, so it is also empty after a reload.

## Design

The design is based on the moodboard, the logo and the product images delivered by the designers. It uses classic global CSS in `frontend/src/index.css`, as in the tutorial. The class names from the tutorial were kept.

| Element | Implementation |
| --- | --- |
| Colors | `#000000`, `#D9D9D9`, `#ECC49E` and `#B85B35`, defined as CSS variables in `:root` |
| Typography | Montserrat; headings in bold with 32px, 24px and 20px, text in regular with 16px |
| Buttons | Filled black button and white button with a `#B85B35` border, 50px high; small version with 35px in the header |
| Logo | Black logo in the header and as favicon |
| States | `hover`, `focus-visible` and `disabled` use the colors of the moodboard |
| Responsive layout | CSS Grid with `auto-fit` for the product cards and a media query for small screens |

Deviations from the design and the reasons for them:

- The button widths from the moodboard are minimum widths, so that longer texts fit. On small screens, the dialog buttons use the full width because they are easier to tap.
- The plus and minus buttons are 35px wide because they only contain one character.
- The moodboard labels the small outlined button with 50px, but shows it as high as the small black one. The shop uses 35px for it.
- The button text uses the weight 600, as drawn in the moodboard, although only regular and bold are listed there.
- The headings use at most 32px because the larger sizes do not fit the compact header and the dialogs.
- The images named "Couchtisch" show an armchair. The product is therefore called "Sessel".
- Only one image per product is used because the shop has no detail view. The white logo and the placeholder image are not needed.

## Known limitations

- The backend address `http://localhost:3000` is hard-coded in the frontend.
- The product descriptions and prices are sample data.
- The font is loaded from Google Fonts. Without an internet connection, a system font is used.
- The cart is only stored in the browser that was used. It is not shared between devices.

## Frontend tutorial

The frontend was built by following the German-language tutorial in [frontend-tutorial.md](frontend-tutorial.md). It is included for reference.

## Technologies Used

- Node.js
- Express.js
- React
- File System
- JSON
- REST API
- npm
- CORS

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
