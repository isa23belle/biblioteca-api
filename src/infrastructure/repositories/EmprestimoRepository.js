/**
 * Padrão GRASP: Repository
 * Centraliza e abstrai as operações de persistência e consulta de Empréstimos.
 */
class EmprestimoRepository {
  constructor(prismaClient) {
    this.prisma = prismaClient;
  }

  async criar(dados) {
    return this.prisma.emprestimo.create({
      data: dados,
      include: { livro: true, usuario: true },
    });
  }

  async listarTodos() {
    return this.prisma.emprestimo.findMany({
      include: { livro: true, usuario: true },
    });
  }

  async buscarPorId(id) {
    return this.prisma.emprestimo.findUnique({
      where: { id: Number(id) },
      include: { livro: true, usuario: true },
    });
  }

  async contarEmprestimosAtivosPorUsuario(usuarioId) {
    return this.prisma.emprestimo.count({
      where: {
        usuarioId: Number(usuarioId),
        status: 'ATIVO',
      },
    });
  }

  async possuiEmprestimoAtrasado(usuarioId, dataReferencia = new Date()) {
    const atrasado = await this.prisma.emprestimo.findFirst({
      where: {
        usuarioId: Number(usuarioId),
        status: 'ATIVO',
        dataDevolucaoPrevista: {
          lt: dataReferencia,
        },
      },
    });
    return Boolean(atrasado);
  }

  async atualizar(id, dados) {
    return this.prisma.emprestimo.update({
      where: { id: Number(id) },
      data: dados,
      include: { livro: true, usuario: true },
    });
  }
}

module.exports = EmprestimoRepository;