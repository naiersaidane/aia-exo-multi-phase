interface AverageRatingCardProps {
  average: number | null;
  count: number;
}

const noteFormatter = new Intl.NumberFormat("fr-FR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const countFormatter = new Intl.NumberFormat("fr-FR");

export default function AverageRatingCard({
  average,
  count,
}: AverageRatingCardProps) {
  const noteLabel = average === null ? "—" : noteFormatter.format(average);
  const avisLabel =
    count === 0
      ? "Aucun avis dans cet export"
      : `sur ${countFormatter.format(count)} avis`;

  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-canvas-white p-6 shadow-sm">
      <h2 className="text-body-sm font-medium uppercase tracking-[0.4px] text-stone-gray">
        Note moyenne
      </h2>
      <p className="flex items-baseline gap-2">
        <span className="text-display font-semibold leading-none text-graphite-black">
          {noteLabel}
        </span>
        {average !== null && (
          <span className="text-subheading font-medium text-smoke-gray">
            / 5
          </span>
        )}
      </p>
      <p className="text-body text-storm-gray">{avisLabel}</p>
    </section>
  );
}
