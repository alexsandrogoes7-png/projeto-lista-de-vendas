import { describe, expect, test } from "vitest"
import { DesafioNivel04 } from "./desafio-04-extra.js"
import { importVenda } from "../utils/import-file.js";

const listaVendas = await importVenda()

let desafioNivel04: DesafioNivel04

describe("Nível 4: Desafio Extra de Datas (Time Series Básico)",()=>{
    desafioNivel04 = new DesafioNivel04()

    test("EXTRA - Descobrir qual foi o dia do mês com o maior volume de faturamento. (Você precisará manipular a string ISO, ex: '2026-09-18T14:30:00Z', para extrair apenas a data e agrupar as vendas por dia).",()=>{
        const dataCompleta = desafioNivel04.DesafioExtra(listaVendas)

        expect(dataCompleta.dataComMaiorVenda).toEqual({
            "data_completa": "2026-3-5",
            "valor_total": 53498,
        })
    })
})