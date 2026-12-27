// NORD — Cart Module

import { getStorage, setStorage } from "./storage.js";

const CART_KEY = "cart";


// Get cart items

export function getCart() {

    const cart = getStorage(CART_KEY, []);

    return Array.isArray(cart) ? cart : [];

}


// Add product to cart

export function addToCart(productId, size) {

    if (!productId || !size) {
        return false;
    }

    const cart = getCart();


    // Check if the same product and size already exist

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


    // Save updated cart

    return setStorage(CART_KEY, cart);

}