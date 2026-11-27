
// Select HTML elements
const menuToggle = document.querySelector(".menu-toggle");
const menuPanel = document.querySelector("#menu-panel");

// Toggle navigation menu
menuToggle.addEventListener("click", () => {

    const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

    // Toggle menu visibility
    menuPanel.hidden = isOpen;

    // Update accessibility attributes
    menuToggle.setAttribute("aria-expanded", String(!isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open menu" : "Close menu"
    );

});


// Close menu after selecting a link

const menuLinks = menuPanel.querySelectorAll("a");

menuLinks.forEach((link) => {

    link.addEventListener("click", () => {

        menuPanel.hidden = true;

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open menu");

    });

});
