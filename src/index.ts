import { DesafioNivel01 } from "./desafios/desafio-01.js";
import { importVenda } from "./utils/import-file.js";
import { DesafioNivel02 } from "./desafios/desafio-02.js";


// Inicia configuracoes basicas
const listaVendas = await importVenda()
const desafioNivel01 = new DesafioNivel01()
const desafioNivel02 = new DesafioNivel02();


// Desafio Nível 1: Exploração e Valores Únicos

// Task 001 - Criar uma lista com os nomes de todas as categorias únicas vendidas.
console.log(' Nível 1 - Task 001 - Criar uma lista com os nomes de todas as categorias únicas vendidas.')

const listaDeCategoriasUnicas = desafioNivel01.Task01ListaDeCategoriasUnicasVendidas(listaVendas)

console.table(listaDeCategoriasUnicas)

// Task 002 - Criar uma lista com os nomes de todas as cidades únicas onde houve entregas.
console.log('\n Nível 1 - Task 002 - Criar uma lista com os nomes de todas as cidades únicas onde houve entregas.');
const listaDeCidadesUnicas = desafioNivel01.Task02ListaDeCidadesUnicasComEntregas(listaVendas)

console.table(listaDeCidadesUnicas.map((cidade, index)=>({Cidade:cidade, })))


// Task 003 - Criar uma lista com todos os status de venda únicos que existem na base.
console.log('\n Nível 1 - Task 003 - Criar uma lista com todos os status de venda únicos que existem na base.');
const statusUnicosDeVenda = desafioNivel01.Task03ListaDeStatusDeVendasUnicosQueExistem(listaVendas)
console.table(statusUnicosDeVenda)

//Task 004 - Criar um objeto contendo a contagem de vendas por método de pagamento (Ex: {"PIX": 8, "CARTAO_CREDITO": 5...}).
console.log('\n Nível 1 - Task 004 - Criar um objeto contendo a contagem de vendas por método de pagamento (Ex: {"PIX": 8, "CARTAO_CREDITO": 5...}).');
const contagemMetodoDePagamento = desafioNivel01.Task04ObjetoComResumoDeVendasPorMétodoDePagamento(listaVendas)
console.table(contagemMetodoDePagamento)



// Desafio Nível 2: Agregações Gerais e Catálogo

//Task 01 - Criar um objeto resumo_geral com os seguintes atributos (ignorando os cancelados)
console.log("\n Nível 2 - Task 01 - Criar um objeto resumo_geral com os seguintes atributos (ignorando os cancelados): 1-valor_total_vendido (Soma de todas as vendas válidas) 2-qtd_total_itens_vendidos (Soma das quantidades de todos os itens) 3-ticket_medio (Valor total vendido dividido pelo número de pedidos válidos)")
const resumoGeral = desafioNivel02.Task01ObjetoResumoGeral(listaVendas)
console.table(resumoGeral)


/*Task 02 - Criar uma lista chamada produtos_catalogo contendo os objetos de todos os produtos únicos que foram vendidos.
 Regra extra: A lista não pode ter produtos duplicados e deve estar ordenada do produto mais caro para o mais barato.*/

 console.log("\n Nível 2 - Task 02 - Criar uma lista chamada produtos_catalogo contendo os objetos de todos os produtos únicos que foram vendidos. Regra extra: A lista não pode ter produtos duplicados e deve estar ordenada do produto mais caro para o mais barato.")
const produtosCatalogo = desafioNivel02.Task02ProdutosCatalogo(listaVendas)
console.table(produtosCatalogo)