const {
  createRecord,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  getAverage,
  getMax,
  getMin,
  getRange,
  filterByCity,
  filterByDateRange,
  getHottestDay,
  getColdestDay,
  groupByCity,
  getCityStats,
  getHumidityAverage,
  countRainyDays,
  getTemperatureTrend,
  compareCities,
  getMonthlyReport,
  detectHeatwave,
  normalizeTemperatures,
} = require('./buggy-code');

describe('createRecord', () => {
  test('crea un registro con todas las propiedades', () => {
    const record = createRecord('Madrid', '2024-07-15', 38.5, 65, true);
    expect(record.city).toBe('Madrid');
    expect(record.date).toBe('2024-07-15');
    expect(record.temperature).toBe(38.5);
    expect(record.humidity).toBe(65);
    expect(record.rainy).toBe(true);
  });

  test('rainy es false por defecto', () => {
    const record = createRecord('Barcelona', '2024-06-10', 28.0, 55);
    expect(record.rainy).toBe(false);
  });
});

describe('celsiusToFahrenheit', () => {
  test('convierte 0°C a 32°F', () => {
    expect(celsiusToFahrenheit(0)).toBeCloseTo(32);
  });

  test('convierte 100°C a 212°F', () => {
    expect(celsiusToFahrenheit(100)).toBeCloseTo(212);
  });

  test('convierte 37°C a 98.6°F', () => {
    expect(celsiusToFahrenheit(37)).toBeCloseTo(98.6);
  });
});

describe('fahrenheitToCelsius', () => {
  test('convierte 32°F a 0°C', () => {
    expect(fahrenheitToCelsius(32)).toBeCloseTo(0);
  });

  test('convierte 212°F a 100°C', () => {
    expect(fahrenheitToCelsius(212)).toBeCloseTo(100);
  });
});

describe('getAverage', () => {
  test('calcula promedio correctamente', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 60),
      createRecord('Madrid', '2024-01-02', 20, 60),
      createRecord('Madrid', '2024-01-03', 30, 60),
    ];
    expect(getAverage(records)).toBeCloseTo(20);
  });

  test('retorna 0 para lista vacía', () => {
    expect(getAverage([])).toBe(0);
  });
});

describe('getMax', () => {
  test('retorna el registro con mayor temperatura', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 60),
      createRecord('Madrid', '2024-01-02', 42, 60),
      createRecord('Madrid', '2024-01-03', 25, 60),
    ];
    expect(getMax(records).temperature).toBe(42);
  });
});

describe('getMin', () => {
  test('retorna el registro con menor temperatura', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 60),
      createRecord('Madrid', '2024-01-02', 42, 60),
      createRecord('Madrid', '2024-01-03', 25, 60),
    ];
    expect(getMin(records).temperature).toBe(10);
  });
});

describe('getRange', () => {
  test('calcula la diferencia entre max y min', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 5, 60),
      createRecord('Madrid', '2024-01-02', 35, 60),
    ];
    expect(getRange(records)).toBeCloseTo(30);
  });
});

describe('filterByCity', () => {
  test('filtra registros por ciudad (insensible a mayúsculas)', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 15, 60),
      createRecord('Barcelona', '2024-01-01', 20, 65),
      createRecord('madrid', '2024-01-02', 18, 58),
    ];
    const result = filterByCity(records, 'madrid');
    expect(result).toHaveLength(2);
  });
});

describe('filterByDateRange', () => {
  test('filtra registros dentro del rango de fechas', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 60),
      createRecord('Madrid', '2024-01-15', 15, 62),
      createRecord('Madrid', '2024-02-01', 20, 65),
    ];
    const result = filterByDateRange(records, '2024-01-01', '2024-01-20');
    expect(result).toHaveLength(2);
  });

  test('incluye fechas límite', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 60),
      createRecord('Madrid', '2024-01-31', 20, 65),
    ];
    const result = filterByDateRange(records, '2024-01-01', '2024-01-31');
    expect(result).toHaveLength(2);
  });
});

describe('getHottestDay', () => {
  test('retorna la fecha del día más caluroso', () => {
    const records = [
      createRecord('Madrid', '2024-07-01', 35, 60),
      createRecord('Madrid', '2024-07-02', 42, 55),
      createRecord('Madrid', '2024-07-03', 38, 58),
    ];
    expect(getHottestDay(records)).toBe('2024-07-02');
  });
});

describe('getColdestDay', () => {
  test('retorna la fecha del día más frío', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', -3, 80),
      createRecord('Madrid', '2024-01-02', 5, 70),
      createRecord('Madrid', '2024-01-03', 0, 75),
    ];
    expect(getColdestDay(records)).toBe('2024-01-01');
  });
});

describe('groupByCity', () => {
  test('agrupa registros por ciudad', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 15, 60),
      createRecord('Barcelona', '2024-01-01', 18, 65),
      createRecord('Madrid', '2024-01-02', 17, 62),
    ];
    const grouped = groupByCity(records);
    expect(grouped['Madrid']).toHaveLength(2);
    expect(grouped['Barcelona']).toHaveLength(1);
  });
});

describe('getCityStats', () => {
  test('retorna estadísticas correctas para una ciudad', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 60),
      createRecord('Madrid', '2024-01-02', 20, 70),
      createRecord('Madrid', '2024-01-03', 30, 80),
      createRecord('Barcelona', '2024-01-01', 25, 65),
    ];
    const stats = getCityStats(records, 'Madrid');
    expect(stats.city).toBe('Madrid');
    expect(stats.average).toBeCloseTo(20);
    expect(stats.max).toBe(30);
    expect(stats.min).toBe(10);
    expect(stats.count).toBe(3);
  });

  test('retorna null para ciudad sin registros', () => {
    expect(getCityStats([], 'Sevilla')).toBeNull();
  });
});

describe('getHumidityAverage', () => {
  test('calcula el promedio de humedad', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 15, 60),
      createRecord('Madrid', '2024-01-02', 18, 80),
    ];
    expect(getHumidityAverage(records)).toBeCloseTo(70);
  });

  test('retorna 0 para lista vacía', () => {
    expect(getHumidityAverage([])).toBe(0);
  });
});

describe('countRainyDays', () => {
  test('cuenta días lluviosos', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 90, true),
      createRecord('Madrid', '2024-01-02', 12, 85, false),
      createRecord('Madrid', '2024-01-03', 8, 95, true),
    ];
    expect(countRainyDays(records)).toBe(2);
  });
});

describe('getTemperatureTrend', () => {
  test('retorna "rising" si la temperatura sube en promedio', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 10, 60),
      createRecord('Madrid', '2024-01-02', 15, 60),
      createRecord('Madrid', '2024-01-03', 20, 60),
    ];
    expect(getTemperatureTrend(records)).toBe('rising');
  });

  test('retorna "falling" si la temperatura baja en promedio', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 20, 60),
      createRecord('Madrid', '2024-01-02', 15, 60),
      createRecord('Madrid', '2024-01-03', 10, 60),
    ];
    expect(getTemperatureTrend(records)).toBe('falling');
  });

  test('retorna "stable" si no hay cambio neto', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 15, 60),
      createRecord('Madrid', '2024-01-02', 15, 60),
    ];
    expect(getTemperatureTrend(records)).toBe('stable');
  });

  test('retorna "stable" para menos de 2 registros', () => {
    const records = [createRecord('Madrid', '2024-01-01', 15, 60)];
    expect(getTemperatureTrend(records)).toBe('stable');
  });
});

describe('compareCities', () => {
  test('retorna la ciudad más cálida', () => {
    const records = [
      createRecord('Madrid', '2024-07-01', 38, 50),
      createRecord('Madrid', '2024-07-02', 40, 48),
      createRecord('Bilbao', '2024-07-01', 22, 70),
      createRecord('Bilbao', '2024-07-02', 24, 72),
    ];
    const result = compareCity = compareCities(records, 'Madrid', 'Bilbao');
    expect(result.warmer).toBe('Madrid');
    expect(result.madridAvg).toBeCloseTo(39);
    expect(result.bilbaoAvg).toBeCloseTo(23);
  });
});

describe('getMonthlyReport', () => {
  test('agrupa registros por mes y calcula estadísticas', () => {
    const records = [
      createRecord('Madrid', '2024-01-10', 5, 80),
      createRecord('Madrid', '2024-01-20', 10, 75),
      createRecord('Madrid', '2024-02-05', 12, 70),
    ];
    const report = getMonthlyReport(records);
    expect(report['2024-01']).toBeDefined();
    expect(report['2024-01'].count).toBe(2);
    expect(report['2024-01'].average).toBeCloseTo(7.5);
    expect(report['2024-02']).toBeDefined();
    expect(report['2024-02'].count).toBe(1);
  });
});

describe('detectHeatwave', () => {
  test('detecta ola de calor (3+ días consecutivos sobre umbral)', () => {
    const records = [
      createRecord('Madrid', '2024-07-01', 38, 50),
      createRecord('Madrid', '2024-07-02', 39, 48),
      createRecord('Madrid', '2024-07-03', 41, 45),
      createRecord('Madrid', '2024-07-04', 37, 52),
    ];
    expect(detectHeatwave(records, 35)).toBe(true);
  });

  test('no detecta ola si menos de 3 días consecutivos', () => {
    const records = [
      createRecord('Madrid', '2024-07-01', 38, 50),
      createRecord('Madrid', '2024-07-02', 30, 60),
      createRecord('Madrid', '2024-07-03', 41, 45),
    ];
    expect(detectHeatwave(records, 35)).toBe(false);
  });
});

describe('normalizeTemperatures', () => {
  test('normaliza temperaturas al rango 0-1', () => {
    const records = [
      createRecord('Madrid', '2024-01-01', 0, 60),
      createRecord('Madrid', '2024-01-02', 50, 60),
      createRecord('Madrid', '2024-01-03', 25, 60),
    ];
    const normalized = normalizeTemperatures(records);
    expect(normalized[0].normalizedTemp).toBeCloseTo(0);
    expect(normalized[1].normalizedTemp).toBeCloseTo(1);
    expect(normalized[2].normalizedTemp).toBeCloseTo(0.5);
  });

  test('retorna lista vacía para entrada vacía', () => {
    expect(normalizeTemperatures([])).toEqual([]);
  });
});
