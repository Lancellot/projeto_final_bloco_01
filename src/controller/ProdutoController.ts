import { CamisaTime } from "../model/CamisaTime.ts";
import type { ProdutoRepository } from "../repository/ProdutoRepository.ts";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: CamisaTime[] = [];
    private listaCarrinho: CamisaTime[] = [];
    private numero: number = 0;

    listarProduto(): void {
        if (this.listaProdutos.length === 0) {
            console.log("Nenhum produto no estoque.");
            return;
        }
        this.listaProdutos.forEach(produto => produto.exibirInfo());
    }

    procurarPorCodigo(codigo: number): CamisaTime | undefined {
        return this.listaProdutos.find(p => p.codigo === codigo);
    }

    adicionar(produto: CamisaTime): void {
        this.listaProdutos.push(produto);
    }

    deletar(codigo: number): void {
        this.listaProdutos = this.listaProdutos.filter(p => p.codigo !== codigo);
    }

    adicionarAoCarrinho(codigo: number, quantidade: number): boolean {
        const produto = this.procurarPorCodigo(codigo);
        if (!produto || produto.quantidadeEstoque < quantidade) return false;

        produto.quantidadeEstoque -= quantidade;

        
        const carrinhoItem = this.listaCarrinho.find(p => p.codigo === codigo);
        if (carrinhoItem) {
            carrinhoItem.quantidadeEstoque += quantidade; 
        } else {
            const novo = new CamisaTime(produto.codigo, produto.tamanho, quantidade, produto.preco, produto.time);
            this.listaCarrinho.push(novo);
        }
        return true;
    }

    
    removerDoCarrinho(codigo: number, quantidade: number): boolean {
        const itemCarrinho = this.listaCarrinho.find(p => p.codigo === codigo);
        if (!itemCarrinho || itemCarrinho.quantidadeEstoque < quantidade) return false;

        itemCarrinho.quantidadeEstoque -= quantidade;

        const produtoEstoque = this.procurarPorCodigo(codigo);
        if (produtoEstoque) produtoEstoque.quantidadeEstoque += quantidade;

        
        if (itemCarrinho.quantidadeEstoque === 0) {
            this.listaCarrinho = this.listaCarrinho.filter(p => p.codigo !== codigo);
        }

        return true;
    }
    
    listarCarrinho(): void {
        if (this.listaCarrinho.length === 0) {
            console.log("Carrinho vazio!");
            return;
        }
        this.listaCarrinho.forEach(p => p.exibirInfo());
    }

    
    temItensNoCarrinho(): boolean {
        return this.listaCarrinho.length > 0;
    }

    
    finalizarCompra(): void {
            const total = this.listaCarrinho.reduce(
        (soma, item) => soma + item.preco,0
    );

    console.log("Total da compra: R$", total.toFixed(2));
    this.listaCarrinho = [];
    }

    
    gerarNumero(): number {
        return ++this.numero;
    }
}
