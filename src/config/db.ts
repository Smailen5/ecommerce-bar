import ginImage from '@/assets/images/products/gin.jpg';
import rumImage from '@/assets/images/products/rum.jpg';
import whiskyImage from '@/assets/images/products/whisky.jpg';
import vodkaImage from '@/assets/images/products/belvedere.jpg';
import liquoriImage from '@/assets/images/products/disaronno.jpg';

import { StaticImageData } from 'next/image';

export type Product = {
  id: number;
  title: string;
  price: number;
  image: StaticImageData;
  description: string;
  category: 'gin' | 'whisky' | 'rum' | 'vodka' | 'liquori';
  details: {
    gradazione: string;
    provenienza: string;
    noteDegustazione: string[];
    servizio: string;
  };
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
    details: {
      gradazione: '42.7% Vol.',
      provenienza: 'Spagna, Costa Mediterranea',
      noteDegustazione: [
        'Aromi di rosmarino e timo al naso',
        'Note di olive verdi e basilico al palato',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per Gin Tonic con garnish di rosmarino e olive. Servire in un balloon glass con molto ghiaccio a 8-10°C'
    }
  },
  {
    id: 2,
    title: 'Monkey 47',
    price: 59.99,
    image: ginImage,
    description: '47 botaniche della Foresta Nera, inclusi mirtilli e fiori locali',
    category: 'gin',
    details: {
      gradazione: '47% Vol.',
      provenienza: 'Germania, Foresta Nera',
      noteDegustazione: [
        'Complesso bouquet di frutti di bosco e spezie',
        'Note balsamiche di pino e ginepro',
        'Finale speziato con tocchi di pepe e agrumi'
      ],
      servizio: 'Perfetto per un Gin Tonic premium con bacche di ginepro e scorza di lime. Servire in un coppa gin a 8-10°C'
    }
  },
  {
    id: 3,
    title: 'Hendrick\'s',
    price: 39.99,
    image: ginImage,
    description: 'Gin scozzese con infusione di rosa e cetriolo',
    category: 'gin',
    details: {
      gradazione: '40% Vol.',
      provenienza: 'Scozia, Speyside',
      noteDegustazione: [
        'Aromi di rosa e cetriolo',
        'Note di frutta secca e spezie',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per Gin Tonic con garnish di rosa e cetriolo. Servire in un balloon glass con molto ghiaccio a 8-10°C'
    }
  },

  // Whisky
  {
    id: 4,
    title: 'Macallan 18',
    price: 299.99,
    image: whiskyImage,
    description: 'Single malt invecchiato 18 anni in botti di sherry',
    category: 'whisky',
    details: {
      gradazione: '43% Vol.',
      provenienza: 'Scozia, Speyside',
      noteDegustazione: [
        'Ricchi aromi di frutta secca e sherry',
        'Note di cioccolato fondente e arancia candita',
        'Finale lungo con sentori di legno pregiato e spezie'
      ],
      servizio: 'Da degustare liscio o con poche gocce d\'acqua in un tumbler basso. Temperatura ideale 18-20°C'
    }
  },
  {
    id: 5,
    title: 'Lagavulin 16',
    price: 89.99,
    image: whiskyImage,
    description: 'Whisky torbato dell\'isola di Islay',
    category: 'whisky',
    details: {
      gradazione: '46% Vol.',
      provenienza: 'Isola di Islay, Scozia',
      noteDegustazione: [
        'Aromi intensi di sale marino e pepe',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 16-18°C'
    }
  },
  {
    id: 6,
    title: 'Yamazaki 12',
    price: 159.99,
    image: whiskyImage,
    description: 'Single malt giapponese invecchiato 12 anni',
    category: 'whisky',
    details: {
      gradazione: '43% Vol.',
      provenienza: 'Giappone, Hokkaido',
      noteDegustazione: [
        'Aromi delicati di frutta secca e spezie',
        'Note di cioccolato fondente e arancia candita',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Da degustare liscio o con poche gocce d\'acqua in un tumbler basso. Temperatura ideale 12-14°C'
    }
  },

  // Rum
  {
    id: 7,
    title: 'Zacapa 23',
    price: 79.99,
    image: rumImage,
    description: 'Rum guatemalteco invecchiato con metodo solera',
    category: 'rum',
    details: {
      gradazione: '40% Vol.',
      provenienza: 'Guatemala',
      noteDegustazione: [
        'Aromi intensi di frutta secca e spezie',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 20-22°C'
    }
  },
  {
    id: 8,
    title: 'Diplomatico Reserva',
    price: 49.99,
    image: rumImage,
    description: 'Rum venezuelano morbido e complesso',
    category: 'rum',
    details: {
      gradazione: '40% Vol.',
      provenienza: 'Venezuela',
      noteDegustazione: [
        'Aromi delicati di frutta secca e spezie',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 20-22°C'
    }
  },
  {
    id: 9,
    title: 'Appleton 21',
    price: 189.99,
    image: rumImage,
    description: 'Rum giamaicano invecchiato 21 anni',
    category: 'rum',
    details: {
      gradazione: '40% Vol.',
      provenienza: 'Giamaica',
      noteDegustazione: [
        'Aromi intensi di frutta secca e spezie',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 20-22°C'
    }
  },

  // Vodka
  {
    id: 10,
    title: 'Belvedere',
    price: 45.99,
    image: vodkaImage,
    description: 'Vodka polacca premium da segale',
    category: 'vodka',
    details: {
      gradazione: '40% Vol.',
      provenienza: 'Polonia',
      noteDegustazione: [
        'Aromi delicati di frutta secca e spezie',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 18-20°C'
    }
  },
  {
    id: 11,
    title: 'Grey Goose',
    price: 39.99,
    image: vodkaImage,
    description: 'Vodka francese da grano invernale',
    category: 'vodka',
    details: {
      gradazione: '40% Vol.',
      provenienza: 'Francia',
      noteDegustazione: [
        'Aromi delicati di frutta secca e spezie',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 18-20°C'
    }
  },

  // Liquori
  {
    id: 12,
    title: 'Chartreuse Verde',
    price: 59.99,
    image: liquoriImage,
    description: 'Liquore francese con 130 erbe e piante',
    category: 'liquori',
    details: {
      gradazione: '40% Vol.',
      provenienza: 'Francia',
      noteDegustazione: [
        'Aromi delicati di erbe aromatiche e spezie',
        'Note di ginepro e timo',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 18-20°C'
    }
  },
  {
    id: 13,
    title: 'Amaro del Capo',
    price: 24.99,
    image: liquoriImage,
    description: 'Amaro calabrese con 29 erbe e spezie',
    category: 'liquori',
    details: {
      gradazione: '38% Vol.',
      provenienza: 'Calabria, Italia',
      noteDegustazione: [
        'Aromi intensi di erbe aromatiche e spezie',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 18-20°C'
    }
  },
  {
    id: 14,
    title: 'Disaronno',
    price: 29.99,
    image: liquoriImage,
    description: 'Liquore italiano alle mandorle',
    category: 'liquori',
    details: {
      gradazione: '38% Vol.',
      provenienza: 'Italia',
      noteDegustazione: [
        'Aromi delicati di mandorle e spezie',
        'Note di pepe e ginepro',
        'Finale lungo e sapido con sentori di ginepro'
      ],
      servizio: 'Ideale per un\'amaro cocktail con ghiaccio. Temperatura ideale 18-20°C'
    }
  },
];
