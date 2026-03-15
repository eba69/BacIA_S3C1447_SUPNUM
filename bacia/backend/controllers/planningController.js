const { Planning, Progress } = require('../models/index');
const { Op } = require('sequelize');

exports.getPlanning = async (req, res) => {
  try {
    const { debut, fin } = req.query;
    const where = { userId: req.user.id };
    if (debut && fin) {
      where.dateDebut = { [Op.between]: [new Date(debut), new Date(fin)] };
    }
    const events = await Planning.findAll({ where, order: [['dateDebut', 'ASC']] });
    res.json({ events });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const event = await Planning.create({ ...req.body, userId: req.user.id });
    res.status(201).json({ event });
  } catch (err) {
    res.status(500).json({ message: 'Erreur creation', error: err.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    await Planning.update(req.body, { where: { id: req.params.id, userId: req.user.id } });
    const updated = await Planning.findByPk(req.params.id);
    res.json({ event: updated });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    await Planning.destroy({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ message: 'Evenement supprime' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.getPerformances = async (req, res) => {
  try {
    const userId = req.user.id;
    const total = await Progress.count({ where: { userId, type: 'quiz' } });
    const corrects = await Progress.count({ where: { userId, type: 'quiz', correct: true } });

    const parMatiere = await Progress.findAll({
      where: { userId, type: 'quiz' },
      attributes: ['correct'],
      include: [],
    });

    res.json({
      total,
      corrects,
      tauxReussite: total > 0 ? Math.round((corrects / total) * 100) : 0,
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};
