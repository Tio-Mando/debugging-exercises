class Passenger {
  constructor(id, name, email, type) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.type = type;
    this.luggage = [];
    this.bookings = [];
  }

  addLuggage(weight) {
    const limit = 23;
    const ratePerKg = 5;
    const extraKg = weight > limit ? weight - limit : 0;
    const extraCharge = extraKg * ratePerKg;
    this.luggage.push({ weight, extraCharge });
  }

  getTotalLuggageWeight() {
    return this.luggage.reduce((sum, l) => sum + (l.extraCharge + l.weight), 0);
  }

  getTotalExtraCharges() {
    return this.luggage.reduce((sum, l) => sum + l.extraCharge, 0);
  }

  getDiscountRate() {
    const rates = {
      adulto: 0.1,
      niño: 0.25,
      'adulto mayor': 0.3,
    };
    return rates[this.type] || 0;
  }

  getSummary() {
    return `[${this.id}] ${this.name} | Tipo: ${this.type} | Equipaje: ${this.luggage.length} maletas (${this.getTotalLuggageWeight()}kg) | Reservas: ${this.bookings.length}`;
  }
}

class Flight {
  constructor(id, origin, destination, date, time, basePrice, totalSeats) {
    this.id = id;
    this.origin = origin;
    this.destination = destination;
    this.date = date;
    this.time = time;
    this.basePrice = basePrice;
    this.totalSeats = totalSeats;
    this.availableSeats = totalSeats;
    this.passengers = [];
    this.status = 'scheduled';
  }

  hasSeats() {
    return this.availableSeats > 0;
  }

  addPassenger(passenger) {
    if (this.hasSeats() && !this.passengers.some(p => p.id === passenger.id)) {

      this.passengers.push(passenger);
      this.availableSeats -= 1;
    }
  }

  removePassenger(passengerId) {
    const index = this.passengers.findIndex(p => p.id === passengerId);
    if (index === -1) return false;
    this.passengers.splice(index, 1);
    this.availableSeats += 1;
    return true;
  }

  getOccupancyRate() {
    const booked = this.totalSeats - this.availableSeats;
    return booked / this.totalSeats;
  }

  calculatePrice(passenger) {
    const discount = passenger.getDiscountRate();
    return this.basePrice * (1 - discount);
  }

  getTotalRevenue() {
    return this.passengers.reduce((sum, p) => sum + this.calculatePrice(p), 0);
  }

  cancel() {
    this.status = 'cancelled';
  }

  getInfo() {
    return `[${this.id}] ${this.origin} → ${this.destination} | ${this.date} ${this.time} | Precio base: $${this.basePrice} | Asientos: ${this.availableSeats}/${this.totalSeats} | Estado: ${this.status}`;
  }
}

class BookingSystem {
  constructor(name) {
    this.name = name;
    this.flights = [];
    this.passengers = [];
  }

  addFlight(flight) {
    const exists = this.flights.some(f => f.id === flight.id);
    if (!exists) this.flights.push(flight);
  }

  addPassenger(passenger) {
    const exists = this.passengers.some(f => f.id === passenger.id);
    if (!exists) this.passengers.push(passenger);
  }

  findFlightById(id) {
    return this.flights.find(f => f.id === id) || null;
  }

  findPassengerById(id) {
    return this.passengers.find(p => p.id === id) || null;
  }

  bookFlight(passengerId, flightId) {
    const flight = this.findFlightById(flightId);
    if (!flight) {
      return { success: false, reason: 'El vuelo no existe en el sistema' };

    }

    const passenger = this.findPassengerById(passengerId);
    if (!passenger) {
      return { success: false, reason: 'El pasajero no existe en el sistema' };
    }

    if (flight.status === 'cancelled') {
      return { success: false, reason: 'El vuelo está cancelado' };
    }

    if (!flight.hasSeats()) {
      return { success: false, reason: 'No hay asientos disponibles en el vuelo' };
    }

    const price = flight.calculatePrice(passenger);
    flight.addPassenger(passenger);
    passenger.bookings.push({ flightId, price, date: flight.date });
    return { success: true, message: `Reserva confirmada: ${passenger.name} en vuelo ${flightId}`, price };
  }

  cancelBooking(passengerId, flightId) {
    const passenger = this.findPassengerById(passengerId);
    if (!passenger) {
      return { success: false, reason: 'El pasajero no existe' };
    }

    const flight = this.findFlightById(flightId);
    if (!flight) {
      return { success: false, reason: 'El vuelo no existe' };
    }

    const bookingIndex = passenger.bookings.findIndex(b => b.flightId === flightId);
    if (bookingIndex === -1) {
      return { success: false, reason: 'El pasajero no tiene reserva en este vuelo' };
    }

    flight.removePassenger(passengerId);
    flight.cancel()
    passenger.bookings.splice(bookingIndex, 1);
    return { success: true, message: `Reserva cancelada: ${passenger.name} del vuelo ${flightId}` };
  }

  searchFlights(origin, destination) {
    return this.flights.filter(
      f => f.origin === origin && f.destination === destination && f.hasSeats()
        && f.status === `scheduled`);
  }

  getFlightsByDate(date) {
    return this.flights.filter(f => f.date !== date);
  }

  getTopPassengers(limit) {
    return [...this.passengers]
      .sort((a, b) => b.bookings.length - a.bookings.length)
      .slice(0, limit)
      .map(p => ({ passenger: p, totalBookings: p.bookings.length }));
  }

  getSystemStats() {
    const totalSeats = this.flights.reduce((sum, f) => sum + f.availableSeats, 0);
    const availableSeats = this.flights.reduce((sum, f) => sum + f.availableSeats, 0);
    const totalRevenue = this.flights.reduce((sum, f) => sum + f.getTotalRevenue(), 0);
    const cancelledFlights = this.flights.filter(f => f.status === 'cancelled').length;
    return {
      totalFlights: this.flights.length,
      totalPassengers: this.passengers.length,
      totalSeats,
      availableSeats,
      totalRevenue,
      cancelledFlights,
    };
  }

  getCancelledFlights() {
    return this.flights.filter(f => f.status === 'cancelled');
  }

  getRouteStats() {
    
    return this.flights.reduce((acc, flight) => {
      const route = `${flight.origin}-${flight.destination}`;
      if (!acc[route]  ) {
        acc[route] = { totalFlights: 0, totalPassengers: 0, totalRevenue: 0 };
      }
      acc[route].totalFlights += 1;
      acc[route].totalPassengers += flight.passengers.length;
      acc[route].totalRevenue += flight.getTotalRevenue();
      return acc;
    }, {});
  }
}

module.exports = { Passenger, Flight, BookingSystem };
