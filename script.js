
/* CONFIGURAÇÕES GERAIS */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #eaf5e9;
    color: #263b2b;
    line-height: 1.6;
    transition: background-color 0.3s, color 0.3s;
}

/* CABEÇALHO */

header {
    background-color: #286b45;
    color: white;
    text-align: center;
    padding: 35px 20px;
}

header h1 {
    margin-bottom: 15px;
}

/* MENU */

nav {
    background-color: #174b31;
    padding: 15px;
    text-align: center;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 0 15px;
    font-weight: bold;
    display: inline-block;
}

nav a:hover {
    color: #a8e6b0;
}

/* CONTEÚDO */

main {
    max-width: 1100px;
    margin: auto;
    padding: 20px;
}

section {
    background-color: white;
    margin: 25px 0;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 8px #00000015;
    transition: background-color 0.3s, color 0.3s;
}

section h2 {
    color: #286b45;
    margin-bottom: 15px;
}

section p {
    margin-bottom: 15px;
    text-align: justify;
}

/* IMAGENS */

figure {
    margin: 20px 0;
    text-align: center;
}

figure img {
    max-width: 100%;
    width: 600px;
    border-radius: 10px;
}

figcaption {
    font-size: 14px;
    margin-top: 8px;
}

/* BOTÕES DE CURTIR */

.curtir {
    background-color: #286b45;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    display: block;
    margin: 20px auto;
}

.curtir:hover {
    background-color: #174b31;
}

/* CURIOSIDADES */

.cards-curiosidades {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
}

.card {
    background-color: #d9efdc;
    padding: 20px;
    border-radius: 10px;
    flex: 1;
    min-width: 250px;
}

.card h3 {
    color: #286b45;
    margin-bottom: 10px;
}

/* GALERIA */

.galeria {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
}

.galeria figure {
    flex: 1;
    min-width: 250px;
}

.galeria img {
    width: 100%;
}

/* RODAPÉ */

footer {
    background-color: #174b31;
    color: white;
    text-align: center;
    padding: 25px;
    margin-top: 30px;
}

/* BOTÃO DE TEMA */

.btn-tema {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: #286b45;
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 22px;
    cursor: pointer;
    z-index: 1000;
}

.btn-tema:hover {
    background-color: #174b31;
}

/* TEMA ESCURO */

body.tema-escuro {
    background-color: #222;
    color: white;
}

body.tema-escuro header,
body.tema-escuro footer {
    background-color: #164d35;
    color: white;
}

body.tema-escuro section {
    background-color: #333;
    color: white;
}

body.tema-escuro section h2,
body.tema-escuro .card h3 {
    color: #a8e6b0;
}

body.tema-escuro nav {
    background-color: #111;
}

body.tema-escuro nav a {
    color: white;
}

body.tema-escuro .card {
    background-color: #444;
    color: white;
}

body.tema-escuro a {
    color: #a8e6b0;
}

body.tema-escuro figcaption {
    color: #ddd;
}

/* ADAPTAÇÃO PARA CELULARES */

@media (max-width: 600px) {

    main {
        width: 100%;
        padding: 10px;
    }

    nav a {
        display: inline-block;
        margin: 5px;
    }

    header h1 {
        font-size: 24px;
    }

    .cards-curiosidades {
        flex-direction: column;
    }

    .galeria {
        flex-direction: column;
    }

    section {
        padding: 18px;
    }

}
