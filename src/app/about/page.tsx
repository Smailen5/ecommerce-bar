import Image from 'next/image';
import aboutImage from '@/assets/images/about.jpg';

export default function AboutPage() {
  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
      <h1 className='text-4xl font-bold mb-8'>La Nostra Storia</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
        <div>
          <p className='text-lg mb-6'>
            Storia del bar, missione, visione...
          </p>
          <p className='text-lg mb-6'>
            Descrizione della selezione di prodotti...
          </p>
        </div>
        <div className='relative h-[400px]'>
          <Image
            src={aboutImage}
            alt='Il nostro bar'
            fill
            className='object-cover rounded-lg'
          />
        </div>
      </div>
    </div>
  );
}
