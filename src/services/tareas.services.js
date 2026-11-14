const prisma = require('../config/prisma');

async function listar(estado) {
  return prisma.tarea.findMany({
    where: estado ? { estado } : {},
    orderBy: { id: 'desc' },
  });
}

async function buscarPorId(id) {
  return prisma.tarea.findUnique({ where: { id } });
}

async function crear(data) {
  return prisma.tarea.create({
    data: {
      titulo: data.titulo.trim(),
      estado: data.estado || 'pendiente',
      responsable: data.responsable.trim(),
    },
  });
}

async function actualizar(id, data) {
  return prisma.tarea.update({
    where: { id },
    data: {
      titulo: data.titulo.trim(),
      estado: data.estado,
      responsable: data.responsable.trim(),
    },
  });
}

async function cambiarEstado(id, estado) {
  return prisma.tarea.update({ where: { id }, data: { estado } });
}

async function eliminar(id) {
  return prisma.tarea.delete({ where: { id } });
}

module.exports = { listar, buscarPorId, crear, actualizar, cambiarEstado, eliminar };