const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cours = sequelize.define('Cours', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titre: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT },
  matiere: { type: DataTypes.ENUM('Maths', 'Physique', 'Sciences Naturelles'), allowNull: false },
  serie: { type: DataTypes.ENUM('C', 'D', 'C,D'), defaultValue: 'C,D' },
  contenu: { type: DataTypes.TEXT('long') },
  resume: { type: DataTypes.TEXT },
  dureeMin: { type: DataTypes.INTEGER, defaultValue: 30 },
  ordre: { type: DataTypes.INTEGER, defaultValue: 0 },
  actif: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'cours', timestamps: true });

const Quiz = sequelize.define('Quiz', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  question: { type: DataTypes.TEXT, allowNull: false },
  optionA: { type: DataTypes.STRING(500), allowNull: false },
  optionB: { type: DataTypes.STRING(500), allowNull: false },
  optionC: { type: DataTypes.STRING(500) },
  optionD: { type: DataTypes.STRING(500) },
  reponseCorrecte: { type: DataTypes.ENUM('A', 'B', 'C', 'D'), allowNull: false },
  explication: { type: DataTypes.TEXT },
  matiere: { type: DataTypes.ENUM('Maths', 'Physique', 'Sciences Naturelles'), allowNull: false },
  difficulte: { type: DataTypes.ENUM('Facile', 'Moyen', 'Difficile'), defaultValue: 'Moyen' },
  annee: { type: DataTypes.INTEGER },
  coursId: { type: DataTypes.INTEGER, references: { model: 'cours', key: 'id' } },
}, { tableName: 'quiz', timestamps: true });

const Progress = sequelize.define('Progress', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  coursId: { type: DataTypes.INTEGER },
  quizId: { type: DataTypes.INTEGER },
  type: { type: DataTypes.ENUM('cours', 'quiz'), allowNull: false },
  score: { type: DataTypes.FLOAT },
  reponseChoisie: { type: DataTypes.ENUM('A', 'B', 'C', 'D') },
  correct: { type: DataTypes.BOOLEAN },
  tempsSecondes: { type: DataTypes.INTEGER },
  termine: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'progress', timestamps: true });

const Planning = sequelize.define('Planning', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  titre: { type: DataTypes.STRING(200), allowNull: false },
  matiere: { type: DataTypes.ENUM('Maths', 'Physique', 'Sciences Naturelles') },
  dateDebut: { type: DataTypes.DATE, allowNull: false },
  dateFin: { type: DataTypes.DATE },
  dureeMin: { type: DataTypes.INTEGER, defaultValue: 60 },
  notes: { type: DataTypes.TEXT },
  termine: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'planning', timestamps: true });

const ChatHistory = sequelize.define('ChatHistory', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  role: { type: DataTypes.ENUM('user', 'assistant'), allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false },
  matiere: { type: DataTypes.STRING(50) },
}, { tableName: 'chat_history', timestamps: true });

module.exports = { Cours, Quiz, Progress, Planning, ChatHistory };
