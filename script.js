document.addEventListener("DOMContentLoaded", function() {

    // =========================
    // BOTÕES DE CURTIR
    // =========================

    const botoesCurtir = document.querySelectorAll(".curtir");

    botoesCurtir.forEach(function(botao) {

        let curtiu = false;

        botao.addEventListener("click", function() {

            const contador = botao.querySelector("span");

            if (curtiu == false) {

                contador.textContent =
                    Number(contador.textContent) + 1;

                curtiu = true;

            } else {

                contador.textContent =
                    Number(contador.textContent) - 1;

                curtiu = false;

            }

        });

    });


    // =========================
    // MODO ESCURO
    // =========================

    const btnTema = document.querySelector(".btn-tema");

    btnTema.addEventListener("click", function() {

        document.body.classList.toggle("tema-escuro");

        if (document.body.classList.contains("tema-escuro")) {

            btnTema.textContent = "☀️";

        } else {

            btnTema.textContent = "🌙";

        }

    });

});
