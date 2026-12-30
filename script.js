function toggleMenu() {
    const menu = document.getElementById("mobile-menu");
    const icon = document.querySelector(".hamburger-icon");

    if (!menu || !icon) return;

    const isOpen = menu.classList.toggle("open");
    icon.classList.toggle("open", isOpen);
    icon.setAttribute("aria-expanded", String(isOpen));
    icon.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

// Close the mobile menu when the user presses Escape.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        const menu = document.getElementById("mobile-menu");
        const icon = document.querySelector(".hamburger-icon");
        if (menu && icon && menu.classList.contains("open")) {
            menu.classList.remove("open");
            icon.classList.remove("open");
            icon.setAttribute("aria-expanded", "false");
            icon.setAttribute("aria-label", "Open navigation menu");
        }
    }
});
