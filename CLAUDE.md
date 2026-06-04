# Fournée

## Stack
Next.js (App Router) + Tailwind v4, v1 stateless sans base de données ; UI et formatage en français. Analyse des sujets déléguée à OpenRouter via un Route Handler serveur.

## Documents projet
Toujours lire ces documents avant de coder :
- @docs/PRD.md — pourquoi et quoi du produit
- @docs/PLAN.md — phases d'implémentation et user stories
- @docs/DESIGN.md — système design et direction visuelle

## Système design
Toujours lire DESIGN.md avant toute décision visuelle ou UI.
Polices, couleurs, espacements et direction esthétique y sont définis.
Ne pas dévier sans validation explicite.
En mode QA, signaler tout code qui ne respecte pas DESIGN.md.

## Jargon métier
- **Export Google Takeout** : le zip de la fiche Google Business déposé par le boulanger ; unique source de données.
- **Points forts / points faibles** : sujets récurrents extraits par le LLM, classés en deux groupes, avec le nombre d'avis qui les mentionnent.

## Conventions
- Pour toute API ou librairie externe, consulte le CLI Context7 avant d'écrire. Pas d'invention de signature de mémoire.
- Tout écran nouveau ou modifié doit être validé par un test via le CLI Playwright avant que tu déclares "terminé".
