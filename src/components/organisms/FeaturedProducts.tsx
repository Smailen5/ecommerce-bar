import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function FeaturedProducts() {
  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold">
          I Nostri Prodotti in Evidenza
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Prodotti in evidenza */}
          {/* Puoi creare un componente ProductCard separato */}
        </div>
        <div className="mt-12 text-center">
          <Link href="/products">
            <Button variant="outline" size="lg">
              Vedi tutti i prodotti
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
