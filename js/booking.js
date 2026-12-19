const form = document.getElementById("booking-form");
const destination = document.getElementById("destination");
const date = document.getElementById("date");
const confirmation = document.getElementById("confirmation");
const spotlightTitle = document.getElementById("spotlight-title");
const spotlightText = document.getElementById("spotlight-text");

const highlights = {
    Hunza: "Explore mountain views, traditional villages and the beautiful Hunza Valley.",
    Skardu: "Discover dramatic peaks, clear lakes and the wide valleys of Baltistan.",
    Swat: "Enjoy green hills, rivers and the scenic valleys of northern Khyber Pakhtunkhwa.",
    Murree: "Visit a popular hill town known for forest walks and cool mountain air.",
    Lahore: "Explore historic architecture, gardens and the food of Pakistan's cultural capital."
};

// Set the earliest selectable date to today using the local date.
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
date.min = year + "-" + month + "-" + day;

destination.addEventListener("change", function () {
    const place = destination.value || "Hunza";
    spotlightTitle.textContent = "Discover " + place;
    spotlightText.textContent = highlights[place];
    confirmation.hidden = true;
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();

    if (!name) {
        document.getElementById("name").setCustomValidity("Please enter your name.");
        document.getElementById("name").reportValidity();
        return;
    }

    confirmation.textContent =
        "Thank you, " + name + "! Your enquiry for " + destination.value +
        " on " + date.value + " is ready to review.";
    confirmation.hidden = false;
});

document.getElementById("name").addEventListener("input", function () {
    this.setCustomValidity("");
    confirmation.hidden = true;
});

form.addEventListener("input", function () {
    confirmation.hidden = true;
});
