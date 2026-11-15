import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('ERROR:', err);

  // Error de Prisma - dato duplicado, etc.
  if (err.code === 'P2002') {
    return res.status(409).json({ error: 'Ya existe una tarea con ese dato' });
  }

  // Error de validación de Prisma
  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }

  // Error que tú lanzas con status
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(status).json({ error: message });
};