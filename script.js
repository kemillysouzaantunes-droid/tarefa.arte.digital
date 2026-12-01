
/* Configurações gerais */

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
}

/* Cabeçalho */

header {
    background-color: #286b45;
    color: white;
    text-align: center;
    padding: 35px 20px;
}

header h1 {
    margin-bottom: 15px;
}

/* Menu */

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
}

nav a:hover {
    color: #a8e6b0;
}

/* Conteúdo */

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
}

section h2 {
    color: #286b45;
    margin-bottom: 15px;
}

section p {
    margin-bottom: 15px;
    text-align: justify;
}

/* Imagens */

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

/* Botões de curtir */

.curtir {
    background-color: #286b45;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
}

.curtir:hover {
    background-color: #174b31;
}

/* Curiosidades */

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

/* Galeria */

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

/* Rodapé */

footer {
    background-color: #174b31;
    color: white;
    text-align: center;
    padding: 25px;
    margin-top: 30px;
}

/* Botão de tema */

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
}

/* Tema escuro */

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

/* Adaptação para celulares */

@media (max-width: 600px) {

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

}
