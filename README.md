# e-plantShopping

## Project name: Paradise Nursery

Paradise Nursery is an online plant shop built with **React** and **Redux Toolkit**.

## Features

- Landing page with the company name and a **Get Started** button
- About Us section with details about the company
- Product listing page with three plant categories (six plants each)
- **Add to Cart** button on every plant (disabled after the plant is added)
- Navigation bar with Home, Plants and Cart, plus a cart quantity indicator
- Shopping cart page with item image, name, unit price, total per item and total cart amount
- Increase (+), decrease (-) and Delete buttons for each cart item
- Checkout button (coming soon) and Continue Shopping button

## Tech stack

- React 18
- Redux Toolkit and React-Redux
- Vite

## Getting started

```bash
npm install
npm run dev
```

Then open the local address shown in the terminal.

## Project structure

```
src/
  App.jsx          Landing page
  App.css          Landing page styling (background image)
  AboutUs.jsx      Company details
  ProductList.jsx  Product listing page and navigation bar
  CartItem.jsx     Shopping cart page
  CartSlice.jsx    Redux slice (addItem, removeItem, updateQuantity)
  store.js         Redux store
  main.jsx         App entry point
```

## Author

Retag ALhawumeil
