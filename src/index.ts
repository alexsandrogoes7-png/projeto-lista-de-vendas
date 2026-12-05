import { importVenda } from "./utils/import-file.js";
import { DesafioNivel01 } from "./desafios/desafio-01.js";
import { DesafioNivel02 } from "./desafios/desafio-02.js";
import { DesafioNivel03 } from "./desafios/desafio-03.js";
import { DesafioNivel04 } from "./desafios/desafio-04-extra.js";


// Inicia configuracoes basicas
const listaVendas = await importVenda()
const desafioNivel01 = new DesafioNivel01()
const desafioNivel02 = new DesafioNivel02();
const desafioNivel03 = new DesafioNivel03();
const desafioNivel04 = new DesafioNivel04()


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

console.log("\n Nível 3 - Task 01 - Criar uma lista de objetos chamada resumo_por_categoria com os atributos:nome_categoria, valor_total_vendido, qtd_total_itens")
const resumoPorCategoria = desafioNivel03.Task01ResumoPorCategoria(listaVendas)
console.table(resumoPorCategoria)

console.log("\n Nível 3 - Task 02 - Task 02 - Criar uma lista de objetos chamada resumo_por_cidade com os atributos: nome_cidade, valor_total_vendido, qtd_total_itens, produto_mais_vendido -> (Um sub-objeto contendo: nome_produto, valor_total_gerado, qtd_total_vendida daquele produto específico na cidade")
const resumoPorCidade = desafioNivel03.Task02ResumoPorCidade(listaVendas)
console.log(resumoPorCidade)

console.log("\n Nível 3 - Task 03 - Criar uma lista de objetos chamada ranking_clientes com as informações pessoais de cada cliente e um campo extra de resumo contendo:qtd_compras_validas(Quantos pedidos válidos ele fez),total_comprado (Soma em dinheiro de tudo que ele comprou), Regra extra: Esta lista deve estar ordenada pelo total_comprado, mostrando primeiro o cliente que mais gastou e por último o que menos gastou.")
const rankingClientes = desafioNivel03.Task03RankingClientes(listaVendas)
console.table(rankingClientes)

console.log("\n Nível 4 - EXTRA - Descobrir qual foi o dia do mês com o maior volume de faturamento. (Você precisará manipular a string ISO, ex: '2026-09-18T14:30:00Z', para extrair apenas a data e agrupar as vendas por dia")
const dataTimes =desafioNivel04.DesafioExtra(listaVendas)
console.log(dataTimes)
