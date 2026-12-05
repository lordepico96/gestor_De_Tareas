import * as gestor from './tareas.js';

let tareas = [];
// Registrar tres tareas y asignar los tres estados.
tareas = gestor.agregarTarea(tareas, 'Estudiar JavaScript');
tareas = gestor.agregarTarea(tareas, 'Crear proyecto');
tareas = gestor.agregarTarea(tareas, 'Aprender Git');
tareas = gestor.actualizarEstadoTarea(tareas, 2, 'en_progreso');
tareas = gestor.actualizarEstadoTarea(tareas, 3, 'completada');
console.log('Listado inicial:');
console.table(gestor.listarTareas(tareas));
console.log('Buscar ID 2:', gestor.buscarTareaPorId(tareas, 2));
console.log('Pendientes:');
console.table(gestor.filtrarPorEstado(tareas, 'pendiente'));
console.log('Resumen:', gestor.obtenerResumen(tareas));
console.log('¿Hay pendientes?', gestor.hayTareasPendientes(tareas));
console.log('¿Todas completadas?', gestor.estanTodasCompletadas(tareas));
console.log('Orden alfabético:');
console.table(gestor.ordenarTareasPorTitulo(tareas));
console.log('Títulos:', gestor.obtenerTitulos(tareas));
tareas = gestor.eliminarTarea(tareas, 2);
console.log('Después de eliminar ID 2:');
console.table(tareas);
