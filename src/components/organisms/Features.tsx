import FeatureCard from "../molecules/FeatureCard";

const features = [
  {
    title: "Selezione Esclusiva",
    description: "Liquori e distillati rari e di nicchia, selezionati con cura",
  },
  {
    title: "Esperienza Unica",
    description:
      "Cocktail signature e bevande artigianali create dai nostri esperti",
  },
  {
    title: "Consegna Sicura",
    description: "Spedizione accurata e protetta per i tuoi ordini",
  },
];

export default function Features() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
