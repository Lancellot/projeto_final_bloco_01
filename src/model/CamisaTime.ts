import { Produto } from "./Produto.ts";

export class CamisaTime extends Produto {

    private _time: string;

    constructor(codigo: number, tamanho: string, quantidadeEstoque: number, preco: number, time: string) {
        super(codigo, tamanho, quantidadeEstoque, preco);
        this._time = time;
    }

    public get time() {
        return this._time;
    }

    public exibirInfo(): void {
        super.exibirInfo();
        console.log(`Time: ${this.time}`);
    }

    public reduzirEstoque(quantidade: number): void {
        super.reduzirEstoque
    }

    public calcularPrecoFinal(): number {
    let precoFinal = this.preco;

    
    if (this._time.toLowerCase() === "timea") {
        precoFinal *= 0.9; 
    }

    precoFinal *= 1.05;

    return precoFinal;
        
    }

    public validarEstoque(): boolean {
    if (this.quantidadeEstoque <= 0) {
        console.log("Produto esgotado!");
        return false;
    } else if (this.quantidadeEstoque < 5) {
        console.log("Estoque baixo! Apenas " + this.quantidadeEstoque + " unidades restantes.");
    }
    return true;
    }

}