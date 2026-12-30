// NORD — Catalog Page

import { products } from "../data/products.js";

import {
    isFavorite,
    addToFavorites,
    removeFromFavorites
} from "../modules/favorites.js";
import { updateCompareBadge } from "../modules/header.js";
import {
    getCompareItems,
    isInCompare,
    addToCompare,
    removeFromCompare,
    MAX_COMPARE_ITEMS
} from "../modules/compare.js";


export function initCatalog() {

    const productGrid = document.querySelector("#product-grid");
    const productCount = document.querySelector("#product-count");
    const sortSelect = document.querySelector("#sort-select");
    const catalogTitle = document.querySelector("#catalog-title");
    const catalogEyebrow = document.querySelector("#catalog-eyebrow");

    if (!productGrid) return;


    // Read URL parameters

    const params = new URLSearchParams(window.location.search);

    const selectedCategory = params.get("category");
    const saleOnly = params.get("sale") === "true";


    // Update catalog heading

    const headings = {
        men: "Men's collection.",
        women: "Women's collection.",
        accessories: "Accessories.",
    };

    if (selectedCategory && headings[selectedCategory]) {

        catalogTitle.textContent = headings[selectedCategory];
        catalogEyebrow.textContent = selectedCategory.toUpperCase();

    } else if (saleOnly) {

        catalogTitle.textContent = "Sale.";
        catalogEyebrow.textContent = "SPECIAL OFFERS";

    }


    // Filter products

    const filteredProducts = products.filter(product => {

        if (
            selectedCategory === "men" ||
            selectedCategory === "women"
        ) {

            if (!product.audience.includes(selectedCategory)) {
                return false;
            }

        }

        if (selectedCategory === "accessories") {

            if (
                product.category !== "accessories" &&
                !product.audience.includes("accessories")
            ) {
                return false;
            }

        }

        if (saleOnly && !product.isSale) {
            return false;
        }

        return true;

    });

    // Sort products

    if (sortSelect) {

        sortSelect.onchange = initCatalog;

        const sortMode = sortSelect.value;

        if (sortMode === "price-asc") {

            filteredProducts.sort((a, b) => a.price - b.price);

        } else if (sortMode === "price-desc") {

            filteredProducts.sort((a, b) => b.price - a.price);

        } else if (sortMode === "name-asc") {

            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        }

    }
    // Display product count

    productCount.textContent =
        `${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"
        }`;


    // Handle empty catalog

    productGrid.replaceChildren();

    if (filteredProducts.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "catalog-empty";

        emptyMessage.textContent =
            "No products found in this collection yet.";

        productGrid.append(emptyMessage);

        return;

    }


    // Format prices

    function formatPrice(price, currency) {

        return new Intl.NumberFormat("en", {
            style: "currency",
            currency: currency
        }).format(price);

    }


    // Create product cards

    const fragment = document.createDocumentFragment();
    // Update comparison buttons

    function updateCompareButtons() {

        const compareItems = getCompareItems();
        const isFull = compareItems.length >= MAX_COMPARE_ITEMS;

        const buttons = productGrid.querySelectorAll(
            ".catalog-compare-button"
        );

        buttons.forEach(button => {

            const productId = button.dataset.productId;
            const productName = button.dataset.productName;

            const active = compareItems.includes(productId);

            button.textContent = active ? "\u2713" : "\u21c4";
            button.disabled = !active && isFull;

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            button.setAttribute(
                "aria-label",
                active
                    ? `Remove ${productName} from comparison`
                    : isFull
                        ? "Comparison limit reached"
                        : `Add ${productName} to comparison`
            );

            button.title = active
                ? "Remove from comparison"
                : isFull
                    ? "Comparison limit reached"
                    : "Add to comparison";

        });

    }

    filteredProducts.forEach(product => {

        const card = document.createElement("article");
        card.className = "product-card";


        const link = document.createElement("a");
        link.className = "product-card-link";

        link.href =
            `product.html?id=${encodeURIComponent(product.id)}`;


        // Product image

        const imageWrap = document.createElement("div");
        imageWrap.className = "product-image-wrap";

        const image = document.createElement("img");

        image.className = "product-image";
        image.src = product.image;
        image.alt = product.alt;
        image.loading = "lazy";

        imageWrap.append(image);


        // Product badges

        if (product.isNew || product.isSale) {

            const badges = document.createElement("div");
            badges.className = "product-badges";

            if (product.isNew) {

                const newBadge = document.createElement("span");

                newBadge.className = "product-badge";
                newBadge.textContent = "NEW";

                badges.append(newBadge);

            }

            if (product.isSale) {

                const saleBadge = document.createElement("span");

                saleBadge.className =
                    "product-badge sale-badge";

                saleBadge.textContent = "SALE";

                badges.append(saleBadge);

            }

            imageWrap.append(badges);

        }


        // Product information

        const info = document.createElement("div");
        info.className = "product-info";


        const category = document.createElement("p");

        category.className = "product-category";
        category.textContent = product.category;


        const name = document.createElement("h3");

        name.className = "product-name";
        name.textContent = product.name;


        // Product price

        const price = document.createElement("div");

        price.className = "product-price";


        const currentPrice = document.createElement("span");

        currentPrice.className = "current-price";

        currentPrice.textContent = formatPrice(
            product.price,
            product.currency
        );

        price.append(currentPrice);


        if (product.oldPrice !== null) {

            const oldPrice = document.createElement("span");

            oldPrice.className = "old-price";

            oldPrice.textContent = formatPrice(
                product.oldPrice,
                product.currency
            );

            price.append(oldPrice);

        }

        // Assemble product card

        info.append(category, name, price);

        link.append(imageWrap, info);


        // Favorite button

        const favoriteButton = document.createElement("button");

        favoriteButton.type = "button";
        favoriteButton.className = "catalog-favorite-button";


        // Set initial favorite state

        const initiallyFavorite = isFavorite(product.id);

        favoriteButton.textContent = initiallyFavorite ? "♥" : "♡";

        favoriteButton.setAttribute(
            "aria-pressed",
            String(initiallyFavorite)
        );

        favoriteButton.setAttribute(
            "aria-label",
            initiallyFavorite
                ? `Remove ${product.name} from favorites`
                : `Add ${product.name} to favorites`
        );


        // Toggle favorite status

        favoriteButton.addEventListener("click", () => {

            const active = isFavorite(product.id);

            const success = active
                ? removeFromFavorites(product.id)
                : addToFavorites(product.id);

            if (success) {

                const updatedState = isFavorite(product.id);

                favoriteButton.textContent = updatedState ? "♥" : "♡";

                favoriteButton.setAttribute(
                    "aria-pressed",
                    String(updatedState)
                );

                favoriteButton.setAttribute(
                    "aria-label",
                    updatedState
                        ? `Remove ${product.name} from favorites`
                        : `Add ${product.name} to favorites`
                );

            }

        });

        // Compare button

        const compareButton = document.createElement("button");

        compareButton.type = "button";
        compareButton.className = "catalog-compare-button";

        compareButton.dataset.productId = product.id;
        compareButton.dataset.productName = product.name;

        compareButton.addEventListener("click", () => {

            const active = isInCompare(product.id);

            const success = active
                ? removeFromCompare(product.id)
                : addToCompare(product.id);

            if (success) {
                updateCompareButtons();
                updateCompareBadge();
            }
        });


        // Assemble product card

        card.append(link, favoriteButton, compareButton);

        fragment.append(card);
    });


    // Render products

    productGrid.append(fragment);
    updateCompareButtons();
}
