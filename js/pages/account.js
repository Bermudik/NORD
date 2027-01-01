
// NORD — Account Module

import { getStorage, removeStorage } from "../modules/storage.js";
import { updateAccountLink } from "../modules/header.js";

// Initialize Account Page

export function initAccount() {

    const accountPage = document.querySelector("#account-page");

    if (!accountPage) {
        return;
    }


    // Get HTML Elements

    const accountCard = document.querySelector("#account-card");

    const accountEmpty = document.querySelector("#account-empty");

    const accountName = document.querySelector("#account-name");

    const logoutButton = document.querySelector("#account-logout");

    const accountMessage = document.querySelector("#account-message");


    if (
        !accountCard ||
        !accountEmpty ||
        !accountName ||
        !logoutButton ||
        !accountMessage
    ) {
        return;
    }


    // Render Account

    function renderAccount() {

        const profile = getStorage("demo_profile", null);

        const hasProfile =
            profile &&
            typeof profile === "object" &&
            typeof profile.displayName === "string" &&
            profile.displayName.trim().length > 0;


        accountCard.hidden = !hasProfile;

        accountEmpty.hidden = Boolean(hasProfile);

        accountMessage.hidden = true;


        if (!hasProfile) {
            return;
        }


        accountName.textContent = profile.displayName.trim();

    }


    // Handle Sign Out

    logoutButton.addEventListener("click", () => {

        const removed = removeStorage("demo_profile");


        if (!removed) {

            accountMessage.textContent =
                "Unable to sign out. Please try again.";

            accountMessage.hidden = false;

            return;

        }

        updateAccountLink();
        renderAccount();

        accountMessage.textContent =
            "You have signed out of your demonstration profile.";

        accountMessage.hidden = false;

    });


    // Initial Render

    renderAccount();

}
