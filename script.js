const tourData = [
    {
        categoria: "Visão Geral",
        titulo: "Visão do Alto",
        subitens: [
            { titulo: "Nas alturas 1", videoId: "mSpCEJSUUhU" },
            { titulo: "Nas alturas 2", videoId: "txNYREXvdA4" },
            { titulo: "Nas alturas 3", videoId: "VsA9OI7wNhY" }
        ]
    },
    {
        categoria: "Bloco A",
        titulo: "Bloco A",
        subitens: [
            { titulo: "Corredor do andar térreo", videoId: null },
            { titulo: "Rampa de acesso ao 1º e 2º andar", videoId: null }
        ]
    },
    {
        categoria: "Bloco B",
        titulo: "Bloco B",
        subitens: [
            { titulo: "Corredor do curso de Eletrotécnica", videoId: "RmeomiHndfg" },
            { titulo: "Corredor do curso de Mecânica", videoId: "PwaFo60sBkM" },
            { titulo: "Corredor externo grande", videoId: "bF4B_52yUQs" }
        ]
    },
    {
        categoria: "Bloco C",
        titulo: "Bloco C",
        subitens: [
            { titulo: "Ginásio", videoId: "JV4IO62q92M" },
            { titulo: "Quadra e Piscina", videoId: "TFkQdW3_8mI" } 
        ]
    },
    {
        categoria: "Bloco D",
        titulo: "Bloco D", 
        subitens: [
            { titulo: "Auditório Cristina Bastos", videoId: "lVp9ZM6gNzw" }
        ]
    },
    {
        categoria: "Bloco E",
        titulo: "Bloco E",
        subitens: [
            { titulo: "Biblioteca antiga", videoId: "pWBttV55hdY" }
        ]
    },
    {
        categoria: "Bloco F",
        titulo: "Bloco F",
        videoId: null // Padronizado de youtubeUrl para videoId
    },
    {
        categoria: "Bloco G",
        titulo: "Bloco G",
        subitens: [
            { titulo: "Biblioteca Nova", videoId: null },
            { titulo: "7º Andar - Arquitetura", videoId: null },
            { titulo: "Refeitório", videoId: "yW14O1iKjpk" }
        ]
    },
    {
        categoria: "Áreas Externas",
        titulo: "Estacionamento",
        subitens: [
            { titulo: "Estacionamento 1", videoId: "kvwTPnmsHFE" },
            { titulo: "Estacionamento 2", videoId: "7fEK3vewfkk" }
        ]
    },
    {
        categoria: "Áreas Externas",
        titulo: "Pátio Interno",  
       subitens: [
            { titulo: "Patio Interno", videoId: "meZKtEFMZ7A" }
        ]
    },
    {
        categoria: "Áreas Externas",
        titulo: "Quadras",
        videoId: null
    },
     {
        categoria: "Equipe Produção",
        titulo: "Equipe",
         subitens: [
            { titulo: "Equipe Produtora", videoId: "U5PWAEl8uGk" }
            ]
    }

    
];

const menuList = document.getElementById("menu-list");
const youtubePlayer = document.getElementById("youtube-player");
const videoWrapper = document.getElementById("video-wrapper");
const placeholderScreen = document.getElementById("placeholder-screen");
const placeholderTitle = document.getElementById("placeholder-title");
const mapScreen = document.getElementById("map-screen");
const btnShowMap = document.getElementById("btn-show-map");
const currentCategoryEl = document.getElementById("current-category");
const currentTitleEl = document.getElementById("current-title");
const sidebar = document.getElementById("sidebar");
const toggleMenuBtn = document.getElementById("toggle-menu");
const closeMenuBtn = document.getElementById("close-menu");

toggleMenuBtn.addEventListener("click", () => sidebar.classList.remove("closed"));
closeMenuBtn.addEventListener("click", () => sidebar.classList.add("closed"));

// Função para exibir o Mapa do Campus
function showCampusMap() {
    currentCategoryEl.textContent = "Visão Geral";
    currentTitleEl.textContent = "Mapa do Campus Centro";

    // Pausa o vídeo para não continuar tocando áudio ao fundo
    youtubePlayer.src = "";

    // Alterna visibilidade das telas
    videoWrapper.classList.add("hidden");
    placeholderScreen.classList.add("hidden");
    mapScreen.classList.remove("hidden");

    // Atualiza destaque ativo no menu
    document.querySelectorAll(".menu-item-btn, .submenu-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    if (btnShowMap) {
        btnShowMap.classList.add("active");
    }

    if (window.innerWidth <= 600) {
        sidebar.classList.add("closed");
    }
}

// Evento de clique no botão "Mapa do Campus"
if (btnShowMap) {
    btnShowMap.addEventListener("click", showCampusMap);
}

// Função para carregar vídeos ou avisos de ambientes
function loadLocation(categoria, titulo, videoId, buttonElement) {
    currentCategoryEl.textContent = categoria;
    currentTitleEl.textContent = titulo;

    // Esconde o mapa sempre que um ambiente for selecionado
    mapScreen.classList.add("hidden");

    document.querySelectorAll(".menu-item-btn, .submenu-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    if (buttonElement) {
        buttonElement.classList.add("active");
    }

    if (videoId) {
        placeholderScreen.classList.add("hidden");
        videoWrapper.classList.remove("hidden");
        youtubePlayer.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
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

function buildMenu() {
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

                const statusDot = sub.videoId 
                    ? '<span class="dot-ready" title="Vídeo disponível"></span>' 
                    : '<span class="dot-pending" title="Em breve"></span>';

                subBtn.innerHTML = '<span>' + sub.titulo + '</span> ' + statusDot;

                subBtn.addEventListener("click", () => {
                    loadLocation(item.categoria, sub.titulo, sub.videoId, subBtn);
                });

                subLi.appendChild(subBtn);
                subUl.appendChild(subLi);
            });

            li.appendChild(btn);
            li.appendChild(subUl);
        } else {
            const btn = document.createElement("button");
            btn.className = "menu-item-btn";
            
            const statusDot = item.videoId 
                ? '<span class="dot-ready" title="Vídeo disponível"></span>' 
                : '<span class="dot-pending" title="Em breve"></span>';

            btn.innerHTML = '<span>' + item.titulo + '</span> ' + statusDot;

            btn.addEventListener("click", () => {
                loadLocation(item.categoria, item.titulo, item.videoId, btn);
            });

            li.appendChild(btn);
        }

        menuList.appendChild(li);
    });
}

// Inicia o menu e garante que o mapa apareça por padrão
buildMenu();
showCampusMap();
