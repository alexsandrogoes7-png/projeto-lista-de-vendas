import type { IVenda } from "../types/venda.type.js";


export class DesafioNivel04{
    DesafioExtra(venda: IVenda[]) {
            type IVendaAgrupada = Record<string, number>

            const horaAgora = new Date()

            const vendasAgrupadas: IVendaAgrupada = {}

            const dataComMaiorVenda = { data_completa: "", valor_total: 0 } as { data_completa: string, valor_total: number }

            for (let i = 0; i < venda.length; i++) {

                //vendaAtual guarda a venda da posição atual
                const vendaAtual = venda[i]

                //if (!vendaAtual) verifica se ela não existe OU se estiver cancelada, o continue pula para a próxima repetição do for
                if (!vendaAtual || vendaAtual.status === "CANCELADO") {
                    //continue pula para a próxima repetição do for.
                    continue
                }


                const data = new Date(vendaAtual.data_venda).getDate()
                const ano = new Date(vendaAtual.data_venda).getFullYear()
                const mes = new Date(vendaAtual.data_venda).getMonth()+1

                const dataCompleta = (`${ano}-${mes}-${data}`)

                if (!vendasAgrupadas[dataCompleta]) {
                    vendasAgrupadas[dataCompleta] = vendaAtual.valor_total
                }

                vendasAgrupadas[dataCompleta] += vendaAtual.valor_total

                if (dataComMaiorVenda.valor_total < vendasAgrupadas[dataCompleta]) {
                    dataComMaiorVenda.data_completa = dataCompleta
                    dataComMaiorVenda.valor_total = vendasAgrupadas[dataCompleta]
                }
            }

            return{vendasAgrupadas,dataComMaiorVenda}
    
    }
}