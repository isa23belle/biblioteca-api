const { z } = require('zod');

const criarUsuarioSchema = z.object({
  nome: z.string().min(1, 'Nome é obrigatório'),
  matricula: z.string().min(1, 'Matrícula é obrigatória'),
  email: z.string().email('E-mail inválido'),
  tipo: z.enum(['ALUNO', 'PROFESSOR'], {
    errorMap: () => ({ message: 'Tipo deve ser ALUNO ou PROFESSOR' }),
  }),
});

const atualizarUsuarioSchema = z.object({
  nome: z.string().min(1).optional(),
  email: z.string().email().optional(),
  tipo: z.enum(['ALUNO', 'PROFESSOR']).optional(),
});

module.exports = { criarUsuarioSchema, atualizarUsuarioSchema };