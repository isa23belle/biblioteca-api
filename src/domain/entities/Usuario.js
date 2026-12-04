const TIPOS_VALIDOS = ['ALUNO', 'PROFESSOR'];

class Usuario {
  constructor({ id = null, nome, matricula, email, tipo }) {
    const tipoNormalizado = tipo ? tipo.toUpperCase().trim() : '';

    if (!nome || !matricula || !email) {
      throw new Error('Nome, matrícula e e-mail são obrigatórios.');
    }
    if (!TIPOS_VALIDOS.includes(tipoNormalizado)) {
      throw new Error('Tipo de usuário inválido. Use ALUNO ou PROFESSOR.');
    }

    this.id = id;
    this.nome = nome.trim();
    this.matricula = matricula.trim();
    this.email = email.trim().toLowerCase();
    this.tipo = tipoNormalizado;
  }

  ehProfessor() {
    return this.tipo === 'PROFESSOR';
  }
}

module.exports = Usuario;