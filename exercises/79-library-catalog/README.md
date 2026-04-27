# 79 - Library Catalog

**Tipo:** Clases | **Dificultad:** Intermedio

## Historia de Usuario

Como bibliotecario de una biblioteca pública, quiero un sistema de gestión de catálogo que me permita registrar libros, administrar miembros y controlar los préstamos y devoluciones, para llevar un control preciso del inventario y los usuarios.

## Criterios de Aceptación

- Un `Book` debe inicializarse con sus propiedades correctas, incluyendo copias disponibles.
- `isAvailable()` debe indicar si hay copias disponibles del libro.
- `checkout()` y `returnBook()` deben actualizar el contador de copias respetando los límites.
- Un `Member` debe poder gestionar sus préstamos activos e historial.
- `canBorrow()` debe respetar el límite máximo de préstamos del miembro.
- `addLoan()` debe registrar correctamente el `bookId` y la `dueDate` del préstamo.
- `removeLoan()` debe mover el préstamo al historial con la fecha de devolución.
- `hasOverdueLoans()` debe detectar si algún préstamo está vencido.
- `getTotalBorrowed()` debe contar préstamos activos más historial.
- `LibraryCatalog` debe gestionar libros y miembros sin duplicados.
- `findBookById()` y `findMemberById()` deben retornar `null` si no se encuentra.
- `searchByTitle()` debe ser insensible a mayúsculas.
- `borrowBook()` debe validar miembro, libro, disponibilidad y límite de préstamos con mensajes correctos.
- `getMostBorrowedBooks()` debe ordenar de mayor a menor popularidad.
- `getStatistics()` debe calcular `totalCopies` usando el total real de cada libro.

## Problema Reportado

El sistema de biblioteca presenta múltiples fallos: los libros nuevos muestran cero copias disponibles, las búsquedas por título no funcionan con minúsculas, los préstamos no se registran correctamente, las devoluciones no restauran el inventario, y las estadísticas muestran datos incorrectos.

## Archivos

| Archivo | Descripción |
|---------|-------------|
| `buggy-code.js` | Código con errores que debes corregir |
| `solution.js` | Solución de referencia |
| `test.js` | Suite de pruebas Jest |

## Cómo Verificar

```bash
# Verificar que los tests fallan con el código buggy
npx jest exercises/79-library-catalog

# Cambiar el import en test.js a './solution' y verificar que todos pasan
npx jest exercises/79-library-catalog
```

## Nivel de Dificultad

**Intermedio** — El ejercicio requiere rastrear errores distribuidos en múltiples clases y métodos que interactúan entre sí.
