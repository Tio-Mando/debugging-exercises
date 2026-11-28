# 81 - Flight Booking

**Tipo:** Clases | **Dificultad:** Intermedio

## Historia de Usuario

Como operador de una aerolínea, quiero un sistema de reservas que gestione vuelos, pasajeros y equipaje, para registrar reservas, calcular precios con descuentos y obtener estadísticas operativas.

## Criterios de Aceptación

- `Passenger.addLuggage` debe calcular el cargo extra multiplicando los kg excedentes por la tarifa.
- `getTotalLuggageWeight` debe sumar los pesos, no los cargos extra.
- `getDiscountRate` debe retornar 0.25 para pasajeros tipo "niño".
- `Flight.hasSeats` debe retornar false cuando `availableSeats` es exactamente 0.
- `removePassenger` debe incrementar `availableSeats`, no decrementarlo.
- `getOccupancyRate` debe dividir entre `totalSeats`, no entre `availableSeats`.
- `calculatePrice` debe aplicar el descuento como `basePrice * (1 - discount)`.
- `cancel` debe establecer el estado como `'cancelled'` (con doble 'l').
- `addPassenger` en `BookingSystem` no debe buscar duplicados en la lista de vuelos.
- `findFlightById` debe retornar `null` (no `undefined`) cuando no se encuentra.
- `bookFlight` debe buscar primero al pasajero y luego al vuelo, con mensajes de error coherentes.
- `bookFlight` debe verificar si el vuelo está cancelado usando el estado `'cancelled'`.
- `searchFlights` debe excluir vuelos cancelados.
- `getFlightsByDate` debe retornar vuelos cuya fecha **coincide** con la dada.
- `getTopPassengers` debe ordenar de mayor a menor número de reservas.
- `getSystemStats` debe calcular `totalSeats` con el total real de asientos por vuelo.
- `getRouteStats` debe sumar `flight.passengers.length` al acumulado de pasajeros por ruta.

## Problema Reportado

El sistema de reservas presenta múltiples fallos: los cargos de equipaje se calculan con suma en lugar de multiplicación, el peso total del equipaje usa el campo incorrecto, los descuentos se aplican directamente en lugar de restarse del precio base, los vuelos nunca se marcan como verdaderamente cancelados, las búsquedas de vuelos retornan resultados opuestos a lo esperado, y las estadísticas muestran totales incorrectos.

## Archivos

| Archivo | Descripción |
|---------|-------------|
| `buggy-code.js` | Código con errores que debes corregir |
| `solution.js` | Solución de referencia |
| `test.js` | Suite de pruebas Jest |

## Cómo Verificar

```bash
# Verificar que los tests fallan con el código buggy
npx jest exercises/81-flight-booking

# Cambiar el import en test.js a './solution' y verificar que todos pasan
npx jest exercises/81-flight-booking
```

## Nivel de Dificultad

**Intermedio** — Los errores se distribuyen en tres clases con interacciones entre sí; varios bugs producen efectos en cascada que dificultan el diagnóstico individual.
