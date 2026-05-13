// === MENU HAMBURGUER ===
document.addEventListener('DOMContentLoaded', function() {
    const menuIcone = document.getElementById("menu-hamburguer");
    const navMenu = document.querySelector(".nav-direita nav");

    if (menuIcone && navMenu) {
        menuIcone.addEventListener('click', function() {
            navMenu.classList.toggle("active");
            menuIcone.classList.toggle("open");
        });
    }
});
