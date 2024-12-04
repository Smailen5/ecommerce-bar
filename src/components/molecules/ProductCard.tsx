import Image, { StaticImageData } from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: number;
  title: string;
  price: number;
  image: string | StaticImageData;
  category: string;
  description: string;
  priority?: boolean;
};

function truncateText(text: string, maxLength: number = 100) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
}

export default function ProductCard({
  id,
  title,
  price,
  image,
  category,
  description,
  priority = false,
}: ProductCardProps) {
  return (
    <Link href={`/products/${id}`} className="group">
      <div className="overflow-hidden rounded-lg bg-card shadow transition-transform hover:scale-[1.02]">
        <div className="relative h-48 md:h-64">
          <Image
            src={image}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="mb-1 text-lg font-bold">{title}</h3>
          <p className="mb-2 text-sm text-muted-foreground">{category}</p>
          <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
            {truncateText(description)}
          </p>
          <span className="text-lg font-bold">€{price.toFixed(2)}</span>
        </div>
      </div>
    </Link>
  );
}
