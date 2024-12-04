import ProductCard from '@/components/molecules/ProductCard';
import { products } from '@/config/db';

export default function Products() {
  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
      <h1 className='text-4xl font-bold mb-8'>I Nostri Prodotti</h1>

      {/* Vista Mobile: Lista */}
      <div className='md:hidden flex flex-col gap-4'>
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            {...product}
            priority={index < 2}
          />
        ))}
      </div>

      {/* Vista Tablet/Desktop: Griglia */}
      <div className='hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            {...product}
            priority={index < 6}
          />
        ))}
      </div>
    </div>
  );
}
