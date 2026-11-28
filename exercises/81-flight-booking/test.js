const { Passenger, Flight, BookingSystem } = require('./buggy-code');

describe('Passenger', () => {
  test('crea un pasajero con propiedades correctas', () => {
    const p = new Passenger('P001', 'Laura Gómez', 'laura@email.com', 'adulto');
    expect(p.id).toBe('P001');
    expect(p.name).toBe('Laura Gómez');
    expect(p.email).toBe('laura@email.com');
    expect(p.type).toBe('adulto');
    expect(p.luggage).toEqual([]);
    expect(p.bookings).toEqual([]);
  });

  test('addLuggage agrega maleta con peso y calcula cargo extra', () => {
    const p = new Passenger('P002', 'Carlos Ruiz', 'carlos@email.com', 'adulto');
    p.addLuggage(23);
    expect(p.luggage).toHaveLength(1);
    expect(p.luggage[0].weight).toBe(23);
    expect(p.luggage[0].extraCharge).toBe(0);
  });

  test('addLuggage calcula cargo extra para maletas sobre 23kg', () => {
    const p = new Passenger('P003', 'Ana Torres', 'ana@email.com', 'adulto');
    p.addLuggage(30);
    expect(p.luggage[0].extraCharge).toBe(35);
  });

  test('getTotalLuggageWeight retorna suma de pesos', () => {
    const p = new Passenger('P004', 'Pedro Sanz', 'pedro@email.com', 'adulto');
    p.addLuggage(20);
    p.addLuggage(15);
    expect(p.getTotalLuggageWeight()).toBe(35);
  });

  test('getTotalExtraCharges retorna suma de cargos extra', () => {
    const p = new Passenger('P005', 'María López', 'maria@email.com', 'adulto');
    p.addLuggage(30);
    p.addLuggage(25);
    expect(p.getTotalExtraCharges()).toBe(35 + 10);
  });

  test('getDiscountRate retorna 0.1 para adulto', () => {
    const p = new Passenger('P006', 'Juan Díaz', 'juan@email.com', 'adulto');
    expect(p.getDiscountRate()).toBe(0.1);
  });

  test('getDiscountRate retorna 0.25 para niño', () => {
    const p = new Passenger('P007', 'Sofía Ruiz', 'sofia@email.com', 'niño');
    expect(p.getDiscountRate()).toBe(0.25);
  });

  test('getDiscountRate retorna 0.3 para adulto mayor', () => {
    const p = new Passenger('P008', 'Roberto Gil', 'roberto@email.com', 'adulto mayor');
    expect(p.getDiscountRate()).toBe(0.3);
  });

  test('getSummary incluye nombre y tipo', () => {
    const p = new Passenger('P009', 'Elena Vega', 'elena@email.com', 'adulto');
    const summary = p.getSummary();
    expect(summary).toContain('Elena Vega');
    expect(summary).toContain('adulto');
  });
});

describe('Flight', () => {
  test('crea un vuelo con propiedades correctas', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 180);
    expect(f.id).toBe('FL001');
    expect(f.origin).toBe('Madrid');
    expect(f.destination).toBe('París');
    expect(f.date).toBe('2024-08-01');
    expect(f.time).toBe('10:00');
    expect(f.basePrice).toBe(450);
    expect(f.totalSeats).toBe(180);
    expect(f.availableSeats).toBe(180);
    expect(f.passengers).toEqual([]);
    expect(f.status).toBe('scheduled');
  });

  test('hasSeats retorna true cuando hay asientos disponibles', () => {
    const f = new Flight('FL002', 'Madrid', 'París', '2024-08-01', '10:00', 450, 5);
    expect(f.hasSeats()).toBe(true);
  });

  test('hasSeats retorna false cuando no hay asientos', () => {
    const f = new Flight('FL003', 'Madrid', 'París', '2024-08-01', '10:00', 450, 1);
    f.availableSeats = 0;
    expect(f.hasSeats()).toBe(false);
  });

  test('addPassenger reduce asientos disponibles', () => {
    const f = new Flight('FL004', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    f.addPassenger(p);
    expect(f.availableSeats).toBe(9);
    expect(f.passengers).toHaveLength(1);
  });

  test('removePassenger restaura asientos y retorna true', () => {
    const f = new Flight('FL005', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    f.addPassenger(p);
    const result = f.removePassenger('P001');
    expect(result).toBe(true);
    expect(f.availableSeats).toBe(10);
    expect(f.passengers).toHaveLength(0);
  });

  test('removePassenger retorna false si el pasajero no está', () => {
    const f = new Flight('FL006', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    expect(f.removePassenger('X999')).toBe(false);
  });

  test('getOccupancyRate calcula tasa de ocupación', () => {
    const f = new Flight('FL007', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    f.availableSeats = 7;
    expect(f.getOccupancyRate()).toBeCloseTo(0.3);
  });

  test('calculatePrice aplica descuento según tipo de pasajero', () => {
    const f = new Flight('FL008', 'Madrid', 'París', '2024-08-01', '10:00', 200, 10);
    const adult = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    const child = new Passenger('P002', 'Leo', 'leo@e.com', 'niño');
    expect(f.calculatePrice(adult)).toBeCloseTo(180);
    expect(f.calculatePrice(child)).toBeCloseTo(150);
  });

  test('getTotalRevenue calcula ingresos de todos los pasajeros', () => {
    const f = new Flight('FL009', 'Madrid', 'París', '2024-08-01', '10:00', 200, 10);
    const p1 = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    const p2 = new Passenger('P002', 'Luis', 'luis@e.com', 'niño');
    f.addPassenger(p1);
    f.addPassenger(p2);
    expect(f.getTotalRevenue()).toBeCloseTo(180 + 150);
  });

  test('cancel cambia estado a cancelled', () => {
    const f = new Flight('FL010', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    f.cancel();
    expect(f.status).toBe('cancelled');
  });

  test('getInfo incluye origen, destino y fecha', () => {
    const f = new Flight('FL011', 'Madrid', 'París', '2024-08-01', '10:00', 450, 180);
    const info = f.getInfo();
    expect(info).toContain('Madrid');
    expect(info).toContain('París');
    expect(info).toContain('2024-08-01');
  });
});

describe('BookingSystem', () => {
  let system;

  beforeEach(() => {
    system = new BookingSystem('AeroTest');
  });

  test('crea el sistema con nombre y colecciones vacías', () => {
    expect(system.name).toBe('AeroTest');
    expect(system.flights).toEqual([]);
    expect(system.passengers).toEqual([]);
  });

  test('addFlight agrega un vuelo', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 180);
    system.addFlight(f);
    expect(system.flights).toHaveLength(1);
  });

  test('addFlight no agrega duplicados', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 180);
    system.addFlight(f);
    system.addFlight(f);
    expect(system.flights).toHaveLength(1);
  });

  test('addPassenger agrega un pasajero', () => {
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addPassenger(p);
    expect(system.passengers).toHaveLength(1);
  });

  test('addPassenger no agrega duplicados', () => {
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addPassenger(p);
    system.addPassenger(p);
    expect(system.passengers).toHaveLength(1);
  });

  test('findFlightById retorna el vuelo correcto', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 180);
    system.addFlight(f);
    expect(system.findFlightById('FL001')).toBe(f);
  });

  test('findFlightById retorna null si no existe', () => {
    expect(system.findFlightById('X999')).toBeNull();
  });

  test('findPassengerById retorna el pasajero correcto', () => {
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addPassenger(p);
    expect(system.findPassengerById('P001')).toBe(p);
  });

  test('bookFlight realiza reserva correctamente', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 200, 10);
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addFlight(f);
    system.addPassenger(p);
    const result = system.bookFlight('P001', 'FL001');
    expect(result.success).toBe(true);
    expect(f.availableSeats).toBe(9);
    expect(p.bookings).toHaveLength(1);
    expect(p.bookings[0].flightId).toBe('FL001');
  });

  test('bookFlight falla si el vuelo no existe', () => {
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addPassenger(p);
    const result = system.bookFlight('P001', 'X999');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('vuelo');
  });

  test('bookFlight falla si el pasajero no existe', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    system.addFlight(f);
    const result = system.bookFlight('X999', 'FL001');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('pasajero');
  });

  test('bookFlight falla si no hay asientos disponibles', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 1);
    f.availableSeats = 0;
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addFlight(f);
    system.addPassenger(p);
    const result = system.bookFlight('P001', 'FL001');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('asiento');
  });

  test('bookFlight falla si el vuelo está cancelado', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    f.cancel();
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addFlight(f);
    system.addPassenger(p);
    const result = system.bookFlight('P001', 'FL001');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('cancelado');
  });

  test('cancelBooking cancela reserva y libera asiento', () => {
    const f = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 200, 10);
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addFlight(f);
    system.addPassenger(p);
    system.bookFlight('P001', 'FL001');
    const result = system.cancelBooking('P001', 'FL001');
    expect(result.success).toBe(true);
    expect(f.availableSeats).toBe(10);
    expect(p.bookings).toHaveLength(0);
  });

  test('searchFlights filtra por origen y destino', () => {
    system.addFlight(new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10));
    system.addFlight(new Flight('FL002', 'Madrid', 'Roma', '2024-08-02', '12:00', 380, 10));
    system.addFlight(new Flight('FL003', 'Barcelona', 'París', '2024-08-01', '09:00', 420, 10));
    const results = system.searchFlights('Madrid', 'París');
    expect(results).toHaveLength(1);
    expect(results[0].id).toBe('FL001');
  });

  test('searchFlights retorna solo vuelos con asientos disponibles', () => {
    const f1 = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 1);
    f1.availableSeats = 0;
    const f2 = new Flight('FL002', 'Madrid', 'París', '2024-08-02', '12:00', 380, 10);
    system.addFlight(f1);
    system.addFlight(f2);
    const results = system.searchFlights('Madrid', 'París');
    expect(results).toHaveLength(1);
    expect(results[0].id).toBe('FL002');
  });

  test('getFlightsByDate retorna vuelos de esa fecha', () => {
    system.addFlight(new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10));
    system.addFlight(new Flight('FL002', 'Madrid', 'Roma', '2024-08-02', '12:00', 380, 10));
    const results = system.getFlightsByDate('2024-08-01');
    expect(results).toHaveLength(1);
  });

  test('getTopPassengers retorna pasajeros con más reservas', () => {
    const f1 = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 200, 10);
    const f2 = new Flight('FL002', 'Madrid', 'Roma', '2024-08-02', '12:00', 200, 10);
    const p1 = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    const p2 = new Passenger('P002', 'Luis', 'luis@e.com', 'adulto');
    system.addFlight(f1);
    system.addFlight(f2);
    system.addPassenger(p1);
    system.addPassenger(p2);
    system.bookFlight('P001', 'FL001');
    system.bookFlight('P001', 'FL002');
    system.bookFlight('P002', 'FL001');
    const top = system.getTopPassengers(1);
    expect(top[0].passenger.id).toBe('P001');
    expect(top[0].totalBookings).toBe(2);
  });

  test('getSystemStats retorna estadísticas correctas', () => {
    system.addFlight(new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 200, 10));
    system.addFlight(new Flight('FL002', 'Madrid', 'Roma', '2024-08-02', '12:00', 300, 5));
    system.addPassenger(new Passenger('P001', 'Ana', 'ana@e.com', 'adulto'));
    const stats = system.getSystemStats();
    expect(stats.totalFlights).toBe(2);
    expect(stats.totalPassengers).toBe(1);
    expect(stats.totalSeats).toBe(15);
    expect(stats.availableSeats).toBe(15);
  });

  test('getCancelledFlights retorna vuelos cancelados', () => {
    const f1 = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 450, 10);
    const f2 = new Flight('FL002', 'Madrid', 'Roma', '2024-08-02', '12:00', 380, 10);
    f1.cancel();
    system.addFlight(f1);
    system.addFlight(f2);
    const cancelled = system.getCancelledFlights();
    expect(cancelled).toHaveLength(1);
    expect(cancelled[0].id).toBe('FL001');
  });

  test('getRouteStats agrupa ingresos por ruta', () => {
    const f1 = new Flight('FL001', 'Madrid', 'París', '2024-08-01', '10:00', 200, 10);
    const f2 = new Flight('FL002', 'Madrid', 'París', '2024-08-02', '08:00', 200, 10);
    const p = new Passenger('P001', 'Ana', 'ana@e.com', 'adulto');
    system.addFlight(f1);
    system.addFlight(f2);
    system.addPassenger(p);
    system.bookFlight('P001', 'FL001');
    const stats = system.getRouteStats();
    expect(stats['Madrid-París']).toBeDefined();
    expect(stats['Madrid-París'].totalFlights).toBe(2);
    expect(stats['Madrid-París'].totalPassengers).toBe(1);
  });
});
