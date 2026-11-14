const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path'); // <-- IMPORTANTE: Importar path

const options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'API Tareas', version: '1.0.0', description: 'API REST con Prisma + SQLite' },
    servers: [{ url: 'http://172.19.15.148:3005' }], // <-- Usa tu IP y puerto real aquí
    components: {
      schemas: {
        Tarea: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            titulo: { type: 'string', example: 'Arreglar Squid' },
            estado: { type: 'string', enum: ['pendiente','en curso','hecha'] },
            responsable: { type: 'string', example: 'Juan' },
            creadoEn: { type: 'string' }
          }
        },
        TareaInput: {
          type: 'object',
          required: ['titulo','responsable'],
          properties: {
            titulo: { type: 'string', example: 'Arreglar Squid' },
            estado: { type: 'string', enum: ['pendiente','en curso','hecha'] },
            responsable: { type: 'string', example: 'Juan' }
          }
        },
        EstadoInput: {
          type: 'object',
          required: ['estado'],
          properties: {
            estado: { type: 'string', enum: ['pendiente','en curso','hecha'] }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string' },
            detalles: { type: 'array', items: { type: 'string' } }
          }
        }
      }
    }
  },
  // LA SOLUCIÓN ESTÁ AQUÍ: Usar path.join(__dirname, 'routes/*.js')
  apis: [path.join(__dirname, 'routes/*.js')], 
};

module.exports = swaggerJsdoc(options);