import type { IVenda } from "../types/venda.type.js";


interface IResumoGeral {
    valorTotalVendido: number;
    quantidadeItensVendidos: number;
    ticketMedio: number;
}

export class DesafioNivel02{
    Task01ObjetoResumoGeral(venda:IVenda[]):IResumoGeral{
        
        const valorTotalVendido = venda.filter(venda=>venda.status !== "CANCELADO").reduce((acc,numero)=>
        (acc + (numero.valor_total)),0)

        const quantidadeItensVendidos = venda.filter(venda=>venda.status !== "CANCELADO").reduce((acc,current)=>(acc+(current.itens.reduce((geral,atual)=>(geral+(atual.quantidade)),0))),0)

        const vendasValidas =venda.filter(venda=>venda.status !== "CANCELADO")
        const ticketMedio = valorTotalVendido/vendasValidas.length
        
        return{
            valorTotalVendido,
            quantidadeItensVendidos,
            ticketMedio
        }
    }
}