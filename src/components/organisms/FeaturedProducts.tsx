import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">I Nostri Prodotti in Evidenza</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Prodotti in evidenza */}
          {/* Puoi creare un componente ProductCard separato */}
        </div>
        <div className="text-center mt-12">
          <Link href="/products">
            <Button variant="outline" size="lg">Vedi tutti i prodotti</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
