// NORD — Storage Module

const STORAGE_PREFIX = "nord_";


// Get data from localStorage

export function getStorage(key, fallback = null) {

    try {

        const savedValue = localStorage.getItem(
            `${STORAGE_PREFIX}${key}`
        );

        if (savedValue === null) {
            return fallback;
        }

        return JSON.parse(savedValue);

    } catch (error) {

        console.error("NORD storage read error:", error);

        return fallback;

    }

}


// Save data to localStorage

export function setStorage(key, value) {

    try {

        localStorage.setItem(
            `${STORAGE_PREFIX}${key}`,
            JSON.stringify(value)
        );

        return true;

    } catch (error) {

        console.error("NORD storage save error:", error);

        return false;

    }

}


// Remove data from localStorage

export function removeStorage(key) {

    try {

        localStorage.removeItem(
            `${STORAGE_PREFIX}${key}`
        );

        return true;

    } catch (error) {

        console.error("NORD storage remove error:", error);

        return false;

    }

}