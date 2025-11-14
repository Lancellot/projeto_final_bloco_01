import readlinesync from 'readline-sync';
import { Produto } from './src/model/Produto.ts';
import { CamisaTime } from './src/model/CamisaTime.ts';
import { ProdutoController } from './src/controller/ProdutoController.ts';


let produtoController: ProdutoController = new ProdutoController();

export function main() {
    let opcao, codigo: number;


    inicializarEstoque();

    while (true) {
        try {
            console.log("*****************************************************");
            console.log("                                                     ");
            console.log("                    Camisa Raiz                      ");
            console.log("                                                     ");
            console.log("*****************************************************");
            console.log("                                                     ");
            console.log("            1 - Listar Todas as Camisas              ");
            console.log("            2 - Adicionar ao Carrinho                ");
            console.log("            3 - Remover do Carrinho                  ");
            console.log("            4 - Ver Carrinho                         ");
            console.log("            5 - Finalizar Compra                     ");
            console.log("            6 - Sair                                 ");
            console.log("                                                     ");
            console.log("*****************************************************");
            opcao = readlinesync.questionInt('\nEntre com a opção desejada: \n');

            if (opcao == 6) {
                console.log('\nCamisa Raiz Agradece sua visita!');
                sobre();
                process.exit(0);
            }

            switch (opcao) {
                case 1:
                    console.log('\n=== ESTOQUE DE CAMISAS ===\n');
                    produtoController.listarProduto();

                    keyPress()
                    break;

                case 2:
                    console.log('\n=== ADICIONAR AO CARRINHO ===\n');
                    produtoController.listarProduto();
                    codigo = readlinesync.questionInt('\nDigite o codigo do produto: ');

                    const produto = produtoController.procurarPorCodigo(codigo);
                    if (!produto) {
                        console.log('\nProduto não encontrado!');
                        keyPress();
                        break;
                    }

                    const quantidade = readlinesync.questionInt('\nDigite a quantidade desejada: ');

                    if (quantidade <= 0) {
                        console.log('\nQuantidade inválida!');
                    } else if (produtoController.adicionarAoCarrinho(codigo, quantidade)) {
                        console.log('\nProduto adicionado ao carrinho com sucesso!');
                    } else {
                        console.log('\nEstoque insuficiente!');
                    }

                    keyPress()
                    break;

                case 3:
                    console.log('\n=== REMOVER DO CARRINHO ===\n');

                    if (!produtoController.temItensNoCarrinho()) {
                        console.log('Carrinho vazio!');
                        keyPress();
                        break;
                    }

                    produtoController.listarCarrinho();
                    codigo = readlinesync.questionInt('\nDigite o codigo do produto: ');
                    const qtdRemover = readlinesync.questionInt('\nDigite a quantidade a remover: ');

                    if (qtdRemover <= 0) {
                        console.log('\nQuantidade inválida!');
                    } else if (produtoController.removerDoCarrinho(codigo, qtdRemover)) {
                        console.log('\nProduto removido do carrinho com sucesso!');
                    } else {
                        console.log('\nErro ao remover! Verifique o código e quantidade.');
                    }

                    keyPress()
                    break;

                case 4:
                    console.log('\n=== MEU CARRINHO ===\n');
                    produtoController.listarCarrinho();

                    keyPress()
                    break;

                case 5:
                    console.log('\n=== FINALIZAR COMPRA ===\n');
                    produtoController.finalizarCompra();
                    console.log('\nCompra finalizada com sucesso!\n');

                    keyPress()
                    break;
                default:
                    console.log('\nOpção Inválida!');

                    keyPress()
                    break;
            }
        } catch (error) {
            console.log(`\nErro inesperado: ${(error as Error).message}`);
            keyPress();
        }
    }
}

function inicializarEstoque(): void {

    let camisa1 = new CamisaTime(123, 'M', 10, 158.99, 'Internacional');
    produtoController.adicionar(camisa1);

    let camisa2 = new CamisaTime(124, 'G', 8, 158.99, 'Grêmio');
    produtoController.adicionar(camisa2);

    let camisa3 = new CamisaTime(125, 'M', 15, 168.99, 'Flamengo');
    produtoController.adicionar(camisa3);

    let camisa4 = new CamisaTime(126, 'P', 12, 148.99, 'Palmeiras');
    produtoController.adicionar(camisa4);
}

function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Assis Pires Neto");
    console.log("https://github.com/Lancellot");
    console.log("Generation Brasil - generation@generation.org");
    console.log("*****************************************************");
}

function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    readlinesync.prompt();
}

main();