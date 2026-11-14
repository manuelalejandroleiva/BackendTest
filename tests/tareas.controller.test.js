const controller = require('../src/controller/tareas.controller');
const service = require('../src/services/tareas.services'); // Asegúrate de que sea .service o .services

// Simulamos el servicio para no tocar la base de datos
jest.mock('../src/services/tareas.services');

describe('Pruebas Unitarias: Controlador de Tareas', () => {
  
  let req, res;

  beforeEach(() => {
    // Reiniciamos los mocks y los objetos antes de cada prueba
    jest.clearAllMocks();
    
    req = { body: {}, params: {} };
    
    // El mock de res es crucial: status debe devolver 'this' para poder encadenar .json()
    res = {
      status: jest.fn().mockReturnThis(), 
      json: jest.fn(),
      send: jest.fn()
    };
  });

  test('Debería retornar 201 y la tarea creada si los datos son válidos', async () => {
    // 1. Datos de entrada válidos (según tu validarTarea)
    req.body = { 
      titulo: 'Configurar pruebas', 
      responsable: 'Soporte',
      estado: 'pendiente' // Lo agrego por si tu validación lo pide
    };
    
    // 2. Simulamos la respuesta de Prisma/Servicio
    const tareaCreadaMock = { id: 1, ...req.body };
    service.crear.mockResolvedValue(tareaCreadaMock);

    // 3. Ejecutamos el controlador
    await controller.crear(req, res);

    // 4. Verificamos
    // Verifica que el servicio se llamó con los datos correctos
    expect(service.crear).toHaveBeenCalledWith(req.body); 
    
    // Verifica que se devolvió el estado 201 y los datos
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(tareaCreadaMock);
  });

  test('Debería retornar 400 si la validación falla (datos vacíos)', async () => {
    // Enviamos un body vacío para forzar los errores de validación
    req.body = {}; 

    await controller.crear(req, res);

    // Verifica que NUNCA se llamó a la base de datos
    expect(service.crear).not.toHaveBeenCalled(); 
    
    // Verifica el error 400
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      error: 'Failed Validation'
    }));
  });
});