// Base de connaissances du programme mauritanien Bac C & D
// Utilisee pour enrichir le contexte de l'IA (RAG simplifie)

const KNOWLEDGE_BASE = {
  Maths: {
    chapitres: [
      {
        titre: 'Suites numeriques',
        concepts: ['suite arithmetique', 'suite geometrique', 'limite', 'convergence', 'divergence', 'raison'],
        formules: [
          'Suite arithmetique: u(n) = u(0) + n*r',
          'Somme arithmetique: S = n*(u(0)+u(n-1))/2',
          'Suite geometrique: u(n) = u(0) * q^n',
          'Somme geometrique: S = u(0)*(1-q^n)/(1-q)',
          'lim(1/n) = 0, lim(q^n)=0 si |q|<1',
        ],
        annales: ['2024-C', '2023-C', '2022-D'],
      },
      {
        titre: 'Derivation',
        concepts: ['derivee', 'tangente', 'variation', 'extremum', 'maximum', 'minimum', 'regle chaine', 'fonction composee'],
        formules: [
          "(x^n)' = n*x^(n-1)",
          "(sin x)' = cos x",
          "(cos x)' = -sin x",
          "(e^x)' = e^x",
          "(ln x)' = 1/x",
          "(uv)' = u'v + uv'",
          "(u/v)' = (u'v - uv')/v²",
          "Regle chaine: (g(f(x)))' = f'(x)*g'(f(x))",
        ],
        annales: ['2024-C', '2024-D', '2023-C'],
      },
      {
        titre: 'Integrales',
        concepts: ['primitive', 'integrale definie', 'aire', 'valeur moyenne', 'integration par parties'],
        formules: [
          '∫x^n dx = x^(n+1)/(n+1) + C',
          '∫e^x dx = e^x + C',
          '∫(1/x) dx = ln|x| + C',
          '∫sin(x) dx = -cos(x) + C',
          '∫cos(x) dx = sin(x) + C',
          '∫[a,b] f(x)dx = F(b) - F(a)',
          'Valeur moyenne: m = (1/(b-a))*∫[a,b]f(x)dx',
        ],
        annales: ['2024-C', '2023-C'],
      },
      {
        titre: 'Nombres complexes',
        concepts: ['partie reelle', 'partie imaginaire', 'module', 'argument', 'forme algebrique', 'forme trigonometrique', 'forme exponentielle'],
        formules: [
          'z = a + ib (forme algebrique)',
          '|z| = sqrt(a² + b²)',
          'z* = a - ib (conjugue)',
          'z = r(cos θ + i sin θ)',
          'e^(iθ) = cos θ + i sin θ (Euler)',
          'i² = -1',
        ],
        annales: ['2024-C', '2023-C', '2022-C'],
      },
      {
        titre: 'Probabilites et statistiques',
        concepts: ['probabilite', 'evenement', 'independance', 'loi binomiale', 'esperance', 'variance', 'ecart-type'],
        formules: [
          'P(A∪B) = P(A) + P(B) - P(A∩B)',
          'P(A|B) = P(A∩B)/P(B)',
          'Loi binomiale: P(X=k) = C(n,k)*p^k*(1-p)^(n-k)',
          'E(X) = np',
          'V(X) = np(1-p)',
          'σ = sqrt(V(X))',
        ],
        annales: ['2024-C', '2024-D', '2023-D'],
      },
    ],
  },
  Physique: {
    chapitres: [
      {
        titre: 'Mecanique - Lois de Newton',
        concepts: ['force', 'acceleration', 'masse', 'inertie', 'poids', 'reaction', 'mouvement rectiligne', 'trajectoire'],
        formules: [
          '2eme loi: ΣF = m*a',
          'Poids: P = m*g (g=9.8 m/s²)',
          'Vitesse: v = v0 + a*t',
          'Position: x = x0 + v0*t + (1/2)*a*t²',
          'v² = v0² + 2*a*(x-x0)',
          '3eme loi: F(A→B) = -F(B→A)',
        ],
        annales: ['2024-C', '2024-D', '2023-C'],
      },
      {
        titre: 'Optique geometrique',
        concepts: ['lentille convergente', 'lentille divergente', 'foyer', 'vergence', 'image reelle', 'image virtuelle', 'grandissement', 'dioptre'],
        formules: [
          'Relation conjuguee: 1/OA\' - 1/OA = 1/f\'',
          'Grandissement: g = OA\'/OA = A\'B\'/AB',
          'Vergence: V = 1/f\' (dioptries si f\' en metres)',
          'Convergente: f\' > 0',
          'Divergente: f\' < 0',
        ],
        annales: ['2024-C', '2023-D'],
      },
      {
        titre: 'Electricite - Circuits',
        concepts: ['resistance', 'tension', 'intensite', 'condensateur', 'bobine', 'loi Ohm', 'Kirchhoff', 'puissance'],
        formules: [
          'Loi Ohm: U = R*I',
          'Puissance: P = U*I = R*I² = U²/R',
          'Serie: R_tot = R1 + R2 + ...',
          'Parallele: 1/R_tot = 1/R1 + 1/R2 + ...',
          'Condensateur: q = C*u, i = C*du/dt',
          'Energie condensateur: E = (1/2)*C*U²',
          'Loi des mailles: ΣU = 0',
          'Loi des noeuds: ΣI_entrant = ΣI_sortant',
        ],
        annales: ['2024-C', '2024-D', '2023-C'],
      },
      {
        titre: 'Thermodynamique',
        concepts: ['temperature', 'pression', 'volume', 'gaz parfait', 'chaleur', 'travail', 'energie interne', 'entropie'],
        formules: [
          'Gaz parfait: PV = nRT (R=8.314)',
          'T(K) = T(°C) + 273',
          '1er principe: ΔU = W + Q',
          'Travail isobare: W = -P*ΔV',
          'Capacite calorifique: Q = m*c*ΔT',
        ],
        annales: ['2023-C', '2022-C'],
      },
    ],
  },
  SciencesNaturelles: {
    chapitres: [
      {
        titre: 'Genetique - Lois de Mendel',
        concepts: ['gene', 'allele', 'genotype', 'phenotype', 'dominant', 'recessif', 'homozygote', 'heterozygote', 'grille Punnett'],
        formules: [
          '1ere loi: uniformite F1',
          '2eme loi: 3/4 dominant + 1/4 recessif en F2',
          'Test-cross: individu x homozygote recessif',
          'Croisement Aa x Aa → 1AA:2Aa:1aa',
        ],
        annales: ['2024-D', '2023-D', '2022-D'],
      },
      {
        titre: 'Biologie cellulaire - Mitose et Meiose',
        concepts: ['chromosome', 'chromatide', 'ADN', 'mitose', 'meiose', 'prophase', 'metaphase', 'anaphase', 'telophase', 'diploidie', 'haploidie'],
        formules: [
          'Mitose: 2n → 2n (cellules identiques)',
          'Meiose: 2n → n (cellules sexuelles)',
          'Phases mitose: prophase → metaphase → anaphase → telophase',
          'Interphase: G1 → S (replication ADN) → G2',
        ],
        annales: ['2024-D', '2023-D'],
      },
      {
        titre: 'Immunologie',
        concepts: ['anticorps', 'antigene', 'lymphocyte', 'phagocytose', 'immunite innee', 'immunite adaptative', 'vaccination', 'serotherapie'],
        formules: [
          'Immunite innee: premiere ligne de defense (rapide)',
          'Immunite adaptative: specifique, memoire immunologique',
          'Lymphocytes B: produisent les anticorps',
          'Lymphocytes T: detruisent cellules infectees',
          'Anticorps: specifique a un antigene',
        ],
        annales: ['2024-D', '2023-D', '2022-D'],
      },
      {
        titre: 'Ecologie',
        concepts: ['ecosysteme', 'chaine alimentaire', 'reseau trophique', 'producteur', 'consommateur', 'decomposeur', 'cycle carbone', 'photosynthese'],
        formules: [
          'Photosynthese: 6CO2 + 6H2O + lumiere → C6H12O6 + 6O2',
          'Respiration: C6H12O6 + 6O2 → 6CO2 + 6H2O + ATP',
          'Rendement ecologique: ~10% entre niveaux trophiques',
        ],
        annales: ['2024-D', '2023-D'],
      },
    ],
  },
};

// Detecter la matiere et le chapitre depuis la question
function detectContext(message) {
  const msg = message.toLowerCase();
  const result = { matiere: null, chapitre: null, formules: [], concepts: [] };

  // Detection matiere
  if (msg.match(/\b(maths?|mathematiques?|derivee?|integrale?|suite|limite|probabilite|complexe|algebre)\b/)) {
    result.matiere = 'Maths';
  } else if (msg.match(/\b(physique|mecanique|optique|electricite|thermodynamique|newton|lentille|circuit|tension)\b/)) {
    result.matiere = 'Physique';
  } else if (msg.match(/\b(biologie|genetique|mendel|cellule|chromosome|adn|immunologie|ecologie|photosynthese)\b/)) {
    result.matiere = 'SciencesNaturelles';
  }

  if (!result.matiere) return result;

  // Detection chapitre specifique
  const chapitres = KNOWLEDGE_BASE[result.matiere].chapitres;
  let bestMatch = null;
  let bestScore = 0;

  for (const chap of chapitres) {
    let score = 0;
    const allKeywords = [chap.titre.toLowerCase(), ...chap.concepts];
    for (const kw of allKeywords) {
      if (msg.includes(kw.toLowerCase())) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = chap;
    }
  }

  if (bestMatch && bestScore > 0) {
    result.chapitre = bestMatch.titre;
    result.formules = bestMatch.formules;
    result.concepts = bestMatch.concepts;
  }

  return result;
}

// Detecter le type de demande
function detectRequestType(message) {
  const msg = message.toLowerCase();
  if (msg.match(/mind.?map|carte.?mentale|schema|structure/)) return 'mindmap';
  if (msg.match(/fiche|resume|synthese|recap/)) return 'fiche';
  if (msg.match(/exercice|entrainement|pratique|probleme|calcul/)) return 'exercice';
  if (msg.match(/expliqu|comprend|qu.?est.?ce|comment|pourquoi|defin/)) return 'explication';
  if (msg.match(/annale|bac \d{4}|sujet bac|corrig/)) return 'annale';
  return 'general';
}

// Construire le contexte enrichi pour l'IA
function buildEnrichedContext(message, userProfile) {
  const ctx = detectContext(message);
  const requestType = detectRequestType(message);

  let enrichedContext = '';

  if (ctx.matiere && ctx.chapitre) {
    enrichedContext += `\n[CONTEXTE PROGRAMME BAC ${userProfile?.serie || 'C'} - ${ctx.matiere}]`;
    enrichedContext += `\nChapitre detecte: ${ctx.chapitre}`;
    if (ctx.formules.length > 0) {
      enrichedContext += `\nFormules de reference:\n${ctx.formules.map(f => '  - ' + f).join('\n')}`;
    }
    if (ctx.concepts.length > 0) {
      enrichedContext += `\nConcepts cles: ${ctx.concepts.slice(0, 6).join(', ')}`;
    }
  }

  if (userProfile) {
    enrichedContext += `\n[PROFIL ELEVE]`;
    enrichedContext += `\nNom: ${userProfile.prenom || 'Eleve'}, Serie ${userProfile.serie || 'C'}, ${userProfile.niveau || 'Terminale'}`;
  }

  enrichedContext += `\n[TYPE DE DEMANDE]: ${requestType}`;

  return { enrichedContext, ctx, requestType };
}

module.exports = { KNOWLEDGE_BASE, detectContext, detectRequestType, buildEnrichedContext };
