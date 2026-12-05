const estados = ['pendiente', 'en_progreso', 'completada'];

// Validar que el estado esté permitido.
function validarEstado(estado) {
  if (!estados.includes(estado)) throw new Error('Estado inválido');
}

// RF-01: crear una tarea sin modificar el arreglo original.
export function agregarTarea(tareas, titulo) {
  if (typeof titulo !== 'string' || !titulo.trim()) {
    throw new Error('El título es obligatorio');
  }
  const id = Math.max(0, ...tareas.map(tarea => tarea.id)) + 1;
  return [...tareas, { id, titulo: titulo.trim(), estado: 'pendiente' }];
}

// RF-02: devolver una copia del listado.
export function listarTareas(tareas) {
  return [...tareas];
}

// RF-03: buscar una tarea por su identificador.
export function buscarTareaPorId(tareas, id) {
  return tareas.find(tarea => tarea.id === id) ?? null;
}

// RF-04: crear un objeto nuevo para la tarea modificada.
export function actualizarEstadoTarea(tareas, id, estado) {
  validarEstado(estado);
  if (!buscarTareaPorId(tareas, id)) throw new Error('Tarea inexistente');
  return tareas.map(tarea => tarea.id === id ? { ...tarea, estado } : tarea);
}

// RF-05: conservar las tareas cuyo ID sea diferente.
export function eliminarTarea(tareas, id) {
  return tareas.filter(tarea => tarea.id !== id);
}

// RF-06: seleccionar tareas por estado.
export function filtrarPorEstado(tareas, estado) {
  validarEstado(estado);
  return tareas.filter(tarea => tarea.estado === estado);
}

// RF-07: acumular la cantidad de tareas por estado.
export function obtenerResumen(tareas) {
  return tareas.reduce((resumen, tarea) => {
    resumen[tarea.estado]++;
    return resumen;
  }, { pendiente: 0, en_progreso: 0, completada: 0 });
}

// RF-08: verificar si existe alguna tarea pendiente.
export function hayTareasPendientes(tareas) {
  return tareas.some(tarea => tarea.estado === 'pendiente');
}

// RF-09: verificar todas las tareas, excluyendo el arreglo vacío.
export function estanTodasCompletadas(tareas) {
  return tareas.length > 0 && tareas.every(tarea => tarea.estado === 'completada');
}

// RF-10: ordenar una copia para no modificar el original.
export function ordenarTareasPorTitulo(tareas) {
  return [...tareas].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
}

// RF-11: extraer únicamente los títulos.
export function obtenerTitulos(tareas) {
  return tareas.map(tarea => tarea.titulo);
}
