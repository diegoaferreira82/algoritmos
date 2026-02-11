const livros = require("./listaLivros.js")

//função que analisa no momento da inserção de uma lista vazia
function inserctionSort(lista) {
    for (let atual = 1; atual < lista.length; atual++) {
        let analise = atual;
        //no while abaixo é preciso a comparação de analise > 0 pois é ela que percorre todo array
        while (analise > 0 && lista[analise].preco < lista[analise - 1].preco) {
            let itemAnalise = lista[analise];
            let itemAnterior = lista[analise - 1];

            //trocando as posições
            lista[analise] = itemAnterior;
            lista[analise - 1] = itemAnalise;

            analise--;
        }
    }

    console.log(lista);

}

inserctionSort(livros);
//module.exports = inserctionSort;