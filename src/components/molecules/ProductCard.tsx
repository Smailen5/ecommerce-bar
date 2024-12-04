import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

type ProductCardProps = {
  id: number;
  title: string;
  price: number;
  image: string | StaticImageData;
  category: string;
  priority?: boolean;
};

export default function ProductCard({
  id,
  title,
  price,
  image,
  category,
  priority = false,
}: ProductCardProps) {
  return (
    <Link href={`/products/${id}`} className='group'>
      <div className='bg-card rounded-lg shadow overflow-hidden transition-transform hover:scale-[1.02]'>
        <div className='relative h-48 md:h-64'>
          <Image
            src={image}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className='object-cover'
          />
        </div>
        <div className='p-4'>
          <h3 className='font-bold text-lg mb-1'>{title}</h3>
          <p className='text-muted-foreground text-sm mb-2'>{category}</p>
          <span className='text-lg font-bold'>€{price.toFixed(2)}</span>
        </div>
      </div>
    </Link>
  );
}
