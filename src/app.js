const express = require('express');
const swaggerUi = require('swagger-ui-express');
const routes = require('./interfaces/routes/routes');
const errorHandler = require('./interfaces/middlewares/errorHandler');

const app = express();
app.use(express.json());

// Tenta carregar swagger.json se já tiver sido gerado
try {
  const swaggerDocument = require('../swagger.json');
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (e) {
  // Swagger ainda não gerado
}

app.use('/api', routes);

app.use(errorHandler);

module.exports = app;