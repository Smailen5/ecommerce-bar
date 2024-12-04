import ginImage from '@/assets/images/products/gin.jpg';
import rumImage from '@/assets/images/products/rum.jpg';
import whiskyImage from '@/assets/images/products/whisky.jpg';
import ProductCard from '@/components/molecules/ProductCard';

// Dati di esempio - in futuro verranno da un'API/database
const products = [
  {
    id: 1,
    title: 'Gin Premium',
    price: 45.99,
    image: ginImage,
    description: 'Gin artigianale con botaniche selezionate',
  },
  {
    id: 2,
    title: 'Whisky Single Malt',
    price: 89.99,
    image: whiskyImage,
    description: 'Whisky invecchiato 12 anni in botti di quercia',
  },
  {
    id: 3,
    title: 'Rum Riserva',
    price: 59.99,
    image: rumImage,
    description: 'Rum premium dai Caraibi',
  },
  // Aggiungi altri prodotti...
];

export default function Products() {
  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
      <h1 className='text-4xl font-bold mb-8'>I Nostri Prodotti</h1>

      {/* Vista Mobile: Lista */}
      <div className='md:hidden space-y-6'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            description={product.description}
          />
        ))}
      </div>

      {/* Vista Tablet/Desktop: Griglia */}
      <div className='hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}
