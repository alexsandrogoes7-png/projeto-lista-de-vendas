import type { ICategoria } from "../types/itens/categoria.js";
import type { IVenda } from "../types/venda.type.js";


export class DesafioNivel03 {
    Task01ResumoPorCategoria(venda: IVenda[]) {
        type IResumoCategoria = {
            nome_categoria: string
            valor_total_vendido: number
            qtd_total_itens: number
        }

        const categoriaSemDuplicatas = [] as ICategoria[]

        const resumoPorCategorias = [] as IResumoCategoria[]

        venda.forEach(venda => {
            if (venda.status === "CANCELADO") {
                return
            }

            venda.itens.forEach(item => {
                const categoriaJaExistente = categoriaSemDuplicatas.some(
                    categoria => categoria.id_categoria === item.categoria.id_categoria
                )

                if (!categoriaJaExistente) {
                    categoriaSemDuplicatas.push(item.categoria)
                }

                const resumoDeCategoriaEncontrado = resumoPorCategorias.find(
                    resumo => resumo.nome_categoria === item.categoria.nome
                )

                if (resumoDeCategoriaEncontrado) {
                    resumoDeCategoriaEncontrado.qtd_total_itens += item.quantidade;
                    resumoDeCategoriaEncontrado.valor_total_vendido += item.quantidade * item.preco_unitario;
                } else {
                    resumoPorCategorias.push({
                        nome_categoria: item.categoria.nome,
                        qtd_total_itens: item.quantidade,
                        valor_total_vendido: item.quantidade * item.preco_unitario
                    })
                }
            })
        })

        return resumoPorCategorias.sort(
            (a, b) => b.valor_total_vendido - a.valor_total_vendido
        );

    }

    Task02ResumoPorCidade(venda: IVenda[]) {
        type ICidadeResumida = {
            nome_cidade: string
            produto_mais_vendido: {
                nome_produto: string
                valor_total_gerado: number
                qtd_total_vendida: number
            }
        }

        const cidade_resumida = [] as ICidadeResumida[]

        type IProduto_por_cidade = Record<number, { qtd: number, valor_total: number }>

        const produtos_por_cidade: Record<string, IProduto_por_cidade> = {}

        venda.forEach(venda => {

            if (venda.status === "CANCELADO") {
                return
            }


            for (const produto of venda.itens) {

                if (!produtos_por_cidade[venda.endereco_entrega.cidade]) {

                    produtos_por_cidade[venda.endereco_entrega.cidade] = {
                        [produto.id_produto]: {
                            qtd: 0,
                            valor_total: 0
                        }
                    }
                }

                const mapaCidade = produtos_por_cidade[venda.endereco_entrega.cidade] as IProduto_por_cidade

                if (!mapaCidade[produto.id_produto]) {

                    mapaCidade[produto.id_produto] = {
                        qtd: 0,
                        valor_total: 0
                    }
                }

                mapaCidade[produto.id_produto]!.qtd = (mapaCidade[produto.id_produto]?.qtd || 0) + produto.quantidade;

                const totalDesseProduto = mapaCidade[produto.id_produto]?.valor_total || 0

                const atualCampeao = cidade_resumida.find(cidade => cidade.nome_cidade === venda.endereco_entrega.cidade)

                if (!atualCampeao || (totalDesseProduto && totalDesseProduto > atualCampeao.produto_mais_vendido.qtd_total_vendida)) {
                    cidade_resumida.push({
                        nome_cidade: venda.endereco_entrega.cidade,
                        produto_mais_vendido: {
                            nome_produto: produto.nome,
                            qtd_total_vendida: produto.quantidade,
                            valor_total_gerado: produto.quantidade * produto.preco_unitario
                        },
                    })
                }

            }
        })

        return (cidade_resumida)
    }

    Task03RankingClientes(venda: IVenda[]) {
        type IRankingCliente = {
            id_cliente: number;
            nome: string;
            email: string;
            telefone: string;
            qtd_compras_validas: number;
            total_comprado: number;
        }

        const idsClientes = venda.map(venda => venda.cliente.id_cliente)

        //... transformam os elementos do Set em um array.
        const idsUnicos = [...new Set(idsClientes)]


        const clientesUnicos = idsUnicos.map(id => {
            const clienteEncontrado = venda.find(venda => venda.cliente.id_cliente === id)
            //optional chaining (?) permite acessar uma propriedade de um objeto sem provocar um erro caso esse objeto seja null ou undefined
            return clienteEncontrado?.cliente
        })

        const comprasPorCliente = clientesUnicos.map(idClientes => {
            const comprasValidas = venda.filter(
                //optional chaining
                venda => venda.cliente.id_cliente === idClientes?.id_cliente && venda.status !== "CANCELADO"
            )

            const totalComprado = comprasValidas.reduce((total, venda) => {
                return total + venda.valor_total
            }, 0)

            return {
                id_cliente: idClientes?.id_cliente,
                nome: idClientes?.nome,
                email: idClientes?.email,
                telefone: idClientes?.telefone,
                qtd_compras_validas: comprasValidas.length,
                total_comprado: totalComprado
            } as IRankingCliente
        })

        //sort() organiza os elementos de um array.
        return(comprasPorCliente.sort((a, b) => b.total_comprado - a.total_comprado))
    }
}