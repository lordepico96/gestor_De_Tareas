# Gestor de tareas en JavaScript

Mini-proyecto evaluable del Módulo II – SENA ADSO.

## Objetivo
Administrar tareas desde la consola usando funciones, arreglos, objetos y métodos de colecciones. Los datos se guardan en memoria y se pierden al cerrar el programa.

## Requisitos y ejecución
Node.js 20 o superior. No requiere dependencias externas.

```bash
npm start
npm test
```
También se puede ejecutar `node src/main.js` y `node --test`.

## Estructura
```text
gestor-tareas/
├── package.json
├── README.md
├── .gitignore
├── src/
│   ├── tareas.js
│   └── main.js
├── tests/
│   └── tareas.test.js
└── evidencias/
```

## Funciones
| Función | Responsabilidad |
|---|---|
| agregarTarea | Crear con spread e ID único entre las tareas existentes |
| listarTareas | Copiar el arreglo |
| buscarTareaPorId | Buscar con find |
| actualizarEstadoTarea | Actualizar con map |
| eliminarTarea | Eliminar con filter |
| filtrarPorEstado | Filtrar con filter |
| obtenerResumen | Contar con reduce |
| hayTareasPendientes | Verificar con some |
| estanTodasCompletadas | Verificar con every |
| ordenarTareasPorTitulo | Ordenar una copia con sort |
| obtenerTitulos | Extraer títulos con map |

## Decisiones de diseño
- Se usan módulos ES para separar la lógica, la demostración y las pruebas.
- Los estados válidos son `pendiente`, `en_progreso` y `completada`.
- Se usa trim para rechazar títulos vacíos o con solo espacios.
- El ID se calcula a partir del mayor ID existente; puede reutilizarse si se elimina el mayor.
- Las modificaciones devuelven arreglos nuevos; los objetos modificados también son nuevos. Las copias de listados son superficiales.
- Se comprueba la longitud antes de every, porque every devuelve true en un arreglo vacío.
- return permite entregar el resultado de una función al código que la invoca.

## Pruebas y evidencias
Se incluyen los 13 casos de la guía y 6 pruebas adicionales con node:test y assert. Los registros reales de ejecución están en evidencias/. Para la entrega, tomar también una captura de la consola ejecutando npm start, según la guía.

## Subir a GitHub
Crear un repositorio vacío y ejecutar desde esta carpeta:
```bash
git init
git add .
git commit -m "Gestor de tareas JavaScript"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```
