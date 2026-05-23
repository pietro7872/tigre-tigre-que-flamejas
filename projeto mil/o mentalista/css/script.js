const elementosAnimados = document.querySelectorAll(".animacao-entrada");
const numeros = document.querySelectorAll(".numero-contador");
const abas = document.querySelectorAll(".aba-dossie");
const textosDossie = document.querySelectorAll(".texto-dossie");
const botaoTopo = document.querySelector(".botao-topo");
const linksMenu = document.querySelectorAll(".menu-principal a");
const imagensPlaceholder = document.querySelectorAll(".imagem-placeholder img");
const cards = document.querySelectorAll(".card-info");
const perguntas = document.querySelectorAll(".pergunta");
const botaoModo = document.querySelector(".botao-modo");
const barraProgresso = document.createElement("div");

let contadoresJaRodaram = false;

barraProgresso.classList.add("barra-progresso");
document.body.appendChild(barraProgresso);

if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver(
        (entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");

                    if (entrada.target.classList.contains("painel-status")) {
                        animarContadores();
                    }
                }
            });
        },
        {
            threshold: 0.25,
        }
    );

    elementosAnimados.forEach((elemento) => {
        observador.observe(elemento);
    });
} else {
    elementosAnimados.forEach((elemento) => elemento.classList.add("visivel"));
    animarContadores();
}

function animarContadores() {
    if (contadoresJaRodaram) {
        return;
    }

    contadoresJaRodaram = true;

    numeros.forEach((numero) => {
        const valorFinal = Number(numero.dataset.valor);
        let valorAtual = 0;
        const velocidade = Math.max(1, Math.floor(valorFinal / 60));

        const intervalo = setInterval(() => {
            valorAtual += velocidade;

            if (valorAtual >= valorFinal) {
                numero.textContent = valorFinal;
                clearInterval(intervalo);
                return;
            }

            numero.textContent = valorAtual;
        }, 24);
    });
}

abas.forEach((aba) => {
    aba.addEventListener("click", () => {
        const alvo = aba.dataset.alvo;

        abas.forEach((botao) => botao.classList.remove("ativa"));
        textosDossie.forEach((texto) => texto.classList.remove("ativo"));

        aba.classList.add("ativa");
        document.querySelector(`#${alvo}`).classList.add("ativo");
    });
});

cards.forEach((card) => {
    card.addEventListener("click", () => {
        card.classList.remove("destaque-card");
        void card.offsetWidth;
        card.classList.add("destaque-card");
    });
});

imagensPlaceholder.forEach((imagem) => {
    imagem.addEventListener("error", () => {
        imagem.closest(".imagem-placeholder").classList.add("sem-imagem");
    });

    if (imagem.complete && imagem.naturalWidth === 0) {
        imagem.closest(".imagem-placeholder").classList.add("sem-imagem");
    }
});

botaoModo.addEventListener("click", () => {
    document.body.classList.toggle("modo-investigacao");

    if (document.body.classList.contains("modo-investigacao")) {
        botaoModo.textContent = "Modo clássico";
    } else {
        botaoModo.textContent = "Modo investigação";
    }
});

perguntas.forEach((pergunta) => {
    pergunta.addEventListener("click", () => {
        const resposta = pergunta.nextElementSibling;
        const estaAberta = resposta.classList.contains("aberta");

        perguntas.forEach((botao) => botao.classList.remove("ativa"));
        document.querySelectorAll(".resposta").forEach((item) => {
            item.classList.remove("aberta");
        });

        if (!estaAberta) {
            pergunta.classList.add("ativa");
            resposta.classList.add("aberta");
        }
    });
});

window.addEventListener("mousemove", (evento) => {
    const largura = window.innerWidth;
    const altura = window.innerHeight;
    const movimentoX = (evento.clientX / largura - 0.5) * 8;
    const movimentoY = (evento.clientY / altura - 0.5) * 8;

    document.documentElement.style.setProperty("--movimento-x", `${movimentoX}px`);
    document.documentElement.style.setProperty("--movimento-y", `${movimentoY}px`);
});

window.addEventListener("scroll", () => {
    const distanciaTopo = window.scrollY;

    botaoTopo.classList.toggle("aparecer", distanciaTopo > 420);
    ativarLinkDoMenu();
    atualizarProgresso();
});

botaoTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

function ativarLinkDoMenu() {
    let idAtual = "";

    document.querySelectorAll("section[id]").forEach((secao) => {
        const topoSecao = secao.offsetTop - 160;

        if (window.scrollY >= topoSecao) {
            idAtual = secao.id;
        }
    });

    linksMenu.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("ativo", href === `#${idAtual}`);
    });
}

function atualizarProgresso() {
    const alturaPagina = document.documentElement.scrollHeight - window.innerHeight;
    const progresso = alturaPagina > 0 ? (window.scrollY / alturaPagina) * 100 : 0;

    barraProgresso.style.width = `${progresso}%`;
}

ativarLinkDoMenu();
atualizarProgresso();
