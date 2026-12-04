const EmprestimoFactory = require('../factories/EmprestimoFactory');

class EmprestimoUseCase {
  constructor(emprestimoRepository, livroRepository, usuarioRepository) {
    this.emprestimoRepository = emprestimoRepository;
    this.livroRepository = livroRepository;
    this.usuarioRepository = usuarioRepository;
  }

  async realizarEmprestimo({ livroId, usuarioId }) {
    const usuario = await this.usuarioRepository.buscarPorId(usuarioId);
    if (!usuario) {
      const err = new Error('Utilizador não encontrado.');
      err.statusCode = 404;
      throw err;
    }

    const livro = await this.livroRepository.buscarPorId(livroId);
    if (!livro) {
      const err = new Error('Livro não encontrado.');
      err.statusCode = 404;
      throw err;
    }

    if (livro.quantidadeDisponivel <= 0) {
      const err = new Error('Não há exemplares disponíveis deste livro.');
      err.statusCode = 400;
      throw err;
    }

    const possuiAtraso = await this.emprestimoRepository.possuiEmprestimoAtrasado(usuarioId);
    if (possuiAtraso) {
      const err = new Error('Utilizador bloqueado: possui empréstimo atrasado.');
      err.statusCode = 400;
      throw err;
    }

    const ativos = await this.emprestimoRepository.contarEmprestimosAtivosPorUsuario(usuarioId);
    if (ativos >= 3) {
      const err = new Error('Limite atingido: o utilizador já possui 3 livros emprestados.');
      err.statusCode = 400;
      throw err;
    }

    const dadosEmprestimo = EmprestimoFactory.criarEmprestimo({
      livroId,
      usuario,
    });

    const emprestimoCriado = await this.emprestimoRepository.criar(dadosEmprestimo);

    await this.livroRepository.atualizar(livro.id, {
      quantidadeDisponivel: livro.quantidadeDisponivel - 1,
    });

    return emprestimoCriado;
  }

  async devolverEmprestimo(emprestimoId) {
    const emprestimo = await this.emprestimoRepository.buscarPorId(emprestimoId);
    if (!emprestimo) {
      const err = new Error('Empréstimo não encontrado.');
      err.statusCode = 404;
      throw err;
    }

    if (emprestimo.status === 'DEVOLVIDO') {
      const err = new Error('Este empréstimo já foi devolvido.');
      err.statusCode = 400;
      throw err;
    }

    const atualizado = await this.emprestimoRepository.atualizar(emprestimo.id, {
      status: 'DEVOLVIDO',
      dataDevolucaoReal: new Date(),
    });

    const livro = await this.livroRepository.buscarPorId(emprestimo.livroId);
    if (livro) {
      await this.livroRepository.atualizar(livro.id, {
        quantidadeDisponivel: livro.quantidadeDisponivel + 1,
      });
    }

    return atualizado;
  }

  async listar() {
    return this.emprestimoRepository.listarTodos();
  }
}

module.exports = EmprestimoUseCase;