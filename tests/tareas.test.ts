import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app';
import prisma from '../src/config/prisma';

describe('POST /api/tareas - Crear tarea', () => {
  beforeEach(async () => {
    await prisma.tarea.deleteMany();
  });

  afterAll(async () => {
    await prisma.tarea.deleteMany();
    await prisma.$disconnect();
  });

  it('debería crear una tarea con 201', async () => {
    const res = await request(app)
      .post('/api/tareas')
      .send({ titulo: 'Arreglar Squid', responsable: 'Juan' });

    expect(res.status).toBe(201);
    expect(res.body.titulo).toBe('Arreglar Squid');
    expect(res.body.estado).toBe('pendiente');
    expect(res.body.responsable).toBe('Juan');
  });
});