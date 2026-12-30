// NORD — Main JavaScript

import { initCatalog } from "./pages/catalog.js";
import { initProduct } from "./pages/product.js";
import { initCart } from "./pages/cart.js";
import { updateCartBadge } from "./modules/cart.js";
import { initCheckout } from "./pages/checkout.js";
import { initOrderSuccess } from "./pages/order-success.js";
import { initFavorites } from "./pages/favorites.js";
import { initCompare } from "./pages/compare.js";
import { updateCompareBadge } from "./modules/header.js";
console.log("NORD project is running!");


// Automatically update the copyright year

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// Initialize catalog

initCatalog();
initProduct();
initCart();
initFavorites();
initCompare();
initCheckout();
initOrderSuccess();
updateCartBadge();
updateCompareBadge();