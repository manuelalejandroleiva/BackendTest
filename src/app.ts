import express, { Request, Response, NextFunction } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger';
import tareasRoutes from './routes/tareas.routes';
import { logger } from '../src/middleware/logger';
import { notFound } from '../src/middleware/notFound';
import { errorHandler } from '../src/middleware/errorHandler';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger); 

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/tareas', tareasRoutes);

app.use('/api', (req: Request, res: Response) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use(notFound); 
app.use(errorHandler); 
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

export default app;