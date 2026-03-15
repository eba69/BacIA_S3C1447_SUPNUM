const { Quiz, Progress } = require('../models/index');
const User = require('../models/User');

exports.getQuiz = async (req, res) => {
  try {
    const { matiere, difficulte, limit = 10 } = req.query;
    const where = {};
    if (matiere) where.matiere = matiere;
    if (difficulte) where.difficulte = difficulte;
    const quiz = await Quiz.findAll({ where, limit: parseInt(limit), order: [['id', 'ASC']] });
    res.json({ quiz });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.submitAnswer = async (req, res) => {
  try {
    const { quizId, reponseChoisie, tempsSecondes } = req.body;
    const quiz = await Quiz.findByPk(quizId);
    if (!quiz) return res.status(404).json({ message: 'Question introuvable' });

    const correct = quiz.reponseCorrecte === reponseChoisie;

    await Progress.create({
      userId: req.user.id,
      quizId,
      type: 'quiz',
      reponseChoisie,
      correct,
      tempsSecondes,
      score: correct ? 1 : 0,
      termine: true,
    });

    if (correct) {
      await User.increment('points', { by: 10, where: { id: req.user.id } });
    }

    res.json({
      correct,
      reponseCorrecte: quiz.reponseCorrecte,
      explication: quiz.explication,
      pointsGagnes: correct ? 10 : 0,
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.createQuiz = async (req, res) => {
  try {
    const q = await Quiz.create(req.body);
    res.status(201).json({ quiz: q });
  } catch (err) {
    res.status(500).json({ message: 'Erreur creation', error: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const total = await Progress.count({ where: { userId: req.user.id, type: 'quiz' } });
    const corrects = await Progress.count({ where: { userId: req.user.id, type: 'quiz', correct: true } });
    const user = await User.findByPk(req.user.id);
    res.json({ total, corrects, tauxReussite: total > 0 ? Math.round((corrects / total) * 100) : 0, points: user.points });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};
