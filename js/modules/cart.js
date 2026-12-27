
// NORD — Cart Module

import { getStorage, setStorage } from "./storage.js";

const CART_KEY = "cart";


// Get cart items

export function getCart() {

    const cart = getStorage(CART_KEY, []);

    return Array.isArray(cart) ? cart : [];

}


// Update shopping bag counter

export function updateCartBadge() {

    const totalQuantity = getCart().reduce((total, item) => {

        if (
            !item ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        ) {
            return total;
        }

        return total + item.quantity;

    }, 0);


    const bagLinks = document.querySelectorAll(
        '.header-actions a[href="cart.html"]'
    );

    bagLinks.forEach(link => {

        link.textContent = `Bag (${totalQuantity})`;

        link.setAttribute(
            "aria-label",
            `Shopping bag, ${totalQuantity} items`
        );

    });

}


// Save cart and update its counter

function saveCart(cart) {

    const success = setStorage(CART_KEY, cart);

    if (success) {
        updateCartBadge();
    }

    return success;

}


// Add product to cart

export function addToCart(productId, size) {

    if (!productId || !size) {
        return false;
    }

    const cart = getCart();

    const existingItem = cart.find(item =>
        item.productId === productId &&
        item.size === size
    );


    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({
            productId: productId,
            size: size,
            quantity: 1
        });

    }

    return saveCart(cart);

}


// Update cart item quantity

export function updateCartQuantity(productId, size, quantity) {

    if (
        !productId ||
        !size ||
        !Number.isInteger(quantity) ||
        quantity < 1
    ) {
        return false;
    }

    const cart = getCart();

    const item = cart.find(item =>
        item.productId === productId &&
        item.size === size
    );

    if (!item) {
        return false;
    }

    item.quantity = quantity;

    return saveCart(cart);

}


// Remove item from cart

export function removeFromCart(productId, size) {

    if (!productId || !size) {
        return false;
    }

    const cart = getCart();

    const updatedCart = cart.filter(item =>
        !(
            item.productId === productId &&
            item.size === size
        )
    );

    if (updatedCart.length === cart.length) {
        return false;
    }

    return saveCart(updatedCart);

}


// Clear cart

export function clearCart() {

    return saveCart([]);

}
