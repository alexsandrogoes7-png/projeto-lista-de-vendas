import type { IVenda } from "../types/venda.type.js";

export class DesafioNivel01 {
    /**
    Cria uma lista com os nomes de todas as categorias únicas vendidas.
     */
    Task01ListaDeCategoriasUnicasVendidas(vendas: IVenda[]): string[] {
        const categoriasVendas = vendas.flatMap(venda => venda.itens).map(item => item.categoria.nome)
        return [...new Set(categoriasVendas)]
    }
    /** 
    Cria uma lista com os nomes de todas as cidades únicas onde houve entregas. 
    */
    Task02ListaDeCidadesUnicasComEntregas(vendas: IVenda[]): string[] {
        const nomeCidades = vendas.map(vendas => vendas.endereco_entrega.cidade)

        return [...new Set(nomeCidades)]
    }
    /**
     Cria uma lista com todos os status de venda únicos que existem na base.
     */
    Task03ListaDeStatusDeVendasUnicosQueExistem(venda:IVenda[]):string[] {
        const statusVendas = venda.map(venda=>venda.status);
        return [...new Set(statusVendas)];
     }

    /** 
    Cria um objeto contendo a contagem de vendas por método de pagamento (Ex: {"PIX": 8, "CARTAO_CREDITO": 5...})
    */
    Task04ObjetoComResumoDeVendasPorMétodoDePagamento(venda:IVenda[]){
        const vendasPorMetodo = venda.reduce((acc,current)=>({...acc,[current.pagamento.metodo]:(acc[current.pagamento.metodo]||0)+1}),{} as Record<string,number>)

        return vendasPorMetodo
     }
}