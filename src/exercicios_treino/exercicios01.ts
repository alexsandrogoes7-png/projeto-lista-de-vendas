import { importVenda } from "../utils/import-file.js";

const listaVendas = await importVenda()

// //Nível 1 — Desafio 1
// Objetivo: calcular o valor total de todas as vendas que não foram canceladas.

// Regras:
// - Utilize o nosso listaVendas.
// - Não considere vendas com status "CANCELADO".
// - Não precisa formatar em reais ainda.
// Uma pista para começar:

//Porque quando tipamos como number da NaN e quando usamos 0 não da.
//estaria tentando somar um número a um valor que ainda está undefined.
let vendasTotais = 0

listaVendas.forEach(venda=>{
    if(venda.status === "CANCELADO"){
        return
    }

    if(venda.valor_total){
        vendasTotais += venda.valor_total
    }
})

console.log(vendasTotais.toLocaleString("pt-BR",{currency:"BRL", style:"currency"}))
console.log("")
// //Calcular duas informações importantes:
// - Valor total vendido: soma dos valores de todas as vendas que não foram canceladas.
// - Quantidade total de itens vendidos: soma das quantidades de todos os produtos presentes nas vendas que não foram canceladas.

// O objetivo é consolidar esses conceitos trabalhando com duas informações diferentes dentro de um mesmo objeto: resumoVendas.

type IResumoVendas =  Record<"valor_total_vendido"|"qtd_total_itens_vendidos",number>

const resumoVendas =  listaVendas.reduce((acc,current)=>{
    // Retornamos o acc para ignorar a venda cancelada e manter o acumulador sem alterações, permitindo que o reduce() continue para a próxima iteração.
    if(current.status === "CANCELADO"){
        return acc
    }

    (acc.valor_total_vendido += current.valor_total),
    (acc.qtd_total_itens_vendidos += current.itens.reduce((acumulator,quatidade_atual)=>{return acumulator += quatidade_atual.quantidade},0))
    return acc
},
{
    valor_total_vendido:0,
    qtd_total_itens_vendidos:0
} as IResumoVendas
 
)

console.log(resumoVendas)

// Resumo de vendas por status
// Crie um objeto chamado vendasPorStatus que conte quantas vendas existem em cada status, ignorando as vendas canceladas.

// Por exemplo, a estrutura do resultado seria:
// {
//   PAGO: 10,
//   PENDENTE: 10,
//   CANCELADO: 10
// }

type IVendasPorStatus = Record<string,number>

const vendasPorStatus = listaVendas.reduce((acc,current)=>{


    if(acc === current.status){
        return acc
    }

    (acc + current.status)

    return acc
}, {} as IVendasPorStatus)

console.log(vendasPorStatus)