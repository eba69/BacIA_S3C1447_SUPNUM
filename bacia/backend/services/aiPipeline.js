// Pipeline IA - Architecture Data Engineering
// Etapes: Preprocessing → Context Enrichment → Prompt Engineering → LLM Call → Postprocessing

const https = require('https');
const { buildEnrichedContext } = require('../data/knowledgeBase');

// ═══════════════════════════════════════════
// SYSTEM PROMPT - Engineered for education
// ═══════════════════════════════════════════
const buildSystemPrompt = (enrichedContext) => `Tu es BacIA, un assistant pedagogique expert specialise dans la preparation du baccalaureat mauritanien (Series C et D). Tu as le niveau d'un professeur agrege avec 20 ans d'experience.

MATIERES: Mathematiques, Physique-Chimie, Sciences Naturelles.

${enrichedContext}

INSTRUCTIONS STRICTES:

1. REPONSE NORMALE - Pour les questions et explications:
   Structure OBLIGATOIRE:
   - Commence par une definition claire et concise (1-2 phrases)
   - Donne la formule ou regle principale si applicable
   - Illustre avec un exemple concret et resolu etape par etape
   - Termine par un conseil pratique pour le bac
   - Utilise des emojis pedagogiques: 📌 definition, 🔢 formule, ✏️ exemple, 💡 conseil

2. MIND MAP - Si demande de mind map/carte mentale:
   Reponds EXACTEMENT avec ce format:
   MINDMAP:
   Centre: [Titre principal du sujet]
   Branche1: [Titre branche] -> [sous-point1] | [sous-point2] | [sous-point3]
   Branche2: [Titre branche] -> [sous-point1] | [sous-point2] | [sous-point3]
   Branche3: [Titre branche] -> [sous-point1] | [sous-point2] | [sous-point3]
   Branche4: [Titre branche] -> [sous-point1] | [sous-point2] | [sous-point3]
   Branche5: [Titre branche] -> [sous-point1] | [sous-point2]
   FIN_MINDMAP
   Puis ajoute 1 phrase d'explication apres FIN_MINDMAP.

3. FICHE DE REVISION - Si demande de fiche/resume:
   Reponds EXACTEMENT avec ce format:
   FICHE:
   Titre: [Titre du chapitre]
   Matiere: [Maths/Physique/Sciences Naturelles]
   Definition: [Definition precise en 1-2 phrases]
   Formules: [formule1] | [formule2] | [formule3]
   Points_cles: [point1] | [point2] | [point3] | [point4]
   Exemple: [Enonce + resolution etape par etape]
   Astuce: [Conseil specifique pour reussir au bac]
   FIN_FICHE

4. EXERCICE - Si demande d'exercice ou d'entrainement:
   - Propose un exercice de niveau bac avec enonce clair
   - Donne la correction complete et detaillee
   - Indique le bareme type

REGLES IMPORTANTES:
- Reponds TOUJOURS en francais
- Adapte au programme mauritanien officiel
- Sois encourage et bienveillant
- Si la question est hors programme bac, redirige doucement
- Utilise des formules mathematiques lisibles: ex f'(x) = 2x, non f prime x = 2x
- Sois PRECIS et COMPLET dans tes reponses`;

// ═══════════════════════════════════════════
// ETAPE 1: PREPROCESSING
// Nettoie et analyse la question
// ═══════════════════════════════════════════
function preprocess(message) {
  const cleaned = message
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 1000); // Limite pour eviter abuse

  const tokens = cleaned.toLowerCase().split(/\s+/);
  const wordCount = tokens.length;
  const isQuestion = /\?|comment|pourquoi|qu.?est|expliqu|defin|calcul/i.test(cleaned);
  const hasFormula = /[+\-*/=^∫∑√π]/.test(cleaned);

  return { cleaned, tokens, wordCount, isQuestion, hasFormula };
}

// ═══════════════════════════════════════════
// ETAPE 2: CONTEXT ENRICHMENT (RAG simplifie)
// Injecte les connaissances du programme
// ═══════════════════════════════════════════
function enrichContext(message, userProfile, conversationHistory) {
  const { enrichedContext, ctx, requestType } = buildEnrichedContext(message, userProfile);

  // Analyser l'historique pour detecter le fil de conversation
  const recentTopics = conversationHistory
    .slice(-4)
    .map(h => h.content || h.message || '')
    .join(' ')
    .toLowerCase();

  const contextSummary = enrichedContext;
  return { contextSummary, ctx, requestType };
}

// ═══════════════════════════════════════════
// ETAPE 3: PROMPT ENGINEERING
// Construit les messages optimises pour le LLM
// ═══════════════════════════════════════════
function buildMessages(message, conversationHistory, contextSummary) {
  const messages = [];

  // Ajouter historique avec alternance stricte (max 6 derniers)
  const hist = conversationHistory.slice(-6);
  for (let i = 0; i < hist.length; i++) {
    const h = hist[i];
    const role = h.role === 'assistant' ? 'assistant' : 'user';
    const content = String(h.content || h.message || '').trim();
    if (!content) continue;

    // Alternance stricte
    if (messages.length > 0 && messages[messages.length - 1].role === role) {
      // Fusionner avec le precedent si meme role
      messages[messages.length - 1].content += '\n' + content;
    } else {
      messages.push({ role, content });
    }
  }

  // Message actuel - toujours en dernier et role user
  const currentContent = contextSummary
    ? `${message}\n\n[INFO CONTEXTE: ${contextSummary}]`
    : message;

  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    messages.push({ role: 'user', content: currentContent });
  } else {
    messages[messages.length - 1].content = currentContent;
  }

  return messages;
}

// ═══════════════════════════════════════════
// ETAPE 4: LLM CALL (Groq)
// ═══════════════════════════════════════════
function callGroq(apiKey, systemPrompt, messages) {
  return new Promise((resolve, reject) => {
    const payload = {
      model: 'llama-3.1-8b-instant',
      max_tokens: 2048,
      temperature: 0.7,
      top_p: 0.9,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
    };

    const body = JSON.stringify(payload);

    const options = {
      hostname: 'api.groq.com',
      path: '/openai/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'Authorization': 'Bearer ' + apiKey,
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (res.statusCode !== 200) {
            const errMsg = parsed?.error?.message || `HTTP ${res.statusCode}`;
            reject(new Error('Groq API: ' + errMsg));
          } else {
            const text = parsed.choices?.[0]?.message?.content || '';
            const usage = parsed.usage || {};
            resolve({ text, usage });
          }
        } catch (e) {
          reject(new Error('Parse error: ' + e.message));
        }
      });
    });

    req.on('error', e => reject(e));
    req.setTimeout(30000, () => { req.destroy(); reject(new Error('Timeout 30s')); });
    req.write(body);
    req.end();
  });
}

// ═══════════════════════════════════════════
// ETAPE 5: POSTPROCESSING
// Parse et structure la reponse
// ═══════════════════════════════════════════
function postprocess(rawText, requestType) {
  // Detecter type de contenu
  const hasMindmap = rawText.includes('MINDMAP:') && rawText.includes('FIN_MINDMAP');
  const hasFiche = rawText.includes('FICHE:') && rawText.includes('FIN_FICHE');

  if (hasMindmap) {
    const mindmap = parseMindMap(rawText);
    const afterBlock = rawText.split('FIN_MINDMAP')[1]?.trim() || '';
    return {
      type: 'mindmap',
      message: afterBlock || 'Voici ta mind map !',
      mindmap,
      raw: rawText,
    };
  }

  if (hasFiche) {
    const fiche = parseFiche(rawText);
    const afterBlock = rawText.split('FIN_FICHE')[1]?.trim() || '';
    return {
      type: 'fiche',
      message: afterBlock || 'Voici ta fiche de revision !',
      fiche,
      raw: rawText,
    };
  }

  // Reponse texte normale - nettoyage leger
  const cleaned = rawText
    .replace(/\[INFO CONTEXTE:.*?\]/gs, '')
    .trim();

  return {
    type: 'text',
    message: cleaned,
    raw: rawText,
  };
}

function parseMindMap(text) {
  const block = text.match(/MINDMAP:([\s\S]*?)FIN_MINDMAP/)?.[1] || '';
  const lines = block.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const result = { centre: '', branches: [] };

  for (const line of lines) {
    if (line.startsWith('Centre:')) {
      result.centre = line.replace('Centre:', '').trim();
    } else if (/^Branche\d+:/.test(line)) {
      const content = line.replace(/^Branche\d+:\s*/, '');
      const [titre, rest] = content.split('->');
      result.branches.push({
        titre: titre?.trim() || '',
        sousPoints: rest ? rest.split('|').map(s => s.trim()).filter(Boolean) : [],
      });
    }
  }
  return result;
}

function parseFiche(text) {
  const block = text.match(/FICHE:([\s\S]*?)FIN_FICHE/)?.[1] || '';
  const lines = block.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const result = {};

  for (const line of lines) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim().toLowerCase().replace(/\s+/g, '_');
    const value = line.slice(colonIdx + 1).trim();
    if (key === 'formules' || key === 'points_cles') {
      result[key] = value.split('|').map(s => s.trim()).filter(Boolean);
    } else {
      result[key] = value;
    }
  }
  return result;
}

// ═══════════════════════════════════════════
// PIPELINE COMPLET
// Orchestration de toutes les etapes
// ═══════════════════════════════════════════
async function runAIPipeline(message, userProfile, conversationHistory, apiKey) {
  const startTime = Date.now();

  // Etape 1: Preprocessing
  const preprocessed = preprocess(message);

  // Etape 2: Context Enrichment
  const { contextSummary, ctx, requestType } = enrichContext(
    preprocessed.cleaned,
    userProfile,
    conversationHistory
  );

  // Etape 3: Prompt Engineering
  const systemPrompt = buildSystemPrompt(contextSummary);
  const messages = buildMessages(preprocessed.cleaned, conversationHistory, '');

  // Etape 4: LLM Call
  const { text: rawText, usage } = await callGroq(apiKey, systemPrompt, messages);

  // Etape 5: Postprocessing
  const result = postprocess(rawText, requestType);

  // Metadata pour monitoring
  result.metadata = {
    processingMs: Date.now() - startTime,
    tokensUsed: usage.total_tokens || 0,
    detectedMatiere: ctx.matiere,
    detectedChapitre: ctx.chapitre,
    requestType,
    model: 'llama-3.1-8b-instant',
  };

  console.log(`[AI Pipeline] ${result.type} | ${result.metadata.processingMs}ms | ${result.metadata.tokensUsed} tokens | ${ctx.matiere || 'general'}`);

  return result;
}

module.exports = { runAIPipeline };
