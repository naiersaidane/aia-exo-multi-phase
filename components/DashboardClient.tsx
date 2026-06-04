"use client";

import { useState } from "react";
import { computeAverageRating, ExportInvalideError } from "@/lib/reviews";
import { extractReviewsFromZip } from "@/lib/takeout";
import AverageRatingCard from "./AverageRatingCard";
import Dropzone from "./Dropzone";
import LoadingIndicator from "./LoadingIndicator";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; average: number | null; count: number }
  | { status: "error" };

export default function DashboardClient() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function handleFile(file: File) {
    setState({ status: "loading" });
    try {
      const avis = await extractReviewsFromZip(file);
      const average = computeAverageRating(avis);
      setState({ status: "done", average, count: avis.length });
    } catch (e) {
      // Phase 2 (US-9) : « fichier invalide » est désormais intentionnel et typé.
      // Tout autre échec (inattendu) est journalisé mais aboutit au même état,
      // faute de geste correctif distinct pour le boulanger. Le cas « aucun avis »
      // (zip valide mais vide) ne lève pas → reste un succès `done` (Phase 3).
      if (!(e instanceof ExportInvalideError)) {
        console.error("Échec inattendu de l'analyse :", e);
      }
      setState({ status: "error" });
    }
  }

  return (
    <div className="mt-12 flex flex-col gap-6">
      {state.status === "done" ? (
        <>
          <AverageRatingCard average={state.average} count={state.count} />
          <button
            type="button"
            onClick={() => setState({ status: "idle" })}
            className="self-start rounded-lg border border-graphite-black px-3 py-2.5 text-body-sm font-medium text-graphite-black transition-shadow hover:shadow-md"
          >
            Analyser un autre export
          </button>
        </>
      ) : (
        <>
          <Dropzone onFile={handleFile} disabled={state.status === "loading"} />
          {state.status === "loading" && <LoadingIndicator />}
          {state.status === "error" && (
            <div
              role="alert"
              className="rounded-2xl border border-cloud-mist bg-canvas-white px-6 py-5 shadow-sm"
            >
              <p className="text-body font-medium text-graphite-black">
                Impossible de lire ce fichier.
              </p>
              <p className="mt-1 text-body-sm text-stone-gray">
                Déposez le fichier .zip obtenu via Google Takeout pour votre
                fiche Google Business, puis réessayez.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
