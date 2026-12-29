// NORD — Favorites Module

import { getStorage, setStorage } from "./storage.js";

const FAVORITES_KEY = "favorites";


// Get favorite product IDs

export function getFavorites() {

    const favorites = getStorage(FAVORITES_KEY, []);

    if (!Array.isArray(favorites)) {
        return [];
    }

    return [
        ...new Set(
            favorites.filter(item =>
                typeof item === "string" &&
                item.trim() !== ""
            )
        )
    ];

}


// Check if product is in favorites

export function isFavorite(productId) {

    if (!productId) {
        return false;
    }

    return getFavorites().includes(productId);

}


// Add product to favorites

export function addToFavorites(productId) {

    if (!productId) {
        return false;
    }

    const favorites = getFavorites();

    if (favorites.includes(productId)) {
        return true;
    }

    favorites.push(productId);

    return setStorage(FAVORITES_KEY, favorites);

}


// Remove product from favorites

export function removeFromFavorites(productId) {

    if (!productId) {
        return false;
    }

    const favorites = getFavorites();

    const updatedFavorites = favorites.filter(
        id => id !== productId
    );

    return setStorage(FAVORITES_KEY, updatedFavorites);

}