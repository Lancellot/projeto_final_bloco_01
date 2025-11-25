import { Produto } from "../model/Produto.ts";

export interface ProdutoRepository {
    procurarPorCodigo(codigo: number): void;
    listarTodos(): void;
    adicionar(produto: Produto): void;
    deletar(codigo: number): void;

    reduzirEstoque(codigo: number, quantidade: number): void;
}