## Problème

Le boulanger indépendant reçoit ses avis clients sur sa fiche Google Business au fil de l'eau. Quand un client laisse un avis, il le lit sur son téléphone, entre deux fournées, puis passe à autre chose. Les avis s'accumulent, mais il n'a ni le temps ni l'outil pour prendre du recul : il ne dispose d'aucune vue d'ensemble. Il ne sait pas si sa note moyenne monte ou descend, ni si son service client s'améliore ou se dégrade d'un mois sur l'autre. Il devine qu'il y a des sujets qui reviennent — l'accueil, l'attente, la qualité du pain — sans pouvoir les quantifier ni les confronter. Résultat : il pilote son entreprise à l'instinct et réagit au coup par coup quand un avis négatif le pique, sans moyen simple de transformer la pile d'avis en décisions concrètes.

## Solution

L'outil transforme l'ensemble des avis clients du boulanger en une page unique d'indicateurs, lisible d'un coup d'œil. Le boulanger dépose l'export de sa fiche Google Business (le zip obtenu via Google Takeout) et voit aussitôt, sans réglage ni configuration : sa note moyenne et son évolution dans le temps, le volume d'avis reçus et son rythme, les sujets qui reviennent classés en points forts et points faibles, et la liste des avis négatifs à traiter en priorité. En faisant simplement défiler cette page, il sait où il en est, ce qui plaît, ce qui coince, et sur quoi agir pour améliorer son service client — là où il ne disposait jusqu'ici que d'une pile d'avis lus un par un.

## Utilisateur cible

Le boulanger-patron d'une boulangerie artisanale indépendante. Artisan avant tout, il est au fournil très tôt et enchaîne les longues journées ; le temps qu'il consacre à « l'administratif » et au numérique est rare et fragmenté. Il est peu à l'aise avec l'informatique : il gère sa fiche Google a minima, n'a aucune envie d'apprendre à manier un tableau de bord complexe ni de configurer quoi que ce soit. Il veut quelque chose qu'il comprend en quelques secondes, sans jargon ni formation, qu'il ouvre de temps en temps (par exemple une fois par mois) pour faire le point sur ce que disent ses clients.

## User Stories

- **US-1** : En tant que boulanger, je veux déposer le zip export de ma fiche Google Business obtenu via Google Takeout, afin d'obtenir mes indicateurs sans saisie manuelle.
- **US-2** : En tant que boulanger, je veux voir ma note moyenne et son évolution dans le temps, afin de savoir si mon service s'améliore ou se dégrade.
- **US-3** : En tant que boulanger, je veux voir le volume d'avis reçus et son évolution, afin de repérer si l'activité d'avis monte ou ralentit.
- **US-4** : En tant que boulanger, je veux voir les sujets qui reviennent classés en points forts et points faibles, afin de décider sur quoi agir en priorité.
- **US-5** : En tant que boulanger, je veux la liste des avis négatifs à traiter avec leur texte, leur date et leur note, afin de ne plus en rater et d'y répondre moi-même sur Google.
- **US-6** : En tant que boulanger, je veux tout voir sur un écran unique à défiler, sans configuration ni compte, afin de comprendre ma situation en quelques secondes.
- **US-7** : En tant que boulanger, je veux être prévenu quand il y a trop peu d'avis pour une tendance fiable, afin de ne pas tirer de conclusion d'une courbe trompeuse.
- **US-8** : En tant que boulanger, je veux comprendre, quand l'export ne contient aucun avis, qu'il n'y a rien à analyser, afin de ne pas croire à un bug.
- **US-9** : En tant que boulanger, je veux un message clair m'indiquant quoi déposer quand le fichier n'est pas le bon export, afin de corriger sans tâtonner.
- **US-10** : En tant que boulanger, je veux voir que l'analyse est en cours pendant le traitement du zip, afin de savoir que l'outil travaille.

## Critères de succès

- À partir d'un zip Google Takeout valide, l'écran d'indicateurs s'affiche sans aucune étape de configuration (aucun champ à remplir, aucun compte à créer).
- L'écran affiche les quatre indicateurs : note moyenne + tendance, volume + évolution, sujets récurrents (forts/faibles), avis négatifs à traiter.
- Chaque entrée de la liste des avis négatifs à traiter affiche son texte intégral, sa date et sa note.
- La tendance de la note moyenne et le volume d'avis sont présentés sur une échelle de temps (mois par mois).
- Quand le fichier déposé n'est pas un export d'avis exploitable, un message d'erreur explicite indique quoi déposer et l'écran d'indicateurs ne s'affiche pas.
- Le traitement d'un export courant (jusqu'à quelques centaines d'avis) aboutit à l'affichage en moins de 10 secondes.

## Hors périmètre

- Récupération automatique des avis : la v1 repose sur le dépôt manuel du zip Google Takeout (l'automatisation est une évolution future).
- Avis d'autres plateformes (Facebook, TripAdvisor, Yelp, etc.) : seuls les avis Google sont traités.
- Consolidation de plusieurs établissements : l'outil traite une seule boulangerie à la fois.
- Comparaison ou benchmark face aux boulangeries concurrentes.
- Rédaction ou publication de réponses aux avis : l'outil affiche les avis à traiter, le boulanger répond lui-même sur Google.
- Suivi d'un statut « traité » ou mémorisation d'un état entre deux usages.
- Tout indicateur d'activité non issu des avis (chiffre d'affaires, ventes, etc.).

## Décisions d'implémentation

- Écran unique à défiler, ouvert après dépôt du zip ; rien à installer, aucun compte, aucun réglage.
- Le boulanger fournit ses avis en déposant le zip Google Takeout (glisser-déposer ou sélection de fichier).
- Fonctionnement stateless : chaque dépôt repart de zéro, l'outil ne conserve rien entre deux usages.
- Quatre indicateurs au maximum, dans un ordre fixe, pour préserver la lisibilité.
- Note moyenne et volume présentés mois par mois ; la tendance indique clairement hausse, stabilité ou baisse.
- Sujets récurrents présentés en deux groupes (points forts / points faibles), chaque sujet accompagné du nombre d'avis qui le mentionnent.
- Avis négatifs à traiter présentés en liste triée (les plus récents et les plus sévères d'abord), chaque entrée montrant texte intégral, date et note.
- État vide « peu d'avis » : quand le volume est insuffisant pour une tendance fiable (moins d'une dizaine d'avis), l'outil affiche les indicateurs disponibles et signale que la tendance manque de recul, plutôt qu'une courbe trompeuse.
- État vide « aucun avis » : message indiquant que l'export ne contient aucun avis à analyser.
- Erreur de fichier : quand le fichier déposé n'est pas un export d'avis Google exploitable, message clair indiquant quoi déposer.
- Indicateur de chargement visible pendant le traitement du zip.
- Affichage en français (avis supposés majoritairement en français).

## Notes complémentaires

- Dépendance externe : l'outil repose sur le format de l'export Google Takeout de la fiche Google Business ; un changement de ce format par Google peut empêcher la lecture du zip.
- Hypothèse : les avis sont majoritairement en français.
- Hypothèse : un seul établissement par export.
- Confidentialité : les avis Google sont publics ; le traitement reste local et rien n'est conservé entre deux usages (cohérent avec le caractère stateless).
- Évolutions futures identifiées : récupération automatique des avis (sans passer par le zip), puis éventuellement brouillons de réponse, suivi « traité », autres plateformes et comparaison concurrents.
