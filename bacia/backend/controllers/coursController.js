const { Cours } = require('../models/index');
const { Op } = require('sequelize');

exports.getAllCours = async (req, res) => {
  try {
    const { matiere, serie } = req.query;
    const where = { actif: true };
    if (matiere) where.matiere = matiere;
    if (serie) where.serie = { [Op.like]: `%${serie}%` };
    const cours = await Cours.findAll({ where, order: [['matiere', 'ASC'], ['ordre', 'ASC']] });
    res.json({ cours });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.getCoursById = async (req, res) => {
  try {
    const cours = await Cours.findByPk(req.params.id);
    if (!cours) return res.status(404).json({ message: 'Cours introuvable' });
    res.json({ cours });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.createCours = async (req, res) => {
  try {
    const cours = await Cours.create(req.body);
    res.status(201).json({ cours });
  } catch (err) {
    res.status(500).json({ message: 'Erreur creation', error: err.message });
  }
};

exports.updateCours = async (req, res) => {
  try {
    await Cours.update(req.body, { where: { id: req.params.id } });
    const updated = await Cours.findByPk(req.params.id);
    res.json({ cours: updated });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.deleteCours = async (req, res) => {
  try {
    await Cours.update({ actif: false }, { where: { id: req.params.id } });
    res.json({ message: 'Cours desactive' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};
