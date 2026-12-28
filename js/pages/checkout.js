
// NORD — Checkout Page

import { products } from "../data/products.js";
import { getCart } from "../modules/cart.js";


// Initialize checkout page

export function initCheckout() {

    const checkoutPage = document.querySelector("#checkout-page");

    if (!checkoutPage) {
        return;
    }


    // Get HTML elements

    const checkoutLayout = checkoutPage.querySelector(".checkout-layout");
    const checkoutEmpty = checkoutPage.querySelector("#checkout-empty");

    const checkoutItems = checkoutPage.querySelector("#checkout-items");
    const checkoutItemCount = checkoutPage.querySelector("#checkout-item-count");

    const checkoutSubtotal = checkoutPage.querySelector("#checkout-subtotal");
    const checkoutTotal = checkoutPage.querySelector("#checkout-total");

    const checkoutForm = checkoutPage.querySelector("#checkout-form");


    if (
        !checkoutLayout ||
        !checkoutEmpty ||
        !checkoutItems ||
        !checkoutItemCount ||
        !checkoutSubtotal ||
        !checkoutTotal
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


    // Create checkout item

    function createCheckoutItem(item, product) {

        const checkoutItem = document.createElement("article");
        checkoutItem.className = "checkout-item";


        // Product image

        const imageWrap = document.createElement("div");
        imageWrap.className = "checkout-item-image-wrap";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.alt || product.name;
        image.className = "checkout-item-image";
        image.loading = "lazy";

        imageWrap.append(image);


        // Product information

        const productInfo = document.createElement("div");
        productInfo.className = "checkout-item-info";

        const category = document.createElement("p");
        category.className = "checkout-item-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.className = "checkout-item-name";
        name.textContent = product.name;

        const size = document.createElement("p");
        size.className = "checkout-item-size";
        size.textContent = `Size: ${item.size}`;

        const quantity = document.createElement("p");
        quantity.className = "checkout-item-quantity";
        quantity.textContent = `Quantity: ${item.quantity}`;

        productInfo.append(
            category,
            name,
            size,
            quantity
        );


        // Item price

        const price = document.createElement("strong");
        price.className = "checkout-item-price";

        price.textContent = formatPrice(
            product.price * item.quantity,
            product.currency
        );


        checkoutItem.append(
            imageWrap,
            productInfo,
            price
        );


        return checkoutItem;

    }


    // Render checkout

    function renderCheckout() {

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

            checkoutItems.replaceChildren();

            checkoutLayout.hidden = true;
            checkoutEmpty.hidden = false;

            checkoutItemCount.textContent = "0 items";

            checkoutSubtotal.textContent = formatPrice(0);
            checkoutTotal.textContent = formatPrice(0);

            return;

        }


        // Display checkout content

        checkoutLayout.hidden = false;
        checkoutEmpty.hidden = true;

        const fragment = document.createDocumentFragment();

        items.forEach(({ item, product }) => {

            fragment.append(
                createCheckoutItem(item, product)
            );

        });

        checkoutItems.replaceChildren(fragment);


        // Calculate total quantity

        const totalQuantity = items.reduce(
            (total, { item }) => total + item.quantity,
            0
        );

        checkoutItemCount.textContent =
            `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;


        // Calculate subtotal

        const subtotal = items.reduce(
            (total, { item, product }) => {

                return total + product.price * item.quantity;

            },
            0
        );


        const currency = items[0].product.currency || "EUR";


        checkoutSubtotal.textContent = formatPrice(
            subtotal,
            currency
        );


        // Calculate total

        checkoutTotal.textContent = formatPrice(
            subtotal,
            currency
        );

    }



    // Handle demonstration order submission

    if (checkoutForm) {

        checkoutForm.addEventListener("submit", event => {

            event.preventDefault();

            const formMessage = checkoutPage.querySelector(
                "#checkout-form-message"
            );

            const submitButton = checkoutForm.querySelector(
                "#place-order-button"
            );


            // Get the latest cart data

            const cart = getCart();


            // Prepare order items

            const orderItems = cart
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

                    if (!product || !Number.isFinite(product.price)) {
                        return null;
                    }

                    return {
                        productId: product.id,
                        name: product.name,
                        category: product.category,
                        image: product.image,
                        alt: product.alt || product.name,
                        size: item.size,
                        quantity: item.quantity,
                        unitPrice: product.price,
                        lineTotal: product.price * item.quantity,
                        currency: product.currency || "EUR"
                    };

                })
                .filter(Boolean);


            // Check whether the order contains products

            if (orderItems.length === 0) {

                if (formMessage) {
                    formMessage.textContent =
                        "Your bag is empty. Add an item before continuing.";

                    formMessage.hidden = false;
                }

                renderCheckout();

                return;

            }


            // Calculate order total

            const totalQuantity = orderItems.reduce(
                (total, item) => total + item.quantity,
                0
            );

            const total = orderItems.reduce(
                (sum, item) => sum + item.lineTotal,
                0
            );

            const currency = orderItems[0].currency;


            // Create demonstration order

            const order = {
                orderNumber: `NORD-DEMO-${Date.now()}`,
                createdAt: new Date().toISOString(),
                items: orderItems,
                totalQuantity: totalQuantity,
                total: total,
                currency: currency
            };


            // Save temporary order data

            try {

                sessionStorage.setItem(
                    "nord_demo_order",
                    JSON.stringify(order)
                );

            } catch (error) {

                if (formMessage) {
                    formMessage.textContent =
                        "Unable to prepare your demonstration order. Please try again.";

                    formMessage.hidden = false;
                }

                return;

            }


            // Redirect to order confirmation

            if (submitButton) {
                submitButton.disabled = true;
            }

            window.location.href = "order-success.html";

        });
        // Initial render

        renderCheckout();

    }
}
