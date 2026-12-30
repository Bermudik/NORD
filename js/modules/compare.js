// NORD — Compare Module

import { getStorage, setStorage } from "./storage.js";

const COMPARE_KEY = "compare";

export const MAX_COMPARE_ITEMS = 3;


// Get comparison items

export function getCompareItems() {

    const items = getStorage(COMPARE_KEY, []);

    if (!Array.isArray(items)) {
        return [];
    }

    return [
        ...new Set(
            items.filter(item =>
                typeof item === "string" &&
                item.trim() !== ""
            )
        )
    ].slice(0, MAX_COMPARE_ITEMS);

}


// Check if product is in comparison

export function isInCompare(productId) {

    if (!productId) {
        return false;
    }

    return getCompareItems().includes(productId);

}


// Add product to comparison

export function addToCompare(productId) {

    if (
        typeof productId !== "string" ||
        productId.trim() === ""
    ) {
        return false;
    }

    const items = getCompareItems();

    if (items.includes(productId)) {
        return true;
    }

    if (items.length >= MAX_COMPARE_ITEMS) {
        return false;
    }

    items.push(productId);

    return setStorage(COMPARE_KEY, items);

}


// Remove product from comparison

export function removeFromCompare(productId) {

    if (!productId) {
        return false;
    }

    const items = getCompareItems();

    const updatedItems = items.filter(
        id => id !== productId
    );

    return setStorage(COMPARE_KEY, updatedItems);

}


// Clear comparison

export function clearCompare() {

    return setStorage(COMPARE_KEY, []);

}