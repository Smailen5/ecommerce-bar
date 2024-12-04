import ginImage from '@/assets/images/products/gin.jpg';
import rumImage from '@/assets/images/products/rum.jpg';
import whiskyImage from '@/assets/images/products/whisky.jpg';
import { StaticImageData } from 'next/image';

export type Product = {
  id: number;
  title: string;
  price: number;
  image: StaticImageData;
  description: string;
  category: 'gin' | 'whisky' | 'rum' | 'vodka' | 'liquori';
};

export const products: Product[] = [
  // Gin
  {
    id: 1,
    title: 'Gin Mare',
    price: 45.99,
    image: ginImage,
    description: 'Gin mediterraneo con botaniche uniche come olive, basilico e rosmarino',
    category: 'gin',
  },
  {
    id: 2,
    title: 'Monkey 47',
    price: 59.99,
    image: ginImage,
    description: '47 botaniche della Foresta Nera, inclusi mirtilli e fiori locali',
    category: 'gin',
  },
  {
    id: 3,
    title: 'Hendrick\'s',
    price: 39.99,
    image: ginImage,
    description: 'Gin scozzese con infusione di rosa e cetriolo',
    category: 'gin',
  },

  // Whisky
  {
    id: 4,
    title: 'Macallan 18',
    price: 299.99,
    image: whiskyImage,
    description: 'Single malt invecchiato 18 anni in botti di sherry',
    category: 'whisky',
  },
  {
    id: 5,
    title: 'Lagavulin 16',
    price: 89.99,
    image: whiskyImage,
    description: 'Whisky torbato dell\'isola di Islay',
    category: 'whisky',
  },
  {
    id: 6,
    title: 'Yamazaki 12',
    price: 159.99,
    image: whiskyImage,
    description: 'Single malt giapponese invecchiato 12 anni',
    category: 'whisky',
  },

  // Rum
  {
    id: 7,
    title: 'Zacapa 23',
    price: 79.99,
    image: rumImage,
    description: 'Rum guatemalteco invecchiato con metodo solera',
    category: 'rum',
  },
  {
    id: 8,
    title: 'Diplomatico Reserva',
    price: 49.99,
    image: rumImage,
    description: 'Rum venezuelano morbido e complesso',
    category: 'rum',
  },
  {
    id: 9,
    title: 'Appleton 21',
    price: 189.99,
    image: rumImage,
    description: 'Rum giamaicano invecchiato 21 anni',
    category: 'rum',
  },

  // Vodka
  {
    id: 10,
    title: 'Belvedere',
    price: 45.99,
    image: ginImage, // Sostituire con vodkaImage
    description: 'Vodka polacca premium da segale',
    category: 'vodka',
  },
  {
    id: 11,
    title: 'Grey Goose',
    price: 39.99,
    image: ginImage, // Sostituire con vodkaImage
    description: 'Vodka francese da grano invernale',
    category: 'vodka',
  },

  // Liquori
  {
    id: 12,
    title: 'Chartreuse Verde',
    price: 59.99,
    image: ginImage, // Sostituire con liquoriImage
    description: 'Liquore francese con 130 erbe e piante',
    category: 'liquori',
  },
  {
    id: 13,
    title: 'Amaro del Capo',
    price: 24.99,
    image: ginImage, // Sostituire con liquoriImage
    description: 'Amaro calabrese con 29 erbe e spezie',
    category: 'liquori',
  },
  {
    id: 14,
    title: 'Disaronno',
    price: 29.99,
    image: ginImage, // Sostituire con liquoriImage
    description: 'Liquore italiano alle mandorle',
    category: 'liquori',
  },
];
