import { describe, it, expect, beforeEach, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app';
import prisma from '../src/config/prisma';

describe('GET /api/tareas?estado= - Filtrar por estado', () => {
  beforeEach(async () => {
    await prisma.tarea.deleteMany();
  });

  afterAll(async () => {
    await prisma.tarea.deleteMany();
    await prisma.$disconnect();
  });

  it('debería filtrar tareas por estado pendiente', async () => {
    await prisma.tarea.createMany({
      data: [
        { titulo: 'T1', estado: 'pendiente', responsable: 'Juan' },
        { titulo: 'T2', estado: 'hecha', responsable: 'Ana' },
      ],
    });

    const res = await request(app).get('/api/tareas?estado=pendiente');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].estado).toBe('pendiente');
    expect(res.body[0].titulo).toBe('T1');
  });
});