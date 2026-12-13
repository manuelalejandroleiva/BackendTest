import { Router } from 'express';
import * as ctrl from '../controller/tareas.controller';
import { requiredPermitssion } from '../middleware/permission';
import { Resources } from '../constant/constant';

const router = Router();

/**
 * @swagger
 * /api/tareas:
 *   get:
 *     summary: Listar tareas, filtrar por estado
 *     tags: [Tareas]
 *     parameters:
 *       - in: query
 *         name: estado
 *         schema: { type: string, enum: [pendiente, en curso, hecha] }
 *     responses:
 *       200: { description: Lista }
 *       400: { description: Estado inválido }
 */
router.get('/', ctrl.listar);

/**
 * @swagger
 * /api/tareas/{id}:
 *   get:
 *     summary: Obtener tarea por id
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: OK }
 *       400: { description: ID inválido }
 *       404: { description: No encontrada }
 */
router.get('/:id', ctrl.obtener);

/**
 * @swagger
 * /api/tareas:
 *   post:
 *     summary: Crear tarea
 *     tags: [Tareas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/TareaInput' }
 *     responses:
 *       201: { description: Creada }
 *       400: { description: Datos inválidos }
 */
router.post('/',requiredPermitssion(Resources.TASK,'WRITE'), ctrl.crear);

/**
 * @swagger
 * /api/tareas/{id}:
 *   put:
 *     summary: Actualizar tarea completa
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/TareaInput' }
 *     responses:
 *       200: { description: Actualizada }
 *       400: { description: Datos inválidos }
 *       404: { description: No encontrada }
 */
router.put('/:id', ctrl.actualizar);

/**
 * @swagger
 * /api/tareas/{id}/estado:
 *   patch:
 *     summary: Cambiar solo el estado
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/EstadoInput' }
 *     responses:
 *       200: { description: Estado cambiado }
 *       400: { description: Estado inválido }
 *       404: { description: No encontrada }
 */
router.patch('/:id/estado', ctrl.cambiarEstado);

/**
 * @swagger
 * /api/tareas/{id}:
 *   delete:
 *     summary: Eliminar tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Eliminada }
 *       404: { description: No encontrada }
 */
router.delete('/:id', ctrl.eliminar);

export default router;