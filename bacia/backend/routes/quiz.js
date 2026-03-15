const express = require('express');
const rq = express.Router();
const { getQuiz, submitAnswer, createQuiz, getStats } = require('../controllers/quizController');
const { protect, adminOnly } = require('../middleware/auth');
rq.get('/', protect, getQuiz);
rq.post('/answer', protect, submitAnswer);
rq.get('/stats', protect, getStats);
rq.post('/', protect, adminOnly, createQuiz);
module.exports = rq;
