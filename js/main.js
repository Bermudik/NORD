// NORD — Main JavaScript

import { initCatalog } from "./pages/catalog.js";


console.log("NORD project is running!");


// Automatically update the copyright year

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// Initialize catalog

initCatalog();