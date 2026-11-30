class Book {
  constructor(id, title, author, genre, year, totalCopies) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.year = year;
    this.totalCopies = totalCopies;
    this.availableCopies = totalCopies;
    this.timesLoaned = 0;
  }

  isAvailable() {
    return this.availableCopies > 0;
  }

  checkout() {
    if (this.availableCopies > 0) {
      this.availableCopies -= 1;
      this.timesLoaned += 1;
    }
  }

  returnBook() {
    if (this.availableCopies < this.totalCopies) {
      this.availableCopies += 1;
    }
  }

  getInfo() {
    return `[${this.id}] "${this.title}" por ${this.author} (${this.year}) - Género: ${this.genre} - Disponibles: ${this.availableCopies}/${this.totalCopies}`;
  }
}

class Member {
  constructor(id, name, email, maxLoans) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.maxLoans = maxLoans;
    this.currentLoans = [];
    this.loanHistory = [];
  }

  canBorrow() {
    return this.currentLoans.length < this.maxLoans;
  }

  addLoan(bookId, dueDate) {
     this.currentLoans.push({ bookId, dueDate: dueDate });
  }

  removeLoan(bookId, returnDate) {
    const loanIndex = this.currentLoans.findIndex(loan => loan.bookId === bookId);
    if (loanIndex === -1) return false;
    const loan = this.currentLoans[loanIndex];
    this.loanHistory.push({ bookId: loan.bookId, returnDate: returnDate });
    this.currentLoans.splice(loanIndex, 1);
    return true;
  }

  hasOverdueLoans() {
    const today = new Date().toISOString().split('T')[0];
    return this.currentLoans.some(loan => loan.dueDate < today);
  }

  getTotalBorrowed() {
    return this.currentLoans.length + this.loanHistory.length
  }

  getInfo() {
    return `[${this.id}] ${this.name} (${this.email}) - Préstamos activos: ${this.currentLoans.length}/${this.maxLoans}`;
  }
}

class LibraryCatalog {
  constructor(name) {
    this.name = name;
    this.books = [];
    this.members = [];
  }

  addBook(book) {
    const exists = this.books.some(b => b.id === book.id);
    if (!exists) {
      this.books.push(book);
    }
  }

  addMember(member) {
    const exists = this.members.some(m => m.id === member.id);
    if (!exists) {
      this.members.push(member);
    }
  }

  findBookById(id) {
    return this.books.find(b => b.id === id) || null;
  }

  findMemberById(id) {
    return this.members.find(m => m.id === id) || null;
  }

  searchByTitle(query) {
    const q = query.toLowerCase();
    return this.books.filter(b => b.title.toLowerCase().includes(q));
  }

  searchByAuthor(query) {
    const q = query.toLowerCase();
    return this.books.filter(b => b.author.toLowerCase().includes(q));
  }

  searchByGenre(genre) {
    return this.books.filter(b => b.genre === genre);
  }

  getAvailableBooks() {
    return this.books.filter(b => b.isAvailable());
  }

  borrowBook(memberId, bookId, dueDate) {
    const book = this.findBookById(bookId);
    if (!book) {
      return { success: false, reason: 'El libro no existe en el catálogo' };
    }

    const member = this.findMemberById(memberId);
    if (!member) {
      
      return { success: false, reason: 'El miembro no existe en el sistema' };
    }

    if (!book.isAvailable()) {
      return { success: false, reason: 'No hay copias disponibles del libro' };
    }

    if (!member.canBorrow()) {
      return { success: false, reason: 'El miembro alcanzó su límite de préstamos' };
    }

    book.checkout();
    member.addLoan(bookId, dueDate);
    return { success: true, message: `Préstamo registrado: "${book.title}" para ${member.name}` };
  }

  returnBook(memberId, bookId, returnDate) {
    const member = this.findMemberById(memberId);
    if (!member) {
      return { success: false, reason: 'El miembro no existe en el sistema' };
    }

    const book = this.findBookById(bookId);
    if (!book) {
      return { success: false, reason: 'El libro no existe en el catálogo' };
    }

    const removed = member.removeLoan(bookId, returnDate);
    if (!removed) {
      return { success: false, reason: 'El miembro no tiene este libro en préstamo' };
    }

    book.returnBook();
    return { success: true, message: `Devolución registrada: "${book.title}" de ${member.name}` };
  }

  getMostBorrowedBooks(limit) {
    const sorted = [...this.books].sort((a, b) => b.timesLoaned - a.timesLoaned);
    return sorted.slice(0, limit).map(book => ({
      book,
      timesLoaned: book.timesLoaned
    }));
  }

  getOverdueLoans() {
    const today = new Date().toISOString().split('T')[0];
    const overdue = [];
    this.members.forEach(member => {
      member.currentLoans.forEach(loan => {
        if (loan.dueDate < today) {
          overdue.push({ member, bookId: loan.bookId, dueDate: loan.dueDate });
        }
      });
    });
    return overdue;
  }

  getStatistics() {
    const totalCopies = this.books.reduce((sum, b) => sum + b.availableCopies, 0);
    const availableCopies = this.books.reduce((sum, b) => sum + b.availableCopies, 0);
    const totalLoans = this.members.reduce((sum, m) => sum + m.currentLoans.length, 0);
    const totalHistoric = this.members.reduce((sum, m) => sum + m.loanHistory.length, 0);
    return {
      totalBooks: this.books.length,
      totalMembers: this.members.length,
      totalCopies,
      availableCopies,
      activeLoans: totalLoans,
      historicLoans: totalHistoric
    };
  }

  getBooksByYear(startYear, endYear) {
    return this.books
      .filter(b => b.year >= startYear && b.year <= endYear)
      .sort((a, b) => a.year - b.year);
  }

  removeMember(memberId) {
    const member = this.findMemberById(memberId);
    if (!member) {
      return { success: false, reason: 'El miembro no existe' };
    }
    if (member.currentLoans.length > 0) {
      return { success: false, reason: 'El miembro tiene préstamos activos' };
    }
    this.members = this.members.filter(m => m.id !== memberId);
    return { success: true, message: `Miembro ${member.name} eliminado` };
  }

  getGenreDistribution() {
    return this.books.reduce((acc, book) => {
      acc[book.genre] = (acc[book.genre] || 0) + 1;
      return acc;
    }, {});
  }
}

module.exports = { Book, Member, LibraryCatalog };
