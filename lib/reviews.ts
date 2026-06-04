import type { Avis, RawReview, ReviewsFile, StarRatingWord } from "./types";

/**
 * Fonctions pures : aucune dépendance React / DOM / JSZip.
 * Testables en environnement node, réutilisées par toutes les phases.
 */

/** Le fichier déposé n'est pas un export Google Takeout exploitable.
 *  `message` = diagnostic technique (console) ; l'UI affiche son propre texte. */
export class ExportInvalideError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ExportInvalideError";
  }
}

const STAR_RATING_MAP: Record<StarRatingWord, 1 | 2 | 3 | 4 | 5> = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

/** Convertit le mot `starRating` en note numérique ; lève si le mot est inconnu. */
export function mapStarRating(word: string): 1 | 2 | 3 | 4 | 5 {
  const note = STAR_RATING_MAP[word as StarRatingWord];
  if (note === undefined) {
    throw new Error(`Note d'avis inconnue : « ${word} »`);
  }
  return note;
}

/** Normalise un avis brut vers le modèle pivot ; `comment` absent ⇒ texte = "". */
export function normalizeReview(raw: RawReview): Avis {
  return {
    date: new Date(raw.createTime),
    note: mapStarRating(raw.starRating),
    texte: raw.comment ?? "",
  };
}

/**
 * Parse et valide la forme `{ reviews: [...] }`, puis normalise chaque avis.
 * Accepte une chaîne JSON ou un objet déjà parsé. Lève si la forme est invalide.
 */
export function parseReviewsJson(input: string | unknown): Avis[] {
  let data: unknown;
  if (typeof input === "string") {
    try {
      data = JSON.parse(input);
    } catch {
      throw new ExportInvalideError("JSON malformé");
    }
  } else {
    data = input;
  }

  if (
    typeof data !== "object" ||
    data === null ||
    !Array.isArray((data as ReviewsFile).reviews)
  ) {
    throw new ExportInvalideError(
      "Structure inattendue : clé reviews absente ou non-tableau",
    );
  }

  try {
    return (data as ReviewsFile).reviews.map(normalizeReview);
  } catch {
    throw new ExportInvalideError(
      "Avis non normalisable (note inconnue ou date invalide)",
    );
  }
}

/** Note moyenne sur 5 ; renvoie `null` pour une liste vide (jamais NaN). */
export function computeAverageRating(avis: Avis[]): number | null {
  if (avis.length === 0) {
    return null;
  }
  const total = avis.reduce((sum, a) => sum + a.note, 0);
  return total / avis.length;
}
