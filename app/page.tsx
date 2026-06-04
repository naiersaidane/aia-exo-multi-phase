import DashboardClient from "@/components/DashboardClient";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col px-6 py-16 sm:py-24">
      <header className="flex flex-col gap-4">
        <p className="text-body-sm font-medium uppercase tracking-[0.6px] text-action-terracotta">
          Fournée
        </p>
        <h1 className="text-heading font-semibold text-graphite-black sm:text-heading-lg">
          Vos avis Google, en un coup d&apos;œil
        </h1>
        <p className="max-w-xl text-body text-storm-gray">
          Déposez l&apos;export Google Takeout de votre fiche Google Business.
          L&apos;analyse démarre aussitôt — aucun compte, aucun réglage.
        </p>
      </header>

      <DashboardClient />
    </main>
  );
}
