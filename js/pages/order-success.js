
// NORD — Order Success Page

import { clearCart } from "../modules/cart.js";


// Initialize order success page

export function initOrderSuccess() {

    const successPage = document.querySelector("#order-success-page");

    if (!successPage) {
        return;
    }


    // Get HTML elements

    const successContent = successPage.querySelector(
        "#order-success-content"
    );

    const unavailableMessage = successPage.querySelector(
        "#order-success-unavailable"
    );

    const orderNumber = successPage.querySelector(
        "#demo-order-number"
    );

    const orderCount = successPage.querySelector(
        "#success-order-count"
    );

    const orderItemsContainer = successPage.querySelector(
        "#success-order-items"
    );

    const orderTotal = successPage.querySelector(
        "#success-order-total"
    );

    const demoNote = successPage.querySelector(
        ".order-success-demo-note"
    );


    if (
        !successContent ||
        !unavailableMessage ||
        !orderNumber ||
        !orderCount ||
        !orderItemsContainer ||
        !orderTotal
    ) {
        return;
    }


    // Show unavailable message

    function showUnavailableMessage() {

        successContent.hidden = true;
        unavailableMessage.hidden = false;

    }


    // Format price

    function formatPrice(amount, currency = "EUR") {

        return new Intl.NumberFormat("en-IE", {
            style: "currency",
            currency: currency
        }).format(amount);

    }


    // Get saved order

    let order;

    try {

        const savedOrder = sessionStorage.getItem(
            "nord_demo_order"
        );

        if (!savedOrder) {
            showUnavailableMessage();
            return;
        }

        order = JSON.parse(savedOrder);

    } catch (error) {

        showUnavailableMessage();
        return;

    }


    // Validate saved order

    if (
        !order ||
        typeof order.orderNumber !== "string" ||
        !Array.isArray(order.items) ||
        order.items.length === 0 ||
        !Number.isFinite(order.total)
    ) {

        showUnavailableMessage();
        return;

    }


    const validItems = order.items.every(item =>

        item &&
        typeof item.name === "string" &&
        typeof item.size === "string" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        Number.isFinite(item.lineTotal) &&
        item.lineTotal >= 0

    );


    if (!validItems) {

        showUnavailableMessage();
        return;

    }


    // Prepare order content

    const fragment = document.createDocumentFragment();

    const currency = order.currency || "EUR";

    let totalQuantity = 0;


    try {

        // Create order items

        order.items.forEach(item => {

            const orderItem = document.createElement("article");
            orderItem.className = "success-order-item";


            // Product image

            const imageWrap = document.createElement("div");
            imageWrap.className = "success-order-item-image-wrap";

            const image = document.createElement("img");

            image.src = item.image;
            image.alt = item.alt || item.name;
            image.className = "success-order-item-image";
            image.loading = "lazy";

            imageWrap.append(image);


            // Product information

            const productInfo = document.createElement("div");
            productInfo.className = "success-order-item-info";

            const name = document.createElement("h3");
            name.className = "success-order-item-name";
            name.textContent = item.name;

            const details = document.createElement("p");
            details.className = "success-order-item-details";

            details.textContent =
                `Size: ${item.size} · Quantity: ${item.quantity}`;

            productInfo.append(
                name,
                details
            );


            // Item price

            const price = document.createElement("strong");
            price.className = "success-order-item-price";

            price.textContent = formatPrice(
                item.lineTotal,
                item.currency || currency
            );


            orderItem.append(
                imageWrap,
                productInfo,
                price
            );

            fragment.append(orderItem);

            totalQuantity += item.quantity;

        });


        // Display order information

        orderItemsContainer.replaceChildren(fragment);

        orderNumber.textContent = order.orderNumber;

        orderCount.textContent =
            `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

        orderTotal.textContent = formatPrice(
            order.total,
            currency
        );


    } catch (error) {

        showUnavailableMessage();
        return;

    }


    // Show successful order

    unavailableMessage.hidden = true;
    successContent.hidden = false;


    // Clear cart after successful display

    const cartCleared = clearCart();

    if (!cartCleared && demoNote) {

        demoNote.textContent =
            "Your demonstration order is complete, but the bag could not be cleared automatically.";

    }

}
