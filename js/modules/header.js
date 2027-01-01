// NORD — Header Module

import { getCompareItems } from "./compare.js";
import { getStorage } from "./storage.js";

// Update comparison badge

export function updateCompareBadge() {

    const compareBadge = document.querySelector("#compare-badge");

    if (!compareBadge) {
        return;
    }

    const total = getCompareItems().length;

    compareBadge.textContent = total;

}
// Update Account Link

export function updateAccountLink() {

    const accountLink = document.querySelector(
        '.header-actions a[aria-label="Account"]'
    );

    if (!accountLink) {
        return;
    }


    const profile = getStorage("demo_profile", null);

    const isSignedIn =
        profile &&
        typeof profile === "object" &&
        typeof profile.displayName === "string" &&
        profile.displayName.trim().length > 0;


    accountLink.href = isSignedIn
        ? "account.html"
        : "auth.html";

}