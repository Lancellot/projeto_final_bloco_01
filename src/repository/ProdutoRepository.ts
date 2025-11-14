import { CamisaTime } from "../model/CamisaTime.ts";

export interface ProdutoRepository {
    procurarPorCodigo(codigo: number): CamisaTime | undefined;
    listarProduto(): void;
    adicionar(produto: CamisaTime): void;
    deletar(codigo: number): void;

    adicionarAoCarrinho(codigo: number, quantidade: number): boolean;
    removerDoCarrinho(codigo: number, quantidade: number): boolean;

    listarCarrinho(): void;
    temItensNoCarrinho(): boolean;

    finalizarCompra(): void;

    gerarNumero(): number;
}