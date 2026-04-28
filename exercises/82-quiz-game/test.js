const { Question, Player, QuizGame } = require('./buggy-code');

describe('Question', () => {
  test('crea una pregunta con propiedades correctas', () => {
    const q = new Question('Q001', '¿Capital de Francia?', ['Madrid', 'París', 'Roma', 'Berlín'], 1, 'Geografía', 10);
    expect(q.id).toBe('Q001');
    expect(q.text).toBe('¿Capital de Francia?');
    expect(q.options).toEqual(['Madrid', 'París', 'Roma', 'Berlín']);
    expect(q.correctIndex).toBe(1);
    expect(q.category).toBe('Geografía');
    expect(q.points).toBe(10);
    expect(q.timesAnswered).toBe(0);
    expect(q.timesCorrect).toBe(0);
  });

  test('isCorrect retorna true para índice correcto', () => {
    const q = new Question('Q002', '¿2+2?', ['3', '4', '5', '6'], 1, 'Matemáticas', 5);
    expect(q.isCorrect(1)).toBe(true);
  });

  test('isCorrect retorna false para índice incorrecto', () => {
    const q = new Question('Q002', '¿2+2?', ['3', '4', '5', '6'], 1, 'Matemáticas', 5);
    expect(q.isCorrect(0)).toBe(false);
  });

  test('getCorrectAnswer retorna la opción correcta', () => {
    const q = new Question('Q003', '¿Capital de Alemania?', ['París', 'Roma', 'Berlín', 'Madrid'], 2, 'Geografía', 10);
    expect(q.getCorrectAnswer()).toBe('Berlín');
  });

  test('getPoints retorna puntos base para respuesta correcta sin bonificación', () => {
    const q = new Question('Q004', '¿Test?', ['A', 'B', 'C', 'D'], 0, 'General', 15);
    expect(q.getPoints(true, false)).toBe(15);
  });

  test('getPoints retorna 0 para respuesta incorrecta', () => {
    const q = new Question('Q005', '¿Test?', ['A', 'B', 'C', 'D'], 0, 'General', 15);
    expect(q.getPoints(false, false)).toBe(0);
  });

  test('getPoints aplica bonificación de 1.5x por racha activa', () => {
    const q = new Question('Q006', '¿Test?', ['A', 'B', 'C', 'D'], 0, 'General', 20);
    expect(q.getPoints(true, true)).toBe(30);
  });

  test('recordAttempt incrementa contadores', () => {
    const q = new Question('Q007', '¿Test?', ['A', 'B'], 0, 'General', 10);
    q.recordAttempt(true);
    q.recordAttempt(false);
    expect(q.timesAnswered).toBe(2);
    expect(q.timesCorrect).toBe(1);
  });

  test('getSuccessRate retorna porcentaje de aciertos', () => {
    const q = new Question('Q008', '¿Test?', ['A', 'B'], 0, 'General', 10);
    q.recordAttempt(true);
    q.recordAttempt(true);
    q.recordAttempt(false);
    expect(q.getSuccessRate()).toBeCloseTo(66.67, 1);
  });

  test('getSuccessRate retorna 0 sin intentos', () => {
    const q = new Question('Q009', '¿Test?', ['A', 'B'], 0, 'General', 10);
    expect(q.getSuccessRate()).toBe(0);
  });

  test('getFiftyFiftyOptions retorna la opción correcta y una incorrecta', () => {
    const q = new Question('Q010', '¿2+2?', ['3', '4', '5', '6'], 1, 'Matemáticas', 5);
    const opts = q.getFiftyFiftyOptions();
    expect(opts).toHaveLength(2);
    expect(opts).toContain('4');
  });
});

describe('Player', () => {
  test('crea un jugador con propiedades correctas', () => {
    const p = new Player('P001', 'Sofía');
    expect(p.id).toBe('P001');
    expect(p.name).toBe('Sofía');
    expect(p.score).toBe(0);
    expect(p.streak).toBe(0);
    expect(p.bestStreak).toBe(0);
    expect(p.answers).toEqual([]);
    expect(p.lifelines).toEqual({ skip: 1, fiftyFifty: 1, hint: 1 });
  });

  test('addScore incrementa el puntaje', () => {
    const p = new Player('P002', 'Luis');
    p.addScore(20);
    p.addScore(15);
    expect(p.score).toBe(35);
  });

  test('recordAnswer con respuesta correcta aumenta racha y actualiza bestStreak', () => {
    const p = new Player('P003', 'Ana');
    p.recordAnswer('Q001', true, 10, 'Geografía');
    p.recordAnswer('Q002', true, 10, 'Geografía');
    p.recordAnswer('Q003', true, 10, 'Matemáticas');
    expect(p.streak).toBe(3);
    expect(p.bestStreak).toBe(3);
  });

  test('recordAnswer con respuesta incorrecta resetea racha pero mantiene bestStreak', () => {
    const p = new Player('P004', 'Carlos');
    p.recordAnswer('Q001', true, 10, 'Geografía');
    p.recordAnswer('Q002', true, 10, 'Geografía');
    p.recordAnswer('Q003', false, 0, 'Matemáticas');
    expect(p.streak).toBe(0);
    expect(p.bestStreak).toBe(2);
  });

  test('hasStreak retorna true con racha de 3 o más', () => {
    const p = new Player('P005', 'Pedro');
    p.recordAnswer('Q001', true, 10, 'G');
    p.recordAnswer('Q002', true, 10, 'G');
    p.recordAnswer('Q003', true, 10, 'G');
    expect(p.hasStreak()).toBe(true);
  });

  test('hasStreak retorna false con racha menor a 3', () => {
    const p = new Player('P006', 'Marta');
    p.recordAnswer('Q001', true, 10, 'G');
    p.recordAnswer('Q002', true, 10, 'G');
    expect(p.hasStreak()).toBe(false);
  });

  test('useLifeline skip decrementa lifeline y retorna true', () => {
    const p = new Player('P007', 'Rosa');
    const result = p.useLifeline('skip');
    expect(result).toBe(true);
    expect(p.lifelines.skip).toBe(0);
  });

  test('useLifeline retorna false si no quedan usos', () => {
    const p = new Player('P008', 'Juan');
    p.useLifeline('hint');
    expect(p.useLifeline('hint')).toBe(false);
  });

  test('getAccuracy retorna porcentaje de aciertos', () => {
    const p = new Player('P009', 'Elena');
    p.recordAnswer('Q001', true, 10, 'G');
    p.recordAnswer('Q002', false, 0, 'G');
    p.recordAnswer('Q003', true, 10, 'G');
    expect(p.getAccuracy()).toBeCloseTo(66.67, 1);
  });

  test('getAccuracy retorna 0 sin respuestas', () => {
    const p = new Player('P010', 'Tomás');
    expect(p.getAccuracy()).toBe(0);
  });

  test('getAnswersByCategory agrupa respuestas por categoría', () => {
    const p = new Player('P011', 'Lucía');
    p.recordAnswer('Q001', true, 10, 'Geografía');
    p.recordAnswer('Q002', false, 0, 'Matemáticas');
    p.recordAnswer('Q003', true, 10, 'Geografía');
    const byCategory = p.getAnswersByCategory();
    expect(byCategory['Geografía']).toHaveLength(2);
    expect(byCategory['Matemáticas']).toHaveLength(1);
  });

  test('getBonusPoints retorna solo puntos con bonificación (>= puntos base)', () => {
    const p = new Player('P012', 'Pablo');
    p.recordAnswer('Q001', true, 15, 'G');
    p.recordAnswer('Q002', true, 10, 'G');
    p.recordAnswer('Q003', true, 15, 'G');
    const bonus = p.getBonusPoints(10);
    expect(bonus).toBe(30);
  });

  test('getSummary incluye nombre y puntaje', () => {
    const p = new Player('P013', 'Lucía');
    p.addScore(50);
    const summary = p.getSummary();
    expect(summary).toContain('Lucía');
    expect(summary).toContain('50');
  });
});

describe('QuizGame', () => {
  let game;
  let q1, q2, q3, q4;

  beforeEach(() => {
    game = new QuizGame('Trivia Masters', 3);
    q1 = new Question('Q001', '¿Capital de Francia?', ['Madrid', 'París', 'Roma', 'Berlín'], 1, 'Geografía', 10);
    q2 = new Question('Q002', '¿2+2?', ['3', '4', '5', '6'], 1, 'Matemáticas', 5);
    q3 = new Question('Q003', '¿Capital de Italia?', ['Roma', 'Milán', 'Venecia', 'Florencia'], 0, 'Geografía', 10);
    q4 = new Question('Q004', '¿3*3?', ['6', '8', '9', '12'], 2, 'Matemáticas', 5);
  });

  test('crea el juego con propiedades correctas', () => {
    expect(game.name).toBe('Trivia Masters');
    expect(game.maxPlayers).toBe(3);
    expect(game.questions).toEqual([]);
    expect(game.players).toEqual([]);
    expect(game.currentQuestionIndex).toBe(0);
    expect(game.status).toBe('waiting');
  });

  test('addQuestion agrega pregunta', () => {
    game.addQuestion(q1);
    expect(game.questions).toHaveLength(1);
  });

  test('addQuestion no agrega duplicados', () => {
    game.addQuestion(q1);
    game.addQuestion(q1);
    expect(game.questions).toHaveLength(1);
  });

  test('addPlayer agrega jugador', () => {
    const p = new Player('P001', 'Sofía');
    game.addPlayer(p);
    expect(game.players).toHaveLength(1);
  });

  test('addPlayer no agrega duplicados', () => {
    const p = new Player('P001', 'Sofía');
    game.addPlayer(p);
    game.addPlayer(p);
    expect(game.players).toHaveLength(1);
  });

  test('addPlayer falla si se supera el máximo', () => {
    game.addPlayer(new Player('P001', 'A'));
    game.addPlayer(new Player('P002', 'B'));
    game.addPlayer(new Player('P003', 'C'));
    const result = game.addPlayer(new Player('P004', 'D'));
    expect(result.success).toBe(false);
    expect(game.players).toHaveLength(3);
  });

  test('startGame cambia estado a playing', () => {
    game.addQuestion(q1);
    game.addPlayer(new Player('P001', 'Sofía'));
    const result = game.startGame();
    expect(result.success).toBe(true);
    expect(game.status).toBe('playing');
  });

  test('startGame falla sin preguntas', () => {
    game.addPlayer(new Player('P001', 'Sofía'));
    const result = game.startGame();
    expect(result.success).toBe(false);
  });

  test('startGame falla sin jugadores', () => {
    game.addQuestion(q1);
    const result = game.startGame();
    expect(result.success).toBe(false);
  });

  test('getCurrentQuestion retorna la pregunta actual', () => {
    game.addQuestion(q1);
    game.addQuestion(q2);
    game.addPlayer(new Player('P001', 'Sofía'));
    game.startGame();
    expect(game.getCurrentQuestion()).toBe(q1);
  });

  test('submitAnswer con respuesta correcta otorga puntos', () => {
    game.addQuestion(q1);
    const p = new Player('P001', 'Sofía');
    game.addPlayer(p);
    game.startGame();
    const result = game.submitAnswer('P001', 1);
    expect(result.correct).toBe(true);
    expect(p.score).toBe(10);
  });

  test('submitAnswer con respuesta incorrecta no otorga puntos', () => {
    game.addQuestion(q1);
    const p = new Player('P001', 'Sofía');
    game.addPlayer(p);
    game.startGame();
    const result = game.submitAnswer('P001', 0);
    expect(result.correct).toBe(false);
    expect(p.score).toBe(0);
  });

  test('submitAnswer avanza a la siguiente pregunta', () => {
    game.addQuestion(q1);
    game.addQuestion(q2);
    const p = new Player('P001', 'Sofía');
    game.addPlayer(p);
    game.startGame();
    game.submitAnswer('P001', 1);
    expect(game.currentQuestionIndex).toBe(1);
  });

  test('submitAnswer aplica bonificación de racha', () => {
    game.addQuestion(q1);
    game.addQuestion(q2);
    game.addQuestion(q3);
    game.addQuestion(q4);
    const p = new Player('P001', 'Sofía');
    game.addPlayer(p);
    game.startGame();
    game.submitAnswer('P001', 1);
    game.submitAnswer('P001', 1);
    game.submitAnswer('P001', 0);
    const result = game.submitAnswer('P001', 2);
    expect(result.pointsEarned).toBe(7.5);
  });

  test('endGame cambia estado a finished y retorna ranking', () => {
    game.addQuestion(q1);
    const p1 = new Player('P001', 'Sofía');
    const p2 = new Player('P002', 'Luis');
    game.addPlayer(p1);
    game.addPlayer(p2);
    game.startGame();
    p1.addScore(50);
    p2.addScore(30);
    const result = game.endGame();
    expect(game.status).toBe('finished');
    expect(result.ranking[0].player.id).toBe('P001');
    expect(result.ranking[1].player.id).toBe('P002');
  });

  test('getLeaderboard retorna jugadores ordenados por puntaje descendente', () => {
    const p1 = new Player('P001', 'Sofía');
    const p2 = new Player('P002', 'Luis');
    const p3 = new Player('P003', 'Ana');
    p1.addScore(100);
    p2.addScore(50);
    p3.addScore(75);
    game.addPlayer(p1);
    game.addPlayer(p2);
    game.addPlayer(p3);
    const lb = game.getLeaderboard();
    expect(lb[0].player.id).toBe('P001');
    expect(lb[1].player.id).toBe('P003');
    expect(lb[2].player.id).toBe('P002');
  });

  test('getQuestionsByCategory filtra preguntas por categoría', () => {
    game.addQuestion(q1);
    game.addQuestion(q2);
    game.addQuestion(q3);
    game.addQuestion(q4);
    const geo = game.getQuestionsByCategory('Geografía');
    expect(geo).toHaveLength(2);
  });

  test('getStats retorna estadísticas correctas', () => {
    game.addQuestion(q1);
    game.addQuestion(q2);
    game.addQuestion(q3);
    const p1 = new Player('P001', 'Sofía');
    const p2 = new Player('P002', 'Luis');
    p1.addScore(60);
    p2.addScore(40);
    game.addPlayer(p1);
    game.addPlayer(p2);
    const stats = game.getStats();
    expect(stats.totalQuestions).toBe(3);
    expect(stats.totalPlayers).toBe(2);
    expect(stats.averageScore).toBe(50);
    expect(stats.highestScore).toBe(60);
  });

  test('getCategoryStats retorna puntos totales por categoría', () => {
    game.addQuestion(q1);
    game.addQuestion(q2);
    game.addQuestion(q3);
    game.addQuestion(q4);
    const cs = game.getCategoryStats();
    expect(cs['Geografía'].totalPoints).toBe(20);
    expect(cs['Matemáticas'].totalPoints).toBe(10);
    expect(cs['Geografía'].count).toBe(2);
  });

  test('getAverageAccuracy retorna precisión media de todos los jugadores', () => {
    const p1 = new Player('P001', 'Sofía');
    const p2 = new Player('P002', 'Luis');
    p1.recordAnswer('Q001', true, 10, 'G');
    p1.recordAnswer('Q002', true, 10, 'G');
    p2.recordAnswer('Q003', false, 0, 'G');
    p2.recordAnswer('Q004', true, 10, 'G');
    game.addPlayer(p1);
    game.addPlayer(p2);
    expect(game.getAverageAccuracy()).toBeCloseTo(75);
  });

  test('getHardestQuestion retorna la pregunta con menor tasa de aciertos', () => {
    game.addQuestion(q1);
    game.addQuestion(q2);
    q1.recordAttempt(true);
    q1.recordAttempt(true);
    q2.recordAttempt(false);
    q2.recordAttempt(false);
    q2.recordAttempt(true);
    const hard = game.getHardestQuestion();
    expect(hard.id).toBe('Q002');
  });

  test('getPlayerRank retorna posición del jugador en el ranking', () => {
    const p1 = new Player('P001', 'A');
    const p2 = new Player('P002', 'B');
    const p3 = new Player('P003', 'C');
    p1.addScore(100);
    p2.addScore(60);
    p3.addScore(80);
    game.addPlayer(p1);
    game.addPlayer(p2);
    game.addPlayer(p3);
    expect(game.getPlayerRank('P002')).toBe(3);
    expect(game.getPlayerRank('P001')).toBe(1);
  });
});
