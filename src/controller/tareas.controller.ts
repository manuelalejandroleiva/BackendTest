import { Request, Response } from 'express';
import * as service from '../services/tareas.services';
import { ESTADOS, validarTarea, validarId, esEstadoValido } from '../validations/tareas.validation';

export async function listar(req: Request, res: Response) {
  const { estado } = req.query;
  if (estado && typeof estado === 'string' && !ESTADOS.includes(estado as any))
    return res.status(400).json({ error: `estado inválido. Debe ser: ${ESTADOS.join(', ')}` });
  const tareas = await service.listar(estado as string | undefined);
  res.json(tareas);
}

export async function obtener(req: Request, res: Response) {
  if (!validarId(req.params.id as string)) return res.status(400).json({ error: 'id debe ser número' });
  const tarea = await service.buscarPorId(Number(req.params.id));
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tarea);
}

export async function crear(req: Request, res: Response) {
  const errores = validarTarea(req.body);
  if (errores.length) return res.status(400).json({ error: 'Validación fallida', detalles: errores });
  const tarea = await service.crear(req.body);
  res.status(201).json(tarea);
}

export async function actualizar(req: Request, res: Response) {
  if (!validarId(req.params.id as string)) return res.status(400).json({ error: 'id debe ser número' });
  const errores = validarTarea(req.body);
  if (errores.length) return res.status(400).json({ error: 'Validación fallida', detalles: errores });
  try {
    const tarea = await service.actualizar(Number(req.params.id), req.body);
    res.json(tarea);
  } catch (e: any) {
    if (e.code === 'P2025') return res.status(404).json({ error: 'Tarea no encontrada' });
    throw e;
  }
}

export async function cambiarEstado(req: Request, res: Response) {
  if (!validarId(req.params.id as string)) return res.status(400).json({ error: 'id debe ser número' });
  const { estado } = req.body;
  if (!esEstadoValido(estado))
    return res.status(400).json({ error: `estado debe ser uno de: ${ESTADOS.join(', ')}` });
  try {
    const tarea = await service.cambiarEstado(Number(req.params.id), estado);
    res.json(tarea);
  } catch (e: any) {
    if (e.code === 'P2025') return res.status(404).json({ error: 'Tarea no encontrada' });
    throw e;
  }
}

export async function eliminar(req: Request, res: Response) {
  if (!validarId(req.params.id as string)) return res.status(400).json({ error: 'id debe ser número' });
  try {
    await service.eliminar(Number(req.params.id));
    res.status(204).send();
  } catch (e: any) {
    if (e.code === 'P2025') return res.status(404).json({ error: 'Tarea no encontrada' });
    throw e;
  }
}