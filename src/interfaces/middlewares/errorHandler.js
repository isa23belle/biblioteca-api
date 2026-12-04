const { ZodError } = require('zod');

function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      erro: 'Dados de entrada inválidos',
      detalhes: err.errors.map((e) => ({
        campo: e.path.join('.'),
        mensagem: e.message,
      })),
    });
  }

  const statusCode = err.statusCode || 400;
  return res.status(statusCode).json({
    erro: err.message || 'Erro interno do servidor',
  });
}

module.exports = errorHandler;