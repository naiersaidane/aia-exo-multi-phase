import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import {
  computeAverageRating,
  ExportInvalideError,
  mapStarRating,
  normalizeReview,
  parseReviewsJson,
} from "./reviews";
import type { Avis } from "./types";

const SAMPLE_PATH = resolve(__dirname, "../data/takeout-sample.zip");

/** Lit le reviews.json du sample, comme le ferait extractReviewsFromZip (sans le DOM `File`). */
async function loadSampleReviewsJson(): Promise<string> {
  const buffer = readFileSync(SAMPLE_PATH);
  const zip = await JSZip.loadAsync(buffer);
  const entry = Object.values(zip.files).find(
    (f) => !f.dir && f.name.endsWith("reviews.json"),
  );
  if (!entry) throw new Error("reviews.json introuvable dans le sample");
  return entry.async("string");
}

describe("mapStarRating", () => {
  it("convertit les mots en notes 1..5", () => {
    expect(mapStarRating("ONE")).toBe(1);
    expect(mapStarRating("THREE")).toBe(3);
    expect(mapStarRating("FIVE")).toBe(5);
  });

  it("lève sur un mot inconnu", () => {
    expect(() => mapStarRating("SIX")).toThrow();
  });
});

describe("normalizeReview", () => {
  it("met texte = '' quand comment est absent", () => {
    const avis = normalizeReview({ starRating: "FOUR", createTime: "2025-01-01T00:00:00.000Z" });
    expect(avis.texte).toBe("");
    expect(avis.note).toBe(4);
    expect(avis.date.toISOString()).toBe("2025-01-01T00:00:00.000Z");
  });

  it("conserve le commentaire quand il est présent", () => {
    const avis = normalizeReview({
      starRating: "FIVE",
      createTime: "2025-01-01T00:00:00.000Z",
      comment: "Excellent pain",
    });
    expect(avis.texte).toBe("Excellent pain");
  });
});

describe("computeAverageRating", () => {
  it("renvoie null pour une liste vide (jamais NaN)", () => {
    expect(computeAverageRating([])).toBeNull();
  });

  it("calcule la moyenne d'une liste", () => {
    const avis: Avis[] = [
      { date: new Date(), note: 2, texte: "" },
      { date: new Date(), note: 4, texte: "" },
    ];
    expect(computeAverageRating(avis)).toBe(3);
  });
});

describe("parseReviewsJson", () => {
  it("lève ExportInvalideError sur un JSON malformé", () => {
    expect(() => parseReviewsJson('{"reviews":[')).toThrow(ExportInvalideError);
  });

  it("lève ExportInvalideError quand la clé reviews est absente", () => {
    expect(() => parseReviewsJson('{"autre":1}')).toThrow(ExportInvalideError);
  });

  it("lève ExportInvalideError quand reviews n'est pas un tableau", () => {
    expect(() => parseReviewsJson('{"reviews":42}')).toThrow(ExportInvalideError);
  });

  it("lève ExportInvalideError sur null", () => {
    expect(() => parseReviewsJson("null")).toThrow(ExportInvalideError);
  });

  it("lève ExportInvalideError sur une note inconnue (requalification)", () => {
    expect(() =>
      parseReviewsJson(
        '{"reviews":[{"starRating":"SIX","createTime":"2025-01-01T00:00:00.000Z"}]}',
      ),
    ).toThrow(ExportInvalideError);
  });

  it("ne lève PAS sur un tableau vide (distinction Phase 2/3)", () => {
    const avis = parseReviewsJson('{"reviews":[]}');
    expect(avis).toEqual([]);
    expect(computeAverageRating(avis)).toBeNull();
  });
});

describe("sample Google Takeout (oracle)", () => {
  it("extrait 50 avis avec une moyenne de 4,32 et 10 avis sans commentaire", async () => {
    const json = await loadSampleReviewsJson();
    const avis = parseReviewsJson(json);

    expect(avis).toHaveLength(50);
    expect(computeAverageRating(avis)).toBeCloseTo(4.32, 5);

    const sansCommentaire = avis.filter((a) => a.texte === "").length;
    expect(sansCommentaire).toBe(10);

    // Toutes les notes sont bien dans 1..5 et toutes les dates valides.
    for (const a of avis) {
      expect(a.note).toBeGreaterThanOrEqual(1);
      expect(a.note).toBeLessThanOrEqual(5);
      expect(Number.isNaN(a.date.getTime())).toBe(false);
    }
  });
});
