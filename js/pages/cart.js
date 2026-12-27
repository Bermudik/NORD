
// NORD — Cart Page

import { products } from "../data/products.js";

import {
    getCart,
    updateCartQuantity,
    removeFromCart
} from "../modules/cart.js";


// Initialize cart page

export function initCart() {

    const cartPage = document.querySelector("#cart-page");

    if (!cartPage) {
        return;
    }


    // Get HTML elements

    const cartContent = document.querySelector("#cart-content");
    const cartItemsContainer = document.querySelector("#cart-items");
    const cartItemCount = document.querySelector("#cart-item-count");
    const cartSubtotal = document.querySelector("#cart-subtotal");
    const cartEmpty = document.querySelector("#cart-empty");


    if (
        !cartContent ||
        !cartItemsContainer ||
        !cartItemCount ||
        !cartSubtotal ||
        !cartEmpty
    ) {
        return;
    }


    // Format price

    function formatPrice(amount, currency = "EUR") {

        return new Intl.NumberFormat("en-IE", {
            style: "currency",
            currency: currency
        }).format(amount);

    }


    // Create cart item element

    function createCartItem(item, product) {

        const cartItem = document.createElement("article");
        cartItem.className = "cart-item";


        // Product image

        const imageWrap = document.createElement("div");
        imageWrap.className = "cart-item-image-wrap";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.alt || product.name;
        image.className = "cart-item-image";
        image.loading = "lazy";

        imageWrap.append(image);


        // Product information

        const productInfo = document.createElement("div");
        productInfo.className = "cart-item-info";

        const category = document.createElement("p");
        category.className = "cart-item-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.className = "cart-item-name";
        name.textContent = product.name;

        const size = document.createElement("p");
        size.className = "cart-item-size";
        size.textContent = `Size: ${item.size}`;

        const price = document.createElement("p");
        price.className = "cart-item-price";
        price.textContent = formatPrice(
            product.price,
            product.currency
        );

        productInfo.append(
            category,
            name,
            size,
            price
        );


        // Product controls

        const controls = document.createElement("div");
        controls.className = "cart-item-controls";


        // Quantity controls

        const quantityControl = document.createElement("div");
        quantityControl.className = "cart-quantity-control";


        const decreaseButton = document.createElement("button");

        decreaseButton.type = "button";
        decreaseButton.className = "cart-quantity-button";
        decreaseButton.textContent = "−";
        decreaseButton.disabled = item.quantity <= 1;

        decreaseButton.setAttribute(
            "aria-label",
            `Decrease quantity of ${product.name}`
        );


        const quantityValue = document.createElement("span");

        quantityValue.className = "cart-quantity-value";
        quantityValue.textContent = item.quantity;


        const increaseButton = document.createElement("button");

        increaseButton.type = "button";
        increaseButton.className = "cart-quantity-button";
        increaseButton.textContent = "+";

        increaseButton.setAttribute(
            "aria-label",
            `Increase quantity of ${product.name}`
        );


        // Decrease quantity

        decreaseButton.addEventListener("click", () => {

            const success = updateCartQuantity(
                product.id,
                item.size,
                item.quantity - 1
            );

            if (success) {
                renderCart();
            }

        });


        // Increase quantity

        increaseButton.addEventListener("click", () => {

            const success = updateCartQuantity(
                product.id,
                item.size,
                item.quantity + 1
            );

            if (success) {
                renderCart();
            }

        });


        quantityControl.append(
            decreaseButton,
            quantityValue,
            increaseButton
        );


        // Remove button

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.className = "cart-remove-button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {

            const success = removeFromCart(
                product.id,
                item.size
            );

            if (success) {
                renderCart();
            }

        });


        controls.append(
            quantityControl,
            removeButton
        );


        cartItem.append(
            imageWrap,
            productInfo,
            controls
        );


        return cartItem;

    }


    // Render cart

    function renderCart() {

        const cart = getCart();

        // Find products in the database

        const items = cart
            .filter(item =>
                item &&
                typeof item.productId === "string" &&
                typeof item.size === "string" &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            )
            .map(item => {

                const product = products.find(
                    product => product.id === item.productId
                );

                if (!product) {
                    return null;
                }

                return {
                    item,
                    product
                };

            })
            .filter(Boolean);


        // Empty cart

        if (items.length === 0) {

            cartItemsContainer.replaceChildren();

            cartContent.hidden = true;
            cartEmpty.hidden = false;

            cartItemCount.textContent = "0 items";

            cartSubtotal.textContent = formatPrice(0);

            return;

        }


        // Display cart items

        cartContent.hidden = false;
        cartEmpty.hidden = true;

        const fragment = document.createDocumentFragment();

        items.forEach(({ item, product }) => {

            fragment.append(
                createCartItem(item, product)
            );

        });

        cartItemsContainer.replaceChildren(fragment);


        // Calculate total quantity

        const totalQuantity = items.reduce(
            (total, { item }) => total + item.quantity,
            0
        );

        cartItemCount.textContent =
            `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;


        // Calculate subtotal

        const subtotal = items.reduce(
            (total, { item, product }) => {

                return total + product.price * item.quantity;

            },
            0
        );

        const currency = items[0].product.currency || "EUR";

        cartSubtotal.textContent = formatPrice(
            subtotal,
            currency
        );

    }


    // Initial render

    renderCart();

}
