const { PrazoDevolucaoContext } = require('../../src/domain/strategies/PrazoDevolucaoStrategy');

describe('PrazoDevolucaoStrategy (Padrão Strategy)', () => {
  test('Deve calcular 7 dias de prazo para ALUNO', () => {
    const context = new PrazoDevolucaoContext('ALUNO');
    const dataBase = new Date('2026-12-01T10:00:00Z');
    const dataPrevista = context.calcularDataDevolucao(dataBase);

    expect(dataPrevista.toISOString().slice(0, 10)).toBe('2026-12-08');
  });

  test('Deve calcular 15 dias de prazo para PROFESSOR', () => {
    const context = new PrazoDevolucaoContext('PROFESSOR');
    const dataBase = new Date('2026-12-01T10:00:00Z');
    const dataPrevista = context.calcularDataDevolucao(dataBase);

    expect(dataPrevista.toISOString().slice(0, 10)).toBe('2026-12-16');
  });
});