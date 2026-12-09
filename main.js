
/* ============================= */
         /* MENU RESPONSIVO*/
/* ============================= */

var menuIcon= document.querySelector('.icon-responsivo')
var menu = document.querySelector('.menu');

menuIcon.addEventListener('click', ()=> {
    menu.classList.toggle('ativo')
    menuIcon.classList.toggle('aberto');

    if(menu.classList.contains('ativo')){
        menuIcon.innerHTML = '⨉';
    }else{
        menuIcon.innerHTML = '≡'
    }
});
const links = document.querySelectorAll(".menu a");

links.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");
        menuIcon.classList.remove("aberto");
    });

});



/* ============================= */
         /* MODAIS*/
/* ============================= */

const btnRelato = document.getElementById("btn-relato");
const btnConversar = document.getElementById("btn-conversar");

const modalRelato = document.getElementById("modal-relato");
const modalConversa = document.getElementById("modal-conversa");

const fecharRelato = document.getElementById("fechar-relato");
const fecharConversa = document.getElementById("fechar-conversa");


function fecharModais() {

    modalRelato.classList.remove("ativo");
    modalConversa.classList.remove("ativo");

}


/* RELATO */

btnRelato.addEventListener("click", function () {

    fecharModais();

    modalRelato.classList.add("ativo");

});


/* CONVERSA */

btnConversar.addEventListener("click", function () {

    fecharModais();

    modalConversa.classList.add("ativo");

});

/* INSTAGRAM - EQUIPE */

const btnEquipe = document.querySelector(".opcao-conversa");

btnEquipe.addEventListener("click", function () {

    window.open(
        "https://www.instagram.com/stories/highlights/17891297703493571/",
        "_blank",
        "noopener,noreferrer"
    );

});

/* FECHAR RELATO */

fecharRelato.addEventListener("click", function () {

    fecharModais();

});


 /* FECHAR CONVERSA */

fecharConversa.addEventListener("click", function () {

    fecharModais();

});


/* FECHAR FORA DA TELA */

modalRelato.addEventListener("click", function (event) {

    if (event.target === modalRelato) {

        fecharModais();

    }

});


modalConversa.addEventListener("click", function (event) {

    if (event.target === modalConversa) {

        fecharModais();

    }

});

/* ============================= */
         /* FAQ*/
/* ============================= */

const faqs = document.querySelectorAll(".faq-item");

faqs.forEach((faq) => {
    const summary = faq.querySelector("summary");
    const resposta = faq.querySelector(".faq-resposta");

    summary.addEventListener("click", (event) => {
        event.preventDefault();

        const estaAberto = faq.hasAttribute("open");

        if (estaAberto) {
            // FECHAR

            const alturaInicial = faq.offsetHeight;

            resposta.style.overflow = "hidden";

            const animacao = faq.animate(
                [
                    { height: alturaInicial + "px" },
                    { height: summary.offsetHeight + "px" }
                ],
                {
                    duration: 400,
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)"
                }
            );

            animacao.onfinish = () => {
                faq.removeAttribute("open");
                resposta.style.overflow = "";
            };

        } else {
            // ABRIR

            faq.setAttribute("open", "");

            const alturaInicial = summary.offsetHeight;
            const alturaFinal = faq.offsetHeight;

            faq.animate(
                [
                    { height: alturaInicial + "px" },
                    { height: alturaFinal + "px" }
                ],
                {
                    duration: 450,
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)"
                }
            );
        }
    });
});


/* ============================= */
/* EMAILJS - ENVIO DE RELATOS */
/* ============================= */

emailjs.init({
    publicKey: "3oC2LJ0TZNGngYcSu"
});

const formRelato = document.getElementById("form-relato");

formRelato.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const relato = document.getElementById("relato").value.trim();

    if (!relato) {
        alert("Por favor, escreva seu relato antes de enviar.");
        return;
    }

    emailjs.send("service_gii3y6f", "template_jz1tgyc", {
        nome: nome || "Anônimo",
        relato: relato,
        data: new Date().toLocaleString("pt-BR")
    })
    .then(function() {
        alert("Relato enviado com sucesso!");
        formRelato.reset();
        modalRelato.classList.remove("ativo");
    })
    .catch(function(error) {
        console.error("Erro ao enviar relato:", error);
        alert("Não foi possível enviar o relato. Tente novamente.");
    });
});
