/**
 * Padrão GRASP: Repository
 * Centraliza e abstrai as operações de persistência e consulta de Livros.
 */
class LivroRepository {
  constructor(prismaClient) {
    this.prisma = prismaClient;
  }

  async criar(dados) {
    return this.prisma.livro.create({ data: dados });
  }

  async listarTodos() {
    return this.prisma.livro.findMany();
  }

  async buscarPorId(id) {
    return this.prisma.livro.findUnique({ where: { id: Number(id) } });
  }

  async buscarPorIsbn(isbn) {
    return this.prisma.livro.findUnique({ where: { isbn } });
  }

  async atualizar(id, dados) {
    return this.prisma.livro.update({
      where: { id: Number(id) },
      data: dados,
    });
  }

  async deletar(id) {
    return this.prisma.livro.delete({ where: { id: Number(id) } });
  }
}

module.exports = LivroRepository;