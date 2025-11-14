import { Produto } from "./Produto.ts";

export class CamisaTime extends Produto {

    private _time: string;

    constructor(codigo: number, nome: string, tamanho: string, quantidadeEstoque: number, preco: number, time: string){
        super(codigo, nome , tamanho, quantidadeEstoque, preco);
        this._time = time;
    }
    
    public get limite() {
        return this._time;
    }
}