export abstract class Produto {

    private _codigo: number;
    private _nome: string;
    private _tamanho: string;
    private _quantidadeEstoque: number;
    private _preco: number;



    constructor(codigo: number, nome: string, tamanho: string, quantidadeEstoque: number, preco: number) {
        this._codigo = codigo;
        this._nome = nome;
        this._tamanho = tamanho;
        this._quantidadeEstoque = quantidadeEstoque;
        this._preco = preco;
    }

    public get codigo() {
        return this._codigo;
    }

    public set codigo(codigo: number) {
        this._codigo = codigo;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get tamanho() {
        return this._tamanho;
    }

    public set tamanho(tamanho: string) {
        this._tamanho = tamanho;
    }

    public get quantidadeEstoque() {
        return this._quantidadeEstoque;
    }

    public set quantidadeEstoque(quantidadeEstoque: number) {
        this._quantidadeEstoque = quantidadeEstoque;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public exibirInfo(): void {
        console.log(`Código: ${this.codigo}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Tamanho: ${this.tamanho}`);
        console.log(`Preço: R$ ${this.preco.toFixed(2)}`);
        console.log(`Quantidade em estoque: ${this.quantidadeEstoque}`);
        console.log('---------------------------');
    }

    public reduzirEstoque(quantidade: number): void {
        if (quantidade <= this._quantidadeEstoque) {
            this._quantidadeEstoque -= quantidade;
            console.log(`Estoque atualizado! Nova quantidade: ${this._quantidadeEstoque}`);
        } else {
            console.log("Estoque insuficiente!");
        }
    }

    public calcularPrecoFinal(): number {
        return this.preco;
    }

    public validarEstoque(): boolean {
        return this.quantidadeEstoque > 0;
    }
}