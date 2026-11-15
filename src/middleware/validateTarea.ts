import { Request, Response, NextFunction } from 'express';

export const validateTarea = (req: Request, res: Response, next: NextFunction) => {
  const { titulo } = req.body;

  if (!titulo || titulo.trim() === '') {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  if (titulo.length < 3) {
    return res.status(400).json({ error: 'El título debe tener mínimo 3 caracteres' });
  }

  next();
};