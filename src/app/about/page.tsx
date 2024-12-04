import aboutImage from "@/assets/images/about.jpg";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">La Nostra Storia</h1>
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-6 text-lg">Storia del bar, missione, visione...</p>
          <p className="mb-6 text-lg">
            Descrizione della selezione di prodotti...
          </p>
        </div>
        <div className="relative h-[400px]">
          <Image
            src={aboutImage}
            alt="Il nostro bar"
            fill
            className="rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}
