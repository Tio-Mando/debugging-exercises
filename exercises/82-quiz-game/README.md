# 82 - Quiz Game

**Tipo:** Clases | **Dificultad:** Intermedio

## Historia de Usuario

Como organizador de un concurso de preguntas y respuestas, quiero un sistema que gestione preguntas con categorías, jugadores con rachas de aciertos y una sala de juego completa, para registrar respuestas, aplicar bonificaciones y producir un ranking final.

## Criterios de Aceptación

- `Question.isCorrect` debe retornar true cuando el índice coincide con `correctIndex`.
- `getPoints` debe aplicar un multiplicador de **1.5x** cuando hay racha activa.
- `recordAttempt` debe incrementar `timesCorrect` solo si la respuesta fue correcta.
- `getSuccessRate` debe calcular `(timesCorrect / timesAnswered) * 100`.
- `getFiftyFiftyOptions` debe retornar exactamente 2 opciones incluyendo la correcta.
- `Player.addScore` debe acumular puntos sumándolos al total existente.
- `recordAnswer` incorrecto debe resetear la racha a **0**, no a 1.
- `hasStreak` debe retornar true con racha **>= 3**, no > 3.
- `getAccuracy` debe dividir aciertos entre total de respuestas.
- `getAnswersByCategory` debe agrupar por el campo `category`, no por `questionId`.
- `getBonusPoints` debe filtrar respuestas con `pointsEarned > basePoints`.
- `submitAnswer` debe añadir puntos solo cuando la respuesta es correcta.
- `getLeaderboard` debe ordenar de mayor a menor puntaje.
- `getStats.highestScore` debe usar `Math.max`, no `Math.min`.
- `getAverageAccuracy` debe dividir entre `players.length`.
- `getHardestQuestion` debe retornar la pregunta con **menor** tasa de aciertos.
- `getPlayerRank` debe retornar la **posición** del jugador, no su puntaje.

## Problema Reportado

El sistema de quiz presenta múltiples errores: las respuestas correctas se clasifican como incorrectas, la bonificación aplica un factor equivocado, los puntajes no se acumulan, los contadores de intentos siempre cuentan como aciertos, la racha no se resetea correctamente, las estadísticas retornan mínimos en lugar de máximos, y el ranking ordena de menor a mayor.

## Archivos

| Archivo | Descripción |
|---------|-------------|
| `buggy-code.js` | Código con errores que debes corregir |
| `solution.js` | Solución de referencia |
| `test.js` | Suite de pruebas Jest |

## Cómo Verificar

```bash
# Verificar que los tests fallan con el código buggy
npx jest exercises/82-quiz-game

# Cambiar el import en test.js a './solution' y verificar que todos pasan
npx jest exercises/82-quiz-game
```

## Nivel de Dificultad

**Intermedio** — Los errores están distribuidos en las tres clases del sistema. Varios bugs tienen efectos en cascada porque `submitAnswer` depende de la correcta implementación de `isCorrect`, `addScore`, y el sistema de rachas.
