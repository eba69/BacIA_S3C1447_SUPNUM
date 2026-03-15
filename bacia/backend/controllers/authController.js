const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

exports.register = async (req, res) => {
  try {
    const { nom, prenom, email, password, serie, niveau } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email deja utilise' });
    const user = await User.create({ nom, prenom, email, password, serie, niveau });
    const token = signToken(user.id);
    res.status(201).json({
      token,
      user: { id: user.id, nom: user.nom, prenom: user.prenom, email: user.email, serie: user.serie, niveau: user.niveau, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    const token = signToken(user.id);
    res.json({
      token,
      user: { id: user.id, nom: user.nom, prenom: user.prenom, email: user.email, serie: user.serie, niveau: user.niveau, role: user.role, points: user.points }
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

exports.getMe = async (req, res) => {
  res.json({ user: req.user });
};

exports.updateProfile = async (req, res) => {
  try {
    const { nom, prenom, serie, niveau } = req.body;
    await User.update({ nom, prenom, serie, niveau }, { where: { id: req.user.id } });
    const updated = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
    res.json({ user: updated });
  } catch (err) {
    res.status(500).json({ message: 'Erreur mise a jour', error: err.message });
  }
};
