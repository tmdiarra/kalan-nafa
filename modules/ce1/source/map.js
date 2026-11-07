/* DRAFT skill map for CE1 (cycle 2), proposed from the programme structure. Teacher review needed before publication. */
const S = (id, subject, title, prereq) => ({ id, subject, title, prereq });
module.exports = {
  level: { label: 'CE1', cycle: 2, ages: '7–8 ans', theme: 'explorer', scale: 'stars' },
  subjects: [{ id: 'fr', name: 'Français', color: '#D6336C' }, { id: 'ma', name: 'Mathématiques', color: '#2C6BD8' },
    { id: 'qm', name: 'Questionner le monde', color: '#2E9E5B' }, { id: 'an', name: 'Anglais', color: '#7B3FC4' }],
  skills: [
    S('lecture-fluente', 'fr', 'Lire à voix haute des textes courts avec fluidité'),
    S('comprendre-texte', 'fr', 'Comprendre un texte lu : qui, quoi, où, quand', ['lecture-fluente']),
    S('sons-complexes', 'fr', 'Lire et écrire les sons complexes (an, on, in, oi, ch, gn, ill…)'),
    S('phrase', 'fr', 'La phrase : majuscule, point, types de phrases'),
    S('nom-verbe-adjectif', 'fr', 'Reconnaître le nom, le verbe et l’adjectif', ['phrase']),
    S('sujet-verbe', 'fr', 'Repérer le sujet et accorder le verbe', ['nom-verbe-adjectif']),
    S('present', 'fr', 'Conjuguer au présent : être, avoir, verbes en -er', ['sujet-verbe']),
    S('futur-passe', 'fr', 'Futur et passé composé des verbes courants', ['present']),
    S('pluriel-feminin', 'fr', 'Marquer le pluriel et le féminin des noms et des adjectifs', ['nom-verbe-adjectif']),
    S('homophones', 'fr', 'Homophones : a/à, et/est, on/ont, son/sont', ['nom-verbe-adjectif']),
    S('vocabulaire', 'fr', 'Vocabulaire : mots de la même famille, contraires, ordre alphabétique'),
    S('copie-dictee', 'fr', 'Copier et écrire sous la dictée'),
    S('ecrire-court', 'fr', 'Écrire quelques phrases : légende, message, petit récit', ['phrase']),
    S('nombres-1000', 'ma', 'Lire, écrire et décomposer les nombres jusqu’à 1 000'),
    S('comparer-ranger', 'ma', 'Comparer, ranger et placer les nombres sur une droite', ['nombres-1000']),
    S('addition', 'ma', 'Additionner : calcul mental et addition posée', ['nombres-1000']),
    S('soustraction', 'ma', 'Soustraire : calcul mental et soustraction posée', ['addition']),
    S('double-moitie', 'ma', 'Doubles et moitiés', ['addition']),
    S('multiplication', 'ma', 'Multiplication : sens et tables de 2, 3, 4, 5 et 10', ['addition']),
    S('partage', 'ma', 'Partager et grouper : introduction à la division', ['multiplication']),
    S('problemes', 'ma', 'Résoudre des problèmes à une ou deux étapes', ['addition', 'soustraction']),
    S('fractions-simples', 'ma', 'Moitié, tiers et quart', ['double-moitie']),
    S('monnaie', 'ma', 'Monnaie : euros et centimes', ['addition']),
    S('longueurs-masses', 'ma', 'Mesurer des longueurs (m, cm) et comparer des masses'),
    S('heure-calendrier', 'ma', 'Lire l’heure, se repérer dans le calendrier'),
    S('figures-geometrie', 'ma', 'Reconnaître carré, rectangle, triangle ; angle droit ; alignement'),
    S('symetrie', 'ma', 'Symétrie : reconnaître un axe de symétrie'),
    S('tableaux', 'ma', 'Lire un tableau et un graphique simple'),
    S('temps-histoire', 'qm', 'Se repérer dans le temps : frise, générations, siècles'),
    S('espace-plan', 'qm', 'Se repérer dans l’espace : plan, carte, paysages'),
    S('vivant', 'qm', 'Le vivant : animaux, végétaux, croissance et besoins'),
    S('matiere-objets', 'qm', 'La matière et les objets : états de l’eau, objets techniques'),
    S('an-presenter', 'an', 'Se présenter et saluer'),
    S('an-vocabulaire', 'an', 'Vocabulaire : couleurs, nombres, animaux, famille')
  ],
  lessons: [
    { skill: 'addition', title: 'L’addition posée', minutes: 8, summary: 'On additionne chiffre par chiffre en commençant par les unités.',
      blocks: [{ kind: 'text', text: 'On aligne les chiffres : unités sous unités, dizaines sous dizaines. On additionne en commençant par la droite. Si le total dépasse 9, on écrit les unités et on retient la dizaine.' },
        { kind: 'example', title: 'Exemple', text: '47 + 25 : 7 + 5 = 12, on écrit 2 et on retient 1. Puis 4 + 2 + 1 = 7. Résultat : 72.' }] },
    { skill: 'homophones', title: 'a ou à ?', minutes: 6, summary: '« a » se remplace par « avait ».',
      blocks: [{ kind: 'text', text: 'Pour savoir si on écrit **a** ou **à**, on essaie de remplacer par « avait ». Si la phrase a du sens, on écrit « a » (verbe avoir).' },
        { kind: 'example', title: 'Exemple', text: 'Il a un chat (il avait un chat). Il va à l’école (on ne peut pas dire « il va avait l’école »).' }] }
  ],
  activities: [
    { skill: 'addition', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Calcule 47 + 25.', answer: '72', solution: '7 + 5 = 12, on retient 1 ; 4 + 2 + 1 = 7. Résultat : 72.' },
    { skill: 'multiplication', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Calcule 5 × 4.', answer: '20', solution: '5 × 4 = 20.' },
    { skill: 'double-moitie', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Quel est le double de 15 ?', answer: '30', solution: '15 + 15 = 30.' },
    { skill: 'comparer-ranger', type: 'order', difficulty: 2, prompt: 'Range ces nombres du plus petit au plus grand.', items: ['53', '305', '350', '530'], solution: '53 < 305 < 350 < 530.' },
    { skill: 'nom-verbe-adjectif', type: 'choice', difficulty: 1, prompt: 'Quel mot est un nom dans « Le petit chien court » ?', options: ['chien', 'petit', 'court', 'le'], answer: 0, solution: '« Chien » désigne un animal : c’est un nom.' },
    { skill: 'homophones', type: 'typed', difficulty: 1, prompt: 'Complète avec a ou à : Il ___ un chat.', answer: 'a', solution: 'On peut dire « il avait un chat » : on écrit « a ».' },
    { skill: 'present', type: 'typed', difficulty: 1, prompt: 'Conjugue « chanter » au présent : il …', answer: 'chante', solution: 'Au présent, « il » prend la terminaison -e : il chante.' }
  ]
};

require('../../../tools/genlib.js').merge(module.exports, require('./maths.js'));
