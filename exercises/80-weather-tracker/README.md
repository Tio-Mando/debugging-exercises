# 80 - Weather Tracker

**Tipo:** Funciones | **Dificultad:** Intermedio

## Historia de Usuario

Como analista meteorológico, quiero un sistema de funciones para registrar y analizar datos climáticos por ciudad y fecha, para generar reportes de temperatura, humedad y tendencias climáticas.

## Criterios de Aceptación

- `createRecord` debe crear un objeto con city, date, temperature, humidity y rainy (false por defecto).
- `celsiusToFahrenheit` y `fahrenheitToCelsius` deben convertir correctamente entre escalas.
- `getAverage` debe calcular el promedio de temperatura; retorna 0 para lista vacía.
- `getMax` y `getMin` deben retornar el registro de mayor y menor temperatura respectivamente.
- `getRange` debe retornar la diferencia entre la temperatura máxima y mínima.
- `filterByCity` debe filtrar de forma insensible a mayúsculas.
- `filterByDateRange` debe incluir las fechas límite del rango.
- `getHumidityAverage` debe calcular el promedio de humedad.
- `getTemperatureTrend` debe retornar "rising", "falling" o "stable".
- `normalizeTemperatures` debe escalar temperaturas al rango 0–1.

## Problema Reportado

El sistema de análisis climático presenta múltiples errores: las conversiones de temperatura producen valores incorrectos, los rangos de fechas excluyen los límites, la búsqueda por ciudad distingue mayúsculas, el promedio de humedad se calcula mal, las tendencias están invertidas y la normalización usa el máximo en lugar del mínimo.

## Archivos

| Archivo | Descripción |
|---------|-------------|
| `buggy-code.js` | Código con errores que debes corregir |
| `solution.js` | Solución de referencia |
| `test.js` | Suite de pruebas Jest |

## Cómo Verificar

```bash
# Verificar que los tests fallan con el código buggy
npx jest exercises/80-weather-tracker

# Cambiar el import en test.js a './solution' y verificar que todos pasan
npx jest exercises/80-weather-tracker
```

## Nivel de Dificultad

**Intermedio** — Los errores están distribuidos en funciones independientes de conversión, filtrado, cálculo estadístico y normalización.
