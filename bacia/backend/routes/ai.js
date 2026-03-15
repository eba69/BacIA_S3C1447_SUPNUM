const express = require('express');
const ra = express.Router();
const { chat, getHistory, clearHistory } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');
ra.post('/chat', protect, chat);
ra.get('/history', protect, getHistory);
ra.delete('/history', protect, clearHistory);
module.exports = ra;
