import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h2 className="text-4xl font-bold mb-4">Pagina Non Trovata</h2>
      <p className="text-muted-foreground mb-8 text-center">
        La pagina che stai cercando non esiste o è stata rimossa.
      </p>
      <Link href="/">
        <Button>Torna alla Home</Button>
      </Link>
    </div>
  );
}
