const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'API de Gerenciamento de Biblioteca',
    description:
      'API RESTful desenvolvida com Node.js, Express e Prisma seguindo Clean Architecture, SOLID e padrões de projeto (Singleton, Factory Method, Strategy e Repository).',
    version: '1.0.0',
  },
  host: 'localhost:3000',
  basePath: '/api',
  schemes: ['http'],
  tags: [
    { name: 'Livros', description: 'Gestão do acervo de livros' },
    { name: 'Usuários', description: 'Gestão de alunos e professores' },
    { name: 'Empréstimos', description: 'Fluxo de empréstimo e devolução com regras de negócio' },
  ],
};

const outputFile = '../../swagger.json';
const endpointsFiles = ['../interfaces/routes/routes.js'];

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log('Documentação swagger.json gerada com sucesso!');
});