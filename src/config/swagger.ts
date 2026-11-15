import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'API Tareas', version: '1.0.0', description: 'API REST con TypeScript + Prisma + SQLite' },
    servers: [{ url: 'http://localhost:3000' }],
    components: {
      schemas: {
        Tarea: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            titulo: { type: 'string', example: 'Arreglar Squid' },
            estado: { type: 'string', enum: ['pendiente', 'en curso', 'hecha'] },
            responsable: { type: 'string', example: 'Juan' },
            creadoEn: { type: 'string' }
          }
        },
        TareaInput: {
          type: 'object',
          required: ['titulo', 'responsable'],
          properties: {
            titulo: { type: 'string', example: 'Arreglar Squid' },
            estado: { type: 'string', enum: ['pendiente', 'en curso', 'hecha'] },
            responsable: { type: 'string', example: 'Juan' }
          }
        },
        EstadoInput: {
          type: 'object',
          required: ['estado'],
          properties: {
            estado: { type: 'string', enum: ['pendiente', 'en curso', 'hecha'] }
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
  apis: ['./src/routes/*.ts'],
};

export default swaggerJsdoc(options);