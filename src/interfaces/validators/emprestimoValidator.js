const { z } = require('zod');

const criarEmprestimoSchema = z.object({
  livroId: z.number().int().positive('livroId deve ser um número positivo'),
  usuarioId: z.number().int().positive('usuarioId deve ser um número positivo'),
});

module.exports = { criarEmprestimoSchema };