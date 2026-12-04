const Usuario = require('../../domain/entities/Usuario');

class UsuarioUseCase {
  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository;
  }

  async criar(dados) {
    const usuarioEntidade = new Usuario(dados);
    const existente = await this.usuarioRepository.buscarPorMatriculaOuEmail(
      usuarioEntidade.matricula,
      usuarioEntidade.email
    );
    if (existente) {
      const err = new Error('Já existe um utilizador com esta matrícula ou e-mail.');
      err.statusCode = 400;
      throw err;
    }

    return this.usuarioRepository.criar({
      nome: usuarioEntidade.nome,
      matricula: usuarioEntidade.matricula,
      email: usuarioEntidade.email,
      tipo: usuarioEntidade.tipo,
    });
  }

  async listar() {
    return this.usuarioRepository.listarTodos();
  }

  async buscarPorId(id) {
    const usuario = await this.usuarioRepository.buscarPorId(id);
    if (!usuario) {
      const err = new Error('Utilizador não encontrado.');
      err.statusCode = 404;
      throw err;
    }
    return usuario;
  }

  async atualizar(id, dados) {
    await this.buscarPorId(id);
    return this.usuarioRepository.atualizar(id, dados);
  }

  async remover(id) {
    await this.buscarPorId(id);
    return this.usuarioRepository.deletar(id);
  }
}

module.exports = UsuarioUseCase;