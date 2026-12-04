class Livro {
  constructor({ id = null, titulo, autor, isbn, categoria, quantidadeDisponivel }) {
    if (!titulo || !autor || !isbn || !categoria) {
      throw new Error('Título, autor, ISBN e categoria são obrigatórios.');
    }
    if (typeof quantidadeDisponivel !== 'number' || quantidadeDisponivel < 0) {
      throw new Error('Quantidade disponível deve ser um número maior ou igual a zero.');
    }

    this.id = id;
    this.titulo = titulo.trim();
    this.autor = autor.trim();
    this.isbn = isbn.trim();
    this.categoria = categoria.trim();
    this.quantidadeDisponivel = quantidadeDisponivel;
  }

  temExemplarDisponivel() {
    return this.quantidadeDisponivel > 0;
  }
}

module.exports = Livro;