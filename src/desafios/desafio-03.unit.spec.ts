import { describe, expect, test } from "vitest"
import { DesafioNivel03 } from "./desafio-03.js"
import { importVenda } from "../utils/import-file.js";

const listaVendas = await importVenda()

let desafioNivel03: DesafioNivel03

describe("Nível 3: Agrupamentos (Group By) e Rankings",()=>{
    desafioNivel03 = new DesafioNivel03()

    test("Task 01 - Criar uma lista de objetos chamada resumo_por_categoria com os atributos: nome_categoria, valor_total_vendido, qtd_total_itens",()=>{
        const resumoPorCategoria = desafioNivel03.Task01ResumoPorCategoria(listaVendas)
        
        expect(resumoPorCategoria).toEqual([
            {
                nome_categoria: "Eletrônicos",
                qtd_total_itens: 204,
                valor_total_vendido: 627600
            },
            {
                nome_categoria: "Hardware",
                qtd_total_itens: 220,
                valor_total_vendido: 347900
            },
            {
                nome_categoria: "Móveis",
                qtd_total_itens: 200,
                valor_total_vendido: 117740.49999999996
            },
            {
                nome_categoria: "Acessórios de TI",
                qtd_total_itens: 331,
                valor_total_vendido: 97771.99999999999
            }
        ])
    })

    test("Task 02 - Criar uma lista de objetos chamada resumo_por_cidade com os atributos: nome_cidade, valor_total_vendido, qtd_total_itens, produto_mais_vendido -> (Um sub-objeto contendo: nome_produto, valor_total_gerado, qtd_total_vendida daquele produto específico na cidade).",()=>{
        const resumoPorCidade =  desafioNivel03.Task02ResumoPorCidade(listaVendas)

        expect(resumoPorCidade.length).toBe(8);

        expect(resumoPorCidade).toEqual(
            [
                {
                    nome_cidade: 'Vitória da Conquista',
                    produto_mais_vendido: {
                    nome_produto: 'Mouse Sem Fio Ergonomico',
                    qtd_total_vendida: 3,
                    valor_total_gerado: 449.70000000000005
                    }
                },
                {
                    nome_cidade: 'Salvador',
                    produto_mais_vendido: {
                    nome_produto: 'Headset Gamer Pro',
                    qtd_total_vendida: 3,
                    valor_total_gerado: 897
                    }
                },
                {
                    nome_cidade: 'Jequié',
                    produto_mais_vendido: {
                    nome_produto: 'Mesa de Escritório em L',
                    qtd_total_vendida: 2,
                    valor_total_gerado: 1700
                    }
                },
                {
                    nome_cidade: 'Itacaré',
                    produto_mais_vendido: {
                    nome_produto: 'SSD NVMe 1TB',
                    qtd_total_vendida: 3,
                    valor_total_gerado: 1050
                    }
                },
                {
                    nome_cidade: 'Feira de Santana',
                    produto_mais_vendido: {
                    nome_produto: 'Mesa de Escritório em L',
                    qtd_total_vendida: 1,
                    valor_total_gerado: 850
                    }
                },
                {
                    nome_cidade: 'São Paulo',
                    produto_mais_vendido: {
                    nome_produto: 'Teclado Mecânico RGB',
                    qtd_total_vendida: 3,
                    valor_total_gerado: 1275
                    }
                },
                {
                    nome_cidade: 'Itabuna',
                    produto_mais_vendido: {
                    nome_produto: 'Notebook Pro 15',
                    qtd_total_vendida: 3,
                    valor_total_gerado: 13500
                    }
                },
                {
                    nome_cidade: 'Ilhéus',
                    produto_mais_vendido: {
                    nome_produto: 'Cadeira de Escritório Basic',
                    qtd_total_vendida: 2,
                    valor_total_gerado: 599.8
                    }
                }
            ]
        )
    })

    test("Task 03 - Criar uma lista de objetos chamada ranking_clientes com as informações pessoais de cada cliente e um campo extra de resumo contendo:qtd_compras_validas(Quantos pedidos válidos ele fez),total_comprado (Soma em dinheiro de tudo que ele comprou), Regra extra: Esta lista deve estar ordenada pelo total_comprado, mostrando primeiro o cliente que mais gastou e por último o que menos gastou.",()=>{
        const rankingClientes = desafioNivel03.Task03RankingClientes(listaVendas)
        expect(rankingClientes.length).toBe(10);

        expect(rankingClientes[6]).toMatchObject({
            id_cliente: 1,
            nome: 'Ana Clara Oliveira',
            email: 'ana.clara@email.com',
            telefone: '(11) 99999-1111',
            qtd_compras_validas: 16,
            total_comprado: 112587.3

        })

        expect(rankingClientes[1]).toHaveProperty("qtd_compras_validas")

    })
})