/**
 * Padrão de Projeto GoF: Strategy
 * Encapsula o cálculo de dias para devolução conforme o tipo de usuário,
 * permitindo adicionar novas regras sem alterar o código principal (Open/Closed Principle).
 */
class PrazoAlunoStrategy {
  calcularDias() {
    return 7;
  }
}

class PrazoProfessorStrategy {
  calcularDias() {
    return 15;
  }
}

class PrazoDevolucaoContext {
  constructor(tipoUsuario) {
    if (tipoUsuario === 'PROFESSOR') {
      this.strategy = new PrazoProfessorStrategy();
    } else {
      this.strategy = new PrazoAlunoStrategy();
    }
  }

  calcularDataDevolucao(dataBase = new Date()) {
    const dias = this.strategy.calcularDias();
    const dataDevolucao = new Date(dataBase);
    dataDevolucao.setDate(dataDevolucao.getDate() + dias);
    return dataDevolucao;
  }
}

module.exports = {
  PrazoAlunoStrategy,
  PrazoProfessorStrategy,
  PrazoDevolucaoContext,
};