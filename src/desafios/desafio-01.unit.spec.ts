import { describe, expect, test } from "vitest"
import { DesafioNivel01 } from "./desafio-01.js"
import { importVenda } from "../utils/import-file.js";

const listaVendas = await importVenda()

let desafioNivel01: DesafioNivel01

describe("Nível 1: Exploração e Valores Únicos", () => {
    desafioNivel01 = new DesafioNivel01()

    test("Task 01 - Criar uma **lista** com os nomes de todas as categorias únicas vendidas", () => {
        const categorias = desafioNivel01.Task01ListaDeCategoriasUnicasVendidas(listaVendas)
        expect(categorias[0]).toEqual("Acessórios de TI")
        expect(categorias.length).toBe(4)
    })

    test("Task 02 - Criar uma lista com os nomes de todas as cidades únicas onde houve entregas.", ()=>{
        const cidades = desafioNivel01.Task02ListaDeCidadesUnicasComEntregas(listaVendas)

        expect(cidades.length).toBe(8)      

    })

    test("Task 03 - Criar uma lista com todos os status de venda únicos que existem na base." ,()=>{
        const status = desafioNivel01.Task03ListaDeStatusDeVendasUnicosQueExistem(listaVendas)

        expect(status.length).toBe(4)
    })
})