import { describe, expect, test } from "vitest"
import { DesafioNivel03 } from "./desafio-03.js"
import { importVenda } from "../utils/import-file.js";

const listaVendas = await importVenda()

let desafioNivel03: DesafioNivel03

describe("Nível 3: Agrupamentos (Group By) e Rankings",()=>{
    desafioNivel03 = new DesafioNivel03()

    test("Task 01 - Criar uma lista de objetos chamada resumo_por_categoria com os atributos: nome_categoria, valor_total_vendido, qtd_total_itens",()=>{
        const resumoPorCategoria = desafioNivel03
    })
})