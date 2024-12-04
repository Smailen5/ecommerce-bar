export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Informazioni di contatto */}
          <div>
            <h3 className="mb-4 font-bold">Contatti</h3>
            <address className="not-italic">
              <p>Via Roma, 123</p>
              <p>20100 Milano (MI)</p>
              <p>Tel: +39 02 1234567</p>
              <p>Email: info@ecommercebar.it</p>
            </address>
          </div>

          {/* Informazioni legali */}
          <div>
            <h3 className="mb-4 font-bold">Informazioni Legali</h3>
            <p>P.IVA: 12345678901</p>
            <p>REA: MI-1234567</p>
            <p>Cap. Soc. € 10.000 i.v.</p>
          </div>

          {/* Orari */}
          <div>
            <h3 className="mb-4 font-bold">Orari di Apertura</h3>
            <p>Lunedì - Venerdì: 10:00 - 22:00</p>
            <p>Sabato: 10:00 - 23:00</p>
            <p>Domenica: 11:00 - 22:00</p>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Ecommerce Bar. Tutti i diritti
            riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
