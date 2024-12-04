import { products } from '@/config/db';
import ProductCard from '@/components/molecules/ProductCard';

export default function Products() {
  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
      <h1 className='text-4xl font-bold mb-8'>I Nostri Prodotti</h1>

      {/* Vista Mobile: Lista */}
      <div className='md:hidden space-y-6'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            category={product.category}
          />
        ))}
      </div>

      {/* Vista Tablet/Desktop: Griglia */}
      <div className='hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            category={product.category}
          />
        ))}
      </div>
    </div>
  );
}
