const { validarTarea, validarId } = require('../src/validations/tareas.validation');

describe('Pruebas Unitarias: Validaciones de Tareas', () => {
  
  test('Debería devolver un array vacío si la tarea es completamente válida', () => {
    const tareaValida = { 
      titulo: 'Configurar Swagger', 
      responsable: 'Soporte',
      estado: 'pendiente' 
    };
    
    const errores = validarTarea(tareaValida);
    expect(errores).toHaveLength(0); // Espera que no haya errores
  });

  test('Debería devolver errores si falta el título y el responsable', () => {
    const tareaInvalida = { estado: 'hecha' };
    
    const errores = validarTarea(tareaInvalida);
    
    expect(errores).toContain('titulo es requerido y debe ser texto no vacío');
    expect(errores).toContain('responsable es requerido y debe ser texto no vacío');
    expect(errores).toHaveLength(2);
  });

  test('Debería validar correctamente que un ID sea numérico', () => {
    expect(validarId('123')).toBe(true);
    expect(validarId('abc')).toBe(false);
  });
});