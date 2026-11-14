const service = require('../services/tareas.services');
const { ESTADOS, validarTarea, validarId } = require('../validations/tareas.validation');

async function listar(req, res) {
  const { estado } = req.query;
  if (estado && !ESTADOS.includes(estado))
    return res.status(400).json({ error: `Invalid State. It should be: ${ESTADOS.join(', ')}` });
  const tareas = await service.listar(estado);
  res.json(tareas);
}

async function obtener(req, res) {
  if (!validarId(req.params.id)) return res.status(400).json({ error: 'Id must be a number' });
  const tarea = await service.buscarPorId(Number(req.params.id));
  if (!tarea) return res.status(404).json({ error: 'Task not found' });
  res.json(tarea);
}

async function crear(req, res) {
  const errores = validarTarea(req.body);
  if (errores.length) return res.status(400).json({ error: 'Failed Validation', detalles: errores });
  const tarea = await service.crear(req.body);
  res.status(201).json(tarea);
}

async function actualizar(req, res) {
  if (!validarId(req.params.id)) return res.status(400).json({ error: 'Id must be a number' });
  const errores = validarTarea(req.body);
  if (errores.length) return res.status(400).json({ error: 'Failed validation', detalles: errores });
  try {
    const tarea = await service.actualizar(Number(req.params.id), req.body);
    res.json(tarea);
  } catch (e) {
    if (e.code === 'P2025') return res.status(404).json({ error: 'Task not found' });
    throw e;
  }
}

async function cambiarEstado(req, res) {
  if (!validarId(req.params.id)) return res.status(400).json({ error: 'Id must be a number' });
  const { estado } = req.body;
  if (!ESTADOS.includes(estado))
    return res.status(400).json({ error: `state must be one on them: ${ESTADOS.join(', ')}` });
  try {
    const tarea = await service.cambiarEstado(Number(req.params.id), estado);
    res.json(tarea);
  } catch (e) {
    if (e.code === 'P2025') return res.status(404).json({ error: 'Task not found' });
    throw e;
  }
}

async function eliminar(req, res) {
  if (!validarId(req.params.id)) return res.status(400).json({ error: 'Id must be a number' });
  try {
    await service.eliminar(Number(req.params.id));
    res.status(204).send();
  } catch (e) {
    if (e.code === 'P2025') return res.status(404).json({ error: 'Task not found' });
    throw e;
  }
}

module.exports = { listar, obtener, crear, actualizar, cambiarEstado, eliminar };