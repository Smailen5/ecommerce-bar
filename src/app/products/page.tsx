"use client";

import CategoryFilter from "@/components/molecules/CategoryFilter";
import ProductCard from "@/components/molecules/ProductCard";
import { products } from "@/config/db";
import { useState } from "react";

export default function Products() {
  // Stato per la categoria attiva selezionata
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Estrai categorie uniche dai prodotti
  const categories = Array.from(new Set(products.map((p) => p.category)));

  // Filtra i prodotti in base alla categoria selezionata
  const filteredProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-4xl font-bold">I Nostri Prodotti</h1>

      {/* Filtri Categoria */}
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Vista Mobile: Lista */}
      <div className="flex flex-col gap-4 md:hidden">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} {...product} priority={index < 2} />
        ))}
      </div>

      {/* Vista Tablet/Desktop: Griglia */}
      <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} {...product} priority={index < 6} />
        ))}
      </div>

      {/* Messaggio se non ci sono prodotti */}
      {filteredProducts.length === 0 && (
        <p className="text-center text-muted-foreground">
          Nessun prodotto trovato in questa categoria.
        </p>
      )}
    </div>
  );
}
