const { PrazoDevolucaoContext } = require('../../domain/strategies/PrazoDevolucaoStrategy');

/**
 * Padrão de Projeto GoF: Factory Method
 * Centraliza a criação de objetos de empréstimo, calculando a data prevista de devolução
 * de acordo com o perfil do utilizador (ALUNO vs. PROFESSOR).
 */
class EmprestimoFactory {
  static criarEmprestimo({ livroId, usuario, dataEmprestimo = new Date() }) {
    const prazoContext = new PrazoDevolucaoContext(usuario.tipo);
    const dataDevolucaoPrevista = prazoContext.calcularDataDevolucao(dataEmprestimo);

    return {
      livroId: Number(livroId),
      usuarioId: Number(usuario.id),
      dataEmprestimo,
      dataDevolucaoPrevista,
      status: 'ATIVO',
    };
  }
}

module.exports = EmprestimoFactory;