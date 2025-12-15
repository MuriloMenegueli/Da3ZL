document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-trigger");
    const sideMenu = document.querySelector(".side-menu");
    const toggles = document.querySelectorAll(".submenu-toggle");

    menuBtn.addEventListener("click", () => {
        sideMenu.classList.toggle("active");
    });

    toggles.forEach(item => {
        item.addEventListener("click", () => {
            item.classList.toggle("active");
        });
    });
});
