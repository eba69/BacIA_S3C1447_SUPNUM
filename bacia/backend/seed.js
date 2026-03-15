const sequelize = require('./config/database');
const User = require('./models/User');
const { Cours, Quiz } = require('./models/index');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Tables creees');

    // Demo user
    await User.create({ nom: 'Demo', prenom: 'Eleve', email: 'demo', password: 'demo', serie: 'C', niveau: 'Terminale', role: 'eleve' });
    await User.create({ nom: 'Admin', prenom: 'SUPNUM', email: 'admin@bacia.mr', password: 'admin123', serie: 'C', niveau: 'Terminale', role: 'admin' });
    console.log('Utilisateurs demo crees (demo/demo)');

    // Cours
    await Cours.bulkCreate([
      { titre: 'Suites numeriques', matiere: 'Maths', serie: 'C,D', ordre: 1, dureeMin: 45,
        description: 'Suites arithmetiques, geometriques, limites et convergence',
        resume: 'Une suite est une fonction de N vers R. Suite arithmetique : u(n+1) = u(n) + r. Suite geometrique : u(n+1) = u(n) × q',
        contenu: `# Suites Numeriques\n\n## Definition\nUne suite numerique est une fonction u : N → R. On note u(n) le terme de rang n.\n\n## Suites arithmetiques\nUne suite (u_n) est arithmetique si : u(n+1) = u(n) + r (r = raison)\n- Terme general : u(n) = u(0) + n*r\n- Somme des n premiers termes : S = n*(u(0) + u(n-1))/2\n\n## Suites geometriques\nUne suite (u_n) est geometrique si : u(n+1) = u(n) * q (q = raison)\n- Terme general : u(n) = u(0) * q^n\n- Somme : S = u(0) * (1 - q^n)/(1-q) si q ≠ 1\n\n## Limites de suites\n- lim(1/n) = 0 quand n→+∞\n- lim(q^n) = 0 si |q| < 1\n- lim(n^p) = +∞ si p > 0` },
      { titre: 'Derivation', matiere: 'Maths', serie: 'C,D', ordre: 2, dureeMin: 60,
        description: 'Derivees des fonctions usuelles et regles de calcul',
        resume: 'La derivee mesure le taux de variation instantane. Regles : (uv)\' = u\'v + uv\', (u/v)\' = (u\'v - uv\')/v²',
        contenu: `# Derivation\n\n## Definition\nf\'(a) = lim[(f(a+h) - f(a))/h] quand h→0\n\n## Derivees usuelles\n- (k)' = 0\n- (x^n)' = n*x^(n-1)\n- (√x)' = 1/(2√x)\n- (sin x)' = cos x\n- (cos x)' = -sin x\n- (e^x)' = e^x\n- (ln x)' = 1/x\n\n## Regles de calcul\n- (u+v)' = u' + v'\n- (ku)' = k*u'\n- (uv)' = u'v + uv'\n- (u/v)' = (u'v - uv')/v²\n- Regle de la chaine : (g∘f)'(x) = f'(x)*g'(f(x))` },
      { titre: 'Integrales', matiere: 'Maths', serie: 'C', ordre: 3, dureeMin: 75,
        description: 'Calcul integral, primitives et applications geometriques',
        resume: 'Integrale = aire sous la courbe. Theoreme fondamental : si F\' = f alors ∫f = F(b)-F(a)',
        contenu: `# Calcul Integral\n\n## Primitives usuelles\n- ∫x^n dx = x^(n+1)/(n+1) + C (n ≠ -1)\n- ∫(1/x) dx = ln|x| + C\n- ∫e^x dx = e^x + C\n- ∫sin(x) dx = -cos(x) + C\n- ∫cos(x) dx = sin(x) + C\n\n## Theoreme fondamental\n∫[a,b] f(x)dx = F(b) - F(a) ou F est une primitive de f\n\n## Applications\n- Aire sous la courbe : A = |∫[a,b] f(x)dx|\n- Valeur moyenne : m = (1/(b-a)) * ∫[a,b] f(x)dx` },
      { titre: 'Optique geometrique', matiere: 'Physique', serie: 'C,D', ordre: 1, dureeMin: 90,
        description: 'Lentilles convergentes et divergentes, constructions geometriques',
        resume: 'Relation conjuguee : 1/OA\' - 1/OA = 1/f\'. Grandissement : g = OA\'/OA = A\'B\'/AB',
        contenu: `# Optique Geometrique\n\n## Lentilles convergentes (f' > 0)\nConstruction de l'image :\n1. Rayon passant par le centre optique : non devie\n2. Rayon parallele a l'axe : refrahi vers F'\n3. Rayon passant par F : sort parallele a l'axe\n\n## Formules\n- Relation conjuguee : 1/OA' - 1/OA = 1/f'\n- Grandissement : g = OA'/OA\n- Vergence : V = 1/f' (en dioptries si f' en metres)\n\n## Lentilles divergentes (f' < 0)\nMeme formules, mais f' est negatif. L'image est toujours virtuelle, droite et retrecis` },
      { titre: 'Mecanique - Lois de Newton', matiere: 'Physique', serie: 'C,D', ordre: 2, dureeMin: 80,
        description: 'Trois lois de Newton, equations du mouvement',
        resume: '1ere loi : principe inertie. 2eme loi : ΣF = m*a. 3eme loi : action-reaction.',
        contenu: `# Lois de Newton\n\n## 1ere loi (Principe d'inertie)\nTout corps persiste dans son etat de repos ou de mouvement rectiligne uniforme si la somme des forces est nulle.\n\n## 2eme loi (Principe fondamental)\nΣF = m × a (en Newton = kg·m/s²)\n\nProjections :\n- Axe x : ΣFx = m*ax\n- Axe y : ΣFy = m*ay\n\n## 3eme loi (Actions mutuelles)\nSi A exerce une force F sur B, alors B exerce une force -F sur A (meme droite, sens oppose, meme intensite)` },
      { titre: 'Genetique - Lois de Mendel', matiere: 'Sciences Naturelles', serie: 'C,D', ordre: 1, dureeMin: 55,
        description: 'Heredite, alleles, dominance, lois de Mendel',
        resume: '1ere loi : uniformite F1. 2eme loi : disjonction des alleles (3/4 dominant, 1/4 recessif)',
        contenu: `# Genetique - Lois de Mendel\n\n## Vocabulaire\n- Gene : unite d'information genetique\n- Allele : forme alternative d'un gene\n- Genotype : constitution genetique (ex: AA, Aa, aa)\n- Phenotype : caractere observable\n- Dominant : s'exprime meme a l'etat heterozygote\n- Recessif : ne s'exprime qu'a l'etat homozygote\n\n## 1ere loi (Uniformite des hybrides F1)\nLe croisement de deux individus homozygotes de caracteres contrastes donne des hybrides F1 tous identiques.\n\n## 2eme loi (Disjonction en F2)\nLe croisement F1 x F1 donne en F2 : 3/4 phenotype dominant + 1/4 phenotype recessif\n\n## Grille de Punnett\n| | A | a |\n|---|---|---|\n| A | AA | Aa |\n| a | Aa | aa |` },
    ]);
    console.log('Cours crees');

    // Quiz questions
    await Quiz.bulkCreate([
      { question: 'Quelle est la derivee de f(x) = x³ ?', optionA: '2x', optionB: '3x²', optionC: 'x²', optionD: '3x', reponseCorrecte: 'B', explication: 'La derivee de x^n est n*x^(n-1). Donc (x³)\' = 3*x²', matiere: 'Maths', difficulte: 'Facile' },
      { question: 'La derivee de sin(x²) est :', optionA: 'cos(x²)', optionB: '2x·cos(x²)', optionC: '2cos(x)', optionD: 'x·sin(2x)', reponseCorrecte: 'B', explication: 'Regle de la chaine : (sin(g(x)))\' = g\'(x)·cos(g(x)). Avec g(x)=x², g\'(x)=2x, donc f\'(x)=2x·cos(x²)', matiere: 'Maths', difficulte: 'Moyen' },
      { question: 'Une suite arithmetique de premier terme u0=3 et de raison r=2 a pour terme general :', optionA: 'u(n) = 2n+3', optionB: 'u(n) = 3n+2', optionC: 'u(n) = 3×2^n', optionD: 'u(n) = 2×3^n', reponseCorrecte: 'A', explication: 'Suite arithmetique : u(n) = u(0) + n*r = 3 + 2n = 2n+3', matiere: 'Maths', difficulte: 'Facile' },
      { question: 'La vergence d\'une lentille de distance focale f\'=25cm est :', optionA: '4 dioptries', optionB: '0.25 dioptries', optionC: '25 dioptries', optionD: '2.5 dioptries', reponseCorrecte: 'A', explication: 'V = 1/f\' avec f\' en metres. f\'=25cm=0.25m, donc V=1/0.25=4 dioptries', matiere: 'Physique', difficulte: 'Moyen' },
      { question: 'D\'apres la 2eme loi de Newton, si la somme des forces est nulle alors :', optionA: "L'objet est forcement immobile", optionB: "L'objet a une acceleration nulle", optionC: "L'objet accelere", optionD: "L'objet tourne", reponseCorrecte: 'B', explication: 'ΣF = m*a. Si ΣF = 0, alors a = 0. Cela signifie que l\'objet est en repos ou en mouvement rectiligne uniforme (1ere loi)', matiere: 'Physique', difficulte: 'Facile' },
      { question: 'Un croisement F1 x F1 pour un caractere monohybride donne en F2 :', optionA: '100% dominant', optionB: '50% dominant - 50% recessif', optionC: '75% dominant - 25% recessif', optionD: '25% dominant - 75% recessif', reponseCorrecte: 'C', explication: '2eme loi de Mendel : le croisement Aa x Aa donne AA (25%) + Aa (50%) + aa (25%) = 75% phenotype dominant et 25% recessif', matiere: 'Sciences Naturelles', difficulte: 'Facile' },
      { question: '∫(2x+1)dx entre 0 et 1 vaut :', optionA: '1', optionB: '2', optionC: '3', optionD: '0.5', reponseCorrecte: 'B', explication: 'Primitive de (2x+1) est x²+x. Donc ∫[0,1] = (1+1) - (0+0) = 2', matiere: 'Maths', difficulte: 'Moyen' },
      { question: 'La limite de la suite u(n)=1/n quand n→+∞ est :', optionA: '+∞', optionB: '1', optionC: '0', optionD: 'n existe pas', reponseCorrecte: 'C', explication: 'lim(1/n) = 0 quand n→+∞ car le denominateur croît sans borne', matiere: 'Maths', difficulte: 'Facile' },
    ]);
    console.log('Quiz crees');
    console.log('\n=== SEEDING TERMINE ===');
    console.log('Compte demo : email=demo  password=demo');
    console.log('Compte admin: email=admin@bacia.mr  password=admin123');
    process.exit(0);
  } catch (err) {
    console.error('Erreur seed:', err);
    process.exit(1);
  }
}

seed();
