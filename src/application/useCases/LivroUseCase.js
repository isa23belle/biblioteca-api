const Livro = require('../../domain/entities/Livro');

class LivroUseCase {
  constructor(livroRepository) {
    this.livroRepository = livroRepository;
  }

  async criar(dados) {
    const livroEntidade = new Livro(dados);
    const existente = await this.livroRepository.buscarPorIsbn(livroEntidade.isbn);
    if (existente) {
      const err = new Error('Já existe um livro cadastrado com este ISBN.');
      err.statusCode = 400;
      throw err;
    }

    return this.livroRepository.criar({
      titulo: livroEntidade.titulo,
      autor: livroEntidade.autor,
      isbn: livroEntidade.isbn,
      categoria: livroEntidade.categoria,
      quantidadeDisponivel: livroEntidade.quantidadeDisponivel,
    });
  }

  async listar() {
    return this.livroRepository.listarTodos();
  }

  async buscarPorId(id) {
    const livro = await this.livroRepository.buscarPorId(id);
    if (!livro) {
      const err = new Error('Livro não encontrado.');
      err.statusCode = 404;
      throw err;
    }
    return livro;
  }

  async atualizar(id, dados) {
    await this.buscarPorId(id);
    return this.livroRepository.atualizar(id, dados);
  }

  async remover(id) {
    await this.buscarPorId(id);
    return this.livroRepository.deletar(id);
  }
}

module.exports = LivroUseCase;