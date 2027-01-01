
// NORD — Authentication Module

import { getStorage, setStorage } from "../modules/storage.js";
import { updateAccountLink } from "../modules/header.js";

// Initialize Authentication Page

export function initAuth() {

    const authPage = document.querySelector("#auth-page");

    if (!authPage) {
        return;
    }


    // Get HTML Elements

    const authForm = document.querySelector("#auth-form");

    const nameInput = document.querySelector("#profile-name");

    const formMessage = document.querySelector("#auth-form-message");


    if (!authForm || !nameInput || !formMessage) {
        return;
    }


    // Check Existing Demo Profile

    const savedProfile = getStorage("demo_profile", null);

    if (
        savedProfile &&
        typeof savedProfile.displayName === "string"
    ) {

        formMessage.textContent =
            `A demo profile is already saved as "${savedProfile.displayName}". Saving another name will replace it.`;

        formMessage.hidden = false;

    }


    // Handle Profile Creation

    authForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const displayName = nameInput.value.trim();


        // Validate Display Name

        if (displayName.length < 2) {

            formMessage.textContent =
                "Please enter a display name with at least two characters.";

            formMessage.hidden = false;

            nameInput.focus();

            return;

        }


        // Save Demo Profile

        const saved = setStorage("demo_profile", {
            displayName: displayName
        });


        if (!saved) {

            formMessage.textContent =
                "Unable to save your profile. Please try again.";

            formMessage.hidden = false;

            return;

        }
        updateAccountLink();

        // Show Success Message

        formMessage.textContent =
            `Your demonstration profile "${displayName}" has been saved successfully.`;

        formMessage.hidden = false;

        authForm.reset();

    });

}
