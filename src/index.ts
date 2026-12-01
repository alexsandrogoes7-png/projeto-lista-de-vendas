import { DesafioNivel01 } from "./desafios/desafio-01.js";
import { importVenda } from "./utils/import-file.js";


// Inicia configuracoes basicas
const listaVendas = await importVenda()
const desafioNivel01 = new DesafioNivel01()



// Desafio Nível 1: Exploração e Valores Únicos

// Task 001 - Criar uma lista com os nomes de todas as categorias únicas vendidas.
console.log('Task 001 - Criar uma lista com os nomes de todas as categorias únicas vendidas.')

const listaDeCategoriasUnicas = desafioNivel01.Task01ListaDeCategoriasUnicasVendidas(listaVendas)

console.table(listaDeCategoriasUnicas)

// Task 002 - Criar uma lista com os nomes de todas as cidades únicas onde houve entregas.
console.log('\nTask 002 - Criar uma lista com os nomes de todas as cidades únicas onde houve entregas.');
const listaDeCidadesUnicas = desafioNivel01.Task02ListaDeCidadesUnicasComEntregas(listaVendas)

console.table(listaDeCidadesUnicas.map((cidade, index)=>({Cidade:cidade, })))


// Task 003 - Criar uma lista com todos os status de venda únicos que existem na base.
console.log('\nTask 003 - Criar uma lista com todos os status de venda únicos que existem na base.');
const statusUnicosDeVenda = desafioNivel01.Task03ListaDeStatusDeVendasUnicosQueExistem(listaVendas)
console.table(statusUnicosDeVenda)


