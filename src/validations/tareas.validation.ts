import { EstadoTarea } from '../types/tareas.types';

export const ESTADOS: EstadoTarea[] = ['pendiente', 'en curso', 'hecha'];

export function validarTarea(body: any, parcial = false): string[] {
  const errores: string[] = [];
  if (!parcial || body.titulo !== undefined) {
    if (!body.titulo || typeof body.titulo !== 'string' || !body.titulo.trim())
      errores.push('titulo es requerido y debe ser texto no vacío');
  }
  if (!parcial || body.responsable !== undefined) {
    if (!body.responsable || typeof body.responsable !== 'string' || !body.responsable.trim())
      errores.push('responsable es requerido y debe ser texto no vacío');
  }
  if (body.estado !== undefined && !ESTADOS.includes(body.estado))
    errores.push(`estado debe ser uno de: ${ESTADOS.join(', ')}`);
  return errores;
}

export function validarId(id: string): boolean {
  return !isNaN(Number(id));
}

export function esEstadoValido(estado: any): estado is EstadoTarea {
  return ESTADOS.includes(estado);
}