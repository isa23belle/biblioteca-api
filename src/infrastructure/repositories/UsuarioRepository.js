/**
 * Padrão GRASP: Repository
 * Centraliza e abstrai as operações de persistência e consulta de Usuários.
 */
class UsuarioRepository {
  constructor(prismaClient) {
    this.prisma = prismaClient;
  }

  async criar(dados) {
    return this.prisma.usuario.create({ data: dados });
  }

  async listarTodos() {
    return this.prisma.usuario.findMany();
  }

  async buscarPorId(id) {
    return this.prisma.usuario.findUnique({ where: { id: Number(id) } });
  }

  async buscarPorMatriculaOuEmail(matricula, email) {
    return this.prisma.usuario.findFirst({
      where: {
        OR: [{ matricula }, { email }],
      },
    });
  }

  async atualizar(id, dados) {
    return this.prisma.usuario.update({
      where: { id: Number(id) },
      data: dados,
    });
  }

  async deletar(id) {
    return this.prisma.usuario.delete({ where: { id: Number(id) } });
  }
}

module.exports = UsuarioRepository;