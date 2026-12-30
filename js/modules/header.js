// NORD — Header Module

import { getCompareItems } from "./compare.js";


// Update comparison badge

export function updateCompareBadge() {

    const compareBadge = document.querySelector("#compare-badge");

    if (!compareBadge) {
        return;
    }

    const total = getCompareItems().length;

    compareBadge.textContent = total;

}