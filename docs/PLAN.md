# Plan : Tableau de bord des avis Google pour boulanger

> PRD source : docs/PRD.md

## Décisions architecturales

Décisions durables qui s'appliquent à toutes les phases :

- **Stack** : Next.js (App Router) — UI cliente et Route Handlers serveur dans un seul projet. v1 stateless, sans base de données.
- **Répartition du traitement** : décompression du zip, parsing des avis et calculs numériques (note moyenne, volume, tendances, tri des avis négatifs) **côté client** (cohérent avec « traitement local » et stateless). Seule l'analyse des sujets appelle un endpoint serveur.
- **Service tiers LLM** : analyse des sujets via **OpenRouter**, appelée **côté serveur** via un Route Handler ; la clé API vit dans une variable d'environnement serveur, jamais dans le navigateur. Seul le texte des avis transite (avis publics). Modèle configurable, premier essai : Claude Sonnet.
- **Modèle « avis » normalisé** : `{ date, note (1–5), texte intégral }`. Contrat pivot entre extraction et tous les calculs ; figé en Phase 1.
- **Granularité temporelle** : mensuelle (du premier au dernier mois couvert par les avis). Réutilisée par les tendances et le garde-fou.
- **Seuil « peu d'avis »** : moins d'une dizaine d'avis au total → signal « manque de recul » et atténuation des courbes plutôt qu'une pente trompeuse.
- **Avis négatif à traiter** : note ≤ 2 ; tri par récence puis sévérité (ajustable).
- **Ordre des indicateurs** : non figé en Phase 1 ; la disposition de l'écran unique et l'ordre fixe des quatre indicateurs (note, volume, sujets, avis négatifs) sont définis en Phase 4, chaque phase d'indicateur insérant ensuite son bloc à sa position.
- **Format Takeout** : hypothèse d'une structure connue du zip Google Business ; détection « bon export ? » par présence du marqueur attendu. Dépendance externe au format Google consignée comme risque.
- **Langue** : affichage en français ; avis supposés majoritairement en français (impacte le prompt d'analyse et le formatage des dates/nombres).
- **Confidentialité** : rien n'est conservé entre deux usages ; chaque dépôt repart de zéro.

---

## Phase 1 ✅ : Tracer bullet — dépôt du zip et première note moyenne

**Statut** : ✅ Complète (livrée le 2026-06-04)

**User stories** : US-1 (partiel), US-2 (partiel), US-10

### Ce qu'on livre

Le boulanger arrive sur un écran unique à défiler, sans compte ni configuration. Il dépose son zip Google Takeout (glisser-déposer ou sélection de fichier) ; un indicateur de chargement s'affiche pendant le traitement ; le zip est décompressé, les avis sont extraits et normalisés (date, note, texte), et la note moyenne globale s'affiche. Cette tranche établit la colonne vertébrale de bout en bout : dépôt → décompression → parsing → modèle « avis » → calcul → affichage. Aucun ordre d'indicateurs n'est figé (un seul indicateur présent).

### Critères d'acceptation

- [x] On peut déposer un zip par glisser-déposer ET par sélection de fichier.
- [x] Un indicateur de chargement est visible pendant le traitement (US-10).
- [x] À partir d'un zip Takeout valide, la note moyenne globale s'affiche sans aucune étape de configuration ni création de compte.
- [x] Les avis sont normalisés selon le modèle pivot `{ date, note, texte }`.
- [x] Le traitement d'un export courant (jusqu'à quelques centaines d'avis) aboutit en moins de 10 secondes.
- [x] L'écran est unique et défilable.

## Bloquée par

Aucune — démarrable immédiatement.

---

## Phase 2 ✅ : État « fichier invalide »

**Statut** : ✅ Complète (livrée le 2026-06-04)

**User stories** : US-9

### Ce qu'on livre

Quand le fichier déposé n'est pas un export d'avis Google exploitable (mauvais zip, structure attendue absente), un message clair indique quoi déposer. L'écran d'indicateurs ne s'affiche pas.

### Critères d'acceptation

- [x] Un fichier qui n'est pas un export Takeout exploitable déclenche un message explicite indiquant quoi déposer.
- [x] Aucun indicateur n'est affiché dans ce cas.
- [x] Le message distingue ce cas du cas « aucun avis ».

## Bloquée par

- Phase 1

---

## Phase 3 : État « aucun avis »

**User stories** : US-8

### Ce qu'on livre

Un export valide mais ne contenant aucun avis affiche un message indiquant qu'il n'y a rien à analyser — distinct du cas « fichier invalide » et perçu comme normal, pas comme un bug.

### Critères d'acceptation

- [ ] Un export valide sans avis affiche un message dédié « aucun avis à analyser ».
- [ ] Ce cas est visuellement et textuellement distinct du fichier invalide.

## Bloquée par

- Phase 1

---

## Phase 4 : Note moyenne mensuelle, tendance, et écran ordonné

**User stories** : US-2 (complète), US-6

### Ce qu'on livre

La note moyenne est déclinée mois par mois sur une échelle de temps (graphique), avec un indicateur de tendance affichant clairement hausse, stabilité ou baisse. C'est aussi ici qu'on définit la disposition de l'écran unique et l'ordre fixe des quatre indicateurs : chaque bloc a une position déterminée, et les phases suivantes y insèrent le leur. Cette tranche pose deux briques durables réutilisées ensuite : l'agrégation mensuelle et le composant de série temporelle.

### Critères d'acceptation

- [ ] La note moyenne est présentée mois par mois sur une échelle de temps.
- [ ] Un indicateur de tendance affiche clairement hausse, stabilité ou baisse.
- [ ] L'ordre fixe des quatre indicateurs sur l'écran unique à défiler est défini et appliqué (US-6).
- [ ] L'agrégation mensuelle et le composant graphe sont réutilisables par les phases suivantes.

## Bloquée par

- Phase 1

---

## Phase 5 : Volume d'avis mensuel et son évolution

**User stories** : US-3

### Ce qu'on livre

Le volume d'avis reçus par mois et son évolution, présenté sur la même échelle de temps que la note (réutilise l'agrégation mensuelle et le composant graphe de la Phase 4), inséré à sa position fixe sur l'écran.

### Critères d'acceptation

- [ ] Le volume d'avis est présenté mois par mois.
- [ ] L'évolution (montée ou ralentissement de l'activité d'avis) est lisible.
- [ ] Le bloc est inséré à sa position fixe dans l'ordre des indicateurs.

## Bloquée par

- Phase 4

---

## Phase 6 : Garde-fou « peu d'avis »

**User stories** : US-7

### Ce qu'on livre

Quand le volume total est insuffisant pour une tendance fiable (moins d'une dizaine d'avis), un message signale le manque de recul et les courbes de tendance sont atténuées/neutralisées plutôt que d'afficher une pente trompeuse ; les indicateurs disponibles restent affichés.

### Critères d'acceptation

- [ ] En dessous du seuil (~10 avis), un message signale que la tendance manque de recul.
- [ ] Les courbes de tendance ne suggèrent pas de pente trompeuse dans ce cas.
- [ ] Les indicateurs disponibles restent affichés (l'écran n'est pas bloqué).

## Bloquée par

- Phase 4
- Phase 5

---

## Phase 7 : Avis négatifs à traiter

**User stories** : US-5

### Ce qu'on livre

La liste des avis négatifs (note ≤ 2) à traiter, triée par récence puis sévérité, chaque entrée affichant le texte intégral, la date et la note ; insérée à sa position fixe sur l'écran. Indépendante du temporel — peut être livrée tôt pour une valeur immédiate.

### Critères d'acceptation

- [ ] La liste ne contient que les avis négatifs (note ≤ 2).
- [ ] Elle est triée (les plus récents et les plus sévères d'abord).
- [ ] Chaque entrée affiche le texte intégral, la date et la note.

## Bloquée par

- Phase 1

---

## Phase 8 : Sujets récurrents (points forts / points faibles) via OpenRouter

**User stories** : US-4

### Ce qu'on livre

Les sujets qui reviennent dans les avis, extraits et regroupés par un LLM via OpenRouter (appel côté serveur, clé en variable d'environnement), classés en deux groupes — points forts et points faibles — chacun accompagné du nombre d'avis qui le mentionnent ; inséré à sa position fixe sur l'écran. Premier modèle d'essai : Claude Sonnet (changeable via OpenRouter).

### Critères d'acceptation

- [ ] Les sujets sont présentés en deux groupes : points forts et points faibles.
- [ ] Chaque sujet affiche le nombre d'avis qui le mentionnent.
- [ ] L'appel OpenRouter passe par le serveur ; la clé n'est jamais exposée au navigateur.
- [ ] Le modèle est configurable (variable d'environnement / configuration).

## Bloquée par

- Phase 1
- Nécessite une clé API OpenRouter (fournie au moment de l'implémentation et du test).

---

## Phase 9 (optionnelle) : Affinage de l'analyse des sujets

**User stories** : US-4 (qualité)

### Ce qu'on livre

Itération sur la qualité de l'analyse des sujets — ajustement du prompt, changement de modèle via OpenRouter, amélioration du regroupement et du dénombrement — déclenchée par l'observation des résultats de la Phase 8 sur un export réel.

### Critères d'acceptation

- [ ] On peut changer de modèle sans refonte (bénéfice d'OpenRouter).
- [ ] La qualité du regroupement et la pertinence du classement forts/faibles sont jugées satisfaisantes sur un export réel.

## Bloquée par

- Phase 8
