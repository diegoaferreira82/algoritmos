const livros = require("./listaLivros")
const menorValor = require("./menorValor")

for (let atual = 0; atual < livros.length - 1; atual++) {
    let menor = menorValor(livros, atual)

    let livroAtual = livros[atual];
    let livroMenorPreco = livros[menor];

    //trocando as posições
    livros[atual] = livroMenorPreco;
    livros[menor] = livroAtual;
}

console.log(livros);