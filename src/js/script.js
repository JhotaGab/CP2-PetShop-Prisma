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


let carrinho = JSON.parse(localStorage.getItem('prismaCarrinho')) || [];

function criarInterfaceCarrinho() {
    const sidebarHTML = `
        <div id="overlay-carrinho"></div>
        <div id="sidebar-carrinho">
            <div class="carrinho-header">
                <h2>Seu Carrinho</h2>
                <button id="btn-fechar-carrinho"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="carrinho-itens" id="lista-carrinho">
                </div>
            <div class="carrinho-footer">
                <div class="carrinho-total">
                    <span>Total:</span>
                    <span id="carrinho-total-valor">R$ 0,00</span>
                </div>
                <button class="btn-finalizar" onclick="finalizarCompra()">Finalizar Compra</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', sidebarHTML);

    const btnAbrir = document.getElementById('btn-abrir-carrinho');
    const btnFechar = document.getElementById('btn-fechar-carrinho');
    const overlay = document.getElementById('overlay-carrinho');
    const sidebar = document.getElementById('sidebar-carrinho');

    if(btnAbrir) {
        btnAbrir.addEventListener('click', (e) => {
            e.preventDefault();
            sidebar.classList.add('aberto');
            overlay.classList.add('aberto');
        });
    }

    const fecharCarrinho = () => {
        sidebar.classList.remove('aberto');
        overlay.classList.remove('aberto');
    };

    btnFechar.addEventListener('click', fecharCarrinho);
    overlay.addEventListener('click', fecharCarrinho);


    atualizarCarrinhoVisual();
}
function adicionarAoCarrinho(id, nome, preco) {

    const itemExistente = carrinho.find(item => item.id === id);
    
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ id, nome, preco, quantidade: 1 });
    }

    salvarEAtualizar();
    
    document.getElementById('sidebar-carrinho').classList.add('aberto');
    document.getElementById('overlay-carrinho').classList.add('aberto');
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    salvarEAtualizar();
}


function salvarEAtualizar() {
    localStorage.setItem('prismaCarrinho', JSON.stringify(carrinho));
    atualizarCarrinhoVisual();
}


function atualizarCarrinhoVisual() {
    const lista = document.getElementById('lista-carrinho');
    const contador = document.getElementById('carrinho-contador');
    const totalValor = document.getElementById('carrinho-total-valor');

    if (!lista) return; 
    lista.innerHTML = '';
    
    let total = 0;
    let qtdTotal = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = '<p style="text-align:center; color:gray; margin-top: 20px;">Seu carrinho está vazio 🐶</p>';
    } else {
        carrinho.forEach(item => {
            total += item.preco * item.quantidade;
            qtdTotal += item.quantidade;

            lista.innerHTML += `
                <div class="carrinho-item">
                    <div class="carrinho-item-info">
                        <h4>${item.nome} (x${item.quantidade})</h4>
                        <p>R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</p>
                    </div>
                    <button class="btn-remover-item" onclick="removerDoCarrinho('${item.id}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        });
    }

    if(contador) contador.innerText = qtdTotal;
    totalValor.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Redirecionando para o pagamento do PRISMA PetShop...");
    carrinho = []; 
    salvarEAtualizar();
    document.getElementById('sidebar-carrinho').classList.remove('aberto');
    document.getElementById('overlay-carrinho').classList.remove('aberto');
}

document.addEventListener('DOMContentLoaded', criarInterfaceCarrinho);