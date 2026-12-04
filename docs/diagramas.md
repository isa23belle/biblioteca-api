# Diagramas UML - API de Gerenciamento de Biblioteca

## 1. Diagrama de Classes

```mermaid
classDiagram
    class Livro {
        +Int id
        +String titulo
        +String autor
        +String isbn
        +String categoria
        +Int quantidadeDisponivel
    }

    class Usuario {
        +Int id
        +String nome
        +String matricula
        +String email
        +String tipo
    }

    class Emprestimo {
        +Int id
        +Int livroId
        +Int usuarioId
        +DateTime dataEmprestimo
        +DateTime dataPrevistaDevolucao
        +DateTime dataDevolucao
        +String status
    }

    class PrazoDevolucaoStrategy {
        <<interface>>
        +calcularDataDevolucao(dataBase: Date) Date
    }

    class PrazoAlunoStrategy {
        +calcularDataDevolucao(dataBase: Date) Date
    }

    class PrazoProfessorStrategy {
        +calcularDataDevolucao(dataBase: Date) Date
    }

    class PrazoDevolucaoContext {
        -strategy: PrazoDevolucaoStrategy
        +calcularDataDevolucao(dataBase: Date) Date
    }

    class EmprestimoUseCase {
        +realizarEmprestimo(dados)
        +devolverEmprestimo(id)
        +listarTodos()
    }

    class LivroRepository {
        +criar(dados)
        +listarTodos()
        +buscarPorId(id)
        +atualizar(id, dados)
        +deletar(id)
    }

    class UsuarioRepository {
        +criar(dados)
        +listarTodos()
        +buscarPorId(id)
        +atualizar(id, dados)
        +deletar(id)
    }

    class EmprestimoRepository {
        +criar(dados)
        +buscarPorId(id)
        +contarEmprestimosAtivosPorUsuario(usuarioId)
        +possuiEmprestimoAtrasado(usuarioId)
        +atualizar(id, dados)
        +listarTodos()
    }

    PrazoDevolucaoStrategy <|.. PrazoAlunoStrategy
    PrazoDevolucaoStrategy <|.. PrazoProfessorStrategy
    PrazoDevolucaoContext o-- PrazoDevolucaoStrategy

    Usuario "1" --> "*" Emprestimo : realiza
    Livro "1" --> "*" Emprestimo : compõe

    EmprestimoUseCase --> EmprestimoRepository
    EmprestimoUseCase --> LivroRepository
    EmprestimoUseCase --> UsuarioRepository
    EmprestimoUseCase --> PrazoDevolucaoContext
```

## 2. Diagrama de Sequência — Realizar Empréstimo

```mermaid
sequenceDiagram
    actor Cliente
    participant Routes as routes.js
    participant Controller as EmprestimoController
    participant UseCase as EmprestimoUseCase
    participant Strategy as PrazoDevolucaoContext
    participant Repo as Repositories (Prisma)

    Cliente->>Routes: POST /api/emprestimos
    Routes->>Controller: criar(req, res, next)
    Controller->>UseCase: realizarEmprestimo(livroId, usuarioId)
    UseCase->>Repo: buscarPorId(usuarioId) & buscarPorId(livroId)
    UseCase->>Repo: possuiEmprestimoAtrasado(usuarioId)
    UseCase->>Repo: contarEmprestimosAtivosPorUsuario(usuarioId)
    UseCase->>Strategy: calcularDataDevolucao(dataAtual)
    Strategy-->>UseCase: dataPrevistaDevolucao (7d Aluno / 15d Professor)
    UseCase->>Repo: criar(emprestimo) & atualizar(livro, estoque - 1)
    Repo-->>UseCase: emprestimoCriado
    UseCase-->>Controller: emprestimoCriado
    Controller-->>Cliente: HTTP 201 Created (JSON)
```

## 3. Diagrama de Arquitetura (Clean Architecture)

```mermaid
flowchart TB
    subgraph Interfaces["Camada de Interface (HTTP / Swagger)"]
        Routes["Routes & Middlewares"]
        Controller["Controllers"]
        Swagger["Swagger (/api-docs)"]
    end

    subgraph Application["Camada de Aplicação"]
        UseCase["Use Cases (Regras de Negócio)"]
        Factory["EmprestimoFactory (Factory Method)"]
    end

    subgraph Domain["Camada de Domínio (Core)"]
        Entities["Entidades (Livro, Usuario, Emprestimo)"]
        Strategy["PrazoDevolucaoStrategy (Strategy)"]
    end

    subgraph Infrastructure["Camada de Infraestrutura"]
        Repo["Repositories (Prisma)"]
        Prisma["PrismaClient (Singleton)"]
        DB[("SQLite")]
    end

    Routes --> Controller
    Controller --> UseCase
    UseCase --> Factory
    UseCase --> Strategy
    UseCase --> Repo
    Factory --> Strategy
    Repo --> Prisma
    Prisma --> DB
```