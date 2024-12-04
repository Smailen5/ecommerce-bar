import { products } from '@/config/db';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

interface Props {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: Props) {
  const id = await Promise.resolve(parseInt(params.id));
  const product = products.find(p => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
      <div className='mb-8'>
        <Link href="/products">
          <Button variant="ghost" className='flex items-center gap-2'>
            <ChevronLeft className="h-4 w-4" />
            Torna ai Prodotti
          </Button>
        </Link>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
        {/* Immagine */}
        <div className='relative h-[400px] md:h-[500px]'>
          <Image
            src={product.image}
            alt={product.title}
            priority
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className='object-cover rounded-lg'
          />
        </div>

        {/* Dettagli */}
        <div>
          <h1 className='text-4xl font-bold mb-2'>{product.title}</h1>
          <p className='text-muted-foreground uppercase tracking-wide mb-4'>
            {product.category}
          </p>

          {/* Prezzo e bottone sulla stessa linea */}
          <div className='flex items-center justify-between mb-6'>
            <p className='text-2xl font-bold'>€{product.price.toFixed(2)}</p>
            <Button size="lg">
              Aggiungi al Carrello
            </Button>
          </div>

          <div className='space-y-6 mb-8'>
            <p className='text-lg'>{product.description}</p>

            <div>
              <h2 className='text-xl font-bold mb-2'>Dettagli</h2>
              <dl className='grid grid-cols-2 gap-4'>
                <dt className='font-semibold'>Gradazione:</dt>
                <dd>{product.details.gradazione}</dd>
                <dt className='font-semibold'>Provenienza:</dt>
                <dd>{product.details.provenienza}</dd>
              </dl>
            </div>

            <div>
              <h2 className='text-xl font-bold mb-2'>Note di Degustazione</h2>
              <ul className='list-disc pl-5 space-y-1'>
                {product.details.noteDegustazione.map((nota, i) => (
                  <li key={i}>{nota}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className='text-xl font-bold mb-2'>Servizio Consigliato</h2>
              <p>{product.details.servizio}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
