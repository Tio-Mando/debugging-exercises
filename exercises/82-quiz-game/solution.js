class Question {
  constructor(id, text, options, correctIndex, category, points) {
    this.id = id;
    this.text = text;
    this.options = options;
    this.correctIndex = correctIndex;
    this.category = category;
    this.points = points;
    this.timesAnswered = 0;
    this.timesCorrect = 0;
  }

  isCorrect(answerIndex) {
    return answerIndex === this.correctIndex;
  }

  getCorrectAnswer() {
    return this.options[this.correctIndex];
  }

  getPoints(isCorrect, hasStreak) {
    if (!isCorrect) return 0;
    return hasStreak ? this.points * 1.5 : this.points;
  }

  recordAttempt(correct) {
    this.timesAnswered += 1;
    if (correct) this.timesCorrect += 1;
  }

  getSuccessRate() {
    if (this.timesAnswered === 0) return 0;
    return (this.timesCorrect / this.timesAnswered) * 100;
  }

  getFiftyFiftyOptions() {
    const wrongOptions = this.options.filter((_, idx) => idx !== this.correctIndex);
    const randomWrong = wrongOptions[Math.floor(Math.random() * wrongOptions.length)];
    const result = [this.getCorrectAnswer(), randomWrong];
    return result.sort(() => Math.random() - 0.5);
  }

  getSummary() {
    return `[${this.id}] ${this.text} | Categoría: ${this.category} | Puntos: ${this.points} | Tasa de acierto: ${this.getSuccessRate().toFixed(1)}%`;
  }
}

class Player {
  constructor(id, name) {
    this.id = id;
    this.name = name;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.answers = [];
    this.lifelines = { skip: 1, fiftyFifty: 1, hint: 1 };
  }

  addScore(points) {
    this.score += points;
  }

  recordAnswer(questionId, correct, pointsEarned, category) {
    this.answers.push({ questionId, correct, pointsEarned, category });
    if (correct) {
      this.streak += 1;
      if (this.streak > this.bestStreak) {
        this.bestStreak = this.streak;
      }
    } else {
      this.streak = 0;
    }
  }

  hasStreak() {
    return this.streak >= 3;
  }

  useLifeline(type) {
    if (this.lifelines[type] <= 0) return false;
    this.lifelines[type] -= 1;
    return true;
  }

  getAccuracy() {
    if (this.answers.length === 0) return 0;
    const correct = this.answers.filter(a => a.correct).length;
    return (correct / this.answers.length) * 100;
  }

  getAnswersByCategory() {
    return this.answers.reduce((acc, answer) => {
      if (!acc[answer.category]) acc[answer.category] = [];
      acc[answer.category].push(answer);
      return acc;
    }, {});
  }

  getBonusPoints(basePoints) {
    return this.answers
      .filter(a => a.pointsEarned > basePoints)
      .reduce((sum, a) => sum + a.pointsEarned, 0);
  }

  getSummary() {
    return `[${this.id}] ${this.name} | Puntaje: ${this.score} | Precisión: ${this.getAccuracy().toFixed(1)}% | Racha actual: ${this.streak} | Mejor racha: ${this.bestStreak}`;
  }
}

class QuizGame {
  constructor(name, maxPlayers) {
    this.name = name;
    this.maxPlayers = maxPlayers;
    this.questions = [];
    this.players = [];
    this.currentQuestionIndex = 0;
    this.status = 'waiting';
  }

  addQuestion(question) {
    const exists = this.questions.some(q => q.id === question.id);
    if (!exists) this.questions.push(question);
  }

  addPlayer(player) {
    if (this.players.length >= this.maxPlayers) {
      return { success: false, reason: 'Se alcanzó el número máximo de jugadores' };
    }
    const exists = this.players.some(p => p.id === player.id);
    if (!exists) this.players.push(player);
    return { success: true };
  }

  findPlayerById(id) {
    return this.players.find(p => p.id === id) || null;
  }

  startGame() {
    if (this.questions.length === 0) {
      return { success: false, reason: 'No hay preguntas disponibles' };
    }
    if (this.players.length === 0) {
      return { success: false, reason: 'No hay jugadores registrados' };
    }
    this.status = 'playing';
    this.currentQuestionIndex = 0;
    return { success: true, message: `¡El juego "${this.name}" ha comenzado!` };
  }

  getCurrentQuestion() {
    return this.questions[this.currentQuestionIndex] || null;
  }

  submitAnswer(playerId, answerIndex) {
    const player = this.findPlayerById(playerId);
    if (!player) return { success: false, reason: 'Jugador no encontrado' };

    const question = this.getCurrentQuestion();
    if (!question) return { success: false, reason: 'No hay pregunta activa' };

    const correct = question.isCorrect(answerIndex);
    const streakActive = player.hasStreak();
    const pointsEarned = question.getPoints(correct, streakActive);

    question.recordAttempt(correct);
    player.recordAnswer(question.id, correct, pointsEarned, question.category);
    if (correct) player.addScore(pointsEarned);

    this.currentQuestionIndex += 1;

    if (this.currentQuestionIndex >= this.questions.length) {
      this.status = 'finished';
    }

    return {
      success: true,
      correct,
      pointsEarned,
      correctAnswer: question.getCorrectAnswer(),
    };
  }

  endGame() {
    this.status = 'finished';
    const ranking = this.getLeaderboard();
    return { status: 'finished', ranking };
  }

  getLeaderboard() {
    return [...this.players]
      .sort((a, b) => b.score - a.score)
      .map((player, index) => ({ position: index + 1, player, score: player.score }));
  }

  getPlayerRank(playerId) {
    const leaderboard = this.getLeaderboard();
    const entry = leaderboard.find(e => e.player.id === playerId);
    return entry ? entry.position : null;
  }

  getQuestionsByCategory(category) {
    return this.questions.filter(q => q.category === category);
  }

  getStats() {
    const totalQuestions = this.questions.length;
    const totalPlayers = this.players.length;
    const averageScore = totalPlayers === 0
      ? 0
      : this.players.reduce((sum, p) => sum + p.score, 0) / totalPlayers;
    const highestScore = totalPlayers === 0
      ? 0
      : Math.max(...this.players.map(p => p.score));
    return { totalQuestions, totalPlayers, averageScore, highestScore };
  }

  getCategoryStats() {
    return this.questions.reduce((acc, q) => {
      if (!acc[q.category]) {
        acc[q.category] = { count: 0, totalPoints: 0 };
      }
      acc[q.category].count += 1;
      acc[q.category].totalPoints += q.points;
      return acc;
    }, {});
  }

  getAverageAccuracy() {
    if (this.players.length === 0) return 0;
    const total = this.players.reduce((sum, p) => sum + p.getAccuracy(), 0);
    return total / this.players.length;
  }

  getHardestQuestion() {
    const answered = this.questions.filter(q => q.timesAnswered > 0);
    if (answered.length === 0) return null;
    return answered.reduce((hardest, q) =>
      q.getSuccessRate() < hardest.getSuccessRate() ? q : hardest,
      answered[0]
    );
  }
}

module.exports = { Question, Player, QuizGame };
