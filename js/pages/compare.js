// NORD — Compare Page

import { products } from "../data/products.js";

import {
    getCompareItems,
    removeFromCompare,
    clearCompare,
    MAX_COMPARE_ITEMS
} from "../modules/compare.js";
import { updateCompareBadge } from "../modules/header.js";

// Initialize compare page

export function initCompare() {

    const comparePage = document.querySelector("#compare-page");

    if (!comparePage) {
        return;
    }


    // Get HTML elements

    const compareContent = document.querySelector("#compare-content");
    const compareCount = document.querySelector("#compare-count");
    const compareEmpty = document.querySelector("#compare-empty");
    const clearButton = document.querySelector("#clear-compare");

    const tableHead = document.querySelector("#compare-table-head");
    const tableBody = document.querySelector("#compare-table-body");

    if (
        !compareContent ||
        !compareCount ||
        !compareEmpty ||
        !clearButton ||
        !tableHead ||
        !tableBody
    ) {
        return;
    }


    // Format price

    function formatPrice(price, currency = "EUR") {

        return new Intl.NumberFormat("en", {
            style: "currency",
            currency: currency
        }).format(price);

    }


    // Format text labels

    function formatLabel(value) {

        if (!value) {
            return "—";
        }

        return value
            .split(" ")
            .map(word =>
                word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join(" ");

    }


    // Create product header

    function createProductHeader(product) {

        const cell = document.createElement("th");
        cell.scope = "col";

        const wrapper = document.createElement("div");
        wrapper.className = "compare-product-header";


        // Product link

        const link = document.createElement("a");

        link.className = "compare-product-link";

        link.href =
            `product.html?id=${encodeURIComponent(product.id)}`;


        // Product image

        const image = document.createElement("img");

        image.className = "compare-product-image";
        image.src = product.image;
        image.alt = product.alt || product.name;
        image.loading = "lazy";


        // Product name

        const name = document.createElement("span");

        name.className = "compare-product-name";
        name.textContent = product.name;


        link.append(image, name);


        // Remove button

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.className = "compare-remove-button";
        removeButton.textContent = "Remove";

        removeButton.setAttribute(
            "aria-label",
            `Remove ${product.name} from comparison`
        );


        removeButton.addEventListener("click", () => {

            const success = removeFromCompare(product.id);

            if (success) {
                renderCompare();
                updateCompareBadge();
            }
        });


        wrapper.append(link, removeButton);

        cell.append(wrapper);

        return cell;

    }


    // Comparison rows

    const comparisonRows = [

        {
            label: "Category",

            value: product =>
                formatLabel(product.category)
        },

        {
            label: "Price",

            value: product =>
                formatPrice(product.price, product.currency)
        },

        {
            label: "Previous price",

            value: product =>
                product.oldPrice !== null
                    ? formatPrice(product.oldPrice, product.currency)
                    : "—"
        },

        {
            label: "Audience",

            value: product =>
                Array.isArray(product.audience)
                    ? product.audience.map(formatLabel).join(", ")
                    : "—"
        },

        {
            label: "Fit",

            value: product =>
                product.fit || "—"
        },

        {
            label: "Available sizes",

            value: product =>
                Array.isArray(product.sizes)
                    ? product.sizes.join(", ")
                    : "—"
        },

        {
            label: "Features",

            features: true
        },

        {
            label: "Collection status",

            value: product => {

                const statuses = [];

                if (product.isNew) {
                    statuses.push("NEW");
                }

                if (product.isSale) {
                    statuses.push("SALE");
                }

                return statuses.length > 0
                    ? statuses.join(" / ")
                    : "—";

            }
        }

    ];


    // Create comparison table rows

    function createComparisonRow(row, compareProducts) {

        const tableRow = document.createElement("tr");


        // Row heading

        const heading = document.createElement("th");

        heading.scope = "row";
        heading.textContent = row.label;

        tableRow.append(heading);


        // Product values

        compareProducts.forEach(product => {

            const cell = document.createElement("td");


            // Product features

            if (row.features) {

                const features = Array.isArray(product.features)
                    ? product.features
                    : [];

                if (features.length === 0) {

                    cell.textContent = "—";

                } else {

                    const list = document.createElement("ul");

                    list.className = "compare-feature-list";

                    features.forEach(feature => {

                        const item = document.createElement("li");

                        item.textContent = feature;

                        list.append(item);

                    });

                    cell.append(list);

                }

            } else {

                cell.textContent = row.value(product);

            }


            tableRow.append(cell);

        });


        return tableRow;

    }


    // Render comparison

    function renderCompare() {

        const compareIds = getCompareItems();

        const compareProducts = compareIds
            .map(id => products.find(product => product.id === id))
            .filter(Boolean);


        // Handle empty comparison

        if (compareProducts.length === 0) {

            compareContent.hidden = true;
            compareEmpty.hidden = false;

            tableHead.replaceChildren();
            tableBody.replaceChildren();

            compareCount.textContent =
                `0 of ${MAX_COMPARE_ITEMS} products`;

            return;

        }


        // Show comparison content

        compareContent.hidden = false;
        compareEmpty.hidden = true;


        // Create table header

        const headerRow = document.createElement("tr");

        const firstHeading = document.createElement("th");

        firstHeading.scope = "col";
        firstHeading.textContent = "Product";

        headerRow.append(firstHeading);


        compareProducts.forEach(product => {

            headerRow.append(
                createProductHeader(product)
            );

        });

        tableHead.replaceChildren(headerRow);


        // Create comparison body

        const fragment = document.createDocumentFragment();

        comparisonRows.forEach(row => {

            fragment.append(
                createComparisonRow(row, compareProducts)
            );

        });

        tableBody.replaceChildren(fragment);


        // Update comparison count

        compareCount.textContent =
            `${compareProducts.length} of ${MAX_COMPARE_ITEMS} products`;

    }


    // Clear all products

    clearButton.addEventListener("click", () => {

        const success = clearCompare();

        if (success) {
            renderCompare();
        }

    });


    // Initial render

    renderCompare();

}