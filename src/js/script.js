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

// === FOOTER DINÂMICO ===
function criarFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const caminhos = obterCaminhoBase();

    footer.innerHTML = `
        <div class="footer-grid">
            <div class="footer-coluna">
                <div class="footer-logo">
                    <img src="${caminhos.logo}" alt="Logo PRISMA PetShop">
                    <span>PRISMA PetShop</span>
                </div>
                <p>Cuidando do seu pet com amor e dedicação há mais de 10 anos.</p>
            </div>

            <div class="footer-coluna center">
                <h4>Contato</h4>
                <ul>
                    <li><a href="tel:+5511930470189">
                        <i class="fa-solid fa-phone"></i>
                        (11) 93047-0189
                    </a></li>
                    <li><a href="mailto:equipeprisma.oficial@gmail.com">
                        <i class="fa-solid fa-envelope"></i>
                        equipeprisma.oficial@gmail.com
                    </a></li>
                </ul>
            </div>

            <div class="footer-coluna right">
                <h4>Redes Sociais</h4>
                <div class="footer-redes">
                    <a href="#" aria-label="Instagram">
                        <i class="fa-brands fa-instagram"></i>
                    </a>
                    <a href="#" aria-label="TikTok">
                        <i class="fa-brands fa-tiktok"></i>
                    </a>
                    <a href="#" aria-label="LinkedIn">
                        <i class="fa-brands fa-linkedin-in"></i>
                    </a>
                </div>
            </div>
        </div>

        <div class="footer-copy">
            &copy; ${new Date().getFullYear()} PRISMA PetShop. Todos os direitos reservados.
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', criarFooter);