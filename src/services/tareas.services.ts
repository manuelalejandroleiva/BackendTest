import prisma from '../config/prisma';
import { Tarea } from '@prisma/client';
import { CrearTareaDTO, ActualizarTareaDTO, EstadoTarea } from '../types/tareas.types';

export async function listar(estado?: string): Promise<Tarea[]> {
  return prisma.tarea.findMany({
    where: estado ? { estado } : {},
    orderBy: { id: 'desc' },
  });
}

export async function buscarPorId(id: number): Promise<Tarea | null> {
  return prisma.tarea.findUnique({ where: { id } });
}

export async function crear(data: CrearTareaDTO): Promise<Tarea> {
  return prisma.tarea.create({
    data: {
      titulo: data.titulo.trim(),
      estado: data.estado || 'pendiente',
      responsable: data.responsable.trim(),
    },
  });
}

export async function actualizar(id: number, data: ActualizarTareaDTO): Promise<Tarea> {
  return prisma.tarea.update({
    where: { id },
    data: {
      titulo: data.titulo.trim(),
      estado: data.estado,
      responsable: data.responsable.trim(),
    },
  });
}

export async function cambiarEstado(id: number, estado: EstadoTarea): Promise<Tarea> {
  return prisma.tarea.update({ where: { id }, data: { estado } });
}

export async function eliminar(id: number): Promise<Tarea> {
  return prisma.tarea.delete({ where: { id } });
}