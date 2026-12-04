const { PrismaClient } = require('@prisma/client');

/**
 * Padrão de Projeto GoF: Singleton
 * Garante que exista apenas uma instância de PrismaClient durante todo o ciclo
 * de vida da aplicação, evitando múltiplas conexões abertas com o banco.
 */
class PrismaDatabase {
  constructor() {
    if (!PrismaDatabase.instance) {
      this.client = new PrismaClient();
      PrismaDatabase.instance = this;
    }
    return PrismaDatabase.instance;
  }

  getClient() {
    return this.client;
  }
}

const prismaInstance = new PrismaDatabase().getClient();

module.exports = prismaInstance;