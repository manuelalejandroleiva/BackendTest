const ESTADOS = ['pendiente', 'en curso', 'hecha'];

function validarTarea(body, parcial = false) {
  const errores = [];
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

function validarId(id) {
  return !isNaN(Number(id));
}

module.exports = { ESTADOS, validarTarea, validarId };