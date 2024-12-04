import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroContent() {
  return (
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
  );
}
