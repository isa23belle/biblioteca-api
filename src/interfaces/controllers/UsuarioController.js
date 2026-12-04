const { criarUsuarioSchema, atualizarUsuarioSchema } = require('../validators/usuarioValidator');

class UsuarioController {
  constructor(usuarioUseCase) {
    this.usuarioUseCase = usuarioUseCase;
  }

  criar = async (req, res, next) => {
    try {
      const dados = criarUsuarioSchema.parse(req.body);
      const usuario = await this.usuarioUseCase.criar(dados);
      return res.status(201).json(usuario);
    } catch (err) {
      next(err);
    }
  };

  listar = async (req, res, next) => {
    try {
      const usuarios = await this.usuarioUseCase.listar();
      return res.status(200).json(usuarios);
    } catch (err) {
      next(err);
    }
  };

  buscarPorId = async (req, res, next) => {
    try {
      const usuario = await this.usuarioUseCase.buscarPorId(req.params.id);
      return res.status(200).json(usuario);
    } catch (err) {
      next(err);
    }
  };

  atualizar = async (req, res, next) => {
    try {
      const dados = atualizarUsuarioSchema.parse(req.body);
      const usuario = await this.usuarioUseCase.atualizar(req.params.id, dados);
      return res.status(200).json(usuario);
    } catch (err) {
      next(err);
    }
  };

  remover = async (req, res, next) => {
    try {
      await this.usuarioUseCase.remover(req.params.id);
      return res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = UsuarioController;