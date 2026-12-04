const { criarEmprestimoSchema } = require('../validators/emprestimoValidator');

class EmprestimoController {
  constructor(emprestimoUseCase) {
    this.emprestimoUseCase = emprestimoUseCase;
  }

  realizar = async (req, res, next) => {
    try {
      const dados = criarEmprestimoSchema.parse(req.body);
      const emprestimo = await this.emprestimoUseCase.realizarEmprestimo(dados);
      return res.status(201).json(emprestimo);
    } catch (err) {
      next(err);
    }
  };

  devolver = async (req, res, next) => {
    try {
      const emprestimo = await this.emprestimoUseCase.devolverEmprestimo(req.params.id);
      return res.status(200).json(emprestimo);
    } catch (err) {
      next(err);
    }
  };

  listar = async (req, res, next) => {
    try {
      const emprestimos = await this.emprestimoUseCase.listar();
      return res.status(200).json(emprestimos);
    } catch (err) {
      next(err);
    }
  };
}

module.exports = EmprestimoController;