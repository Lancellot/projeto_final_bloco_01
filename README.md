
<div align="center">

  <img src="./.github/assets/generation-bg.png" alt="Logo" height="200">
  <h1 align="center"><strong>Bootcamp Generation – Projeto Final Bloco 1</strong></h1>
</div>


# Camisa Raiz — Projeto Final

Projeto simples de gerenciamento de camisas de times (estoque e carrinho) desenvolvido em TypeScript.

## Visão geral

Este projeto contém modelos (`model`), controladores (`controller`) e repositórios (`repository`) para gerenciar produtos (camisas), além de um menu interativo (`Menu.ts`) que permite listar produtos, adicionar ao carrinho e finalizar compras.

## Estrutura do projeto

```
projeto_final_bloco_01/
│
├── Menu.ts                    # Interface do usuário (menu interativo)
├── README.md                  # Documentação do projeto (este arquivo)
├── package.json               # Dependências e scripts
├── tsconfig.json              # Configuração do TypeScript
└── src/
	├── model/                 # Modelos / classes de domínio
	│   ├── Produto.ts         # Classe abstrata base para produtos
	│   └── CamisaTime.ts      # Classe para camisas de time (extende Produto)
	│
	├── controller/            # Controladores / lógica de aplicação
	│   └── ProdutoController.ts
	│
	└── repository/            # Repositórios (dados / persistência)
		└── (arquivos de repositório)

```

## Principais arquivos

- `Menu.ts`: Menu interativo que usa `readline-sync` para receber entradas do usuário.
- `src/model/Produto.ts`: Define a estrutura base de um produto (código, tamanho, estoque, preço) e métodos utilitários.
- `src/model/CamisaTime.ts`: Especialização de `Produto` para camisas de time (atributo `time`, cálculo de preço, validação de estoque).
- `src/controller/ProdutoController.ts`: Gerencia listas de produtos e carrinho; contém métodos para mover itens entre estoque e carrinho.
- `src/repository/`: Pasta para colocar classes que simulam ou implementam repositórios de dados.

## Como executar

1. Instale dependências:

```bash
npm install
```

2. Execute o menu (com `ts-node` instalado globalmente ou via npx):

```bash
npx ts-node Menu.ts
```

ou, se usar `ts-node` global:

```bash
ts-node Menu.ts
```

## Funcionalidades (atualmente implementadas)

- Listar informações do(s) produto(s)
- Adicionar/Remover itens do carrinho (movendo entre estoque e carrinho)
- Exibir carrinho e total
- Validação simples de estoque e cálculo de preço final (no modelo)

## Observações e próximos passos sugeridos

- Padronizar nomes (`lisstaCarrinho` -> `listaCarrinho`).
- Criar repositório com persistência simples (JSON) ou integração com banco.
- Implementar mais opções no `Menu.ts` (buscar por código/tamanho/time, remover item do carrinho pela interface, finalizar compra com redução real de estoque).

## Autor

Assis Pires Neto — https://github.com/Lancellot

---

Última atualização: 17/11/2025
