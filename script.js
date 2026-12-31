// ==========================================
// EDUNEX SEARCH AND RESOURCE ENGINE
// ==========================================

const resources = {
    "Engineering Mathematics": {
        description: "Explore mathematical principles used to solve engineering problems.",
        category: "Engineering",
        level: "University",
        topics: "Calculus, differentiation, integration and matrices.",
        keywords: "engineering mathematics calculus limits differentiation integration matrices"
    },

    "Calculus for Engineers": {
        description: "Understand the mathematical foundations of calculus and its engineering applications.",
        category: "Mathematics",
        level: "University",
        topics: "Limits, differentiation and integration.",
        keywords: "calculus mathematics limits differentiation integration"
    },

    "Differential Equations": {
        description: "Explore equations used in mathematics and engineering.",
        category: "Mathematics",
        level: "University",
        topics: "First-order and higher-order differential equations.",
        keywords: "differential equations mathematics engineering ode"
    },

    "Electrical Engineering Fundamentals": {
        description: "Introduction to electrical and electronic engineering concepts.",
        category: "Engineering",
        level: "University",
        topics: "Electrical circuits, electronics and physics.",
        keywords: "electrical engineering electronics circuits physics electricity"
    },

    "General Science": {
        description: "Explore fundamental scientific concepts.",
        category: "Sciences",
        level: "University",
        topics: "Physics, chemistry and biology.",
        keywords: "science physics chemistry biology scientific"
    },

    "Introduction to Programming": {
        description: "Discover the foundations of computer programming.",
        category: "Technology",
        level: "Beginner",
        topics: "Programming, coding and computer science.",
        keywords: "technology programming coding computer software computer science"
    }
};


// SEARCH WORD ALTERNATIVES

const searchSynonyms = {
    math: ["mathematics", "calculus"],
    maths: ["mathematics", "calculus"],
    electronics: ["electrical", "engineering"],
    electricity: ["electrical", "circuits"],
    coding: ["programming"],
    software: ["programming", "technology"],
    computers: ["computer", "technology"],
    physics: ["science"],
    chemistry: ["science"],
    biology: ["science"],
    ode: ["differential", "equations"]
};


// HOMEPAGE SEARCH

function searchResources() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const searchTerm = input.value.trim();

    if (!searchTerm) {
        alert("Please enter a search term.");
        return;
    }

    window.location.href =
        "results.html?search=" + encodeURIComponent(searchTerm);
}


// RESULTS PAGE SEARCH

function searchAgain() {
    const input = document.getElementById("resultsInput");

    if (!input) return;

    const searchTerm = input.value.trim();

    if (!searchTerm) {
        alert("Please enter a search term.");
        return;
    }

    window.location.href =
        "results.html?search=" + encodeURIComponent(searchTerm);
}


// CATEGORY NAVIGATION

function browseCategory(category) {
    window.location.href =
        "results.html?category=" + encodeURIComponent(category);
}


// OPEN RESOURCE

function openResource(title) {
    window.location.href =
        "resource.html?title=" + encodeURIComponent(title);
}


// SMART SEARCH MATCHING

function getSearchWords(searchTerm) {
    const words = searchTerm
        .toLowerCase()
        .replace(/[^\w\s]/g, " ")
        .split(/\s+/)
        .filter(word => word.length > 0);

    let expandedWords = [...words];

    words.forEach(word => {
        if (searchSynonyms[word]) {
            expandedWords.push(...searchSynonyms[word]);
        }
    });

    return [...new Set(expandedWords)];
}


function matchesSearch(resource, searchTerm) {
    const searchableText = (
        resource.title + " " +
        resource.description + " " +
        resource.category + " " +
        resource.topics + " " +
        resource.keywords
    ).toLowerCase();

    const words = getSearchWords(searchTerm);

    return words.some(word => searchableText.includes(word));
}


// PROCESS PAGE PARAMETERS

const params = new URLSearchParams(window.location.search);

const searchTerm = params.get("search");
const selectedCategory = params.get("category");


// DISPLAY SEARCH RESULTS

const cards = document.querySelectorAll(".result-card");

if (cards.length > 0 && (searchTerm || selectedCategory)) {

    let matches = 0;

    const heading = document.getElementById("searchTitle");
    const input = document.getElementById("resultsInput");

    if (heading) {
        heading.textContent = selectedCategory
            ? "Category: " + selectedCategory
            : "Results for: " + searchTerm;
    }

    if (input && searchTerm) {
        input.value = searchTerm;
    }

    cards.forEach(card => {

        const titleElement = card.querySelector("h3");

        if (!titleElement) return;

        const title = titleElement.textContent.trim();
        const resource = resources[title];

        let showCard = false;

        if (resource) {

            if (selectedCategory) {
                showCard =
                    resource.category.toLowerCase() ===
                    selectedCategory.toLowerCase();
            }

            if (searchTerm) {
                showCard = matchesSearch(
                    {
                        ...resource,
                        title: title
                    },
                    searchTerm
                );
            }

        }

        card.style.display = showCard ? "block" : "none";

        if (showCard) {
            matches++;
        }

    });

    const noResults = document.getElementById("noResults");

    if (noResults) {
        noResults.style.display =
            matches === 0 ? "block" : "none";
    }

}


// RESOURCE DETAILS PAGE

const resourceTitle = params.get("title");

if (resourceTitle) {

    const resource = resources[resourceTitle];

    const titleElement =
        document.getElementById("resourceTitle");

    const descriptionElement =
        document.getElementById("resourceDescription");

    if (resource && titleElement && descriptionElement) {

        titleElement.textContent = resourceTitle;

        descriptionElement.textContent =
            resource.description;

        const info = document.querySelector(".resource-info");

        if (info) {

            info.innerHTML = `
                <h3>About this resource</h3>

                <p>${resource.description}</p>

                <p>
                    <strong>Platform:</strong> EDUNEX
                </p>

                <p>
                    <strong>Category:</strong> ${resource.category}
                </p>

                <p>
                    <strong>Level:</strong> ${resource.level}
                </p>

                <p>
                    <strong>Topics:</strong> ${resource.topics}
                </p>
            `;

        }

    } else if (titleElement && descriptionElement) {

        titleElement.textContent = "Resource Not Found";

        descriptionElement.textContent =
            "Sorry, this resource is not currently available.";

    }

}