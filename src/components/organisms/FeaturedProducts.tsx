import ProductCard from "@/components/molecules/ProductCard";
import { Button } from "@/components/ui/button";
import { products } from "@/config/db";
import Link from "next/link";

function getRandomProductByCategory(category: string) {
  const categoryProducts = products.filter((p) => p.category === category);
  const randomIndex = Math.floor(Math.random() * categoryProducts.length);
  return categoryProducts[randomIndex];
}

// Selezioniamo tre categorie diverse e un prodotto casuale per ognuna
const categories = ["gin", "whisky", "rum"];
const featuredProducts = categories.map((category) =>
  getRandomProductByCategory(category)
);

export default function FeaturedProducts() {
  return (
    <section className="bg-muted/50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold">
          I Nostri Prodotti in Evidenza
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              priority
            />
          ))}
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
