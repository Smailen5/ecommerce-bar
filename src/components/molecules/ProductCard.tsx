import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { StaticImageData } from 'next/image';

type ProductCardProps = {
  title: string;
  price: number;
  image: string | StaticImageData;
  description: string;
};

export default function ProductCard({ title, price, image, description }: ProductCardProps) {
  return (
    <div className='bg-card rounded-lg shadow overflow-hidden'>
      <div className='relative h-48 md:h-64'>
        <Image
          src={image}
          alt={title}
          fill
          className='object-cover'
        />
      </div>
      <div className='p-4'>
        <h3 className='font-bold text-lg mb-2'>{title}</h3>
        <p className='text-muted-foreground text-sm mb-4'>{description}</p>
        <div className='flex items-center justify-between'>
          <span className='text-lg font-bold'>€{price.toFixed(2)}</span>
          <Button>Aggiungi al carrello</Button>
        </div>
      </div>
    </div>
  );
}
