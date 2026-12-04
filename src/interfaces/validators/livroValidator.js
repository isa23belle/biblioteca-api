const { z } = require('zod');

const criarLivroSchema = z.object({
  titulo: z.string().min(1, 'Título é obrigatório'),
  autor: z.string().min(1, 'Autor é obrigatório'),
  isbn: z.string().min(3, 'ISBN é obrigatório'),
  categoria: z.string().min(1, 'Categoria é obrigatória'),
  quantidadeDisponivel: z.number().int().min(0, 'Quantidade deve ser 0 ou maior'),
});

const atualizarLivroSchema = z.object({
  titulo: z.string().min(1).optional(),
  autor: z.string().min(1).optional(),
  categoria: z.string().min(1).optional(),
  quantidadeDisponivel: z.number().int().min(0).optional(),
});

module.exports = { criarLivroSchema, atualizarLivroSchema };