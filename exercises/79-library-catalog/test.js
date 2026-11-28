const { Book, Member, LibraryCatalog } = require('./buggy-code');

describe('Book', () => {
  test('crea un libro con propiedades correctas', () => {
    const book = new Book('B001', 'El Señor de los Anillos', 'J.R.R. Tolkien', 'Fantasía', 1954, 5);
    expect(book.id).toBe('B001');
    expect(book.title).toBe('El Señor de los Anillos');
    expect(book.author).toBe('J.R.R. Tolkien');
    expect(book.genre).toBe('Fantasía');
    expect(book.year).toBe(1954);
    expect(book.totalCopies).toBe(5);
    expect(book.availableCopies).toBe(5);
  });

  test('isAvailable retorna true cuando hay copias disponibles', () => {
    const book = new Book('B002', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    expect(book.isAvailable()).toBe(true);
  });

  test('isAvailable retorna false cuando no hay copias disponibles', () => {
    const book = new Book('B003', '1984', 'George Orwell', 'Distopía', 1949, 1);
    book.availableCopies = 0;
    expect(book.isAvailable()).toBe(false);
  });

  test('checkout reduce las copias disponibles', () => {
    const book = new Book('B004', 'Fahrenheit 451', 'Ray Bradbury', 'Distopía', 1953, 4);
    book.checkout();
    expect(book.availableCopies).toBe(3);
  });

  test('checkout no reduce por debajo de cero', () => {
    const book = new Book('B005', 'Brave New World', 'Aldous Huxley', 'Distopía', 1932, 1);
    book.availableCopies = 0;
    book.checkout();
    expect(book.availableCopies).toBe(0);
  });

  test('returnBook incrementa las copias disponibles', () => {
    const book = new Book('B006', 'La Metamorfosis', 'Franz Kafka', 'Ficción', 1915, 3);
    book.availableCopies = 2;
    book.returnBook();
    expect(book.availableCopies).toBe(3);
  });

  test('returnBook no supera el total de copias', () => {
    const book = new Book('B007', 'Cien años de soledad', 'García Márquez', 'Realismo Mágico', 1967, 3);
    book.returnBook();
    expect(book.availableCopies).toBe(3);
  });

  test('getInfo retorna información formateada', () => {
    const book = new Book('B008', 'Don Quijote', 'Cervantes', 'Clásico', 1605, 2);
    const info = book.getInfo();
    expect(info).toContain('Don Quijote');
    expect(info).toContain('Cervantes');
    expect(info).toContain('1605');
    expect(info).toContain('Clásico');
  });
});

describe('Member', () => {
  test('crea un miembro con propiedades correctas', () => {
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    expect(member.id).toBe('M001');
    expect(member.name).toBe('Ana García');
    expect(member.email).toBe('ana@email.com');
    expect(member.maxLoans).toBe(3);
    expect(member.currentLoans).toEqual([]);
    expect(member.loanHistory).toEqual([]);
  });

  test('canBorrow retorna true cuando está bajo el límite', () => {
    const member = new Member('M002', 'Carlos López', 'carlos@email.com', 3);
    expect(member.canBorrow()).toBe(true);
  });

  test('canBorrow retorna false cuando alcanzó el límite', () => {
    const member = new Member('M003', 'María Pérez', 'maria@email.com', 2);
    member.currentLoans = ['B001', 'B002'];
    expect(member.canBorrow()).toBe(false);
  });

  test('addLoan agrega un préstamo activo', () => {
    const member = new Member('M004', 'Luis Martínez', 'luis@email.com', 3);
    member.addLoan('B001', '2024-01-15');
    expect(member.currentLoans).toHaveLength(1);
    expect(member.currentLoans[0].bookId).toBe('B001');
    expect(member.currentLoans[0].dueDate).toBe('2024-01-15');
  });

  test('removeLoan mueve préstamo a historial', () => {
    const member = new Member('M005', 'Elena Ruiz', 'elena@email.com', 3);
    member.addLoan('B002', '2024-02-01');
    member.removeLoan('B002', '2024-01-25');
    expect(member.currentLoans).toHaveLength(0);
    expect(member.loanHistory).toHaveLength(1);
    expect(member.loanHistory[0].bookId).toBe('B002');
    expect(member.loanHistory[0].returnDate).toBe('2024-01-25');
  });

  test('hasOverdueLoans detecta préstamos vencidos', () => {
    const member = new Member('M006', 'Pedro Sánchez', 'pedro@email.com', 3);
    member.currentLoans = [
      { bookId: 'B001', dueDate: '2020-01-01' }
    ];
    expect(member.hasOverdueLoans()).toBe(true);
  });

  test('hasOverdueLoans retorna false sin préstamos vencidos', () => {
    const member = new Member('M007', 'Rosa Torres', 'rosa@email.com', 3);
    member.currentLoans = [
      { bookId: 'B001', dueDate: '2099-12-31' }
    ];
    expect(member.hasOverdueLoans()).toBe(false);
  });

  test('getTotalBorrowed cuenta historial más activos', () => {
    const member = new Member('M008', 'Juan Díaz', 'juan@email.com', 3);
    member.addLoan('B001', '2024-02-01');
    member.addLoan('B002', '2024-02-05');
    member.removeLoan('B001', '2024-01-20');
    expect(member.getTotalBorrowed()).toBe(2);
  });
});

describe('LibraryCatalog', () => {
  let catalog;

  beforeEach(() => {
    catalog = new LibraryCatalog('Biblioteca Central');
  });

  test('crea un catálogo con nombre correcto', () => {
    expect(catalog.name).toBe('Biblioteca Central');
    expect(catalog.books).toEqual([]);
    expect(catalog.members).toEqual([]);
  });

  test('addBook agrega un libro al catálogo', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    catalog.addBook(book);
    expect(catalog.books).toHaveLength(1);
  });

  test('addBook no agrega duplicados', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    catalog.addBook(book);
    catalog.addBook(book);
    expect(catalog.books).toHaveLength(1);
  });

  test('addMember agrega un miembro', () => {
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addMember(member);
    expect(catalog.members).toHaveLength(1);
  });

  test('addMember no agrega miembros duplicados', () => {
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addMember(member);
    catalog.addMember(member);
    expect(catalog.members).toHaveLength(1);
  });

  test('findBookById retorna el libro correcto', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    catalog.addBook(book);
    expect(catalog.findBookById('B001')).toBe(book);
  });

  test('findBookById retorna null si no existe', () => {
    expect(catalog.findBookById('X999')).toBeNull();
  });

  test('findMemberById retorna el miembro correcto', () => {
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addMember(member);
    expect(catalog.findMemberById('M001')).toBe(member);
  });

  test('findMemberById retorna null si no existe', () => {
    expect(catalog.findMemberById('X999')).toBeNull();
  });

  test('searchByTitle retorna libros que coinciden (insensible a mayúsculas)', () => {
    catalog.addBook(new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3));
    catalog.addBook(new Book('B002', 'Dune Messiah', 'Frank Herbert', 'Ciencia Ficción', 1969, 2));
    catalog.addBook(new Book('B003', '1984', 'George Orwell', 'Distopía', 1949, 4));
    const results = catalog.searchByTitle('dune');
    expect(results).toHaveLength(2);
  });

  test('searchByAuthor retorna libros del autor', () => {
    catalog.addBook(new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3));
    catalog.addBook(new Book('B002', 'Dune Messiah', 'Frank Herbert', 'Ciencia Ficción', 1969, 2));
    catalog.addBook(new Book('B003', '1984', 'George Orwell', 'Distopía', 1949, 4));
    const results = catalog.searchByAuthor('Herbert');
    expect(results).toHaveLength(2);
  });

  test('searchByGenre retorna libros del género', () => {
    catalog.addBook(new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3));
    catalog.addBook(new Book('B002', '1984', 'George Orwell', 'Distopía', 1949, 4));
    catalog.addBook(new Book('B003', 'Fahrenheit 451', 'Ray Bradbury', 'Distopía', 1953, 2));
    const results = catalog.searchByGenre('Distopía');
    expect(results).toHaveLength(2);
  });

  test('getAvailableBooks retorna solo libros con copias', () => {
    catalog.addBook(new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3));
    const book2 = new Book('B002', '1984', 'George Orwell', 'Distopía', 1949, 1);
    book2.availableCopies = 0;
    catalog.addBook(book2);
    const available = catalog.getAvailableBooks();
    expect(available).toHaveLength(1);
    expect(available[0].id).toBe('B001');
  });

  test('borrowBook realiza el préstamo correctamente', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addBook(book);
    catalog.addMember(member);
    const result = catalog.borrowBook('M001', 'B001', '2024-12-31');
    expect(result.success).toBe(true);
    expect(book.availableCopies).toBe(2);
    expect(member.currentLoans).toHaveLength(1);
  });

  test('borrowBook falla si el libro no existe', () => {
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addMember(member);
    const result = catalog.borrowBook('M001', 'X999', '2024-12-31');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('libro');
  });

  test('borrowBook falla si el miembro no existe', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    catalog.addBook(book);
    const result = catalog.borrowBook('X999', 'B001', '2024-12-31');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('miembro');
  });

  test('borrowBook falla si no hay copias disponibles', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 1);
    book.availableCopies = 0;
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addBook(book);
    catalog.addMember(member);
    const result = catalog.borrowBook('M001', 'B001', '2024-12-31');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('disponible');
  });

  test('borrowBook falla si el miembro alcanzó su límite', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 5);
    const member = new Member('M001', 'Ana García', 'ana@email.com', 1);
    member.currentLoans = [{ bookId: 'B002', dueDate: '2099-01-01' }];
    catalog.addBook(book);
    catalog.addMember(member);
    const result = catalog.borrowBook('M001', 'B001', '2024-12-31');
    expect(result.success).toBe(false);
    expect(result.reason).toContain('límite');
  });

  test('returnBook devuelve el libro correctamente', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addBook(book);
    catalog.addMember(member);
    catalog.borrowBook('M001', 'B001', '2024-12-31');
    const result = catalog.returnBook('M001', 'B001', '2024-11-01');
    expect(result.success).toBe(true);
    expect(book.availableCopies).toBe(3);
    expect(member.currentLoans).toHaveLength(0);
    expect(member.loanHistory).toHaveLength(1);
  });

  test('returnBook falla si el miembro no tiene ese préstamo', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addBook(book);
    catalog.addMember(member);
    const result = catalog.returnBook('M001', 'B001', '2024-11-01');
    expect(result.success).toBe(false);
  });

  test('getMostBorrowedBooks retorna libros ordenados por popularidad', () => {
    const book1 = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 5);
    const book2 = new Book('B002', '1984', 'George Orwell', 'Distopía', 1949, 5);
    catalog.addBook(book1);
    catalog.addBook(book2);
    const m1 = new Member('M001', 'Ana', 'a@e.com', 5);
    const m2 = new Member('M002', 'Luis', 'l@e.com', 5);
    catalog.addMember(m1);
    catalog.addMember(m2);
    catalog.borrowBook('M001', 'B001', '2099-01-01');
    catalog.borrowBook('M002', 'B001', '2099-01-01');
    catalog.borrowBook('M001', 'B002', '2099-01-01');
    const top = catalog.getMostBorrowedBooks(2);
    expect(top[0].book.id).toBe('B001');
    expect(top[0].timesLoaned).toBe(2);
    expect(top[1].book.id).toBe('B002');
    expect(top[1].timesLoaned).toBe(1);
  });

  test('getOverdueLoans retorna préstamos vencidos con miembro y libro', () => {
    const book = new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3);
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addBook(book);
    catalog.addMember(member);
    member.currentLoans = [{ bookId: 'B001', dueDate: '2020-01-01' }];
    const overdue = catalog.getOverdueLoans();
    expect(overdue).toHaveLength(1);
    expect(overdue[0].member.id).toBe('M001');
    expect(overdue[0].bookId).toBe('B001');
  });

  test('getStatistics retorna estadísticas correctas', () => {
    catalog.addBook(new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3));
    catalog.addBook(new Book('B002', '1984', 'George Orwell', 'Distopía', 1949, 2));
    catalog.addMember(new Member('M001', 'Ana García', 'ana@email.com', 3));
    const stats = catalog.getStatistics();
    expect(stats.totalBooks).toBe(2);
    expect(stats.totalMembers).toBe(1);
    expect(stats.totalCopies).toBe(5);
    expect(stats.availableCopies).toBe(5);
  });

  test('getBooksByYear retorna libros filtrados y ordenados por año', () => {
    catalog.addBook(new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3));
    catalog.addBook(new Book('B002', '1984', 'George Orwell', 'Distopía', 1949, 2));
    catalog.addBook(new Book('B003', 'Fahrenheit 451', 'Ray Bradbury', 'Distopía', 1953, 1));
    const results = catalog.getBooksByYear(1950, 1970);
    expect(results).toHaveLength(2);
    expect(results[0].year).toBe(1953);
    expect(results[1].year).toBe(1965);
  });

  test('removeMember falla si tiene préstamos activos', () => {
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    member.currentLoans = [{ bookId: 'B001', dueDate: '2099-01-01' }];
    catalog.addMember(member);
    const result = catalog.removeMember('M001');
    expect(result.success).toBe(false);
  });

  test('removeMember elimina miembro sin préstamos activos', () => {
    const member = new Member('M001', 'Ana García', 'ana@email.com', 3);
    catalog.addMember(member);
    const result = catalog.removeMember('M001');
    expect(result.success).toBe(true);
    expect(catalog.members).toHaveLength(0);
  });

  test('getGenreDistribution retorna conteo por género', () => {
    catalog.addBook(new Book('B001', 'Dune', 'Frank Herbert', 'Ciencia Ficción', 1965, 3));
    catalog.addBook(new Book('B002', '1984', 'George Orwell', 'Distopía', 1949, 2));
    catalog.addBook(new Book('B003', 'Fahrenheit 451', 'Ray Bradbury', 'Distopía', 1953, 1));
    const dist = catalog.getGenreDistribution();
    expect(dist['Ciencia Ficción']).toBe(1);
    expect(dist['Distopía']).toBe(2);
  });
});
