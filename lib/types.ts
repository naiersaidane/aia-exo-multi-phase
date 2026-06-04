/**
 * Modèle « avis » pivot — contrat central partagé par TOUTES les phases.
 * Figé en Phase 1 : ne pas modifier. Toute phase future consomme `Avis[]`
 * sans jamais reparler au format Google Takeout.
 */
export interface Avis {
  /** Date de création de l'avis (issue de `createTime`). */
  date: Date;
  /** Note de 1 à 5 étoiles. */
  note: 1 | 2 | 3 | 4 | 5;
  /** Texte intégral de l'avis ; chaîne vide si l'avis n'a pas de commentaire. */
  texte: string;
}

/** Les cinq valeurs possibles de `starRating` dans l'export Google. */
export type StarRatingWord = "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";

/** Forme brute d'un avis dans `reviews.json` (champs utilisés en Phase 1). */
export interface RawReview {
  starRating: StarRatingWord;
  createTime: string;
  /** Optionnel : ~1 avis sur 5 n'a pas de commentaire. */
  comment?: string;
}

/** Forme attendue du fichier `reviews.json`. */
export interface ReviewsFile {
  reviews: RawReview[];
}
