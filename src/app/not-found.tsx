import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h2 className="mb-4 text-4xl font-bold">Pagina Non Trovata</h2>
      <p className="mb-8 text-center text-muted-foreground">
        La pagina che stai cercando non esiste o è stata rimossa.
      </p>
      <Link href="/">
        <Button>Torna alla Home</Button>
      </Link>
    </div>
  );
}
