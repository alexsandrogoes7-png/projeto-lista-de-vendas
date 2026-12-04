import { describe, expect, test } from "vitest"
import { DesafioNivel02 } from "./desafio-02.js"
import { importVenda } from "../utils/import-file.js";

const listaVendas = await importVenda()

let desafioNivel02: DesafioNivel02

describe("Nível 2: Agregações Gerais e Catálogo", () => {
    desafioNivel02 = new DesafioNivel02()

    test("Task 01 - Criar um objeto resumo_geral com os seguintes atributos (ignorando os cancelados): 1-valor_total_vendido (Soma de todas as vendas válidas) 2-qtd_total_itens_vendidos (Soma das quantidades de todos os itens) 3-ticket_medio (Valor total vendido dividido pelo número de pedidos válidos)",()=>{
        const resumoGeral = desafioNivel02.Task01ObjetoResumoGeral(listaVendas)

        expect(resumoGeral).toEqual({
        valorTotalVendido: 1191012.4999999998,
        quantidadeItensVendidos: 955,
        ticketMedio: 6335.172872340424
    })
    })

    test("Task 02 - Criar uma lista chamada produtos_catalogo contendo os objetos de todos os produtos únicos que foram vendidos.",()=>{
        const produtosCatalogo = desafioNivel02.Task02ProdutosCatalogo(listaVendas)

        console.log(produtosCatalogo)

        expect(produtosCatalogo.map(nome=>nome.nome)).toEqual(
            [
                'Notebook Pro 15',
                'Placa de Vídeo RTX 4060',
                'Monitor Ultrawide 29',
                'Mesa de Escritório em L',
                'Teclado Mecânico RGB',
                'SSD NVMe 1TB',
                'Cadeira de Escritório Basic',
                'Headset Gamer Pro',
                'Mouse Sem Fio Ergonomico'
            ]
        )
    })

})