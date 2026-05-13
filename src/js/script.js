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

// === DETECTAR CAMINHO PARA LINKS ===
function obterCaminhoBase() {
    const path = window.location.pathname;

    if (path.includes('/src/pages/')) {
        return {
            home: '../../index.html',
            portifolio: './portifolio.html',
            sobre: './sobre.html',
            contato: './contato.html',
            logo: '../assets/LogoPrismaPetShop.png'
        };
    }
    return {
        home: './index.html',
        portifolio: './src/pages/portifolio.html',
        sobre: './src/pages/sobre.html',
        contato: './src/pages/contato.html',
        logo: './src/assets/LogoPrismaPetShop.png'
    };
}