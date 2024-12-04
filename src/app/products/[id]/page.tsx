import { Button } from "@/components/ui/button";
import { products } from "@/config/db";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find(p => p.id === parseInt(id));

  return {
    title: product ? `${product.title} - Ecommerce Bar` : 'Prodotto non trovato',
    description: product?.description || 'Prodotto non disponibile',
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/products">
          <Button variant="ghost" className="flex items-center gap-2">
            <ChevronLeft className="h-4 w-4" />
            Torna ai Prodotti
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Immagine */}
        <div className="relative h-[400px] md:h-[500px]">
          <Image
            src={product.image}
            alt={product.title}
            priority
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="rounded-lg object-cover"
          />
        </div>

        {/* Dettagli */}
        <div>
          <h1 className="mb-2 text-4xl font-bold">{product.title}</h1>
          <p className="mb-4 uppercase tracking-wide text-muted-foreground">
            {product.category}
          </p>

          {/* Prezzo e bottone sulla stessa linea */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-2xl font-bold">€{product.price.toFixed(2)}</p>
            <Button size="lg">Aggiungi al Carrello</Button>
          </div>

          <div className="mb-8 space-y-6">
            <p className="text-lg">{product.description}</p>

            <div>
              <h2 className="mb-2 text-xl font-bold">Dettagli</h2>
              <dl className="grid grid-cols-2 gap-4">
                <dt className="font-semibold">Gradazione:</dt>
                <dd>{product.details.gradazione}</dd>
                <dt className="font-semibold">Provenienza:</dt>
                <dd>{product.details.provenienza}</dd>
              </dl>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-bold">Note di Degustazione</h2>
              <ul className="list-disc space-y-1 pl-5">
                {product.details.noteDegustazione.map((nota, i) => (
                  <li key={i}>{nota}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-bold">Servizio Consigliato</h2>
              <p>{product.details.servizio}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
