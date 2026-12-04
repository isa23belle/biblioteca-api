# API de Gerenciamento de Biblioteca

API RESTful desenvolvida em **Node.js**, **Express** e **Prisma (SQLite)** para gerenciamento de acervo de livros, usuários (`ALUNO` e `PROFESSOR`) e empréstimos, aplicando **Clean Architecture**, princípios **SOLID**, padrões de projeto (**GoF** e **GRASP**) e **TDD**.

## Integrantes da Dupla

* **Maria Isabelle da Silva Queirós** — Matrícula: `2023010554`
* **Eduardo Nobre Nogueira de Oliveira** — Matrícula: `2023010563`

## Tema e Regras de Negócio

O sistema gerencia o empréstimo de livros de uma biblioteca escolar, aplicando as seguintes regras de negócio:

* **Limite de empréstimos simultâneos:** cada usuário pode ter no máximo **3 empréstimos ativos** ao mesmo tempo.
* **Prazo de devolução por perfil:** **7 dias** para `ALUNO` e **15 dias** para `PROFESSOR`.
* **Bloqueio por atraso:** usuários com algum empréstimo atrasado ficam bloqueados de realizar novos empréstimos.
* **Controle automático de estoque:** ao realizar um empréstimo, `quantidadeDisponivel` do livro é decrementada em 1; ao devolver, é incrementada em 1.

## Arquitetura e Princípios SOLID

O projeto segue a **Clean Architecture** dividida em camadas:

* **Single Responsibility Principle (SRP):** cada classe possui apenas uma responsabilidade (Controllers lidam só com HTTP, Use Cases com regras de negócio, Repositories com banco de dados).
* **Open/Closed Principle (OCP):** o cálculo de prazo pode receber novos perfis de usuário criando novas estratégias sem alterar o Use Case.
* **Dependency Inversion Principle (DIP):** os Use Cases recebem os repositórios por injeção de dependência, sem depender diretamente do Prisma.

## Padrões de Projeto Aplicados (GoF e GRASP)

* **Singleton (`src/infrastructure/database/prismaClient.js`):** garante uma única instância do `PrismaClient` em toda a aplicação, evitando múltiplas conexões desnecessárias com o banco SQLite.
* **Strategy (`src/domain/strategies/PrazoDevolucaoStrategy.js`):** encapsula as diferentes regras de cálculo de prazo de devolução (`7 dias` para aluno e `15 dias` para professor), eliminando condicionais rígidas no caso de uso.
* **Factory Method (`src/application/factories/EmprestimoFactory.js`):** centraliza e padroniza a criação de objetos de empréstimo já com a data prevista calculada conforme o perfil do usuário.
* **Repository — GRASP (`src/infrastructure/repositories/`):** isola a lógica de persistência com Prisma, permitindo testar os casos de uso com mocks/stubs sem precisar do banco real.

## Testes Unitários e TDD

* **Suíte de testes:** escrita com **Jest**, utilizando mocks/stubs para isolar os repositórios nos testes de Use Case.
* **Cobertura atual:** **79,36%** (superior ao mínimo exigido de 40%).
* **Funcionalidade desenvolvida com TDD:** o cálculo de prazo de devolução por tipo de usuário (`PrazoDevolucaoStrategy`) e as validações de negócio de empréstimo (`EmprestimoUseCase` — limite de 3 empréstimos, bloqueio por atraso e falta de estoque) foram guiados pelo ciclo *vermelho → verde → refatoração*.

## Estrutura de Pastas

```text
biblioteca-api/
├── prisma/                  # Schema do banco de dados e migrations (SQLite)
├── docs/                    # Diagramas UML (Classes e Arquitetura)
├── src/
│   ├── domain/              # Entidades de domínio e estratégias (Strategy)
│   ├── application/         # Regras de negócio (Use Cases) e fábricas (Factory Method)
│   ├── infrastructure/      # Conexão com banco (Singleton) e Repositories
│   ├── interfaces/          # Controllers, Routes, Middlewares de erro e Validators
│   ├── utils/               # Swagger autogen e utilitários
│   ├── app.js               # Configuração do Express e rotas
│   └── server.js            # Inicialização do servidor HTTP
├── tests/
│   └── unit/                # Testes unitários com Jest
├── swagger.json             # Especificação OpenAPI gerada
├── package.json             # Dependências e scripts
└── README.md                # Documentação do projeto
```

## Como Rodar o Projeto

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Configure o arquivo `.env` na raiz com:
   ```env
   DATABASE_URL="file:./dev.db"
   PORT=3000
   ```
3. Execute as migrações do Prisma:
   ```bash
   npx prisma migrate dev
   ```
4. Inicie o servidor:
   ```bash
   node src/server.js
   ```
5. Acesse no navegador:
   * **Documentação Swagger:** `http://127.0.0.1:3000/api-docs`
   * **Rotas da API:** `http://127.0.0.1:3000/api/livros`, `/api/usuarios`, `/api/emprestimos`

## Como Rodar os Testes

* Executar os testes unitários:
  ```bash
  npm test
  ```
* Executar os testes com relatório de cobertura:
  ```bash
  npx jest --coverage
  ```