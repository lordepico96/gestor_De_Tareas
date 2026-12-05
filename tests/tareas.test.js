import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../src/tareas.js';

// Datos nuevos para cada prueba.
const datos = () => [
  {id: 1, titulo: 'Zeta', estado: 'pendiente'},
  {id: 2, titulo: 'Alfa', estado: 'en_progreso'},
  {id: 3, titulo: 'Beta', estado: 'completada'}
];
test('CP-01 Crear tarea', () => { const t = datos(); const r = g.agregarTarea(t, 'Nueva'); assert.deepEqual(r[3], {id:4,titulo:'Nueva',estado:'pendiente'}); assert.deepEqual(t, datos()); });
test('CP-02 Título vacío', () => assert.throws(() => g.agregarTarea([], '   ')));
test('CP-03 Listado vacío', () => assert.deepEqual(g.listarTareas([]), []));
test('CP-04 ID inexistente', () => assert.equal(g.buscarTareaPorId(datos(), 999), null));
test('CP-05 Actualizar sin mutar', () => { const t = datos(); const r = g.actualizarEstadoTarea(t,1,'completada'); assert.equal(r[0].estado,'completada'); assert.deepEqual(r.slice(1),t.slice(1)); assert.deepEqual(t,datos()); assert.notEqual(r,t); });
test('CP-06 Estado inválido', () => assert.throws(() => g.actualizarEstadoTarea(datos(),1,'cancelada')));
test('CP-07 Eliminar', () => { const t = datos(); assert.deepEqual(g.eliminarTarea(t,2),[t[0],t[2]]); assert.deepEqual(t,datos()); });
test('CP-08 Filtrar', () => assert.deepEqual(g.filtrarPorEstado(datos(),'pendiente'),[datos()[0]]));
test('CP-09 Resumen', () => assert.deepEqual(g.obtenerResumen(datos()),{pendiente:1,en_progreso:1,completada:1}));
test('CP-10 Hay pendientes', () => assert.equal(g.hayTareasPendientes(datos()),true));
test('CP-11 Todas completadas vacío', () => assert.equal(g.estanTodasCompletadas([]),false));
test('CP-12 Orden sin mutar', () => { const t = datos(); assert.deepEqual(g.ordenarTareasPorTitulo(t).map(x=>x.id),[2,3,1]); assert.deepEqual(t,datos()); });
test('CP-13 Títulos', () => assert.deepEqual(g.obtenerTitulos(datos()),['Zeta','Alfa','Beta']));
test('Actualizar ID inexistente', () => assert.throws(() => g.actualizarEstadoTarea(datos(),99,'pendiente')));
test('Filtro inválido', () => assert.throws(() => g.filtrarPorEstado(datos(),'cancelada')));
test('Eliminar ID inexistente devuelve copia', () => { const t=datos(); const r=g.eliminarTarea(t,99); assert.deepEqual(r,t); assert.notEqual(r,t); });
test('Resumen vacío', () => assert.deepEqual(g.obtenerResumen([]),{pendiente:0,en_progreso:0,completada:0}));
test('Todas completadas', () => assert.equal(g.estanTodasCompletadas([datos()[2]]),true));
test('Sin pendientes', () => assert.equal(g.hayTareasPendientes([]),false));
