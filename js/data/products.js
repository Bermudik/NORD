// NORD — Product Database

export const products = [
    {
        id: "everyday-coat",
        name: "The Everyday Coat",
        category: "outerwear",
        audience: ["men", "women"],

        price: 289,
        oldPrice: 349,

        currency: "EUR",
        isNew: true,
        isSale: true,

        image: "assets/images/products/arrival-coat.webp",
        alt: "NORD Everyday Coat",
        description: "A refined everyday layer with a relaxed silhouette and a clean, versatile design.",
        fit: "Relaxed fit",
        features: [
            "Clean, minimal silhouette",
            "Designed for easy layering",
            "Everyday outerwear essential"
        ],
        sizes: ["XS", "S", "M", "L", "XL"]
    },

    {
        id: "soft-knit",
        name: "The Soft Knit",
        category: "knitwear",
        audience: ["men", "women"],

        price: 119,
        oldPrice: null,

        currency: "EUR",
        isNew: true,
        isSale: false,

        image: "assets/images/products/arrival-knit.webp",
        alt: "NORD Soft Knit",
        description: "An understated knitwear essential designed to work on its own or as an additional layer.",
        fit: "Regular fit",
        features: [
            "Minimal everyday design",
            "Easy-to-layer silhouette",
            "Versatile styling"
        ],
        sizes: ["XS", "S", "M", "L", "XL"]
    },

    {
        id: "everyday-sneakers",
        name: "Everyday Sneakers",
        category: "footwear",
        audience: ["men", "women"],

        price: 139,
        oldPrice: 159,

        currency: "EUR",
        isNew: true,
        isSale: true,

        image: "assets/images/products/arrival-sneakers.webp",
        alt: "NORD Everyday Sneakers",
        description: "A versatile everyday sneaker with a clean design for relaxed, contemporary looks.",
        fit: "Regular fit",
        features: [
            "Low-profile everyday style",
            "Minimal design",
            "Easy to pair with casual looks"
        ],
        sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"]
    },

    {
        id: "relaxed-trousers",
        name: "Relaxed Trousers",
        category: "bottoms",
        audience: ["men", "women"],

        price: 149,
        oldPrice: null,

        currency: "EUR",
        isNew: true,
        isSale: false,

        image: "assets/images/products/arrival-trousers.webp",
        alt: "NORD Relaxed Trousers",
        description: "Relaxed everyday trousers with a clean, modern profile and versatile styling.",
        fit: "Relaxed fit",
        features: [
            "Relaxed silhouette",
            "Clean everyday design",
            "Easy to style with layered looks"
        ],
        sizes: ["EU 44", "EU 46", "EU 48", "EU 50", "EU 52"]
    }
];