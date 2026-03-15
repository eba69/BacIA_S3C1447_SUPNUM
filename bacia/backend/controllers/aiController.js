const { ChatHistory } = require('../models/index');
const User = require('../models/User');
const { runAIPipeline } = require('../services/aiPipeline');

exports.chat = async (req, res) => {
  try {
    const { message, matiere, historique = [] } = req.body;
    const userId = req.user.id;
    const apiKey = process.env.GROQ_API_KEY;

    // Validation
    if (!message || message.trim().length === 0) {
      return res.status(400).json({ type: 'text', message: 'Message vide.' });
    }

    // Cle API manquante
    if (!apiKey || apiKey === 'your_key_here' || apiKey === 'YOUR-API-KEY') {
      return res.json({
        type: 'text',
        message: 'Cle GROQ_API_KEY manquante dans .env. Obtenez une cle gratuite sur console.groq.com'
      });
    }

    // Sauvegarder message utilisateur
    await ChatHistory.create({ userId, role: 'user', message: message.trim(), matiere }).catch(() => {});

    // Charger profil utilisateur pour personnalisation
    const userProfile = await User.findByPk(userId, {
      attributes: ['nom', 'prenom', 'serie', 'niveau']
    }).catch(() => null);

    // Preparer historique pour le pipeline
    const conversationHistory = historique.slice(-8).map(h => ({
      role: h.role === 'assistant' ? 'assistant' : 'user',
      content: String(h.message || h.content || '').trim(),
      message: String(h.message || h.content || '').trim(),
    })).filter(h => h.content);

    // Lancer le pipeline IA complet
    const result = await runAIPipeline(
      message.trim(),
      userProfile,
      conversationHistory,
      apiKey
    );

    // Mettre a jour matiere si detectee
    const finalMatiere = matiere || result.metadata?.detectedMatiere || null;

    // Sauvegarder reponse IA
    await ChatHistory.create({
      userId,
      role: 'assistant',
      message: result.message,
      matiere: finalMatiere,
    }).catch(() => {});

    // Reponse enrichie au frontend
    res.json({
      type: result.type,
      message: result.message,
      mindmap: result.mindmap || null,
      fiche: result.fiche || null,
      matiere: finalMatiere,
      metadata: {
        processingMs: result.metadata?.processingMs,
        detectedMatiere: result.metadata?.detectedMatiere,
        detectedChapitre: result.metadata?.detectedChapitre,
        requestType: result.metadata?.requestType,
      },
    });

  } catch (err) {
    console.error('[AI Controller Error]', err.message);
    res.status(500).json({
      type: 'text',
      message: 'Erreur IA: ' + err.message
    });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await ChatHistory.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'ASC']],
      limit: 50,
    });
    res.json({ history });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.clearHistory = async (req, res) => {
  try {
    await ChatHistory.destroy({ where: { userId: req.user.id } });
    res.json({ message: 'Historique efface' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const total = await ChatHistory.count({ where: { userId: req.user.id, role: 'user' } });
    res.json({ totalQuestions: total });
  } catch (err) {
    res.status(500).json({ message: 'Erreur', error: err.message });
  }
};
