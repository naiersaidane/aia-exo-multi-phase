import JSZip from "jszip";
import type { Avis } from "./types";
import { parseReviewsJson } from "./reviews";

/**
 * Couche I/O : décompresse un zip Google Takeout et en extrait les avis.
 * Importée uniquement par le composant client (jamais par layout/page serveur).
 *
 * Robuste au nom de dossier localisé : on localise `reviews.json` par suffixe
 * de chemin plutôt que par le dossier « Fiche d'établissement Google ».
 */
export async function extractReviewsFromZip(file: File): Promise<Avis[]> {
  const buffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(buffer);

  const entry = Object.values(zip.files).find(
    (f) => !f.dir && f.name.endsWith("reviews.json"),
  );

  if (!entry) {
    throw new Error("Aucun fichier reviews.json trouvé dans l'archive.");
  }

  const json = await entry.async("string");
  return parseReviewsJson(json);
}
