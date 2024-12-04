import Image from 'next/image';
import heroImage from '@/assets/images/hero-bar.jpg';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative">
      <div className="h-[600px] md:h-[500px] lg:h-[400px] xl:h-[450px] relative">
        <Image
          src={heroImage}
          alt='Hero bar'
          priority
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Benvenuti nel nostro Bar
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
            Scopri la nostra selezione di cocktail e bevande artigianali
          </p>
          <Link href="/products">
            <Button size="lg" className="text-lg">
              Scopri i nostri prodotti
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
