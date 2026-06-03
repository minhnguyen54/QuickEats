# QuickEats

QuickEats is a static food-ordering prototype that demonstrates restaurant discovery, cuisine and rating filters, menu browsing, cart management, and a checkout flow using vanilla HTML, CSS, JavaScript, and a lightweight Node.js static server.

## Overview

This project models a drone-enabled food delivery experience for local restaurants. Users can browse featured restaurants, filter and sort restaurant cards, add menu items to a cart, and continue through a checkout page. The app is intentionally front-end focused and stores demo cart/order data in `localStorage` rather than a production database.

## Key Features

- Restaurant discovery with featured restaurant carousel
- Cuisine and minimum-rating filters
- Search by restaurant name, cuisine, price range, or rating
- Sorting by price, name, and rating
- Dynamic menu display with cart add/remove actions
- Checkout page with order summary
- Demo profile, registration, login, and contact form interactions
- Lightweight Node.js server for local development

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Node.js CommonJS HTTP server
- Browser `localStorage` for prototype cart and order persistence

## Requirements

- Node.js 18 or newer recommended
- npm, included with Node.js
- A modern browser such as Chrome, Edge, Firefox, or Safari

No third-party npm packages are required.

## Setup and Run

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd QuickEats-main
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

   The current project has no external packages, but this command creates a standard local npm setup if future dependencies are added.

3. Start the local server:

   ```bash
   npm start
   ```

4. Open the app:

   ```text
   http://localhost:8080
   ```

## Available Scripts

- `npm start` - starts the Node.js static server
- `npm run dev` - starts the same local development server
- `npm test` - validates JavaScript syntax with Node's built-in checker

## Environment Variables

The app does not require secrets or external API keys.

Create a local `.env` file only if you want to document local settings for your environment. Do not commit `.env` files.

| Variable | Required | Default | Description                                                  |
| -------- | -------- | ------- | ------------------------------------------------------------ |
| `PORT`   | No       | `8080`  | Port used by `server.js` when running the local Node server. |

See `.env.example` for a safe template.

## Project Structure

```text
.
├── checkout.html   # Checkout page and demo order submission script
├── index.html      # Main single-page application markup
├── package.json    # Project metadata and npm scripts
├── scripts.js      # Restaurant filtering, cart, profile, contact, and carousel behavior
├── server.js       # Lightweight static file server
├── styles.css      # Main application styles
├── .env.example    # Example local environment configuration
└── .gitignore      # Ignored local, cache, build, and secret files
```

The flat structure is intentional for this small front-end prototype. A larger production version would benefit from separating data, UI components, assets, and API routes.

## Future Improvements

- Replace hard-coded restaurant/menu data with a backend API
- Add stable menu prices instead of generated demo prices
- Move checkout and profile data away from `localStorage`
- Add authentication and account persistence
- Add form validation and payment-provider integration
- Improve responsive layout and accessibility states
- Add automated browser tests for core user flows
- Replace remote image URLs with optimized local assets or licensed CDN assets

## Author

Created by Minh as a front-end food-ordering application prototype.
