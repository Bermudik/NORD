// NORD — Product Page

import { products } from "../data/products.js";
import { addToCart } from "../modules/cart.js";

import {
    isFavorite,
    addToFavorites,
    removeFromFavorites
} from "../modules/favorites.js";
import {
    getCompareItems,
    isInCompare,
    addToCompare,
    removeFromCompare,
    MAX_COMPARE_ITEMS
} from "../modules/compare.js";
import { updateCompareBadge } from "../modules/header.js";

export function initProduct() {

    // Find product page elements

    const productPage = document.querySelector("#product-page");
    const notFound = document.querySelector("#product-not-found");

    if (!productPage) return;


    // Get product ID from URL

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");


    // Find product in database

    const product = products.find(item => item.id === productId);


    // Handle missing product

    if (!product) {

        productPage.hidden = true;
        notFound.hidden = false;

        document.title = "Product not found — NORD";

        return;

    }


    // Show product page

    productPage.hidden = false;
    notFound.hidden = true;


    // Update page title

    document.title = `${product.name} — NORD`;

    // Product Favorites

    const favoriteButton = document.querySelector("#toggle-favorite");
    const favoriteIcon = document.querySelector("#favorite-button-icon");
    const favoriteLabel = document.querySelector("#favorite-button-label");


    if (favoriteButton && favoriteIcon && favoriteLabel) {

        // Update favorite button appearance

        function updateFavoriteButton() {

            const active = isFavorite(product.id);

            favoriteButton.setAttribute(
                "aria-pressed",
                String(active)
            );

            favoriteButton.setAttribute(
                "aria-label",
                active
                    ? `Remove ${product.name} from favorites`
                    : `Add ${product.name} to favorites`
            );

            favoriteIcon.textContent = active ? "♥" : "♡";

            favoriteLabel.textContent = active
                ? "Saved to favorites"
                : "Save to favorites";

        }


        // Toggle favorite status

        favoriteButton.addEventListener("click", () => {

            const active = isFavorite(product.id);

            const success = active
                ? removeFromFavorites(product.id)
                : addToFavorites(product.id);

            if (success) {
                updateFavoriteButton();
            }
        });


        // Set initial button state

        updateFavoriteButton();

    }
    // Product Compare

    const compareButton = document.querySelector("#toggle-compare");
    const compareButtonIcon = document.querySelector("#compare-button-icon");
    const compareButtonLabel = document.querySelector("#compare-button-label");


    if (compareButton && compareButtonIcon && compareButtonLabel) {

        // Update compare button

        function updateCompareButton() {

            const active = isInCompare(product.id);
            const compareItems = getCompareItems();

            const isFull = compareItems.length >= MAX_COMPARE_ITEMS;

            compareButton.disabled = !active && isFull;

            compareButton.setAttribute(
                "aria-pressed",
                String(active)
            );

            compareButton.setAttribute(
                "aria-label",
                active
                    ? `Remove ${product.name} from comparison`
                    : "Add this product to comparison"
            );

            compareButtonIcon.textContent = active
                ? "\u2713"
                : "\u21c4";

            compareButtonLabel.textContent = active
                ? "Added to comparison"
                : isFull
                    ? "Comparison limit reached"
                    : "Add to comparison";

        }


        // Toggle comparison status

        compareButton.addEventListener("click", () => {

            const active = isInCompare(product.id);

            const success = active
                ? removeFromCompare(product.id)
                : addToCompare(product.id);

            if (success) {
                updateCompareButton();
                updateCompareBadge();
            }

        });


        // Set initial state

        updateCompareButton();

    }
    // Product image

    const image = document.querySelector("#product-image");

    image.src = product.image;
    image.alt = product.alt || product.name;


    // Product category

    document.querySelector("#product-category").textContent =
        product.category.toUpperCase();


    // Product name

    document.querySelector("#product-name").textContent =
        product.name;


    // Breadcrumb

    document.querySelector("#product-breadcrumb-current").textContent =
        product.name;


    // Format price

    function formatPrice(price, currency) {

        return new Intl.NumberFormat("en", {
            style: "currency",
            currency: currency
        }).format(price);

    }


    // Current price

    document.querySelector("#product-price").textContent =
        formatPrice(product.price, product.currency);


    // Old price

    const oldPrice = document.querySelector("#product-old-price");

    if (product.oldPrice !== null) {

        oldPrice.textContent =
            formatPrice(product.oldPrice, product.currency);

        oldPrice.hidden = false;

    } else {

        oldPrice.hidden = true;

    }


    // Product description

    document.querySelector("#product-description").textContent =
        product.description;


    // Product fit

    document.querySelector("#product-fit").textContent =
        product.fit;


    // Product features

    const featuresList = document.querySelector("#product-features-list");

    featuresList.replaceChildren();

    product.features.forEach(feature => {

        const item = document.createElement("li");

        item.textContent = feature;

        featuresList.append(item);

    });
    // Product sizes

    const sizesContainer = document.querySelector("#product-sizes");
    const sizeError = document.querySelector("#size-error");
    const addToCartButton = document.querySelector("#add-to-cart");
    const sizes = Array.isArray(product.sizes) ? product.sizes : [];

    sizesContainer.replaceChildren();
    sizesContainer.dataset.selectedSize = "";
    addToCartButton.disabled = true;

    // Create size buttons

    sizes.forEach(size => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "product-size-option";
        button.textContent = size;

        button.setAttribute("aria-pressed", "false");


        // Select size

        button.addEventListener("click", () => {

            const allButtons = sizesContainer.querySelectorAll(
                ".product-size-option"
            );

            allButtons.forEach(item => {

                item.classList.remove("is-selected");

                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("is-selected");

            button.setAttribute("aria-pressed", "true");

            sizesContainer.dataset.selectedSize = size;

            sizeError.hidden = true;
            addToCartButton.disabled = false;

        });


        sizesContainer.append(button);

    });
    // Add product to cart

    addToCartButton.addEventListener("click", () => {

        const selectedSize = sizesContainer.dataset.selectedSize;

        if (!selectedSize) {

            sizeError.hidden = false;

            return;

        }


        const success = addToCart(product.id, selectedSize);


        if (success) {

            addToCartButton.textContent = "Added to bag ✓";

            setTimeout(() => {

                addToCartButton.textContent = "Add to bag";

            }, 1500);

        } else {

            addToCartButton.textContent = "Please try again";

        }

    });
}