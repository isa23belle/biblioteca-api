const express = require('express');
const prisma = require('../../infrastructure/database/prismaClient');

const LivroRepository = require('../../infrastructure/repositories/LivroRepository');
const UsuarioRepository = require('../../infrastructure/repositories/UsuarioRepository');
const EmprestimoRepository = require('../../infrastructure/repositories/EmprestimoRepository');

const LivroUseCase = require('../../application/useCases/LivroUseCase');
const UsuarioUseCase = require('../../application/useCases/UsuarioUseCase');
const EmprestimoUseCase = require('../../application/useCases/EmprestimoUseCase');

const LivroController = require('../controllers/LivroController');
const UsuarioController = require('../controllers/UsuarioController');
const EmprestimoController = require('../controllers/EmprestimoController');

const router = express.Router();

const livroRepo = new LivroRepository(prisma);
const usuarioRepo = new UsuarioRepository(prisma);
const emprestimoRepo = new EmprestimoRepository(prisma);

const livroUseCase = new LivroUseCase(livroRepo);
const usuarioUseCase = new UsuarioUseCase(usuarioRepo);
const emprestimoUseCase = new EmprestimoUseCase(emprestimoRepo, livroRepo, usuarioRepo);

const livroController = new LivroController(livroUseCase);
const usuarioController = new UsuarioController(usuarioUseCase);
const emprestimoController = new EmprestimoController(emprestimoUseCase);

// Rotas de Livros
router.post('/livros', livroController.criar);
router.get('/livros', livroController.listar);
router.get('/livros/:id', livroController.buscarPorId);
router.put('/livros/:id', livroController.atualizar);
router.delete('/livros/:id', livroController.remover);

// Rotas de Usuários
router.post('/usuarios', usuarioController.criar);
router.get('/usuarios', usuarioController.listar);
router.get('/usuarios/:id', usuarioController.buscarPorId);
router.put('/usuarios/:id', usuarioController.atualizar);
router.delete('/usuarios/:id', usuarioController.remover);

// Rotas de Empréstimos
router.post('/emprestimos', emprestimoController.realizar);
router.get('/emprestimos', emprestimoController.listar);
router.patch('/emprestimos/:id/devolver', emprestimoController.devolver);

module.exports = router;