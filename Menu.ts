import readlinesync from 'readline-sync';
import { Produto } from './src/model/Produto.ts';
import { CamisaTime } from './src/model/CamisaTime.ts';



export function main() {

    let opcao, codigo, quantidade: number;

    
    const produtos: Produto = new CamisaTime(1, 'M', 5, 299.99, 'internacional')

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
            console.log("            3 - Ver Carrinho                         ");
            console.log("            4 - Finalizar Compra                     ");
            console.log("            5 - Sair                                 ");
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
                    produtos.exibirInfo();
                    keyPress()
                    break;
                case 2:
                    
                    codigo = readlinesync.questionInt('\nDigite o condigo do protudo: ');
                    quantidade = readlinesync.questionInt('\nDigite a quantidade desejada: ')

                    keyPress()
                    break;
                case 3:
                    codigo = readlinesync.questionInt('\nDigite o condigo do protudo: ');
                    quantidade = readlinesync.questionInt('\nDigite a quantidade para ser removida: ');
                    
                    keyPress()
                    break;
                case 4:
                    console.log(`\n Voce digitou a ${opcao} esta na case 5`);

                    keyPress()
                    break;
                case 5:
                    console.log(`\n Voce digitou a ${opcao} esta na case 5`);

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

function estoque(): void {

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