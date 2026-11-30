function createRecord(city, date, temperature, humidity, rainy = false) {
  return { city, date, temperature, humidity, rainy };
}

function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function getAverage(records) {
  if (records.length === 0) return 0;
  const total = records.reduce((sum, r) => sum + r.temperature, 0);
  return total / records.length;
}

function getMax(records) {
  return records.reduce((max, r) => (r.temperature > max.temperature ? r : max), records[0]);
}

function getMin(records) {
  return records.reduce((min, r) => (r.temperature < min.temperature ? r : min), records[0]);
}

function getRange(records) {
  const max = getMax(records).temperature;
  const min = getMin(records).temperature;
  return max - min;
}

function filterByCity(records, city) {
  const b = city.toLowerCase()
  return records.filter(r => r.city.toLowerCase() === b);
}

function filterByDateRange(records, startDate, endDate) {
  return records.filter(r => r.date >= startDate && r.date <= endDate);
}

function getHottestDay(records) {
  return getMax(records).date;
}

function getColdestDay(records) {
  return getMin(records).date;
}

function groupByCity(records) {
  return records.reduce((acc, r) => {
    if (!acc[r.city]) acc[r.city] = [];
    acc[r.city].push(r);
    return acc;
  }, {});
}

function getCityStats(records, city) {
  const cityRecords = filterByCity(records, city);
  if (cityRecords.length === 0) return null;
  return {
    city,
    average: getAverage(cityRecords),
    max: getMax(cityRecords).temperature,
    min: getMin(cityRecords).temperature,
    count: cityRecords.length,
  };
}

function getHumidityAverage(records) {
  if (records.length === 0) return 0;
  const total = records.reduce((sum, r) => sum + r.humidity, 0);
  return total / records.length;
}

function countRainyDays(records) {
  return records.filter(r => r.rainy).length;
}

function getTemperatureTrend(records) {
  if (records.length < 2) return 'stable';
  const first = records[0].temperature;
  const last = records[records.length - 1].temperature;
  if (last < first) return 'falling';
  if (last > first) return 'rising';
  return 'stable';
}

function compareCities(records, cityA, cityB) {
  const avgA = getAverage(filterByCity(records, cityA));
  const avgB = getAverage(filterByCity(records, cityB));
  const warmer = avgA >= avgB ? cityA : cityB;
  return {
    warmer,
    [`${cityA.toLowerCase()}Avg`]: avgA,
    [`${cityB.toLowerCase()}Avg`]: avgB,
  };
}

function getMonthlyReport(records) {
  return records.reduce((acc, r) => {
    const month = r.date.slice(0, 7);
    if (!acc[month]) acc[month] = { count: 0, totalTemp: 0, average: 0 };
    acc[month].count += 1;
    acc[month].totalTemp += r.temperature;
    acc[month].average = acc[month].totalTemp / acc[month].count;
    return acc;
  }, {});
}

function detectHeatwave(records, threshold) {
  let consecutive = 0;
  for (const r of records) {
    if (r.temperature > threshold) {
      consecutive += 1;
      if (consecutive >= 3) return true;
    } else {
      consecutive = 0;
    }
  }
  return false;
}

function normalizeTemperatures(records) {
  if (records.length === 0) return [];
  const temps = records.map(r => r.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min;
  if (range === 0) return records.map(r => ({ ...r, normalizedTemp: 0 }));
  return records.map(r => ({
    ...r,
    normalizedTemp: (r.temperature - min) / range,
  }));
}

module.exports = {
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
};

    const records = [
      createRecord('Madrid', '2024-07-01', 35, 60),
      createRecord('Madrid', '2024-07-02', 42, 55),
      createRecord('Madrid', '2024-07-03', 38, 58),
    ];

console.log(getHottestDay(records))
console.log(getColdestDay(records))