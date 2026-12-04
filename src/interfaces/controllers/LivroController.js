const { criarLivroSchema, atualizarLivroSchema } = require('../validators/livroValidator');

class LivroController {
  constructor(livroUseCase) {
    this.livroUseCase = livroUseCase;
  }

  criar = async (req, res, next) => {
    try {
      const dados = criarLivroSchema.parse(req.body);
      const livro = await this.livroUseCase.criar(dados);
      return res.status(201).json(livro);
    } catch (err) {
      next(err);
    }
  };

  listar = async (req, res, next) => {
    try {
      const livros = await this.livroUseCase.listar();
      return res.status(200).json(livros);
    } catch (err) {
      next(err);
    }
  };

  buscarPorId = async (req, res, next) => {
    try {
      const livro = await this.livroUseCase.buscarPorId(req.params.id);
      return res.status(200).json(livro);
    } catch (err) {
      next(err);
    }
  };

  atualizar = async (req, res, next) => {
    try {
      const dados = atualizarLivroSchema.parse(req.body);
      const livro = await this.livroUseCase.atualizar(req.params.id, dados);
      return res.status(200).json(livro);
    } catch (err) {
      next(err);
    }
  };

  remover = async (req, res, next) => {
    try {
      await this.livroUseCase.remover(req.params.id);
      return res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = LivroController;