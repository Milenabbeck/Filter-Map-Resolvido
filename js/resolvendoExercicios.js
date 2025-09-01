import { produtos } from "./objetos.js";
console.table(produtos);

// Resolvendo Exercícios de Filter e Map:

// 1. Adicione um novo produto ao array de produtos utilizando o spread operator, sem modificar o array original

// Crio um novo produto com todas suas propriedades:
const novoProduto = {
    id: 31,
    nome: "Iphone 15 Pro max",
    categoria: "Celular",
    preco: 6000.0,
    estoque: 102
};

// Depois crio outra constante e nela adiciono o spread operator e meu novo produto:
const produtoAdicionadoNoArray = [...produtos, novoProduto];
console.table(produtoAdicionadoNoArray);

// 2. Criar um array só com os nomes dos produtos
const nomes = produtos.map(produto => produto.nome);
console.table(nomes);

// 3. Faça uma função que retorne um array contendo somente os nomes de todos os produtos 

// EXPLICANDO! "somenteNomes" é o nome que foi atribuído a função (poderia ser qualquer coisa).
// (listaProdutos) é um parâmetro, ou seja, é como se fosse uma caixinha de entrada que você dá para a função.
// Depois - A função retorna o resultado de listaProduto.map - map() é um método de array que percorre cada item e devolve um novo array.
// (produto) => produto.nome, essa é a função de callback que o .map() executa para cada item do array.
// produto é o parâmetro que representa cada item da lista (ou seja, cada objeto { id, nome, categoria, ... }).
// produto.nome diz ao .map() que queremos retornar apenas a propriedade nome de cada objeto.

function somenteNomes(listaProdutos) {
    return listaProdutos.map(produto => produto.nome);
}

// Após a função é necessário chamar ela para funcionar:
console.table(somenteNomes(produtos));

// 4.  Filtrar produtos com estoque menor que 10
const estoqueMenorQueDez = produtos.filter(produto => produto.estoque <= 10);
console.table(estoqueMenorQueDez);

// 5. Retorne todos os produtos cujo estoque seja menor que 10
function estoqueMenorQueDezNovo(listaProdutos) {
    return listaProdutos.filter(produto => produto.estoque <=10 );
}
console.table(estoqueMenorQueDezNovo(produtos));

// 6. Filtrar produtos que custam mais que R$ 4000
const filtrarProdutosCaros = produtos.filter(produto => produto.preco >= 4000);
console.table(filtrarProdutosCaros);

// 7. Retorne os produtos com preço maior que 4000
function produtosCaros(listaProdutos) {
    return listaProdutos.filter(produto => produto.preco >= 4000);
}
console.table(produtosCaros(produtos));

// 8. Filtrar produtos da categoria "Áudio" 
const filtrarAudio = produtos.filter(produto => produto.categoria === 'Áudio');
console.table(filtrarAudio);

// 9. Criar um array com strings "nome - preço" 
const nomePreco = produtos.map(produto => `${produto.nome} - ${produto.preco}`);
console.table(nomePreco);

// 10. Criar um array só com os preços dos produtos
const precos = produtos.map(produto => produto.preco);
console.table(precos);

// 11. Retorne um array contendo somente os preços
function somentePrecos(listaProdutos) {
    return listaProdutos.map(produto => produto.preco);
}
console.table(somentePrecos(produtos));

// 12.  Criar array de objetos com nome e estoque 
const nomeEstoque = produtos.map(produto => ({nome: produto.nome, estoque: produto.estoque}));
console.table(nomeEstoque);

// 13.  Retorne um novo array com objetos que contenham apenas as propriedades nome e estoque
function pegarNomeEstoque(listaProdutos) {
  return listaProdutos.map(({ nome, estoque }) => ({ nome, estoque }));
}
console.table(pegarNomeEstoque(produtos));

// 14. Crie uma função que exiba no console todos os produtos, mostrando nome, categoria e preço formatado com duas casas decimais. 
function todosOsProdutos(listaProdutos) {
  return listaProdutos.map(produto => `${produto.nome} | ${produto.categoria} | R$ ${produto.preco.toFixed(2)}`);
}
console.table(todosOsProdutos(produtos));

// Outro formato/jeito de exibir no console:
function todosProdutos(listaProdutos) {
  return listaProdutos.map(produto => ({ nome: produto.nome, categoria: produto.categoria, preço: produto.preco.toFixed(2)}));
}
console.table(todosProdutos(produtos));

// Outro formato com desestruturação:
function produtosComDesestruturacao(listaProdutos) {
  return listaProdutos.map(({nome, categoria, preco}) => ({nome, categoria, preco: preco.toFixed(2)}))
}
console.table(produtosComDesestruturacao(produtos));

// 15.  Filtrar produtos por categoria 
function buscarCategoria(categoriaDaListaDeProdutos) {
    return produtos.filter(produto => produto.categoria.toLowerCase().includes(categoriaDaListaDeProdutos.toLowerCase()));
}
console.table(buscarCategoria('Celular'));

// 16. Faça uma função que receba uma categoria como parâmetro e retorne um array apenas com os produtos dessa categoria
function produtosPorCategoria(categoria) {
  return produtos.filter(produto => produto.categoria === categoria);
}
const celulares = produtosPorCategoria("Celular");
console.table(celulares);

// 17.  Implemente uma função que receba um termo de busca e retorne todos os produtos cujo nome contenha esse termo, ignorando maiúsculas e minúsculas
function buscarTermo(listaProdutos, termo) { 
  return listaProdutos.filter(produto => produto.nome.toLowerCase().includes(termo.toLowerCase()));
}
console.table(buscarTermo(produtos, "smart"));

// 18. Crie uma função que receba um valor mínimo e máximo e retorne os produtos cujo preço esteja dentro dessa faixa
function valorMinMax(min, max) {
    return produtos.filter(produto => produto.preco >= min && produto.preco <= max);
}
console.table(valorMinMax(1000, 2000));

// 19. Crie um array com nomes e categorias.
const arrayNomeCategoria = produtos.map(produto => ({nome: produto.nome, categoria: produto.categoria}));
console.table(arrayNomeCategoria);

// PARA LEMBRAR -------- DIFERENÇA MAP() E FILTER()

// FILTER: Ele percorre o array e mantém apenas os itens que passam na condição (a função precisa retornar true).
// Retorna um novo array.
// O tamanho pode ser menor ou igual ao original.

// MAP: Ele percorre o array e transforma cada item em outra coisa.
// Retorna um novo array.
// O tamanho é sempre igual ao original.
