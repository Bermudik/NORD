
// NORD — Favorites Page

import { products } from "../data/products.js";

import {
    getFavorites,
    removeFromFavorites
} from "../modules/favorites.js";


// Initialize favorites page

export function initFavorites() {

    const favoritesPage = document.querySelector("#favorites-page");

    if (!favoritesPage) {
        return;
    }


    // Get HTML elements

    const favoritesContent = document.querySelector("#favorites-content");
    const favoritesGrid = document.querySelector("#favorites-grid");
    const favoritesCount = document.querySelector("#favorites-count");
    const favoritesEmpty = document.querySelector("#favorites-empty");

    if (
        !favoritesContent ||
        !favoritesGrid ||
        !favoritesCount ||
        !favoritesEmpty
    ) {
        return;
    }


    // Format product price

    function formatPrice(price, currency = "EUR") {

        return new Intl.NumberFormat("en", {
            style: "currency",
            currency: currency
        }).format(price);

    }


    // Create favorite product card

    function createFavoriteCard(product) {

        const card = document.createElement("article");
        card.className = "product-card";


        // Product link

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
        image.alt = product.alt || product.name;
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


        info.append(category, name, price);

        link.append(imageWrap, info);


        // Remove from favorites button

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.className = "favorite-remove-button";
        removeButton.textContent = "×";

        removeButton.setAttribute(
            "aria-label",
            `Remove ${product.name} from favorites`
        );


        removeButton.addEventListener("click", () => {

            const success = removeFromFavorites(product.id);

            if (success) {
                renderFavorites();
            }

        });


        card.append(link, removeButton);

        return card;

    }


    // Render favorites

    function renderFavorites() {

        const favoriteIds = getFavorites();

        // Find products in the database

        const favoriteProducts = favoriteIds
            .map(id => products.find(product => product.id === id))
            .filter(Boolean);


        // Handle empty favorites

        if (favoriteProducts.length === 0) {

            favoritesGrid.replaceChildren();

            favoritesContent.hidden = true;
            favoritesEmpty.hidden = false;

            favoritesCount.textContent = "0 pieces";

            return;

        }


        // Display favorite products

        favoritesContent.hidden = false;
        favoritesEmpty.hidden = true;

        const fragment = document.createDocumentFragment();

        favoriteProducts.forEach(product => {

            fragment.append(
                createFavoriteCard(product)
            );

        });

        favoritesGrid.replaceChildren(fragment);


        // Update favorites count

        const total = favoriteProducts.length;

        favoritesCount.textContent =
            `${total} ${total === 1 ? "piece" : "pieces"}`;

    }


    // Initial render

    renderFavorites();

}
