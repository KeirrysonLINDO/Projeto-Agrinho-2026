/* ==========================================
   SISTEMA DE ABAS - PRÁTICAS SUSTENTÁVEIS
========================================== */

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");

tabButtons.forEach(button => {

    button.addEventListener("click", () => {

        const target = button.dataset.tab;

        tabButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        tabPanes.forEach(tab => {
            tab.classList.remove("active");
        });

        button.classList.add("active");

        document
            .getElementById(target)
            .classList.add("active");

    });

});


/* ==========================================
   DASHBOARD AGRICULTURA DE PRECISÃO
========================================== */

const btnDrone = document.getElementById("btnDrone");
const btnSensor = document.getElementById("btnSensor");
const btnIA = document.getElementById("btnIA");

const agua = document.getElementById("agua");
const defensivos = document.getElementById("defensivos");
const produtividade = document.getElementById("produtividade");
const monitoramento = document.getElementById("monitoramento");


let droneAtivo = false;
let sensorAtivo = false;
let iaAtiva = false;


/* ===================
   DRONES
=================== */

if (btnDrone) {

    btnDrone.addEventListener("click", () => {

        droneAtivo = !droneAtivo;

        if (droneAtivo) {

            btnDrone.style.background = "#52b788";

            monitoramento.textContent = "Drone Ativo";

            produtividade.textContent = "+15%";

        } else {

            btnDrone.style.background = "#4ea8de";

            monitoramento.textContent = "Offline";

            produtividade.textContent = "0%";
        }

    });

}


/* ===================
   SENSORES
=================== */

if (btnSensor) {

    btnSensor.addEventListener("click", () => {

        sensorAtivo = !sensorAtivo;

        if (sensorAtivo) {

            btnSensor.style.background = "#52b788";

            agua.textContent = "+40%";

        } else {

            btnSensor.style.background = "#4ea8de";

            agua.textContent = "0%";
        }

    });

}


/* ===================
   IA AGRÍCOLA
=================== */

if (btnIA) {

    btnIA.addEventListener("click", () => {

        iaAtiva = !iaAtiva;

        if (iaAtiva) {

            btnIA.style.background = "#52b788";

            defensivos.textContent = "-25%";

        } else {

            btnIA.style.background = "#4ea8de";

            defensivos.textContent = "0%";
        }

    });

}


/* ==========================================
   ANIMAÇÃO DE CONTADORES
========================================== */

function animarNumero(elemento, valorFinal, sufixo = "%") {

    let atual = 0;

    const incremento = valorFinal / 40;

    const timer = setInterval(() => {

        atual += incremento;

        if (atual >= valorFinal) {

            atual = valorFinal;

            clearInterval(timer);
        }

        elemento.textContent =
            Math.floor(atual) + sufixo;

    }, 20);

}


/* ==========================================
   VERSÃO PREMIUM DOS BOTÕES
========================================== */

if (btnDrone) {

    btnDrone.addEventListener("click", () => {

        if (droneAtivo) {

            animarNumero(produtividade, 15);

        }

    });

}


if (btnSensor) {

    btnSensor.addEventListener("click", () => {

        if (sensorAtivo) {

            animarNumero(agua, 40);

        }

    });

}


if (btnIA) {

    btnIA.addEventListener("click", () => {

        if (iaAtiva) {

            defensivos.textContent = "-25%";

        }

    });

}


/* ==========================================
   ANIMAÇÃO DE ENTRADA AO ROLAR
========================================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.15
});


const elementosAnimados = document.querySelectorAll(
    ".beneficio-card, .timeline-item, .status-card, .flip-card"
);

elementosAnimados.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "all .8s ease";

    observer.observe(item);

});


/* ==========================================
   EFEITO DE BRILHO NOS CARDS
========================================== */

const cards = document.querySelectorAll(
    ".beneficio-card, .timeline-item, .status-card"
);

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 15px 35px rgba(82,183,136,.35)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow =
            "";

    });

});