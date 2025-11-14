import readlinesync from 'readline-sync';


export function main() {

    let opcao: number;

    while (true) {
        try {

            console.log("*****************************************************");
            console.log("                                                     ");
            console.log("                    Camisa Raiz                      ");
            console.log("                                                     ");
            console.log("*****************************************************");
            console.log("                                                     ");
            console.log("            1 - Listar Todas as Camisas              ");
            console.log("            2 - Buscar Camisa por Código             ");
            console.log("            3 - Buscar Camisa por Time               ");
            console.log("            4 - Buscar Camisa por Tamanho            ");
            console.log("            5 - Ver Detalhes da Camisa               ");
            console.log("            6 - Adicionar ao Carrinho                ");
            console.log("            7 - Ver Carrinho                         ");
            console.log("            8 - Finalizar Compra                     ");
            console.log("            9 - Sair                                 ");
            console.log("                                                     ");
            console.log("*****************************************************");

            opcao = readlinesync.questionInt('\nEntre com a opção desejada: ');

            if (opcao == 9) {
                console.log('\nCamisa Raiz Agradece sua visita!');
                sobre();
                process.exit(0);
            }
            switch (opcao) {
                case 1:
                    console.log(`\n Voce digitou a ${opcao} esta na case 1`);
                    keyPress()
                    break;
                case 2:
                    console.log(`\n Voce digitou a ${opcao} esta na case 2`);

                    keyPress()
                    break;
                case 3:
                    console.log(`\n Voce digitou a ${opcao} esta na case 3`);

                    keyPress()
                    break;
                case 4:
                    console.log(`\n Voce digitou a ${opcao} esta na case 5`);

                    keyPress()
                    break;
                case 5:
                    console.log(`\n Voce digitou a ${opcao} esta na case 6`);

                    keyPress()
                    break;
                case 6:
                    console.log(`\n Voce digitou a ${opcao} esta na case 7`);

                    keyPress()
                    break;
                case 7:

                    break;
                case 8:
                    console.log(`\n Voce digitou a ${opcao} esta na case 8`);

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