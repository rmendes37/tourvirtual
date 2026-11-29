/**
 * ESTRUTURA DE DADOS DO TOUR VIRTUAL - IFF CAMPUS CENTRO
 * 
 * INSTRUÇÕES PARA ADICIONAR NOVOS VÍDEOS:
 * Substitua null pela URL completa do YouTube entre aspas.
 * Exemplo: youtubeUrl: "https://youtu.be"
 */

const tourData = [
    {
        categoria: "Visão Geral",
        titulo: "Visão do Alto",
        youtubeUrl: null
    },
    {
        categoria: "Bloco A",
        titulo: "Bloco A",
        subitens: [
            { titulo: "Corredor do andar térreo", youtubeUrl: null },
            { titulo: "Rampa de acesso ao 1º e 2º andar", youtubeUrl: null }
        ]
    },
    {
        categoria: "Bloco B",
        titulo: "Bloco B",
        subitens: [
            { titulo: "Corredor do curso de Eletrotécnica", youtubeUrl: "https://youtu.be" },
            { titulo: "Curso de Eletrônica", youtubeUrl: null },
            { titulo: "Corredor do curso de Mecânica", youtubeUrl: "https://youtu.be" },
            { titulo: "Corredor externo grande", youtubeUrl: "https://youtu.be" }
        ]
    },
    {
        categoria: "Bloco C",
        titulo: "Bloco C",
        subitens: [
            { titulo: "Ginásio", youtubeUrl: "https://youtu.be" }
        ]
    },
    {
        categoria: "Bloco D",
        titulo: "Bloco D",
        youtubeUrl: null
    },
    {
        categoria: "Bloco E",
        titulo: "Bloco E",
        subitens: [
            { titulo: "Biblioteca antiga", youtubeUrl: null }
        ]
    },
    {
        categoria: "Bloco F",
        titulo: "Bloco F",
        youtubeUrl: null
    },
    {
        categoria: "Bloco G",
        titulo: "Bloco G",
        subitens: [
            { titulo: "Biblioteca Nova", youtubeUrl: null },
            { titulo: "7º Andar - Arquitetura", youtubeUrl: null },
            { titulo: "Refeitório", youtubeUrl: "https://youtu.be/yW14O1iKjpk" }
        ]
    },
    {
        categoria: "Áreas Externas",
        titulo: "Estacionamento",
        youtubeUrl: null
    },
    {
        categoria: "Áreas Externas",
        titulo: "Pátio Interno",
        youtubeUrl: null
    },
    {
        categoria: "Áreas Externas",
        titulo: "Quadras",
        youtubeUrl: null
    }
];

// Extrai apenas o código de 11 caracteres do vídeo do YouTube
function extractVideoId(url) {
    if (!url) return null;
    const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regExp);
    return match ? match[1] : null;
}


// Elementos da interface
const menuList = document.getElementById("menu-list");
const youtubePlayer = document.getElementById("youtube-player");
const videoWrapper = document.getElementById("video-wrapper");
const placeholderScreen = document.getElementById("placeholder-screen");
const placeholderTitle = document.getElementById("placeholder-title");
const currentCategoryEl = document.getElementById("current-category");
const currentTitleEl = document.getElementById("current-title");
const sidebar = document.getElementById("sidebar");
const toggleMenuBtn = document.getElementById("toggle-menu");
const closeMenuBtn = document.getElementById("close-menu");

// Eventos de abrir/fechar barra lateral
toggleMenuBtn.addEventListener("click", () => sidebar.classList.remove("closed"));
closeMenuBtn.addEventListener("click", () => sidebar.classList.add("closed"));

// Carrega o ambiente selecionado
function loadLocation(categoria, titulo, youtubeUrl, buttonElement) {
    currentCategoryEl.textContent = categoria;
    currentTitleEl.textContent = titulo;

    document.querySelectorAll(".menu-item-btn, .submenu-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (buttonElement) {
        buttonElement.classList.add("active");
    }

    const videoId = extractVideoId(youtubeUrl);

    if (videoId) {
        placeholderScreen.classList.add("hidden");
        videoWrapper.classList.remove("hidden");
        youtubePlayer.src = "https://youtube.com" + videoId + "?autoplay=1&rel=0&modestbranding=1";
    } else {
        youtubePlayer.src = "";
        videoWrapper.classList.add("hidden");
        placeholderScreen.classList.remove("hidden");
        placeholderTitle.textContent = titulo;
    }

    if (window.innerWidth <= 600) {
        sidebar.classList.add("closed");
    }
}

// Gera a árvore de navegação
function buildMenu() {
    let firstVideoLoaded = false;

    tourData.forEach((item) => {
        const li = document.createElement("li");
        li.className = "menu-group";

        if (item.subitens && item.subitens.length > 0) {
            const btn = document.createElement("button");
            btn.className = "menu-item-btn";
            btn.innerHTML = '<span>' + item.titulo + '</span><i class="fas fa-chevron-down" style="font-size: 0.8rem;"></i>';

            const subUl = document.createElement("ul");
            subUl.className = "submenu";

            btn.addEventListener("click", () => {
                subUl.classList.toggle("open");
                const icon = btn.querySelector("i");
                icon.classList.toggle("fa-chevron-down");
                icon.classList.toggle("fa-chevron-up");
            });

            item.subitens.forEach((sub) => {
                const subLi = document.createElement("li");
                const subBtn = document.createElement("button");
                subBtn.className = "submenu-btn";

                const hasVideo = Boolean(extractVideoId(sub.youtubeUrl));
                const statusDot = hasVideo 
                    ? '<span class="dot-ready" title="Vídeo disponível"></span>' 
                    : '<span class="dot-pending" title="Em breve"></span>';

                subBtn.innerHTML = '<span>' + sub.titulo + '</span> ' + statusDot;

                subBtn.addEventListener("click", () => {
                    loadLocation(item.categoria, sub.titulo, sub.youtubeUrl, subBtn);
                });

                subLi.appendChild(subBtn);
                subUl.appendChild(subLi);

                if (hasVideo && !firstVideoLoaded) {
                    firstVideoLoaded = true;
                    subUl.classList.add("open");
                    const icon = btn.querySelector("i");
                    icon.classList.replace("fa-chevron-down", "fa-chevron-up");
                    loadLocation(item.categoria, sub.titulo, sub.youtubeUrl, subBtn);
                }
            });

            li.appendChild(btn);
            li.appendChild(subUl);
        } else {
            const btn = document.createElement("button");
            btn.className = "menu-item-btn";
            
            const hasVideo = Boolean(extractVideoId(item.youtubeUrl));
            const statusDot = hasVideo 
                ? '<span class="dot-ready" title="Vídeo disponível"></span>' 
                : '<span class="dot-pending" title="Em breve"></span>';

            btn.innerHTML = '<span>' + item.titulo + '</span> ' + statusDot;

            btn.addEventListener("click", () => {
                loadLocation(item.categoria, item.titulo, item.youtubeUrl, btn);
            });

            li.appendChild(btn);

            if (hasVideo && !firstVideoLoaded) {
                firstVideoLoaded = true;
                loadLocation(item.categoria, item.titulo, item.youtubeUrl, btn);
            }
        }

        menuList.appendChild(li);
    });
}

// Inicializa a aplicação
buildMenu();
