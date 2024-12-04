import ProductCard from "@/components/molecules/ProductCard";
import { products } from "@/config/db";

export default function Products() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">I Nostri Prodotti</h1>

      {/* Vista Mobile: Lista */}
      <div className="flex flex-col gap-4 md:hidden">
        {products.map((product, index) => (
          <ProductCard key={product.id} {...product} priority={index < 2} />
        ))}
      </div>

      {/* Vista Tablet/Desktop: Griglia */}
      <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} {...product} priority={index < 6} />
        ))}
      </div>
    </div>
  );
}
