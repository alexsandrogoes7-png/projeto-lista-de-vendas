import { importVenda } from "../utils/import-file.js";

const listaVendas = await importVenda()

// //Nível 1 — Desafio 1
// Objetivo: calcular o valor total de todas as vendas que não foram canceladas.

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
// CONCLUIDO: 1, 
// EM_PROCESSAMENTO:1, 
// ENVIADO: 1, 
// CANCELADO: 1 
//   
// }

type IVendasPorStatus = Record<string,number>

const vendasPorStatus = listaVendas.reduce((acc,current)=>{


    if(acc[current.status] === undefined){
        acc[current.status] = 1
    }
    {
        //! chamado de Non-null Assertion Operator
        //Ele diz ao TypeScript:
        //Pode confiar, eu garanto que esse valor não é null nem undefined. 
        acc[current.status]! += 1
    }

    (acc + current.status)

    return acc
}, {} as IVendasPorStatus)

console.log(vendasPorStatus)

//Optional Chaining (?.)
//Permite acessar uma propriedade sem gerar erro caso o valor anterior seja null ou undefined.

//?? — Nullish Coalescing
//Define um valor padrão caso o valor seja null ou undefined.

// ! — Non-null Assertion
// Informa ao TypeScript que você garante que o valor não é null nem undefined.
//! não faz uma verificação real. Se o valor for undefined durante a execução, ele não vai impedir erros.


//Ranking de vendas por mês
//agrupar o valor total das vendas por mês e descobrir qual mês teve o maior faturamento.
//Ex:
// {
//     mes_com_maior_venda: "2026-09",
//     valor_total: 23000
// }

type IVendaAgrupada = Record<string, number>;

type IDataComMaiorVenda = {
    mes_com_maior_venda: string;
    valor_total: number;
};

const mesComMaiorVenda:IDataComMaiorVenda  = {mes_com_maior_venda:"",valor_total:0}

const vendasAgrupadas = listaVendas.reduce((acc,current)=>{
    const mes = new Date(current.data_venda).getMonth()
    const ano = new Date(current.data_venda).getFullYear()

    const dataCompleta =  (`${mes}-${ano}`)

    if(acc[dataCompleta]===undefined){
        acc[dataCompleta] = current.valor_total
    }{
        acc[dataCompleta] += current.valor_total
    }

    //for...of percorre os valores de uma lista (array).

    //for...in percorre as chaves de um objeto.

    return acc
}, {} as IVendaAgrupada )


  for (const mes in vendasAgrupadas){
        if(vendasAgrupadas[mes]!>mesComMaiorVenda.valor_total){
            mesComMaiorVenda.mes_com_maior_venda = mes
            mesComMaiorVenda.valor_total != vendasAgrupadas[mes]
        }
    }

console.log(vendasAgrupadas)

console.log(mesComMaiorVenda)

