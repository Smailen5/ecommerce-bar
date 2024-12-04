import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroContent() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
        Benvenuti nel nostro Bar
      </h1>
      <p className="mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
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
