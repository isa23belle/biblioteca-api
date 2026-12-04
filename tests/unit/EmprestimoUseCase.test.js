const EmprestimoUseCase = require('../../src/application/useCases/EmprestimoUseCase');

describe('EmprestimoUseCase - Regras de Negócio', () => {
  let emprestimoRepo;
  let livroRepo;
  let usuarioRepo;
  let useCase;

  beforeEach(() => {
    emprestimoRepo = {
      criar: jest.fn(),
      buscarPorId: jest.fn(),
      contarEmprestimosAtivosPorUsuario: jest.fn(),
      possuiEmprestimoAtrasado: jest.fn(),
      atualizar: jest.fn(),
      listarTodos: jest.fn(),
    };
    livroRepo = {
      buscarPorId: jest.fn(),
      atualizar: jest.fn(),
    };
    usuarioRepo = {
      buscarPorId: jest.fn(),
    };
    useCase = new EmprestimoUseCase(emprestimoRepo, livroRepo, usuarioRepo);
  });

  test('Deve realizar empréstimo com sucesso e decrementar o estoque', async () => {
    usuarioRepo.buscarPorId.mockResolvedValue({ id: 1, nome: 'Isabelle', tipo: 'ALUNO' });
    livroRepo.buscarPorId.mockResolvedValue({ id: 10, titulo: 'Clean Code', quantidadeDisponivel: 2 });
    emprestimoRepo.possuiEmprestimoAtrasado.mockResolvedValue(false);
    emprestimoRepo.contarEmprestimosAtivosPorUsuario.mockResolvedValue(1);
    emprestimoRepo.criar.mockResolvedValue({ id: 100, livroId: 10, usuarioId: 1, status: 'ATIVO' });

    const resultado = await useCase.realizarEmprestimo({ livroId: 10, usuarioId: 1 });

    expect(resultado.id).toBe(100);
    expect(livroRepo.atualizar).toHaveBeenCalledWith(10, { quantidadeDisponivel: 1 });
  });

  test('Deve bloquear empréstimo quando o livro não tiver exemplares disponíveis', async () => {
    usuarioRepo.buscarPorId.mockResolvedValue({ id: 1, tipo: 'ALUNO' });
    livroRepo.buscarPorId.mockResolvedValue({ id: 10, quantidadeDisponivel: 0 });

    await expect(useCase.realizarEmprestimo({ livroId: 10, usuarioId: 1 }))
      .rejects.toThrow('Não há exemplares disponíveis deste livro.');
  });

  test('Deve bloquear empréstimo se o utilizador tiver empréstimo atrasado', async () => {
    usuarioRepo.buscarPorId.mockResolvedValue({ id: 1, tipo: 'ALUNO' });
    livroRepo.buscarPorId.mockResolvedValue({ id: 10, quantidadeDisponivel: 3 });
    emprestimoRepo.possuiEmprestimoAtrasado.mockResolvedValue(true);

    await expect(useCase.realizarEmprestimo({ livroId: 10, usuarioId: 1 }))
      .rejects.toThrow('Utilizador bloqueado: possui empréstimo atrasado.');
  });

  test('Deve bloquear empréstimo se o utilizador já tiver 3 empréstimos ativos', async () => {
    usuarioRepo.buscarPorId.mockResolvedValue({ id: 1, tipo: 'PROFESSOR' });
    livroRepo.buscarPorId.mockResolvedValue({ id: 10, quantidadeDisponivel: 3 });
    emprestimoRepo.possuiEmprestimoAtrasado.mockResolvedValue(false);
    emprestimoRepo.contarEmprestimosAtivosPorUsuario.mockResolvedValue(3);

    await expect(useCase.realizarEmprestimo({ livroId: 10, usuarioId: 1 }))
      .rejects.toThrow('Limite atingido: o utilizador já possui 3 livros emprestados.');
  });

  test('Deve devolver empréstimo e incrementar o estoque do livro', async () => {
    emprestimoRepo.buscarPorId.mockResolvedValue({ id: 100, livroId: 10, status: 'ATIVO' });
    emprestimoRepo.atualizar.mockResolvedValue({ id: 100, status: 'DEVOLVIDO' });
    livroRepo.buscarPorId.mockResolvedValue({ id: 10, quantidadeDisponivel: 1 });

    const resultado = await useCase.devolverEmprestimo(100);

    expect(resultado.status).toBe('DEVOLVIDO');
    expect(livroRepo.atualizar).toHaveBeenCalledWith(10, { quantidadeDisponivel: 2 });
  });
});