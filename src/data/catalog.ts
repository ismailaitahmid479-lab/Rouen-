export type Category =
  | "Tous"
  | "Alcools (Tous)"
  | "Vodka"
  | "Whisky"
  | "Rhum"
  | "Gin"
  | "Téquila"
  | "Champagnes"
  | "Vins"
  | "Bières"
  | "Sodas Jus Eaux"
  | "Salé"
  | "Sucré"
  | "Boulangerie"
  | "Café et Thé"
  | "Crèmerie & Frais"
  | "Pâtes & Épicerie"
  | "Hygiène & Maison";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<Category, 'Tous'>;
  categories: Exclude<Category, 'Tous'>[];
  brand: string;
  volume: string;
  price: number;
  originalPrice: number | null;
  description: string;
  ribbon: string;
  inStock: boolean;
  image: string;
  featuredOrder: number;
}

export interface DeliveryZone {
  id: string;
  name: string;
  postalCodes: string;
  minOrder: number;
  minFree: number;
  eta: string;
  feeBelowMin: number;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: Exclude<Category, 'Tous'>;
  categories: Exclude<Category, 'Tous'>[];
  unitLabel: string;
  price: number;
  quantity: number;
  image: string;
}

export const CATEGORIES: Category[] = [
  "Tous",
  "Alcools (Tous)",
  "Vodka",
  "Whisky",
  "Rhum",
  "Gin",
  "Téquila",
  "Champagnes",
  "Vins",
  "Bières",
  "Sodas Jus Eaux",
  "Salé",
  "Sucré",
  "Boulangerie",
  "Café et Thé",
  "Crèmerie & Frais",
  "Pâtes & Épicerie",
  "Hygiène & Maison"
];

export const HERO_IMAGE = '/src/assets/images/hero_night_aisles_1797850241323.jpg';

export interface HeroSlide {
  src: string;
  alt: string;
  step: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/src/assets/images/hero_night_aisles_1797850241323.jpg',
    alt: 'Équipe de nuit préparant les commandes dans les grands rayons d’épicerie et boissons avec la nuit visible par les vitrines',
    step: 'Rayons de nuit',
  },
  {
    src: '/src/assets/images/hero_night_chillers_1797850240454.jpg',
    alt: 'Quatre équipiers de nuit longeant les vitrines réfrigérées et les rayonnages fournis pour scanner et préparer les commandes',
    step: 'Sélection au frais',
  },
  {
    src: '/src/assets/images/hero_night_packing_1797850240848.jpg',
    alt: 'Équipe de nuit emballant les produits frais et boissons dans des sacs kraft au comptoir devant les portes vitrées sur la rue nocturne',
    step: 'Emballage express',
  },
  {
    src: '/src/assets/images/hero_night_handoff_1797850241580.jpg',
    alt: 'Remise nocturne des sacs de commande au livreur devant la rue éclairée et le scooter prêt à partir',
    step: 'Départ livraison',
  },
];

export const MIN_DELIVERY_ORDER = 40;
export const FREE_DELIVERY_THRESHOLD = 50;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'rouen-centre',
    name: 'Rouen Centre & Rive Droite',
    postalCodes: '76000',
    minOrder: 40,
    minFree: 50,
    eta: '20 – 30 min',
    feeBelowMin: 4.9,
  },
  {
    id: 'rouen-rive-gauche',
    name: 'Rouen Rive Gauche & Saint-Sever',
    postalCodes: '76100',
    minOrder: 40,
    minFree: 50,
    eta: '20 – 30 min',
    feeBelowMin: 4.9,
  },
  {
    id: 'sotteville-petit-quevilly',
    name: 'Sotteville-lès-Rouen & Le Petit-Quevilly',
    postalCodes: '76300 · 76140',
    minOrder: 40,
    minFree: 50,
    eta: '25 – 35 min',
    feeBelowMin: 4.9,
  },
  {
    id: 'msa-bois-guillaume',
    name: 'Mont-Saint-Aignan & Bois-Guillaume',
    postalCodes: '76130 · 76230',
    minOrder: 40,
    minFree: 50,
    eta: '25 – 40 min',
    feeBelowMin: 4.9,
  },
  {
    id: 'bihorel-darnetal',
    name: 'Bihorel, Darnétal & Bonsecours',
    postalCodes: '76420 · 76160 · 76240',
    minOrder: 40,
    minFree: 50,
    eta: '30 – 40 min',
    feeBelowMin: 5.9,
  },
  {
    id: 'canteleu-deville',
    name: 'Canteleu, Déville & Grand-Quevilly',
    postalCodes: '76380 · 76250 · 76120',
    minOrder: 40,
    minFree: 50,
    eta: '30 – 45 min',
    feeBelowMin: 5.9,
  },
  {
    id: 'st-etienne-oissel',
    name: 'Saint-Étienne-du-Rouvray & Oissel',
    postalCodes: '76800 · 76350',
    minOrder: 50,
    minFree: 50,
    eta: '35 – 50 min',
    feeBelowMin: 0,
  },
];

export const ALCOHOL_CATEGORIES: string[] = [
  'Alcools (Tous)',
  'Vodka',
  'Whisky',
  'Rhum',
  'Gin',
  'Téquila',
  'Champagnes',
  'Vins',
  'Bières',
];

export const PRODUCTS: Product[] = [
  {
    "id": "prod_01KGS8S7KS94DF3QRBRV0GQ3YW",
    "slug": "kinder-bueno-83g",
    "name": "Kinder Bueno 83g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "83g",
    "price": 2.0,
    "originalPrice": null,
    "description": "Kinder Bueno 83g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/02-kinder-bueno-83g.jpg",
    "featuredOrder": 2
  },
  {
    "id": "prod_01KGS8S7F90DNF8C6ZES6GHRG0",
    "slug": "mandms-crispy-36g",
    "name": "M&M’s Crispy 36g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "36g",
    "price": 2.0,
    "originalPrice": null,
    "description": "M&M’s Crispy 36g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/03-mandms-crispy-36g.jpg",
    "featuredOrder": 3
  },
  {
    "id": "prod_01KGS8S7AZF52K7NV2NVND21ZY",
    "slug": "mandms-cacahuetes-enrobees-chocolat-45g",
    "name": "M&M’s Cacahuètes enrobées chocolat 45g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "45g",
    "price": 2.0,
    "originalPrice": null,
    "description": "M&M’s Cacahuètes enrobées chocolat 45g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/04-mandms-cacahuetes-enrobees-chocolat-45g.jpeg",
    "featuredOrder": 4
  },
  {
    "id": "prod_01KGS8S77WC5F03X4NTR9R0YYE",
    "slug": "kinder-bueno-white-39g",
    "name": "Kinder Bueno White 39g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "39g",
    "price": 2.0,
    "originalPrice": null,
    "description": "Kinder Bueno White 39g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/05-kinder-bueno-white-39g.jpg",
    "featuredOrder": 5
  },
  {
    "id": "prod_01KGS8S7662D6X3P66SWSM7QKZ",
    "slug": "eau-plate-cristalline-50cl",
    "name": "Eau plate Cristalline 50cl",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "50cl",
    "price": 1.5,
    "originalPrice": null,
    "description": "Eau plate Cristalline 50cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/06-eau-plate-cristalline-50cl.webp",
    "featuredOrder": 6
  },
  {
    "id": "prod_01KGS8S6ZCXMBBY2MM2RYSNKVX",
    "slug": "bonbon-fini-bisou-fraise-90g",
    "name": "Bonbon Fini Bisou Fraise 90g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "90g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Bonbon Fini Bisou Fraise 90g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/07-bonbon-fini-bisou-fraise-90g.jpg",
    "featuredOrder": 7
  },
  {
    "id": "prod_01KGS8S6XZ9QDEPBQ9RQJNC617",
    "slug": "eau-gazeuse-perrier-1l",
    "name": "Eau gazeuse Perrier 1L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 2.5,
    "originalPrice": null,
    "description": "Eau gazeuse Perrier 1L - Délicieux à tous moments !",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/08-eau-gazeuse-perrier-1l.png",
    "featuredOrder": 8
  },
  {
    "id": "prod_01KGS8S6WKFCE1XC5DZF05XC86",
    "slug": "eau-plate-cristalline-15l",
    "name": "Eau plate Cristalline 1,5L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,5L",
    "price": 2.0,
    "originalPrice": null,
    "description": "Eau plate Cristalline 1,5L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/09-eau-plate-cristalline-15l.png",
    "featuredOrder": 9
  },
  {
    "id": "prod_01KGS8S6SZW6BSE7C11TRE0Z7J",
    "slug": "bonbon-fini-jelly-cola-90g",
    "name": "Bonbon Fini Jelly Cola 90g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "90g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Bonbon Fini Jelly Cola 90g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/10-bonbon-fini-jelly-cola-90g.jpg",
    "featuredOrder": 10
  },
  {
    "id": "prod_01KGS8S6T6SH2ACD73WDVB5AHT",
    "slug": "bonbon-fini-oeuf-au-plat-90g",
    "name": "Bonbon Fini Œuf au plat 90g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "90g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Bonbon Fini Œuf au plat 90g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/11-bonbon-fini-oeuf-au-plat-90g.png",
    "featuredOrder": 11
  },
  {
    "id": "prod_01KGS8S6RPRNHEJYYA5NWE5DBG",
    "slug": "bonbon-fini-tapis-magique-90g",
    "name": "Bonbon Fini Tapis magique 90g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "90g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Bonbon Fini Tapis magique 90g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/12-bonbon-fini-tapis-magique-90g.webp",
    "featuredOrder": 12
  },
  {
    "id": "prod_01KGS8S6KNSE38WYP1AH7FD8SN",
    "slug": "bonbon-fini-bouteille-rose-and-bleu-90g",
    "name": "Bonbon Fini Bouteille rose & bleu 90g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "90g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Bonbon Fini Bouteille rose & bleu 90g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/13-bonbon-fini-bouteille-rose-and-bleu-90g.png",
    "featuredOrder": 13
  },
  {
    "id": "prod_01KGS8S6GV4MWD17J84AXF1Z6C",
    "slug": "bonbon-fini-jelly-crocodile-90g",
    "name": "Bonbon Fini Jelly Crocodile 90g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "90g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Bonbon Fini Jelly Crocodile 90g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/14-bonbon-fini-jelly-crocodile-90g.jpg",
    "featuredOrder": 14
  },
  {
    "id": "prod_01KGS8S6DSPT8RBS4F7FAPPX18",
    "slug": "bonbon-fini-jelly-bananas-90g",
    "name": "Bonbon Fini Jelly Bananas 90g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "90g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Bonbon Fini Jelly Bananas 90g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/15-bonbon-fini-jelly-bananas-90g.jpg",
    "featuredOrder": 15
  },
  {
    "id": "prod_01KGS6MG15G0737863W2AE23AT",
    "slug": "chips-bretz-fromage-125g",
    "name": "Chips Bretz Fromage 125g",
    "category": "Salé",
    "categories": [
      "Salé"
    ],
    "brand": "Bay Night",
    "volume": "125g",
    "price": 3.5,
    "originalPrice": null,
    "description": "Chips Bretz Fromage 125g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/16-chips-bretz-fromage-125g.webp",
    "featuredOrder": 16
  },
  {
    "id": "prod_01KGS6MF58NDJ5DNXTD9WCV6H6",
    "slug": "gateau-milka-choco-and-cake-fourre-chocolat-175g",
    "name": "Gâteau Milka Choco & Cake fourré chocolat 175g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "175g",
    "price": 4.0,
    "originalPrice": null,
    "description": "Gâteau Milka Choco & Cake fourré chocolat 175g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/17-gateau-milka-choco-and-cake-fourre-chocolat-175g.jpg",
    "featuredOrder": 17
  },
  {
    "id": "prod_01KGS6MF0VPNSNVWNV55ZA1RGV",
    "slug": "chips-bretz-barbecue-125g",
    "name": "Chips Bretz Barbecue 125g",
    "category": "Salé",
    "categories": [
      "Salé"
    ],
    "brand": "Bay Night",
    "volume": "125g",
    "price": 3.5,
    "originalPrice": null,
    "description": "Chips Bretz Barbecue 125g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/18-chips-bretz-barbecue-125g.jpg",
    "featuredOrder": 18
  },
  {
    "id": "prod_01KGS6MEXR4HA83CZ22E1751A4",
    "slug": "gateau-milka-biscuit-chocapos-chocolat-au-lait-260g",
    "name": "Gâteau Milka Biscuit Chocapos chocolat au lait 260g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "260g",
    "price": 4.0,
    "originalPrice": null,
    "description": "Gâteau Milka Biscuit Chocapos chocolat au lait 260g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/19-gateau-milka-biscuit-chocapos-chocolat-au-lait-2.webp",
    "featuredOrder": 19
  },
  {
    "id": "prod_01KGS6MEXFQW0PPKE312ZZSCVV",
    "slug": "gateau-milka-choco-brownie-180g",
    "name": "Gâteau Milka Choco Brownie 180g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "180g",
    "price": 5.0,
    "originalPrice": null,
    "description": "Gâteau Milka Choco Brownie 180g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/20-gateau-milka-choco-brownie-180g.jpg",
    "featuredOrder": 20
  },
  {
    "id": "prod_01KGS6MER6NK5YWKQVK7RKZG0N",
    "slug": "gateau-nutella-biscuit-300g",
    "name": "Gâteau Nutella Biscuit 300g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "300g",
    "price": 7.5,
    "originalPrice": null,
    "description": "Gâteau Nutella Biscuit 300g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/21-gateau-nutella-biscuit-300g.webp",
    "featuredOrder": 21
  },
  {
    "id": "prod_01KGS6MEGKQQ1YAJDJVWD2RZTQ",
    "slug": "gateau-granola-eclats-de-noisettes-184g",
    "name": "Gâteau Granola éclats de noisettes 184g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "184g",
    "price": 4.0,
    "originalPrice": null,
    "description": "Gâteau Granola éclats de noisettes 184g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/22-gateau-granola-eclats-de-noisettes-184g.webp",
    "featuredOrder": 22
  },
  {
    "id": "prod_01KGS6MEDHQQ21XNMPD8HBRW4V",
    "slug": "gateau-granola-cookie-184g",
    "name": "Gâteau Granola Cookie 184g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "184g",
    "price": 4.0,
    "originalPrice": null,
    "description": "Découvrez les cookies granola : un régal pour vos papillesSi les cookies classiques ont toujours eu une place de choix dans nos cœurs, les cookies granola offrent une aventure gustative différente et irrésistible. Avec leur texture croquante parsemée de gros éclats de chocolat, ces délices sucrés sont devenus incontournables pour ceux qui recherchent une expérience gourmande unique. Chez Bay Night, épicerie de nuit et livraison d’alcool à Rouen, nous vous proposons une large gamme de petits plaisirs sucrés disponibles en livraison.Où acheter vos cookies granola préférésPour répondre à la demande croissante, il est crucial de savoir où trouver ces délices. Chez Bay Night, notre objectif est de vous proposer les meilleurs cookies granola disponibles sur le marché. Grâce à notre service innovant, commander cookies granola avec Bay Night devient un jeu d’enfant. Que vous soyez confortablement installé chez vous ou besoin d’une livraison rapide au bureau, notre service dédié garantit fraîcheur et satisfaction instantanée à chaque commande passée. Avec la commodité d’acheter directement depuis votre téléphone, vous pouvez choisir parmi diverses options tout en bénéficiant de remises spéciales réservées exclusivement à notre clientèle fidèle. La rapidité couplée à l’efficacité sont au cœur même de toutes nos interactions commerciales afin que chaque bouchée soit source pure de plaisir simple mais sublime. Chez Bay Night, nous avons à cœur de vous proposer des produits de qualité. Vous pouvez retrouver nos cookies Granola directement sur place dans notre épicerie, ou bien profiter de notre service de livraison nocturne.Trouver son bonheur en épicerieRien ne vaut une visite à votre épicerie locale pour découvrir personnellement l’étendue des sélections proposées. Nous espérons bientôt vous accueillir chaleureusement pour échanger autour de notre passion commune dans un esprit de bienveillance.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/23-gateau-granola-cookie-184g.jpg",
    "featuredOrder": 23
  },
  {
    "id": "prod_01KGS6ME70EJ8JJMK8WJ5K4HD3",
    "slug": "popcorn-sale-80g",
    "name": "Popcorn salé 80g",
    "category": "Salé",
    "categories": [
      "Salé"
    ],
    "brand": "Bay Night",
    "volume": "80g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Popcorn salé 80g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/24-popcorn-sale-80g.jpg",
    "featuredOrder": 24
  },
  {
    "id": "prod_01KGS6ME7DW80ZP0GAVH6S0NGC",
    "slug": "popcorn-sucre-110g",
    "name": "Popcorn sucré 110g",
    "category": "Sucré",
    "categories": [
      "Sucré"
    ],
    "brand": "Bay Night",
    "volume": "110g",
    "price": 3.0,
    "originalPrice": null,
    "description": "Popcorn sucré 110g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/25-popcorn-sucre-110g.jpg",
    "featuredOrder": 25
  },
  {
    "id": "prod_01KGQDRGFV45N8ARM68H67JF3Q",
    "slug": "chips-bretz-original-125g",
    "name": "Chips Bretz Original 125g",
    "category": "Salé",
    "categories": [
      "Salé"
    ],
    "brand": "Bay Night",
    "volume": "125g",
    "price": 3.5,
    "originalPrice": null,
    "description": "Chips Bretz Original 125g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/26-chips-bretz-original-125g.jpg",
    "featuredOrder": 26
  },
  {
    "id": "prod_01KGQDRGEF1M80QRMS63C8WZ58",
    "slug": "soda-lipton-ice-tea-peche-125l",
    "name": "Soda Lipton Ice Tea Pêche 1,25L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,25L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Lipton Ice Tea Pêche 1,25L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/27-soda-lipton-ice-tea-peche-125l.jpg",
    "featuredOrder": 27
  },
  {
    "id": "prod_01KGQDRG8V59MQZ5P3NGNCKGYH",
    "slug": "chips-bretz-poulet-braise-125g",
    "name": "Chips Bretz Poulet braisé 125g",
    "category": "Salé",
    "categories": [
      "Salé"
    ],
    "brand": "Bay Night",
    "volume": "125g",
    "price": 3.5,
    "originalPrice": null,
    "description": "Chips Bretz Poulet braisé 125g",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/28-chips-bretz-poulet-braise-125g.jpg",
    "featuredOrder": 28
  },
  {
    "id": "prod_01KGQDRG5N547YD4YQY5JVNBM0",
    "slug": "soda-oasis-tropical-2l",
    "name": "Soda Oasis Tropical 2L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "2L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Oasis Tropical 2L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/29-soda-oasis-tropical-2l.jpg",
    "featuredOrder": 29
  },
  {
    "id": "prod_01KGQDRG4QBV776E1G1VE66GMB",
    "slug": "soda-oasis-fraise-framboise-2l",
    "name": "Soda Oasis Fraise Framboise 2L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "2L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Oasis Fraise Framboise 2L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/30-soda-oasis-fraise-framboise-2l.webp",
    "featuredOrder": 30
  },
  {
    "id": "prod_01KGQDRFXB6G5QFVY7RBY2V62F",
    "slug": "jus-cranberry-1l",
    "name": "Jus cranberry 1L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Jus cranberry 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/31-jus-cranberry-1l.jpg",
    "featuredOrder": 31
  },
  {
    "id": "prod_01KGQDRFWDZPHCRAA2W6ANHF9P",
    "slug": "jus-dorange-1l",
    "name": "Jus d’orange 1L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Jus d’orange 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/32-jus-dorange-1l.jpg",
    "featuredOrder": 32
  },
  {
    "id": "prod_01KGQDRFW718V587QDQ36ZBTJW",
    "slug": "jus-multi-fruits-1l",
    "name": "Jus multi-fruits 1L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Jus multi-fruits 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/33-jus-multi-fruits-1l.jpg",
    "featuredOrder": 33
  },
  {
    "id": "prod_01KGQDRFTW7BG4Q6HRGTTP5YCR",
    "slug": "jus-dananas-1l",
    "name": "Jus d’ananas 1L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Jus d’ananas 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/34-jus-dananas-1l.jpg",
    "featuredOrder": 34
  },
  {
    "id": "prod_01KGQDRFTJKF4BCANEVV53H61N",
    "slug": "jus-de-pomme-1l",
    "name": "Jus de pomme 1L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Jus de pomme 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/35-jus-de-pomme-1l.jpg",
    "featuredOrder": 35
  },
  {
    "id": "prod_01KGQA9JSY5E4TW9C20N4SD7P2",
    "slug": "vin-rouge-lambrusco-emilia-rosso-75cl",
    "name": "Vin rouge Lambrusco Emilia Rosso 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 15.0,
    "originalPrice": null,
    "description": "Vin rouge Lambrusco Emilia Rosso 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/36-vin-rouge-lambrusco-emilia-rosso-75cl.png",
    "featuredOrder": 36
  },
  {
    "id": "prod_01KGQA9JDC8KEAH0R8WWV77FDJ",
    "slug": "soda-schweppes-indian-tonic-15l",
    "name": "Soda Schweppes Indian Tonic 1,5L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,5L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Schweppes Indian Tonic 1,5L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/37-soda-schweppes-indian-tonic-15l.jpeg",
    "featuredOrder": 37
  },
  {
    "id": "prod_01KGQA9J8YQ1K7DV67STBCBH1P",
    "slug": "soda-schweppes-lemon-15l",
    "name": "Soda Schweppes Lemon 1,5L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,5L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Schweppes Lemon 1,5L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/38-soda-schweppes-lemon-15l.jpeg",
    "featuredOrder": 38
  },
  {
    "id": "prod_01KGQA9J4XREQJ33YWTVF8RMG6",
    "slug": "soda-schweppes-agrumes-15l",
    "name": "Soda Schweppes Agrumes 1,5L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,5L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Schweppes Agrumes 1,5L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/39-soda-schweppes-agrumes-15l.jpeg",
    "featuredOrder": 39
  },
  {
    "id": "prod_01KGQA9J4FY3RVB4Q7VD9AZ2EE",
    "slug": "soda-coca-cola-cherry-125l",
    "name": "Soda Coca-Cola Cherry 1,25L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,25L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Coca-Cola Cherry 1,25L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/40-soda-coca-cola-cherry-125l.png",
    "featuredOrder": 40
  },
  {
    "id": "prod_01KGQA9J2WPW59EC51Y2VVS940",
    "slug": "soda-coca-cola-zero-125l",
    "name": "Soda Coca-Cola Zéro 1,25L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,25L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Coca-Cola Zéro 1,25L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/41-soda-coca-cola-zero-125l.png",
    "featuredOrder": 41
  },
  {
    "id": "prod_01KGQA9HXC5W20PNBF9AA3ECKW",
    "slug": "vin-rouge-bordeaux-pavillon-royal-bio-75cl",
    "name": "Vin rouge Bordeaux Pavillon Royal Bio 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 15.0,
    "originalPrice": null,
    "description": "Vin rouge Bordeaux Pavillon Royal Bio 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/42-vin-rouge-bordeaux-pavillon-royal-bio-75cl.jpg",
    "featuredOrder": 42
  },
  {
    "id": "prod_01KGQA9HRS27P1J0S30W5FM7GJ",
    "slug": "vin-rouge-cotes-du-rhone-aop-75cl",
    "name": "Vin rouge Côtes du Rhône AOP 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 15.0,
    "originalPrice": null,
    "description": "Vin rouge Côtes du Rhône AOP 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/43-vin-rouge-cotes-du-rhone-aop-75cl.jpg",
    "featuredOrder": 43
  },
  {
    "id": "prod_01KGQA9HQAMFCE05BHZNFGZ4EN",
    "slug": "soda-coca-cola-125l",
    "name": "Soda Coca-Cola 1,25L",
    "category": "Sodas Jus Eaux",
    "categories": [
      "Sodas Jus Eaux"
    ],
    "brand": "Bay Night",
    "volume": "1,25L",
    "price": 5.0,
    "originalPrice": null,
    "description": "Soda Coca-Cola 1,25L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/44-soda-coca-cola-125l.webp",
    "featuredOrder": 44
  },
  {
    "id": "prod_01KGQA9HQ1K0C4HDRV7R11QZMT",
    "slug": "vin-rose-la-santonniere-cote-de-provence-bio-75cl",
    "name": "Vin rosé La Santonnière Côte de Provence Bio 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 15.0,
    "originalPrice": null,
    "description": "Vin rosé La Santonnière Côte de Provence Bio 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/45-vin-rose-la-santonniere-cote-de-provence-bio-75c.webp",
    "featuredOrder": 45
  },
  {
    "id": "prod_01KGQ2QA2GE5CN59A1CNFKBFQC",
    "slug": "vin-blanc-prosecco-corner-superiore-75cl",
    "name": "Vin blanc Prosecco Corner Superiore 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 20.0,
    "originalPrice": null,
    "description": "Vin blanc Prosecco Corner Superiore 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/46-vin-blanc-prosecco-corner-superiore-75cl.png",
    "featuredOrder": 46
  },
  {
    "id": "prod_01KGQ2Q9K1PZMJE0AHZEQPN6AK",
    "slug": "vin-rose-perle-de-roseline-igp-75cl",
    "name": "Vin rosé Perle de Roseline IGP 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 15.0,
    "originalPrice": null,
    "description": "Vin rosé Perle de Roseline IGP 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/47-vin-rose-perle-de-roseline-igp-75cl.jpg",
    "featuredOrder": 47
  },
  {
    "id": "prod_01KJ8AFH3NB0RWSX5ZBZDQNFHE",
    "slug": "j-p-chenet",
    "name": "J.P Chenet",
    "category": "Vins",
    "categories": [
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "",
    "price": 6.5,
    "originalPrice": null,
    "description": "À la découverte du vin rosé J.P. Chenet avec Bay Night RouenLe vin rosé J.P. Chenet est un incontournable pour les amateurs de vins frais et légers. Connu pour son goût délicat et sa présentation distinctive, il séduit de nombreux consommateurs à travers le monde. Les raisins sont vendangés à parfaite maturité, éraflés et foulés. La macération à basse température est courte puis suivie d’une filtration des moûts après pressurage. La fermentation a lieu à basse température pour conserver la puissance des arômes. Bay Night Rouen, épicerie de nuit à Rouen, vous propose un aperçu détaillé de ce produit, tout en vous invitant à découvrir comment le commander facilement et vous faire livrer.Les caractéristiques distinctives du vin rosé J.P. ChenetJ.P. Chenet, une marque bien établie, offre une gamme variée de vins qui se distingue par ses bouteilles reconnaissables entre toutes grâce à leur col incliné caractéristique. Parmi ces bouteilles, le vin rosé se démarque par son élégance et sa fraîcheur unique. Ce breuvage présente une robe rose saumonée éclatante, souvent accompagnée d’arômes délicats de fruits rouges tels que la fraise et la framboise. Ces notes fruitées sont généralement suivies d’un soupçon floral, donnant au vin une rondeur et une complexité agréables. Ce n’est pas seulement l’apparence de ce vin qui captive, mais aussi son équilibre remarquable. En bouche, on découvre une légère acidité parfaitement maîtrisée, ce qui rend chaque gorgée rafraîchissante. Associé à une finale en douceur, ce profil gustatif permet au vin rosé J.P. Chenet de surprendre et de ravir les palais, même les plus exigeants.L’origine et le savoir-faire derrière J.P. ChenetLorsqu’on parle de J.P. Chenet, il est essentiel de mettre en avant le riche héritage et l’expertise qui caractérisent la marque. Originaire de France, cette maison de vins a su marier tradition et innovation pour créer des boissons hautement appréciées. Depuis sa création, elle s’engage à offrir des vins d’une grande qualité tout en innovant constamment pour séduire une clientèle mondiale diversifiée. La production du vin rosé J.P. Chenet repose sur une rigoureuse sélection des raisins et un processus de vinification minutieux. Chaque étape est soigneusement contrôlée pour garantir que le produit final respecte les normes élevées attendues par les consommateurs fidèles à la marque. Les techniques modernes, alliées à une compréhension approfondie des terroirs français, intensifient la singularité de chaque bouteille mise sur le marché.Comment acheter votre vin rosé J.P. Chenet avec Bay Night RouenAcheter du vin rosé J.P. Chenet n’a jamais été aussi simple grâce à notre service chez Bay Night Rouen. Nous comprenons que, souvent, la vie moderne ne laisse pas beaucoup de place pour les courses d’épicerie classiques. C’est pourquoi nous offrons une solution optimale pour tous ceux qui souhaitent profiter de leurs vins préférés sans tracas. Grâce à notre service de livraison, vous pouvez facilement commander votre vin J.P. Chenet directement depuis chez vous. Nous nous engageons à proposer des tarifs compétitifs pour permettre à chacun de savourer nos produits sans compromettre son budget.Livraison rapide de nuit avec Bay Night RouenPour répondre aux besoins variés de nos clients, Bay Night Rouen propose un service de livraison exceptionnel, y compris la livraison alcool de nuit de 18h à 4h. Imaginez organiser une soirée impromptue entre amis et réaliser soudainement que votre réserve de vin est insuffisante. Grâce à notre service de livraison rapide, vous pouvez recevoir vos bouteilles de J.P. Chenet à temps, directement à votre domicile ou lieu de réception.Les occasions idéales pour déguster un vin rosé J.P. ChenetLe vin rosé J.P. Chenet est souvent associé à des moments de plaisir et de détente. Sa légèreté en fait un excellent choix pour les apéritifs, notamment lors de chaudes soirées estivales où il apporte une touche de fraîcheur bienvenue. Cependant, n’hésitez pas à le servir tout au long de l’année pour célébrer des événements spéciaux ou simplement accompagner vos repas quotidiens. Ce vin est particulièrement apprécié lorsqu’il est servi avec des plats légers comme des salades fraîches, des grillades ou encore des fruits de mer. La simplicité de ces accords met en valeur les arômes complexes et équilibrés caractéristiques du J.P. Chenet, permettant à chaque bouchée et chaque gorgée de dialoguer harmonieusement.Sublimez vos réceptions avec le vin rosé J.P. ChenetQue vous organisiez une fête d’anniversaire, un dîner romantique ou une soirée décontractée entre amis, J.P. Chenet saura étonner vos convives. Non seulement ce vin bénéficie d’une réputation mondiale, gage de qualité, mais il assure également une belle présentation grâce à son emballage sophistiqué. Avec lui, chaque instant devient mémorable. En faisant appel à Bay Night Rouen pour l’approvisionnement de votre vin rosé, vous optez pour une expérience sans accroc. Offrez à vos invités une dégustation exceptionnelle sans avoir à vous soucier de la logistique. Ensemble, célébrons le moment présent avec style et finesse !Pourquoi choisir Bay Night Rouen pour votre vin rosé J.P. Chenet ?Bay Night Rouen s’engage à offrir à ses clients une expérience d’achat inégalée. En choisissant notre service, non seulement bénéficiez-vous de la commodité d’une livraison à domicile, mais vous profitez également d’une expertise accrue dans le domaine des vins. Cela commence par une sélection rigoureuse de nos produits s’assurant de ne présenter que ce qu’il y a de mieux. Nous savons que chaque client a des attentes particulières, c’est pourquoi notre équipe est toujours prête à vous conseiller et vous guider dans le choix de votre vin. Faites confiance à notre savoir-faire et notre engagement pour satisfaire vos envies œnologiques tout en vous simplifiant la vie. Avec nous, vous êtes assuré de la provenance et l’authenticité de vos vins favoris. Un gage de tranquillité pour savourer chaque verre en toute sérénité, sachant que derrière chaque bouteille se trouve un engagement concerté envers l’excellence et la satisfaction client.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/48-j-p-chenet.jpg",
    "featuredOrder": 48
  },
  {
    "id": "prod_01KGQ2Q9EJYB8T1HWSPGN3ZMQY",
    "slug": "biere-desperados-633cl",
    "name": "Bière Desperados 6×33cl",
    "category": "Bières",
    "categories": [
      "Alcools (Tous)",
      "Bières"
    ],
    "brand": "Bay Night",
    "volume": "6×33cl",
    "price": 20.0,
    "originalPrice": null,
    "description": "Le monde de la bière et des spiritueux offre une multitude d’options pour les amateurs. Parmi elles, la Desperados se distingue par son mélange unique de notes de citron et ses touches épicées. Pour ceux qui cherchent à acheter ce pack et profiter d’une livraison rapide, surtout en soirée, Bay Night propose un service pratique adapté à vos besoins. Découvrez tout ce que vous devez savoir sur le pack Desperados et comment Bay Night simplifie votre expérience d’achat.Pourquoi choisir un pack Desperados ?La Desperados est une bière bien connue pour ses saveurs distinctives qui se démarquent des autres bières disponibles sur le marché. Les packs de cette marque offrent plusieurs avantages non seulement en termes de goût, mais aussi en matière de praticité et de variété.Les saveurs uniques de la DesperadosUne particularité notable de la Desperados réside dans ses goûts variés qui combinent bière et spiritueux. Avec des notes marquées de citron et des touches aigres-douces, elle procure une sensation rafraîchissante et plaisante. De plus, les touches épicées secrètes ajoutent un zeste de complexité que les amateurs apprécient particulièrement. Ces saveurs font des bouteilles Desperados un choix idéal pour ceux en quête de nouveautés gustatives.Praticité du format packOpter pour un pack, c’est garantir d’avoir toujours quelques bouteilles sous la main pour les soirées entre amis ou les moments de détente. Les packs sont souvent vendus à prix avantageux, permettant ainsi de faire des économies substantielles par rapport à l’achat de bouteilles individuelles. C’est un excellent moyen de stocker chez soi sans constant réapprovisionnement nécessaire.Les options d’achat de Desperados via Bay NightBay Night rend l’acquisition de votre pack Desperados simple et efficace. En mettant à disposition différentes options d’achat et de livraison, nous nous adaptons aux divers besoins des consommateurs modernes.Achat en ligne facilitéBay Night vous permet de parcourir leur catalogue depuis le confort de votre maison. Une description détaillée accompagne chaque produit pour mieux comprendre les saveurs et les notes spécifiques de chaque bière. Un gain de temps considérable pour ceux qui savent déjà ce qu’ils recherchent ou souhaitent découvrir de nouvelles variantes. Passer commande est intuitif et rapide, ne nécessitant que quelques clics.Livraison express, même de nuitCe qui distingue vraiment Bay Night, c’est notre service de livraison rapide, notamment pour les achats nocturnes. Vous organisez une soirée et avez besoin de réapprovisionner ? Bay Night facilite la livraison alcool de nuit, garantissant que votre pack de Desperados arrive à votre porte quand vous en avez besoin. Plus d’inquiétude quant à manquer vos boissons préférées pendant vos événements tardifs.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/49-biere-desperados-633cl.png",
    "featuredOrder": 49
  },
  {
    "id": "prod_01KGQ2Q9CBW6ESED1P2B6PGWVR",
    "slug": "vin-blanc-chablis-dampt-freres-les-beaumonts-75cl",
    "name": "Vin blanc Chablis Dampt Frères Les Beaumonts 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 35.0,
    "originalPrice": null,
    "description": "Vin blanc Chablis Dampt Frères Les Beaumonts 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/50-vin-blanc-chablis-dampt-freres-les-beaumonts-75c.jpg",
    "featuredOrder": 50
  },
  {
    "id": "prod_01KGQ2Q99S5F59S7N7THQFJSPJ",
    "slug": "champagne-moet-and-chandon-brut-75cl",
    "name": "Champagne Moët & Chandon Brut 75cl (Moet)",
    "category": "Champagnes",
    "categories": [
      "Alcools (Tous)",
      "Champagnes"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 80.0,
    "originalPrice": null,
    "description": "Champagne Moët & Chandon Brut 75cl - (Moet)",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/51-champagne-moet-and-chandon-brut-75cl.jpg",
    "featuredOrder": 51
  },
  {
    "id": "prod_01KGQ2Q98FVPY79FBS5CANR0DB",
    "slug": "champagne-veuve-pelletier-brut-75cl",
    "name": "Champagne Veuve Pelletier Brut 75cl",
    "category": "Champagnes",
    "categories": [
      "Alcools (Tous)",
      "Champagnes"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 40.0,
    "originalPrice": null,
    "description": "Champagne Veuve Pelletier Brut 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/52-champagne-veuve-pelletier-brut-75cl.jpg",
    "featuredOrder": 52
  },
  {
    "id": "prod_01KGQ2Q8XNZR93JRR6C6Q7CF5H",
    "slug": "vin-blanc-chardonnay-75cl",
    "name": "Vin blanc Chardonnay 75cl",
    "category": "Vins",
    "categories": [
      "Alcools (Tous)",
      "Vins"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 15.0,
    "originalPrice": null,
    "description": "Vin blanc Chardonnay 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/53-vin-blanc-chardonnay-75cl.png",
    "featuredOrder": 53
  },
  {
    "id": "prod_01KGQ2Q8VA23F46PKEVV6X568Z",
    "slug": "champagne-ruinart-brut-75cl",
    "name": "Champagne Ruinart Brut 75cl",
    "category": "Champagnes",
    "categories": [
      "Alcools (Tous)",
      "Champagnes"
    ],
    "brand": "Bay Night",
    "volume": "75cl",
    "price": 120.0,
    "originalPrice": null,
    "description": "Champagne Ruinart Brut 75cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/54-champagne-ruinart-brut-75cl.jpg",
    "featuredOrder": 54
  },
  {
    "id": "prod_01KJ855S7DGHTVXWNZS9Z68D9B",
    "slug": "charles-montaine",
    "name": "Charles Montaine",
    "category": "Champagnes",
    "categories": [
      "Alcools (Tous)",
      "Champagnes"
    ],
    "brand": "Bay Night",
    "volume": "",
    "price": 35.9,
    "originalPrice": null,
    "description": "Champagne Charles Montaine : une expérience épicurienne à dégusterAvez-vous déjà eu l’occasion de savourer un verre de champagne Charles Montaine ? Issu de l’assemblage harmonieux des 3 cépages, c’est un champagne souple et rond à l’aspect gourmand, parfaitement équilibré et fruité. Cuvée séduisante au style charmeur. Ce vin pétillant est bien plus qu’une simple boisson festive; c’est une véritable expérience épicurienne. La maison Charles Montaine, réputée pour la qualité exceptionnelle de ses champagnes, vous invite à découvrir une gamme qui séduit tant par sa finesse que par son caractère. Ici, chez Bay Night Rouen, livraison d'alcool à Rouen, nous sommes ravis de pouvoir vous accompagner dans cette découverte en vous offrant un service de livraison novateur et pratique qui répond à tous vos besoins en matière d’achats de boissons alcoolisées. Que ce soit pour une soirée surprise ou simplement pour un dîner gastronomique, le champagne Charles Montaine se démarque comme un choix idéal.La magie du champagne Charles MontaineLe charme du champagne Charles Montaine réside avant tout dans son élaboration soignée et ses méthodes traditionnelles. Chaque bouteille témoigne d’un savoir-faire transmis de génération en génération, garantissant une qualité inégalée. Ce champagne séduit de nombreux amateurs grâce à son élégance et ses bulles délicates, conçues pour éveiller les papilles et offrir une expérience gustative raffinée. L’engagement de la maison Charles Montaine envers la qualité se reflète dans chaque étape de production. Du travail minutieux des vignerons dans les vignobles jusqu’au procédé de fermentation en cave, chaque détail est maîtrisé pour assurer un produit final exceptionnel. Le terroir joue également un rôle crucial, apportant à ces champagnes une personnalité unique, souvent recherchée par les connaisseurs du monde entier.Les ingrédients secrets derrière ce succèsQu’est-ce qui rend le champagne Charles Montaine si particulier ? Tout d’abord, l’utilisation de raisins de haute qualité, soigneusement sélectionnés parmi les meilleurs crus. Ensuite, vient l’art de l’assemblage. Les experts œnologues combinent habilement différentes cépages, telles que le pinot noir, le chardonnay et parfois le pinot meunier, afin d’obtenir cette harmonie parfaite si caractéristique des champagnes d’exception. Enfin, la durée du processus de vieillissement ne saurait être sous-estimée. Chaque année passée en cave permet aux arômes de se développer pleinement, ajoutant une complexité et une profondeur remarquables au goût final. C’est cette patience et ce respect du temps qui permettent à Charles Montaine de proposer des cuvées aussi mémorables.Notre engagement : une disponibilité incomparableConscients des défis auxquels nos clients peuvent être confrontés lorsqu’ils recherchent leurs produits préférés, chez Bay Night Rouen, nous avons mis en place un service de livraison d’alcool de nuit inédit. Entre 18h et 4h, il vous suffit d’un appel pour recevoir vos bouteilles de champagne Charles Montaine directement à votre domicile. Cette flexibilité vous permet de déguster un bon champagne sans aucune contrainte horaire. Non seulement nous assurons la livraison rapide, mais nous garantissons également que votre commande arrive dans les meilleures conditions possibles. Grâce à notre réseau d’épiceries partenaires, nous sommes capables de maintenir une chaîne logistique efficace et réactive, répondant ainsi à toutes vos attentes.Des solutions sur mesure pour chaque occasionChez Bay Night Rouen, nous comprenons que chaque événement est unique et requiert une attention particulière. Qu’il s’agisse d’une réunion familiale intime, d’une célébration d’anniversaire ou d’un évènement professionnel, notre objectif est de faciliter votre expérience d’achat en vous proposant un accompagnement personnalisé lors de votre sélection de champagne.Simplifiez vos achats avec Bay Night RouenPourquoi perdre du temps à courir d’une boutique à l’autre lorsque vous pouvez compter sur un service fiable et complet pour toutes vos envies de champagne ? Avec Bay Night Rouen, parcourez aisément notre catalogue en ligne depuis le confort de votre foyer. Vous y trouverez non seulement les références incontournables de Charles Montaine, mais également une large variété de choix pour combler toutes vos préférences.Un inventaire diversifié pour satisfaire toutes les demandesNotre offre va bien au-delà d’un simple service de livraison. Chez Bay Night Rouen, nous aspirons à devenir votre partenaire privilégié pour tous vos besoins en boissons alcoolisées. Quel que soit le type de champagne Charles Montaine que vous préférez – brut, rosé, millésimé – soyez assuré de trouver celui qui correspond parfaitement à vos critères et exigences. De plus, grâce à un approvisionnement régulier, nous veillons à ce que vous ayez toujours accès à des produits frais et soigneusement stockés. Notre engagement est clair : garantir la satisfaction de chaque client en individualisant nos services selon vos goûts et habitudes personnelles. Découvrez comment allier plaisir et commodité avec notre solution sur-mesure !Éveillez vos sens avec une dégustation de champagneS’il y a bien une expérience incontournable, c’est bien celle de découvrir les subtilités des arômes et saveurs qui font du champagne Charles Montaine une référence reconnue. Osez organiser une dégustation chez vous ou entre amis, en explorant différentes cuvées et ressentir la passion qui émane de chaque gorgée. Pour tirer le meilleur parti de votre dégustation, assurez-vous que vos bouteilles soient servies à température optimale, généralement autour de 8 à 10 degrés. Utilisez des flûtes ou des verres tulipes adaptés pour mieux apprécier les notes fruitées et florales caractéristiques de ces champagnes raffinés.Faire de votre dégustation un moment inoubliableAffiner votre palais nécessite quelques étapes clés à suivre. Commencez par observer la couleur et la vivacité des bulles, signes révélateurs de la qualité du champagne. Portez ensuite le verre à votre nez pour détecter le bouquet aromatique. Prenez le temps de savourer chaque nuance qui se dévoile progressivement. N’hésitez pas à associer votre dégustation de champagne Charles Montaine avec des mets soigneusement choisis. L’accord parfait entre le champagne et la gastronomie rehaussera davantage vos perceptions gustatives. Saumon fumé, fromages affinés ou même desserts chocolatés sont autant de suggestions délicieuses pour parfaire ce voyage sensoriel.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/55-charles-montaine.png",
    "featuredOrder": 55
  },
  {
    "id": "prod_01KGQ2Q8HJVVK7EC9CKB30N899",
    "slug": "biere-1664-1225cl",
    "name": "Bière 1664 12×25cl",
    "category": "Bières",
    "categories": [
      "Alcools (Tous)",
      "Bières"
    ],
    "brand": "Bay Night",
    "volume": "12×25cl",
    "price": 20.0,
    "originalPrice": null,
    "description": "Bière 1664 12×25cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/56-biere-1664-1225cl.jpg",
    "featuredOrder": 56
  },
  {
    "id": "prod_01KGQ2Q8DGAF84HSJPYAFE40MJ",
    "slug": "biere-corona-633cl",
    "name": "Bière Corona 6×33cl",
    "category": "Bières",
    "categories": [
      "Alcools (Tous)",
      "Bières"
    ],
    "brand": "Bay Night",
    "volume": "6×33cl",
    "price": 20.0,
    "originalPrice": null,
    "description": "Bière Corona 6×33cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/57-biere-corona-633cl.jpeg",
    "featuredOrder": 57
  },
  {
    "id": "prod_01KGMDBAQK72AQDZSJZYXS3Y2T",
    "slug": "limoncello-cellini-70cl",
    "name": "Limoncello Cellini 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 28.9,
    "originalPrice": null,
    "description": "Limoncello Cellini 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/58-limoncello-cellini-70cl.jpg",
    "featuredOrder": 58
  },
  {
    "id": "prod_01KGMDB9XMVRK6FR90NEFDTMWG",
    "slug": "biere-heineken-2025cl",
    "name": "Bière Heineken 20×25cl",
    "category": "Bières",
    "categories": [
      "Alcools (Tous)",
      "Bières"
    ],
    "brand": "Bay Night",
    "volume": "20×25cl",
    "price": 30.0,
    "originalPrice": null,
    "description": "Bière Heineken 20×25cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/59-biere-heineken-2025cl.jpg",
    "featuredOrder": 59
  },
  {
    "id": "prod_01KGMDB9KHS1YYCC8YKY8NGA6G",
    "slug": "amaretto-perlino-70cl",
    "name": "Amaretto Perlino 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 20.0,
    "originalPrice": null,
    "description": "Amaretto Perlino 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/60-amaretto-perlino-70cl.png",
    "featuredOrder": 60
  },
  {
    "id": "prod_01KGMDB9J1J2Q34XDRGCR08AT1",
    "slug": "biere-heineken-1225cl",
    "name": "Bière Heineken 12×25cl",
    "category": "Bières",
    "categories": [
      "Alcools (Tous)",
      "Bières"
    ],
    "brand": "Bay Night",
    "volume": "12×25cl",
    "price": 20.0,
    "originalPrice": null,
    "description": "Bière Heineken 12×25cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/61-biere-heineken-1225cl.jpg",
    "featuredOrder": 61
  },
  {
    "id": "prod_01KGMDB9GXDQPJFYKZ9SBE07Q3",
    "slug": "biere-heineken-625cl",
    "name": "Bière Heineken 6×25cl",
    "category": "Bières",
    "categories": [
      "Alcools (Tous)",
      "Bières"
    ],
    "brand": "Bay Night",
    "volume": "6×25cl",
    "price": 12.0,
    "originalPrice": null,
    "description": "Bière Heineken 6×25cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/62-biere-heineken-625cl.jpg",
    "featuredOrder": 62
  },
  {
    "id": "prod_01KGMDB9BYM1P3Z0AVQZTY9B0Z",
    "slug": "vermouth-martini-rouge-1l",
    "name": "Vermouth Martini Rouge 1L",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 20.9,
    "originalPrice": null,
    "description": "Vermouth Martini Rouge 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/63-vermouth-martini-rouge-1l.png",
    "featuredOrder": 63
  },
  {
    "id": "prod_01KGMDB90GX4EGBM1C2ZEQYN5P",
    "slug": "vermouth-martini-blanc-1l",
    "name": "Vermouth Martini Blanc 1L",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 20.9,
    "originalPrice": null,
    "description": "Vermouth Martini Blanc 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/64-vermouth-martini-blanc-1l.jpg",
    "featuredOrder": 64
  },
  {
    "id": "prod_01KGMDB90128W6MNH1WGZZ6A5X",
    "slug": "cognac-meukow-black-vs-70cl",
    "name": "Cognac Meukow Black VS 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 70.9,
    "originalPrice": null,
    "description": "Cognac Meukow Black VS 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/65-cognac-meukow-black-vs-70cl.jpg",
    "featuredOrder": 65
  },
  {
    "id": "prod_01KGMDB8Z32STBECHVF3J70CW7",
    "slug": "armagnac-delaitre-70cl",
    "name": "Armagnac Delaitre 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 35.0,
    "originalPrice": null,
    "description": "Armagnac Delaitre 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/66-armagnac-delaitre-70cl.jpg",
    "featuredOrder": 66
  },
  {
    "id": "prod_01KGMDB8ZCHHZB9M2W1STBBR7M",
    "slug": "cognac-hennessy-70cl",
    "name": "Cognac Hennessy 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 80.0,
    "originalPrice": null,
    "description": "Cognac Hennessy 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/67-cognac-hennessy-70cl.jpg",
    "featuredOrder": 67
  },
  {
    "id": "prod_01KGM4FSQMFMPCZVTE12TQW154",
    "slug": "liqueur-malibu-70cl",
    "name": "Liqueur Malibu 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 22.0,
    "originalPrice": null,
    "description": "Liqueur Malibu 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/68-liqueur-malibu-70cl.jpg",
    "featuredOrder": 68
  },
  {
    "id": "prod_01KGM4FS6QFAFN47TAZ3HT921T",
    "slug": "pastis-51-1l",
    "name": "Pastis 51 1L",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 35.0,
    "originalPrice": null,
    "description": "Pastis 51 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/69-pastis-51-1l.jpg",
    "featuredOrder": 69
  },
  {
    "id": "prod_01KGM4FS57T0DZMK8D71W9ZECK",
    "slug": "pastis-ricard-45-70cl",
    "name": "Pastis Ricard 45 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 29.9,
    "originalPrice": null,
    "description": "Pastis Ricard 45 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/70-pastis-ricard-45-70cl.jpg",
    "featuredOrder": 70
  },
  {
    "id": "prod_01KGM4FRVSWK2HMD6E4ZY7V0W3",
    "slug": "aperitif-aperol-1l",
    "name": "Apéritif Aperol 1L",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "1L",
    "price": 29.9,
    "originalPrice": null,
    "description": "Apéritif Aperol 1L",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/71-aperitif-aperol-1l.jpg",
    "featuredOrder": 71
  },
  {
    "id": "prod_01KGM4FRSMTMVVH851CS88BY63",
    "slug": "liqueur-baileys-70cl",
    "name": "Baileys Irish Cream",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "",
    "price": 16.0,
    "originalPrice": null,
    "description": "Découvrez Baileys Original, une liqueur onctueuse associant crème irlandaise, whisky et cacao. Parfait pour accompagner vos desserts, cocktails ou simplement savourer à l’apéritif. Un goût riche et crémeux, apprécié dans le monde entier.",
    "ribbon": "Classique",
    "inStock": true,
    "image": "/src/assets/products/72-liqueur-baileys-70cl.png",
    "featuredOrder": 72
  },
  {
    "id": "prod_01KGM4FRRN90HJNP1MPZT37K4B",
    "slug": "liqueur-get-27-70cl",
    "name": "Liqueur Get 27 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 24.9,
    "originalPrice": null,
    "description": "Liqueur Get 27 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/73-liqueur-get-27-70cl.jpg",
    "featuredOrder": 73
  },
  {
    "id": "prod_01KGM4FRNVCWWVT2TMPHRR3B1B",
    "slug": "tequila-altos-blanco-70cl",
    "name": "Tequila Altos Blanco 70cl",
    "category": "Téquila",
    "categories": [
      "Alcools (Tous)",
      "Téquila"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 65.0,
    "originalPrice": null,
    "description": "Tequila Altos Blanco 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/74-tequila-altos-blanco-70cl.jpg",
    "featuredOrder": 74
  },
  {
    "id": "prod_01KGM4FRP6N6D0QBFNYY6BGTP6",
    "slug": "tequila-jose-cuervo-plata-70cl",
    "name": "Tequila José Cuervo Plata 70cl",
    "category": "Téquila",
    "categories": [
      "Alcools (Tous)",
      "Téquila"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 45.0,
    "originalPrice": null,
    "description": "Tequila José Cuervo Plata 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/75-tequila-jose-cuervo-plata-70cl.jpg",
    "featuredOrder": 75
  },
  {
    "id": "prod_01KGM4FRK158P3KZF5BGXT9CRE",
    "slug": "liqueur-jagermeister-70cl",
    "name": "Liqueur Jägermeister 70cl",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 38.0,
    "originalPrice": null,
    "description": "Liqueur Jägermeister 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/76-liqueur-jagermeister-70cl.webp",
    "featuredOrder": 76
  },
  {
    "id": "prod_01KGM4FRD5XDJK02NHR6D4X7E6",
    "slug": "tequila-don-julio-70cl",
    "name": "Tequila Don Julio Blanco 70cl",
    "category": "Téquila",
    "categories": [
      "Alcools (Tous)",
      "Téquila"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 120.0,
    "originalPrice": null,
    "description": "Tequila Don Julio Blanco 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/77-tequila-don-julio-70cl.jpg",
    "featuredOrder": 77
  },
  {
    "id": "prod_01KGM2NABK1B7S07ZWFA8Z9ZZS",
    "slug": "gin-gordons-70cl",
    "name": "Gin Gordon’s 70cl",
    "category": "Gin",
    "categories": [
      "Alcools (Tous)",
      "Gin"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 28.0,
    "originalPrice": null,
    "description": "Gin Gordon’s 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/78-gin-gordons-70cl.jpg",
    "featuredOrder": 78
  },
  {
    "id": "prod_01KGM2N9JPMZ9MTNH1A17QHMV0",
    "slug": "tequila-san-jose-silver-70cl",
    "name": "Tequila San José Silver 70cl",
    "category": "Téquila",
    "categories": [
      "Alcools (Tous)",
      "Téquila"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 35.0,
    "originalPrice": null,
    "description": "Tequila San José Silver 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/79-tequila-san-jose-silver-70cl.jpg",
    "featuredOrder": 79
  },
  {
    "id": "prod_01KGM2N9HR4SZSXAPCC40W59D9",
    "slug": "gin-bombay-sapphire-70cl",
    "name": "Gin Bombay Sapphire 70cl",
    "category": "Gin",
    "categories": [
      "Alcools (Tous)",
      "Gin"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 45.0,
    "originalPrice": null,
    "description": "Gin Bombay Sapphire 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/80-gin-bombay-sapphire-70cl.jpg",
    "featuredOrder": 80
  },
  {
    "id": "prod_01KGM2N9G73FGMBJ7W16DG63XC",
    "slug": "gin-gibsons-70cl",
    "name": "Gin Gibson’s 70cl",
    "category": "Gin",
    "categories": [
      "Alcools (Tous)",
      "Gin"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 25.0,
    "originalPrice": null,
    "description": "Gin Gibson’s 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/81-gin-gibsons-70cl.jpg",
    "featuredOrder": 81
  },
  {
    "id": "prod_01KGM2N9F158DQJE4J6Q95X01X",
    "slug": "rhum-bacardi-carta-blanca-70cl",
    "name": "Rhum Bacardi Carta Blanca 70cl",
    "category": "Rhum",
    "categories": [
      "Alcools (Tous)",
      "Rhum"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 35.0,
    "originalPrice": null,
    "description": "Rhum Bacardi Carta Blanca 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/82-rhum-bacardi-carta-blanca-70cl.jpg",
    "featuredOrder": 82
  },
  {
    "id": "prod_01KGM2N95R13VXXCZQ9QQ7TA49",
    "slug": "rhum-havana-club-especial-70cl",
    "name": "Rhum Havana Club Especial 70cl",
    "category": "Rhum",
    "categories": [
      "Alcools (Tous)",
      "Rhum"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 35.0,
    "originalPrice": null,
    "description": "Rhum Havana Club Especial 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/83-rhum-havana-club-especial-70cl.jpg",
    "featuredOrder": 83
  },
  {
    "id": "prod_01KGM2N92BHGGS67NENFV3QE4D",
    "slug": "rhum-havana-club-3-anos-70cl",
    "name": "Rhum Havana Club 3 Años 70cl",
    "category": "Rhum",
    "categories": [
      "Alcools (Tous)",
      "Rhum"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 30.0,
    "originalPrice": null,
    "description": "Rhum Havana Club 3 Años 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/84-rhum-havana-club-3-anos-70cl.jpg",
    "featuredOrder": 84
  },
  {
    "id": "prod_01KGM2N92V4KETKGEWB08P8W0P",
    "slug": "old-nick-rhum-blanc-70-cl",
    "name": "Rhum Old Nick 70cl",
    "category": "Rhum",
    "categories": [
      "Alcools (Tous)",
      "Rhum"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 20.0,
    "originalPrice": null,
    "description": "Le rhum blanc Old Nick est un véritable délice provenant tout droit des îles paradisiaques des Antilles. Il est produit à Fort de France en Martinique par l’éleveur bien connu, Dillon. La marque appartient désormais au groupe réputé Bardinet La Martiniquaise et est rapidement devenue une référence de qualité dans le monde du rhum. De plus, vous pouvez profiter de la livraison d’alcool à Rouen et ses alentours pour goûter cette boisson exquise. Rhum produit à Fort de France par l’éleveur Dillon. Marque appartenant au groupe Bardinet La Martiniquaise.Origines et secrets de fabrication du rhum blanc Old NickL’histoire du rhum Old Nick commence aux Antilles, où les méthodes traditionnelles de fabrication ont été respectées depuis des siècles. Ces techniques ancestrales sont la clé du succès du rhum blanc Old Nick, qui offre une expérience gustative inimitable.Un héritage précieux des AntillesLa Martinique et plus généralement les Antilles sont célèbres pour leur savoir-faire exceptionnel dans la production de rhum. En effet, cette boisson alcoolisée originaire des Caraïbes a vite conquis les palais du monde entier grâce à son goût si particulier. Les maîtres artisans qui perpétuent cette tradition font ainsi honneur à leur patrimoine culturel en élaborant des rhums d’une qualité incomparable. Parmi ces rhums, le Old Nick rhum blanc s’est forgé une solide réputation et est devenu un incontournable pour les amateurs de spiritueux.Secrets de productionLa qualité du rhum blanc Old Nick provient principalement des matières premières utilisées et de l’expertise des maîtres-distillateurs. Ainsi, la canne à sucre cultivée dans les plantations martiniquaises est sélectionnée avec soin pour offrir une mélasse riche en saveurs. Le processus de fabrication se déroule ensuite selon une méthode précise et unique : – Fermentation : La mélasse est mélangée avec de l’eau de source et mise à fermenter pendant plusieurs jours. Cette étape cruciale permet d’obtenir une base alcoolisée appelée “vin de canne” ou “vesou”. – Distillation : Le vin de canne obtenu est alors distillé dans des colonnes de cuivre pour extraire l’alcool pur. Les maîtres-distillateurs veillent scrupuleusement à contrôler la température et le temps de distillation afin d’obtenir un produit de qualité exceptionnelle. – Vieillissement : Bien que le vieillissement ne soit pas obligatoire pour le rhum blanc, certains producteurs comme Old Nick choisissent de faire reposer leur rhum quelques mois en fût de chêne. Ce processus permet de lui conférer une certaine rondeur et des arômes plus complexes.Caractéristiques gustatives du rhum blanc Old NickLe rhum blanc Old Nick se distingue par ses notes aromatiques subtiles et délicates, qui proviennent des ingrédients utilisés lors de la fermentation et de la distillation. Parmi les arômes que l’on peut retrouver dans ce rhum, on pourra notamment goûter : – La canne à sucre : Naturellement présente en tant qu’ingrédient essentiel du rhum, elle offre une douceur sucrée très agréable. – Les fruits exotiques : Avec des notes de fruits tels que l’ananas ou la papaye, ce rhum invite au voyage avec ses saveurs tropicales intenses. – Les fleurs : L’héritage floral des Antilles ne pouvait pas manquer d’être présent dans ce rhum blanc, qui propose des touches fleuries inattendues. – Les épices : Enfin, un léger piquant s’invite en fin de bouche pour ajouter une touche d’exotisme supplémentaire à l’ensemble.Comment déguster le rhum blanc Old Nick ?Pour profiter pleinement des saveurs du rhum blanc Old Nick, il est conseillé de le déguster pur ou sur glace afin d’apprécier son caractère unique. Néanmoins, cette boisson se prête également très bien à la réalisation de cocktails exotiques tels que le classique mojito, le colibri ou même le planteur antillais.Acheter et savourer le rhum blanc Old NickVous êtes séduit par les caractéristiques gustatives du rhum blanc Old Nick ? Sachez qu’il est désormais possible de se procurer cette délicieuse boisson en bénéficiant de la livraison d’alcool à Rouen et ses alentours. N’hésitez pas à passer commande auprès de notre épicerie.Le cadeau idéal pour les amateurs de rhumLe rhum blanc Old Nick constitue également une excellente idée de cadeau pour tous ceux qui apprécient les plaisirs simples et raffinés de la vie. Offrir une bouteille de ce nectar des Antilles, c’est témoigner d’un goût sûr et d’une générosité sans égal. Alors, pour toutes les occasions spéciales ou simplement pour faire plaisir à un proche passionné de rhum, pensez au Old Nick !",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/85-old-nick-rhum-blanc-70-cl.png",
    "featuredOrder": 85
  },
  {
    "id": "prod_01KGM2N90H2TVBYJ2JH6BV1469",
    "slug": "rhum-captain-morgan-70cl",
    "name": "Rhum Captain Morgan 70cl",
    "category": "Rhum",
    "categories": [
      "Alcools (Tous)",
      "Rhum"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 25.0,
    "originalPrice": null,
    "description": "Rhum Captain Morgan 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/86-rhum-captain-morgan-70cl.jpg",
    "featuredOrder": 86
  },
  {
    "id": "prod_01KGM2N8ZVXJGS3T8TQBHH475D",
    "slug": "whisky-jack-daniels-honey-70cl",
    "name": "Whisky Jack Daniel’s Honey 70cl",
    "category": "Whisky",
    "categories": [
      "Alcools (Tous)",
      "Whisky"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 45.0,
    "originalPrice": null,
    "description": "Whisky Jack Daniel’s Honey 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/87-whisky-jack-daniels-honey-70cl.jpg",
    "featuredOrder": 87
  },
  {
    "id": "prod_01KGJDSQ8APCFDCDP5CVQAVHMK",
    "slug": "whisky-label-5-70cl",
    "name": "Whisky Label 5 70cl",
    "category": "Whisky",
    "categories": [
      "Alcools (Tous)",
      "Whisky"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 25.0,
    "originalPrice": null,
    "description": "Whisky Label 5 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/88-whisky-label-5-70cl.jpg",
    "featuredOrder": 88
  },
  {
    "id": "prod_01KGJDSQ497Z2GBV908XR3AA1T",
    "slug": "whisky-jandb-70cl",
    "name": "Whisky J&B Rare",
    "category": "Whisky",
    "categories": [
      "Alcools (Tous)",
      "Whisky"
    ],
    "brand": "Bay Night",
    "volume": "",
    "price": 32.0,
    "originalPrice": null,
    "description": "Découvrez le Whisky J&B Rare, un Scotch écossais emblématique, élaboré à partir d'un mélange soigneusement sélectionné de whiskys de grain et de malt. Connue pour sa douceur et ses notes légères et fruitées, cette bouteille de 70cl est idéale pour déguster pur, sur glace ou dans vos cocktails préférés. Un classique apprécié dans le monde entier, parfait pour toutes les occasions festives.",
    "ribbon": "Classique",
    "inStock": true,
    "image": "/src/assets/products/89-whisky-jandb-70cl.webp",
    "featuredOrder": 89
  },
  {
    "id": "prod_01KGJDSQ0TBHVA52GH2G7PECFK",
    "slug": "whisky-jack-daniels-70cl",
    "name": "Whisky Jack Daniel’s 70cl",
    "category": "Whisky",
    "categories": [
      "Alcools (Tous)",
      "Whisky"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 45.0,
    "originalPrice": null,
    "description": "Whisky Jack Daniel’s 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/90-whisky-jack-daniels-70cl.jpg",
    "featuredOrder": 90
  },
  {
    "id": "prod_01KGJDSPXC1MZRPGTJWAZ5C6B7",
    "slug": "whisky-ballantines-70cl",
    "name": "Whisky Ballantine’s 70cl",
    "category": "Whisky",
    "categories": [
      "Alcools (Tous)",
      "Whisky"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 35.0,
    "originalPrice": null,
    "description": "Whisky Ballantine’s 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/91-whisky-ballantines-70cl.jpg",
    "featuredOrder": 91
  },
  {
    "id": "prod_01KGJDSPTVS79V185SJ0KES2FG",
    "slug": "vodka-ciroc-70cl",
    "name": "Vodka Cîroc 70cl",
    "category": "Vodka",
    "categories": [
      "Alcools (Tous)",
      "Vodka"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 80.0,
    "originalPrice": null,
    "description": "Vodka Cîroc 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/92-vodka-ciroc-70cl.jpg",
    "featuredOrder": 92
  },
  {
    "id": "prod_01KGJDSPR66PCM8FV1B1GDB780",
    "slug": "vodka-poliakov-70cl",
    "name": "Vodka Poliakov 70cl",
    "category": "Vodka",
    "categories": [
      "Alcools (Tous)",
      "Vodka"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 25.0,
    "originalPrice": null,
    "description": "Vodka Poliakov 70cl",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/93-vodka-poliakov-70cl.jpg",
    "featuredOrder": 93
  },
  {
    "id": "prod_01KGJDSPHGPBMABZJ7T7D87X5T",
    "slug": "vodka-grey-goose-70cl",
    "name": "Vodka Grey Goose 70cl",
    "category": "Vodka",
    "categories": [
      "Alcools (Tous)",
      "Vodka"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 80.0,
    "originalPrice": null,
    "description": "Découvrez l'élégance de la Vodka Grey Goose, distillée en France avec des ingrédients de la plus haute qualité. Savourez sa pureté exceptionnelle et ses arômes délicats, idéale pour vos cocktails raffinés ou dégustée pure sur glace. Un incontournable pour les amateurs de spiritueux haut de gamme.",
    "ribbon": "Premium",
    "inStock": true,
    "image": "/src/assets/products/94-vodka-grey-goose-70cl.webp",
    "featuredOrder": 94
  },
  {
    "id": "prod_01KGJDSPGZ163BBC00WSZZGEHC",
    "slug": "vodka-belvedere-70cl",
    "name": "Vodka Belvedere 70cl",
    "category": "Vodka",
    "categories": [
      "Alcools (Tous)",
      "Vodka"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 80.0,
    "originalPrice": null,
    "description": "Découvrez la Vodka Belvedere 70cl, issue d'une distillation artisanale de seigle polonais de première qualité. Sa pureté et ses arômes délicats en font le choix idéal pour les amateurs de spiritueux fins. Parfaite pour des cocktails raffinés ou à déguster pure, cette vodka premium offre une expérience gustative élégante et équilibrée.",
    "ribbon": "Nouveau",
    "inStock": true,
    "image": "/src/assets/products/95-vodka-belvedere-70cl.webp",
    "featuredOrder": 95
  },
  {
    "id": "prod_01KGJDSPFX5N45WG76S5JA4W2H",
    "slug": "absolut",
    "name": "Absolut Vodka 70cl",
    "category": "Vodka",
    "categories": [
      "Alcools (Tous)",
      "Vodka"
    ],
    "brand": "Bay Night",
    "volume": "70cl",
    "price": 35.0,
    "originalPrice": null,
    "description": "La vodka Absolut est devenue une référence incontournable dans le monde des spiritueux. Originaire de Suède, cette vodka se distingue par sa pureté et son goût unique, qui sont le résultat d’un savoir-faire artisanal et d’ ingrédients soigneusement sélectionnés. Cependant, que savez-vous précisément de cette marque emblématique ? Plongeons ensemble dans l’univers fascinant de l’Absolut Vodka. Absolut Vodka est la troisième marque mondiale d’alcool blanc après Bacardi et Smirnoff. Absolut Vodka est une marque suédoise de vodka appartenant au groupe public Vin & Sprit jusqu’à l’été 2008, date de son rachat effectif par Pernod Ricard. Elle est produite à Åhus, en Scanie, dans le sud de la Suède. Absolut Vodka ainsi que toutes ses déclinaisons aromatisées titrent à 40°Origines et histoire de la marque suédoiseNaissance et ascension de l’Absolut VodkaL’histoire de l’Absolut Vodka remonte à 1879, lorsqu’un entrepreneur suédois du nom de Lars Olsson Smith a introduit un nouveau processus de distillation continue qui permettait de produire une vodka extraordinairement pure. Baptisée “Absolut Rent Brännvin” – signifiant en suédois “eau-de-vie absolument pure” – cette vodka a rapidement gagné en popularité grâce à sa qualité exceptionnelle. En 1979, pour célébrer son 100ème anniversaire, la marque a été relancée sous le nom de “Absolut Vodka”.Un design iconiqueOutre son goût unique, l’Absolut Vodka est également reconnue pour sa bouteille distinctive. Inspirée d’un flacon médical ancien trouvé dans une pharmacie suédoise, la bouteille d’Absolut se caractérise par sa forme simple et épurée, sans étiquette frontale, ce qui la rend immédiatement identifiable. Les campagnes publicitaires innovantes, dont certaines ont fait appel à des artistes renommés comme Andy Warhol, ont aussi contribué à ancrer l’image moderne et audacieuse de la marque.Fabrication et ingrédients de la vodka AbsolutLe blé suédois comme ingrédient de baseL’un des éléments clés qui distingue l’Absolut Vodka est l’origine de ses ingrédients. La marque utilise exclusivement du blé d’hiver cultivé en Suède pour élaborer sa vodka. Ce type de blé, semé à l’automne et récolté au début de l’été suivant, bénéficie d’une croissance lente et régulière, procurant ainsi des grains riches en amidon, essentiels pour une distillation réussie.La méthode de distillation continueLa méthode de distillation utilisée par Absolut repose sur un processus continu sophistiqué, héritage direct de la technique développée par Lars Olsson Smith. Contrairement à la distillation discontinue traditionnelle, la distillation continue permet d’éliminer davantage d’impuretés, garantissant ainsi une vodka d’une pureté inégalée. Cette approche exigeante génère une boisson douce et raffinée, appréciée des connaisseurs du monde entier.Une pêche aux eaux cristallinesEn plus du blé, la deuxième composante essentielle de l’Absolut Vodka est l’eau pure provenant du puits profond situé à Åhus, en Suède. Cette eau naturellement filtrée par les couches glaciaires offre une qualité exceptionnelle et contribue significativement à la finesse et à la clarté de la vodka. L’équilibre parfait entre ces deux ingrédients principaux crée une harmonie gustative que peu de marques peuvent égaler.Livraison d’alcool à Rouen et ses alentoursUn service pratique pour les moments festifsRouen et sa métropole, voit souvent une forte demande en boissons premium telles qu’Absolut Vodka. Heureusement, il existe Bay Night, spécialisé dans la livraison de produits d’alcool de qualité. Que ce soit pour une soirée privée ou un événement professionnel, la possibilité de commander facilement une bouteille de 70 CL d’Absolut Vodka devient indispensable pour garantir une expérience haut de gamme.Choix et flexibilité pour les consommateursCommander de l’alcool en ligne et se faire livrer directement à domicile est un véritable atout de confort. À Rouen et ses alentours, Bay Night propose une large gamme d’options. Grâce à notre plateforme, les clients peuvent sélectionner leur produit préféré, spécifier le moment de livraison idéal.Les caractéristiques distinctives de l’Absolut VodkaPures sensations en boucheLa dégustation de l’Absolut Vodka révèle une harmonie de saveurs douces, légèrement fruitées avec une note subtile de céréales. Sa texture soyeuse et son arôme pur font de chaque gorgée une expérience sensorielle agréable. Ces caractéristiques rendent Absolut particulièrement polyvalente, idéale pour être consommée pure ou en cocktail où elle sublime les autres ingrédients sans les dominer.Recettes de cocktails célèbresParmi les multiples façons de savourer l’Absolut Vodka, quelques recettes de cocktails se démarquent. Que ce soit le classique « Cosmopolitan » combinant vodka, triple sec, jus de canneberge et lime, ou encore le rafraîchissant « Bloody Mary » avec son mélange piquant de jus de tomate et d’épices, Absolut sert de base parfaite grâce à sa pureté accrue. Pour les amateurs de simplicité, le « Vodka Tonic » reste indétrônable, mariant eau pétillante et zeste de citron.",
    "ribbon": "Classique",
    "inStock": true,
    "image": "/src/assets/products/96-absolut.webp",
    "featuredOrder": 96
  },
  {
    "id": "prod_01KJ8B786A7MV85KABJW3SPN9F",
    "slug": "eristoff",
    "name": "Eristoff 70 CL",
    "category": "Vodka",
    "categories": [
      "Vodka"
    ],
    "brand": "Bay Night",
    "volume": "70 CL",
    "price": 33.5,
    "originalPrice": null,
    "description": "Amateurs de vodka et de soirées endiablées, réjouissez-vous, car aujourd’hui nous sommes ici pour parler d’Eristoff, une marque de vodka qui a conquis le marché européen grâce à son goût unique. Originaire de Georgie, cette boisson alcoolisée est désormais un ajout idéal à vos cocktails ou pour être dégustée pure. Notre épicerie de nuit, vous présente Eristoff, ses caractéristiques et sa disponibilité en livraison d’alcool à Rouen et ses alentours. Eristoff est une marque de vodka. Le logo de la marque présente un loup sous la lune, pour représenter le nom persan de la Géorgie, Virshan, « le pays des loups ».Une vodka issue d’un héritage noble et raffinéL’histoire d’Eristoff remonte au 18ème siècle, où le prince Eristavi de Géorgie décida de produire une vodka d’exception sur les terres qu’il gouvernait. A travers les années, Eristoff a su préserver et améliorer ses méthodes de production pour offrir aux consommateurs un produit authentique et original se distinguant par son arôme subtil et sa texture soyeuse.La création d’une vodka à base de grainsComme beaucoup de vodkas, la base de la spiritueuse Eristoff est le grain. Plusieurs types de grains peuvent être utilisés dans la fabrication du vodka, allant de l’orge au blé en passant par le maïs, mais le choix d’Eristoff s’est porté sur un assemblage complexe de grains soigneusement sélectionnés pour développer une saveur raffinée et légère.Un processus de distillation uniqueLa principale caractéristique d’Eristoff est son processus de distillation, qui permet de donner naissance à une vodka charger en arômes et textures. La distillation se réfère à la transformation du grain en un alcool pur, mais chez Eristoff cette opération est prise au sérieux afin de générer la meilleure qualité possible. Une des astuces consiste à utiliser de l’eau de sources pures, filtrées plusieurs fois pour éliminer toute impureté ou minéral non nécessaire.Eristoff 70 CL, votre allié pour les soirées chics et festivesProposée dans un format généreux de 70 cl, la bouteille d’Eristoff est parfaite pour être partagée entre amis lors de soirées conviviales. Avec son goût frais et léger, vous pourrez apprécier cette vodka pure ou mélangée selon vos envies et votre talent de mixologue. Les cocktails réalisés avec Eristoff ont acquis une renommée bien méritée grâce leurs subtils mélanges de saveurs et de textures.Des recettes de cocktails incontournablesPourquoi ne pas essayer certains des célèbres cocktails réalisés à base d’Eristoff ? Voici quelques suggestions pour impressionner vos amis :Un Cosmopolitan : mélangez de la vodka Eristoff avec du triple sec, du jus de cranberry et du jus de citron.Un White Russian : Associez la vodka Eristoff avec une liqueur de café et du lait pour un cocktail crémeux et savoureux.Un Bloody Mary : Un grand classique, garnissez votre verre d’Eristoff avec du jus de tomate, quelques épices et bien sûr, un trait de tabasco.Pour les amateurs de Saveurs plus fruitées, vous pouvez également opter pour l’une des nombreuses variantes aromatisées qu’Eristoff propose, comme la version citron vert ou fruits rouges.La livraison d’alcool à Rouen et ses alentours facilite vos soiréesNul besoin de sortir de chez vous pour profiter d’Eristoff. La livraison d’alcool à Rouen et ses alentours de notre épicerie de nuit vous permet de commander votre bouteille sans avoir à vous déplacer. Notre service est particulièrement utile lorsque vous préparez une soirée à la maison et souhaitez sublimer votre collection de spiritueux avec cette vodka exquise.Faites-vous livrer en toute tranquillitéGrâce à notre épicerie de nuit, vous avez la satisfaction d’être rapidement livré dans le secteur de Rouen avec une qualité irréprochable. Vous bénéficiez ainsi d’un service sur mesure qui facilite votre organisation et vous évite d’avoir à courir les boutiques pour trouver votre bouteille de vodka.Eristoff, une expérience gustative inédite pour les amateurs de vodkaQue vous soyez novice ou expert en matière de vodka, Eristoff est une marque qui saura vous séduire grâce à ses saveurs délicates et raffinées. Son héritage historique, son processus de fabrication et la richesse des cocktails que l’on peut réaliser avec cette vodka sont autant de raisons pour lui donner une place de choix lors de vos soirées festives. De plus, avec notre service de livraison d’alcool à Rouen et ses alentours, il est désormais facile de se procurer cette vodka hors du commun pour agrémenter vos réceptions et épater vos convives. Alors n’hésitez plus, offrez-vous l’expérience gustative unique d’Eristoff !",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/97-eristoff.jpg",
    "featuredOrder": 97
  },
  {
    "id": "prod_01KJ8BNSSVP6WJPKZ0YENRRVBV",
    "slug": "manzana",
    "name": "Manzana 70 CL",
    "category": "Alcools (Tous)",
    "categories": [
      "Alcools (Tous)"
    ],
    "brand": "Bay Night",
    "volume": "70 CL",
    "price": 23.6,
    "originalPrice": null,
    "description": "La manzana est une liqueur de pomme verte que l’on retrouve aussi sous le nom de manzanita ou encore manzana verde. Elle est originaire du Pays basque espagnol. Le terme manzana signifie en espagnol « pomme », manzanita « petite pomme » et manzana verde « pomme verte ». Elle contient généralement entre 15 et 20 % d’alcool.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/98-manzana.jpg",
    "featuredOrder": 98
  },
  {
    "id": "boulangerie-pains-burger-x4",
    "slug": "pains-burger-brioches-sesame-x4",
    "name": "Pains burger briochés au sésame ×4",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Rouen Bay Night",
    "volume": "300g",
    "price": 3.6,
    "originalPrice": null,
    "description": "Lot de 4 buns briochés moelleux parsemés de graines de sésame pour vos burgers maison.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/images/boulangerie_pain_burger_1797760948407.jpg",
    "featuredOrder": 102
  },
  {
    "id": "boulangerie-brioche-tranchee-500g",
    "slug": "brioche-tressee-tranchee-500g",
    "name": "Brioche tressée tranchée 500g",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Rouen Bay Night",
    "volume": "500g",
    "price": 4.2,
    "originalPrice": null,
    "description": "Brioche tressée dorée et fondante, déjà tranchée pour les envies sucrées de nuit ou du matin.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/images/boulangerie_brioche_tranchee_1797760948291.jpg",
    "featuredOrder": 103
  },
  {
    "id": "boulangerie-viennoiseries-x6",
    "slug": "croissants-pains-au-chocolat-x6",
    "name": "Assortiment croissants & pains au chocolat ×6",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Rouen Bay Night",
    "volume": "Lot de 6",
    "price": 5.5,
    "originalPrice": null,
    "description": "3 croissants pur beurre et 3 pains au chocolat feuilletés, prêts à déguster à tout moment.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/images/boulangerie_viennoiseries_1797760949668.jpg",
    "featuredOrder": 104
  },
  {
    "id": "carrefour-pain-de-mie-harrys-100-nature-500g",
    "slug": "pain-de-mie-100-mie-nature-sans-croute-harrys-500g",
    "name": "Pain de mie 100% mie nature sans croûte Harry’s 500g",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Harry’s",
    "volume": "500g",
    "price": 3.65,
    "originalPrice": null,
    "description": "Pain de mie 100% mie nature sans croûte Harry’s, sachet de 500g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-harrys-100-nature-500g.jpg",
    "featuredOrder": 105
  },
  {
    "id": "carrefour-pain-de-mie-harrys-moelleux-280g",
    "slug": "pain-de-mie-extra-moelleux-nature-ssa-harrys-280g",
    "name": "Pain de mie extra moelleux nature sans sucres ajoutés Harry’s 280g",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Harry’s",
    "volume": "280g",
    "price": 2.26,
    "originalPrice": null,
    "description": "Pain de mie extra moelleux nature sans sucres ajoutés au blé français, format 280g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-harrys-moelleux-280g.jpg",
    "featuredOrder": 106
  },
  {
    "id": "carrefour-pain-de-mie-harrys-moelleux-500g",
    "slug": "pain-de-mie-extra-moelleux-nature-ssa-harrys-500g",
    "name": "Pain de mie extra moelleux nature sans sucres ajoutés Harry’s 500g",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Harry’s",
    "volume": "500g",
    "price": 2.9,
    "originalPrice": null,
    "description": "Pain de mie extra moelleux nature sans sucres ajoutés au blé français, format familial 500g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-harrys-moelleux-500g.jpg",
    "featuredOrder": 107
  },
  {
    "id": "carrefour-pain-de-mie-extra-moelleux-classic",
    "slug": "pain-de-mie-extra-moelleux-nature-carrefour-classic",
    "name": "Pain de mie Extra Moelleux nature Carrefour Classic’",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Classic’",
    "volume": "500g",
    "price": 2.42,
    "originalPrice": null,
    "description": "Pain de mie Extra Moelleux nature Carrefour Classic’, tranches tendres pour tartines et sandwichs.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-extra-moelleux-classic.jpg",
    "featuredOrder": 108
  },
  {
    "id": "carrefour-pain-de-mie-special-mie-nature-classic",
    "slug": "pain-de-mie-nature-sans-croute-carrefour-classic",
    "name": "Pain de mie nature sans croûte Spécial Mie Carrefour Classic’",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Classic’",
    "volume": "",
    "price": 3.25,
    "originalPrice": null,
    "description": "Pain de mie Spécial Mie nature sans croûte Carrefour Classic’.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-special-mie-nature-classic.jpg",
    "featuredOrder": 109
  },
  {
    "id": "carrefour-pain-de-mie-special-complet-classic",
    "slug": "pain-de-mie-special-complet-carrefour-classic",
    "name": "Pain de mie Spécial complet Carrefour Classic’",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Classic’",
    "volume": "",
    "price": 3.75,
    "originalPrice": null,
    "description": "Pain de mie Spécial Mie complet sans croûte Carrefour Classic’.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-special-complet-classic.jpg",
    "featuredOrder": 110
  },
  {
    "id": "carrefour-pain-de-mie-longue-conservation-classic",
    "slug": "pain-de-mie-longue-conservation-nature-carrefour-classic",
    "name": "Pain de mie longue conservation nature Carrefour Classic’",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Classic’",
    "volume": "",
    "price": 2.09,
    "originalPrice": null,
    "description": "Pain de mie nature longue conservation Carrefour Classic’.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-longue-conservation-classic.jpg",
    "featuredOrder": 111
  },
  {
    "id": "carrefour-pain-de-mie-proteine-sensation",
    "slug": "pain-de-mie-proteine-carrefour-sensation",
    "name": "Pain de mie protéiné aux céréales High Protein Carrefour Sensation",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Sensation",
    "volume": "",
    "price": 4.05,
    "originalPrice": null,
    "description": "Pain de mie aux céréales riche en protéines (10g par portion), sans sucres ajoutés.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-proteine-sensation.jpg",
    "featuredOrder": 112
  },
  {
    "id": "carrefour-pain-de-mie-harrys-100-complet-500g",
    "slug": "pain-de-mie-100-mie-complet-sans-croute-harrys-500g",
    "name": "Pain de mie 100% mie complet sans croûte Harry’s 500g",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Harry’s",
    "volume": "500g",
    "price": 3.89,
    "originalPrice": null,
    "description": "Pain de mie 100% mie complet sans croûte Harry’s au blé français, sachet de 500g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-pain-de-mie-harrys-100-complet-500g.jpg",
    "featuredOrder": 113
  },
  {
    "id": "carrefour-biscottes-fibres-heudebert",
    "slug": "biscottes-fibres-plus-heudebert-lu-32",
    "name": "Biscottes Fibres + Heudebert LU — Boîte de 32",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Heudebert LU",
    "volume": "Boîte de 32",
    "price": 4.08,
    "originalPrice": null,
    "description": "Biscottes Fibres + Heudebert LU en boîte de 32 biscottes.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-fibres-heudebert.jpg",
    "featuredOrder": 114
  },
  {
    "id": "carrefour-biscottes-brioche-heudebert",
    "slug": "biscottes-brioche-heudebert-lu",
    "name": "Biscottes goût Brioché Heudebert LU",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Heudebert LU",
    "volume": "",
    "price": 3.87,
    "originalPrice": null,
    "description": "La biscotte goût brioché Heudebert LU, dorée et croustillante.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-brioche-heudebert.jpg",
    "featuredOrder": 115
  },
  {
    "id": "carrefour-biscottes-sans-sucres-pasquier",
    "slug": "biscottes-sans-sucres-ajoutes-pasquier",
    "name": "Biscottes Sans Sel & Sans Sucres Ajoutés Pasquier",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Brioche Pasquier",
    "volume": "",
    "price": 3.37,
    "originalPrice": null,
    "description": "Biscottes Pasquier sans sel et sans sucres ajoutés, riches en fibres.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-sans-sucres-pasquier.jpg",
    "featuredOrder": 116
  },
  {
    "id": "carrefour-biscottes-nature-classic",
    "slug": "biscottes-nature-carrefour-classic",
    "name": "Biscottes Nature Carrefour Classic’",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Classic’",
    "volume": "",
    "price": 2.29,
    "originalPrice": null,
    "description": "Biscottes nature classiques et croquantes Carrefour Classic’.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-nature-classic.jpg",
    "featuredOrder": 117
  },
  {
    "id": "carrefour-biscottes-6-cereales-heudebert",
    "slug": "biscottes-6-cereales-heudebert-lu",
    "name": "Biscottes 6 Céréales Heudebert LU",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Heudebert LU",
    "volume": "",
    "price": 3.65,
    "originalPrice": null,
    "description": "Biscottes aux 6 céréales (blé, orge, riz, seigle, avoine et épeautre) Heudebert LU.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-6-cereales-heudebert.jpg",
    "featuredOrder": 118
  },
  {
    "id": "carrefour-biscottes-completes-bio",
    "slug": "biscottes-completes-bio-carrefour-bio",
    "name": "Biscottes Complètes Bio Carrefour Bio",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Bio",
    "volume": "",
    "price": 4.37,
    "originalPrice": null,
    "description": "Biscottes complètes issues de l’agriculture biologique, fabriquées en France.",
    "ribbon": "Bio",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-completes-bio.jpg",
    "featuredOrder": 119
  },
  {
    "id": "carrefour-biscottes-ble-complet-classic",
    "slug": "biscottes-farine-complete-ble-complet-carrefour-classic",
    "name": "Biscottes à la farine complète Blé Complet Carrefour Classic’",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Classic’",
    "volume": "",
    "price": 3.47,
    "originalPrice": null,
    "description": "Biscottes à la farine complète de blé Carrefour Classic’.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-ble-complet-classic.jpg",
    "featuredOrder": 120
  },
  {
    "id": "carrefour-biscottes-briochees-classic",
    "slug": "biscottes-briochees-carrefour-classic",
    "name": "Biscottes Briochées Carrefour Classic’",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Carrefour Classic’",
    "volume": "",
    "price": 3.37,
    "originalPrice": null,
    "description": "Biscottes goût brioché Carrefour Classic’.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-briochees-classic.jpg",
    "featuredOrder": 121
  },
  {
    "id": "carrefour-biscottes-96-cereales-heudebert",
    "slug": "biscottes-96-cereales-heudebert-lu",
    "name": "Biscottes 96% de Céréales Heudebert LU",
    "category": "Boulangerie",
    "categories": [
      "Boulangerie"
    ],
    "brand": "Heudebert LU",
    "volume": "",
    "price": 3.25,
    "originalPrice": null,
    "description": "La biscotte 96% de céréales Heudebert LU.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/carrefour-biscottes-96-cereales-heudebert.jpg",
    "featuredOrder": 122
  },
  {
    "id": "cafe-lor-espresso-satinato-52g",
    "slug": "lor-espresso-capsules-satinato-52g",
    "name": "L’Or Espresso — Capsules café Satinato (52g)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "L’Or Espresso",
    "volume": "52g",
    "price": 5.48,
    "originalPrice": null,
    "description": "Capsules de café L’Or Espresso Satinato intensité 05, paquet de 52g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-lor-espresso-satinato-52g.jpg",
    "featuredOrder": 123
  },
  {
    "id": "cafe-nescafe-decafeine-200g",
    "slug": "nestle-nescafe-soluble-decafeine-200g",
    "name": "Nestlé — Nescafé Sélection soluble décaféiné (200g)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Nescafé",
    "volume": "200g",
    "price": 9.27,
    "originalPrice": null,
    "description": "Café soluble décaféiné Nescafé Sélection 100% pur café, pot de 200g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-nescafe-decafeine-200g.jpg",
    "featuredOrder": 124
  },
  {
    "id": "cafe-belle-france-bresil-arabica",
    "slug": "belle-france-cafe-moulu-pur-arabica-bresil",
    "name": "Belle France — Café moulu pur arabica origine Brésil",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Belle France",
    "volume": "250g",
    "price": 5.8,
    "originalPrice": null,
    "description": "Café moulu pur arabica origine Brésil, arôme doux et équilibré.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-belle-france-bresil-arabica.jpg",
    "featuredOrder": 125
  },
  {
    "id": "cafe-nescafe-dolce-gusto-lungo",
    "slug": "nescafe-capsules-dolce-gusto-lungo",
    "name": "Nescafé — Capsules de café Dolce Gusto Lungo",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Nescafé Dolce Gusto",
    "volume": "",
    "price": 8.36,
    "originalPrice": null,
    "description": "Capsules de café Lungo compatibles Nescafé Dolce Gusto, profil équilibré et torréfié.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-nescafe-dolce-gusto-lungo.jpg",
    "featuredOrder": 126
  },
  {
    "id": "cafe-belle-france-costa-rica-arabica",
    "slug": "belle-france-cafe-moulu-costa-rica-pur-arabica",
    "name": "Belle France — Café moulu Costa Rica pur arabica",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Belle France",
    "volume": "250g",
    "price": 6.77,
    "originalPrice": null,
    "description": "Café moulu pur arabica origine Costa Rica Belle France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-belle-france-costa-rica-arabica.jpg",
    "featuredOrder": 127
  },
  {
    "id": "cafe-samia-verveine-50g",
    "slug": "samia-verveine-50g",
    "name": "Samia — Verveine (50g)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Samia",
    "volume": "50g",
    "price": 2.87,
    "originalPrice": null,
    "description": "Feuilles de verveine séchées pour infusion parfumée, sachet de 50g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-samia-verveine-50g.jpg",
    "featuredOrder": 128
  },
  {
    "id": "cafe-clipper-marchand-de-sable",
    "slug": "clipper-infusion-bio-marchand-de-sable",
    "name": "Clipper — Infusion bio Marchand de Sable",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Clipper",
    "volume": "20 sachets",
    "price": 4.08,
    "originalPrice": null,
    "description": "Infusion camomille, mélisse et lavande bio Clipper (20 sachets non blanchis).",
    "ribbon": "Bio",
    "inStock": true,
    "image": "/src/assets/products/cafe-clipper-marchand-de-sable.jpg",
    "featuredOrder": 129
  },
  {
    "id": "cafe-belle-france-reglisse-menthe",
    "slug": "belle-france-infusion-reglisse-menthe",
    "name": "Belle France — Infusion réglisse-menthe",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Belle France",
    "volume": "",
    "price": 2.95,
    "originalPrice": null,
    "description": "Infusion parfumée réglisse et menthe Belle France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-belle-france-reglisse-menthe.jpg",
    "featuredOrder": 130
  },
  {
    "id": "cafe-lavazza-espresso-maestro-lungo",
    "slug": "lavazza-capsules-espresso-maestro-lungo",
    "name": "Lavazza — Capsules compatibles Espresso Maestro Lungo",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Lavazza",
    "volume": "",
    "price": 4.95,
    "originalPrice": null,
    "description": "Capsules aluminium compatibles Lavazza Espresso Maestro Lungo, intensité 5.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-lavazza-espresso-maestro-lungo.jpg",
    "featuredOrder": 131
  },
  {
    "id": "cafe-belle-france-corse-18-dosettes",
    "slug": "belle-france-cafe-torrefie-moulu-corse-18-dosettes",
    "name": "Belle France — Café torréfié moulu corsé (18 dosettes)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Belle France",
    "volume": "18 dosettes",
    "price": 3.16,
    "originalPrice": null,
    "description": "18 dosettes souples pur arabica corsé Belle France (125g).",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-belle-france-corse-18-dosettes.jpg",
    "featuredOrder": 132
  },
  {
    "id": "cafe-lor-absolu-moulu",
    "slug": "maison-du-cafe-lor-cafe-moulu-absolu",
    "name": "Maison du Café — L’Or café moulu Absolu",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Maison du Café",
    "volume": "250g",
    "price": 6.87,
    "originalPrice": null,
    "description": "Café moulu 100% arabica L’Or Absolu, aromatique et raffiné.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-lor-absolu-moulu.jpg",
    "featuredOrder": 133
  },
  {
    "id": "cafe-belle-france-souples-36-dosettes",
    "slug": "belle-france-cafe-dosettes-souples-corse-36",
    "name": "Belle France — Café dosettes souples corsé (36 dosettes)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Belle France",
    "volume": "36 dosettes",
    "price": 5.41,
    "originalPrice": null,
    "description": "36 dosettes souples pur arabica corsé Belle France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-belle-france-souples-36-dosettes.jpg",
    "featuredOrder": 134
  },
  {
    "id": "cafe-carte-noire-espresso-n8",
    "slug": "carte-noire-espresso-cafe-dosettes-n8",
    "name": "Carte Noire — Espresso café dosettes N°8",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Carte Noire",
    "volume": "",
    "price": 9.16,
    "originalPrice": null,
    "description": "Dosettes souples Espresso Carte Noire intensité N°8.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-carte-noire-espresso-n8.jpg",
    "featuredOrder": 135
  },
  {
    "id": "cafe-lipton-ice-tea-peche-6x33",
    "slug": "lipton-boisson-the-glace-peche-6x33cl",
    "name": "Lipton — Boisson au thé glacé, pêche (6 × 33cl)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé",
      "Sodas Jus Eaux"
    ],
    "brand": "Lipton",
    "volume": "6 × 33cl",
    "price": 5.29,
    "originalPrice": null,
    "description": "Pack de 6 canettes 33cl Lipton Ice Tea saveur pêche, faible en calories.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-lipton-ice-tea-peche-6x33.jpg",
    "featuredOrder": 136
  },
  {
    "id": "cafe-ricore-original-260g",
    "slug": "nestle-ricore-original-cafe-chicoree-260g",
    "name": "Nestlé — Ricoré Original café chicorée (260g)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Ricoré",
    "volume": "260g",
    "price": 9.57,
    "originalPrice": null,
    "description": "Boîte de 260g Ricoré Original au bon goût de café et de chicorée.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-ricore-original-260g.jpg",
    "featuredOrder": 137
  },
  {
    "id": "cafe-royal-noisette-capsules",
    "slug": "cafe-royal-capsules-aluminium-noisette",
    "name": "Café Royal — Capsules d’aluminium Noisette",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Café Royal",
    "volume": "10 capsules",
    "price": 4.73,
    "originalPrice": null,
    "description": "Capsules en aluminium compatibles Nespresso Café Royal saveur Noisette (intensité 4/10).",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/cafe-royal-noisette-capsules.jpg",
    "featuredOrder": 138
  },
  {
    "id": "cafe-clipper-citron-gingembre",
    "slug": "clipper-infusion-bio-citron-gingembre",
    "name": "Clipper — Infusion bio citron & gingembre (20 sachets)",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "Clipper",
    "volume": "20 sachets",
    "price": 4.08,
    "originalPrice": null,
    "description": "Infusion bio citron et gingembre Clipper, boîte de 20 sachets.",
    "ribbon": "Bio",
    "inStock": true,
    "image": "/src/assets/products/cafe-clipper-citron-gingembre.jpg",
    "featuredOrder": 139
  },
  {
    "id": "cafe-la-tisaniere-ventre-plat",
    "slug": "la-tisaniere-the-infusion-ventre-plat-bio",
    "name": "La Tisanière — Thé infusion ventre plat bio",
    "category": "Café et Thé",
    "categories": [
      "Café et Thé"
    ],
    "brand": "La Tisanière",
    "volume": "",
    "price": 4.23,
    "originalPrice": null,
    "description": "Infusion bio La Tisanière La Tisane Ventre Plat à la menthe et aux épices.",
    "ribbon": "Bio",
    "inStock": true,
    "image": "/src/assets/products/cafe-la-tisaniere-ventre-plat.jpg",
    "featuredOrder": 140
  },
  {
    "id": "epicerie-spaetzle-alsace-250g",
    "slug": "les-delices-de-belle-france-spaetzle-250g",
    "name": "Les Délices de Belle France — Pâtes d’Alsace Spaetzle (250g)",
    "category": "Pâtes & Épicerie",
    "categories": [
      "Pâtes & Épicerie"
    ],
    "brand": "Les Délices de Belle France",
    "volume": "250g",
    "price": 2.99,
    "originalPrice": null,
    "description": "Pâtes d’Alsace Spaetzle aux 7 œufs frais au kilo, sachet de 250g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-spaetzle-alsace-250g.jpg",
    "featuredOrder": 141
  },
  {
    "id": "epicerie-belle-france-spaghetti-500g",
    "slug": "belle-france-spaghetti-qualite-superieure-500g",
    "name": "Belle France — Pâtes spaghetti qualité supérieure (500g)",
    "category": "Pâtes & Épicerie",
    "categories": [
      "Pâtes & Épicerie"
    ],
    "brand": "Belle France",
    "volume": "500g",
    "price": 2.43,
    "originalPrice": null,
    "description": "Spaghetti de qualité supérieure Belle France, paquet de 500g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-belle-france-spaghetti-500g.jpg",
    "featuredOrder": 142
  },
  {
    "id": "epicerie-panzani-spaghetti-1kg",
    "slug": "panzani-spaghetti-classique-1kg",
    "name": "Panzani — Spaghetti classique (1kg)",
    "category": "Pâtes & Épicerie",
    "categories": [
      "Pâtes & Épicerie"
    ],
    "brand": "Panzani",
    "volume": "1kg",
    "price": 5.09,
    "originalPrice": null,
    "description": "Pâtes spaghetti classiques Panzani, grand format 1kg.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-panzani-spaghetti-1kg.jpg",
    "featuredOrder": 143
  },
  {
    "id": "epicerie-galettes-sablees-belle-france",
    "slug": "les-delices-de-belle-france-galettes-sablees",
    "name": "Les Délices de Belle France — Galettes sablées pur beurre",
    "category": "Sucré",
    "categories": [
      "Sucré",
      "Pâtes & Épicerie"
    ],
    "brand": "Les Délices de Belle France",
    "volume": "",
    "price": 6.05,
    "originalPrice": null,
    "description": "Galettes sablées pur beurre Les Délices de Belle France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-galettes-sablees-belle-france.jpg",
    "featuredOrder": 144
  },
  {
    "id": "epicerie-sables-caramel-beurre-sale",
    "slug": "les-delices-de-belle-france-sables-caramel-beurre-sale",
    "name": "Les Délices de Belle France — Sablés au caramel beurre salé",
    "category": "Sucré",
    "categories": [
      "Sucré",
      "Pâtes & Épicerie"
    ],
    "brand": "Les Délices de Belle France",
    "volume": "",
    "price": 4.32,
    "originalPrice": null,
    "description": "Biscuits sablés gourmands au caramel beurre salé.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-sables-caramel-beurre-sale.jpg",
    "featuredOrder": 145
  },
  {
    "id": "epicerie-belle-france-spaghetti-1kg",
    "slug": "belle-france-pates-spaghetti-1kg",
    "name": "Belle France — Pâtes spaghetti (1kg)",
    "category": "Pâtes & Épicerie",
    "categories": [
      "Pâtes & Épicerie"
    ],
    "brand": "Belle France",
    "volume": "1kg",
    "price": 3.77,
    "originalPrice": null,
    "description": "Pâtes spaghetti de qualité supérieure Belle France, grand format 1kg.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-belle-france-spaghetti-1kg.jpg",
    "featuredOrder": 146
  },
  {
    "id": "epicerie-panzani-spaghettis-3min-500g",
    "slug": "panzani-pates-spaghettis-3min-500g",
    "name": "Panzani — Pâtes spaghettis 3 min (500g)",
    "category": "Pâtes & Épicerie",
    "categories": [
      "Pâtes & Épicerie"
    ],
    "brand": "Panzani",
    "volume": "500g",
    "price": 4.09,
    "originalPrice": null,
    "description": "Spaghettis Panzani cuisson rapide 3 minutes, paquet de 500g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-panzani-spaghettis-3min-500g.jpg",
    "featuredOrder": 147
  },
  {
    "id": "epicerie-divella-spaghetti-n8-500g",
    "slug": "divella-pates-spaghetti-n8-500g",
    "name": "Divella — Pâtes spaghetti n°8 (500g)",
    "category": "Pâtes & Épicerie",
    "categories": [
      "Pâtes & Épicerie"
    ],
    "brand": "Divella",
    "volume": "500g",
    "price": 2.67,
    "originalPrice": null,
    "description": "Pâtes italiennes de semoule de blé dur Divella Spaghetti n°8, 500g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-divella-spaghetti-n8-500g.jpg",
    "featuredOrder": 148
  },
  {
    "id": "epicerie-panzani-spaghetti-plat-500g",
    "slug": "panzani-spaghetti-plat-500g",
    "name": "Panzani — Spaghetti plat (500g)",
    "category": "Pâtes & Épicerie",
    "categories": [
      "Pâtes & Épicerie"
    ],
    "brand": "Panzani",
    "volume": "500g",
    "price": 2.85,
    "originalPrice": null,
    "description": "Spaghetti plats Panzani, paquet de 500g.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/epicerie-panzani-spaghetti-plat-500g.jpg",
    "featuredOrder": 149
  },
  {
    "id": "frais-creme-legere-15-belle-france",
    "slug": "belle-france-creme-fraiche-legere-15",
    "name": "Belle France — Crème fraîche légère 15% MG",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "",
    "price": 3.61,
    "originalPrice": null,
    "description": "Crème fraîche légère à 15% de matière grasse Belle France.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-creme-legere-15-belle-france.jpg",
    "featuredOrder": 150
  },
  {
    "id": "frais-beaumont-savoie-pochat",
    "slug": "pochat-et-fils-beaumont-de-savoie",
    "name": "Pochat & Fils — Beaumont de Savoie au lait cru",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Pochat & Fils",
    "volume": "",
    "price": 5.83,
    "originalPrice": null,
    "description": "Fromage Beaumont de Savoie au lait cru Pochat & Fils.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-beaumont-savoie-pochat.jpg",
    "featuredOrder": 151
  },
  {
    "id": "frais-saint-albray-200g",
    "slug": "saint-albray-fromage-cremeux-200g",
    "name": "Saint Albray — Fromage crémeux (200g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Saint Albray",
    "volume": "200g",
    "price": 5.4,
    "originalPrice": null,
    "description": "Fromage gourmand et crémeux Saint Albray, 200g.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-saint-albray-200g.jpg",
    "featuredOrder": 152
  },
  {
    "id": "frais-creme-fluide-entiere-belle-france",
    "slug": "belle-france-creme-fluide-entiere-3x20cl",
    "name": "Belle France — Crème fluide entière (3 × 20cl)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "3 × 20cl",
    "price": 4.97,
    "originalPrice": null,
    "description": "Lot de 3 briquettes de crème fluide entière 30% MG (3 × 20cl).",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-creme-fluide-entiere-belle-france.jpg",
    "featuredOrder": 153
  },
  {
    "id": "frais-creme-epaisse-entiere-belle-france",
    "slug": "belle-france-creme-fraiche-epaisse-entiere",
    "name": "Belle France — Crème fraîche épaisse entière",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "",
    "price": 2.84,
    "originalPrice": null,
    "description": "Pot de crème fraîche épaisse entière Belle France.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-creme-epaisse-entiere-belle-france.jpg",
    "featuredOrder": 154
  },
  {
    "id": "frais-calin-fromage-blanc-850g",
    "slug": "calin-fromage-blanc-nature-0-850g",
    "name": "Calin — Fromage blanc nature 0% (850g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Yoplait Calin",
    "volume": "850g",
    "price": 4.67,
    "originalPrice": null,
    "description": "Fromage blanc extra fondant 0% MG Calin de Yoplait, pot 850g.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-calin-fromage-blanc-850g.jpg",
    "featuredOrder": 155
  },
  {
    "id": "frais-beurre-demi-sel-belle-france",
    "slug": "belle-france-beurre-fin-demi-sel-250g",
    "name": "Belle France — Beurre fin demi-sel pasteurisé (250g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "250g",
    "price": 4.67,
    "originalPrice": null,
    "description": "Plaquette de beurre fin demi-sel pasteurisé Belle France, 250g.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-beurre-demi-sel-belle-france.jpg",
    "featuredOrder": 156
  },
  {
    "id": "frais-coulommiers-belle-france",
    "slug": "belle-france-coulommiers-lait-pasteurise-350g",
    "name": "Belle France — Coulommiers lait pasteurisé (350g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "350g",
    "price": 4.45,
    "originalPrice": null,
    "description": "Fromage Coulommiers doux et fondant au lait pasteurisé Belle France, 350g.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-coulommiers-belle-france.jpg",
    "featuredOrder": 157
  },
  {
    "id": "frais-brique-lait-vache-belle-france",
    "slug": "belle-france-brique-lait-de-vache-200g",
    "name": "Belle France — Brique au lait de vache (200g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "200g",
    "price": 3.85,
    "originalPrice": null,
    "description": "Fromage brique au lait de vache Belle France, 200g.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-brique-lait-vache-belle-france.jpg",
    "featuredOrder": 158
  },
  {
    "id": "frais-lait-demi-ecreme-belle-france-1l",
    "slug": "belle-france-lait-demi-ecreme-uht-1l",
    "name": "Belle France — Lait demi-écrémé stérilisé UHT (1L)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "1L",
    "price": 2.75,
    "originalPrice": null,
    "description": "Brique de lait demi-écrémé stérilisé UHT origine France, 1L.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/frais-lait-demi-ecreme-belle-france-1l.jpg",
    "featuredOrder": 159
  },
  {
    "id": "frais-lactel-matin-leger-6x50cl",
    "slug": "lactel-matin-leger-sans-lactose-6x50cl",
    "name": "Lactel — Matin Léger sans lactose 1,2% (6 × 50cl)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Lactel",
    "volume": "6 × 50cl",
    "price": 12.8,
    "originalPrice": null,
    "description": "Pack de 6 bouteilles 50cl de lait Lactel Matin Léger facile à digérer sans lactose.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/frais-lactel-matin-leger-6x50cl.jpg",
    "featuredOrder": 160
  },
  {
    "id": "frais-cocorette-oeufs-label-rouge-6",
    "slug": "cocorette-oeufs-fermiers-label-rouge-x6",
    "name": "Cocorette — Œufs fermiers moyens Label Rouge (×6)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Cocorette",
    "volume": "Boîte de 6",
    "price": 4.89,
    "originalPrice": null,
    "description": "6 œufs fermiers moyens Label Rouge Cocorette ramassés à la main.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-cocorette-oeufs-label-rouge-6.jpg",
    "featuredOrder": 161
  },
  {
    "id": "frais-pleine-forme-bio-oeufs-10",
    "slug": "pleine-forme-bio-oeufs-x10-630g",
    "name": "Pleine Forme Bio — Œufs Bio ×10 (630g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Pleine Forme Bio",
    "volume": "×10 · 630g",
    "price": 11.2,
    "originalPrice": null,
    "description": "Boîte de 10 œufs biologiques Pleine Forme Bio (630g).",
    "ribbon": "Bio",
    "inStock": true,
    "image": "/src/assets/products/frais-pleine-forme-bio-oeufs-10.jpg",
    "featuredOrder": 162
  },
  {
    "id": "frais-jaime-le-lait-dici-6x1l",
    "slug": "jaime-le-lait-dici-demi-ecreme-uht-6x1l",
    "name": "J’Aime Le Lait D’Ici — Lait demi-écrémé UHT (6 × 1L)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "J’Aime Le Lait D’Ici",
    "volume": "6 × 1L",
    "price": 10.13,
    "originalPrice": null,
    "description": "Pack de 6 briques de lait demi-écrémé UHT issu de coopératives françaises.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/frais-jaime-le-lait-dici-6x1l.jpg",
    "featuredOrder": 163
  },
  {
    "id": "frais-pleine-forme-oeufs-omega3-12",
    "slug": "pleine-forme-oeufs-plein-air-omega3-x12",
    "name": "Pleine Forme — Œufs plein air oméga 3 ×12 (760g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Pleine Forme",
    "volume": "×12 · 760g",
    "price": 9.29,
    "originalPrice": null,
    "description": "Boîte de 12 œufs de poules élevées en plein air source d’oméga 3 (760g).",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-pleine-forme-oeufs-omega3-12.jpg",
    "featuredOrder": 164
  },
  {
    "id": "frais-beurre-doux-belle-france",
    "slug": "belle-france-beurre-fin-doux-250g",
    "name": "Belle France — Beurre fin doux pasteurisé (250g)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Belle France",
    "volume": "250g",
    "price": 4.67,
    "originalPrice": null,
    "description": "Plaquette de beurre fin doux pasteurisé Belle France, 250g.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-beurre-doux-belle-france.jpg",
    "featuredOrder": 165
  },
  {
    "id": "frais-vache-qui-rit-pik-et-croq-5",
    "slug": "la-vache-qui-rit-pik-et-croq-x5",
    "name": "La Vache Qui Rit — Pik & Croq (×5)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais",
      "Salé"
    ],
    "brand": "La Vache Qui Rit",
    "volume": "Lot de 5",
    "price": 4.6,
    "originalPrice": null,
    "description": "Pack de 5 barquettes de fromage fondant avec bâtonnets à tremper Pik & Croq.",
    "ribbon": "Frais",
    "inStock": true,
    "image": "/src/assets/products/frais-vache-qui-rit-pik-et-croq-5.jpg",
    "featuredOrder": 166
  },
  {
    "id": "frais-lactel-lait-bio-1l",
    "slug": "lactel-lait-demi-ecreme-bio-1l",
    "name": "Lactel — Lait demi-écrémé bio (1L)",
    "category": "Crèmerie & Frais",
    "categories": [
      "Crèmerie & Frais"
    ],
    "brand": "Lactel Bio",
    "volume": "1L",
    "price": 3.1,
    "originalPrice": null,
    "description": "Bouteille de 1L de lait demi-écrémé issu de l’agriculture biologique Lactel Bio.",
    "ribbon": "Bio",
    "inStock": true,
    "image": "/src/assets/products/frais-lactel-lait-bio-1l.jpg",
    "featuredOrder": 167
  },
  {
    "id": "maison-belle-france-papier-hygienique-12",
    "slug": "belle-france-papier-hygienique-double-epaisseur-douceur-12",
    "name": "Belle France — Papier hygiénique double épaisseur douceur (×12)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Belle France",
    "volume": "12 rouleaux",
    "price": 4.87,
    "originalPrice": null,
    "description": "Paquet de 12 rouleaux de papier hygiénique double épaisseur douceur Belle France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-belle-france-papier-hygienique-12.jpg",
    "featuredOrder": 168
  },
  {
    "id": "maison-lotus-papier-toilette-confort-collection",
    "slug": "lotus-papier-toilette-confort-collection",
    "name": "Lotus — Papier toilette Confort Collection",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Lotus",
    "volume": "Lot de rouleaux",
    "price": 5.13,
    "originalPrice": null,
    "description": "Papier toilette doux et résistant Lotus Confort Collection avec tube Aqua Tube recyclable, fabriqué en France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-lotus-papier-toilette-confort-collection.jpg",
    "featuredOrder": 169
  },
  {
    "id": "maison-bic-evolution-crayons-papier",
    "slug": "bic-evolution-original-crayons-a-papier",
    "name": "BiC — Evolution Original crayons à papier",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "BiC",
    "volume": "Lot de 4 crayons",
    "price": 3.27,
    "originalPrice": null,
    "description": "Crayons graphite HB/#2 BiC Evolution Original avec gomme intégrée, fabriqués en résine résistante.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-bic-evolution-crayons-papier.jpg",
    "featuredOrder": 170
  },
  {
    "id": "maison-lotus-papier-toilette-pure-natural",
    "slug": "lotus-papier-toilette-confort-pure-natural",
    "name": "Lotus — Papier toilette Confort Pure Natural",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Lotus",
    "volume": "Lot de rouleaux",
    "price": 5.27,
    "originalPrice": null,
    "description": "Papier toilette doux couleur naturelle Lotus Confort Pure Natural, emballage recyclable, fabriqué en France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-lotus-papier-toilette-pure-natural.jpg",
    "featuredOrder": 171
  },
  {
    "id": "maison-lotus-papier-toilette-humide-aloe",
    "slug": "lotus-papier-toilette-humide-natural-aloe",
    "name": "Lotus — Papier toilette humide Natural Aloe",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Lotus",
    "volume": "Paquet de lingettes",
    "price": 2.73,
    "originalPrice": null,
    "description": "Lingettes humides jetables aux fibres botaniques Lotus Natural Aloe pour une sensation de fraîcheur.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-lotus-papier-toilette-humide-aloe.jpg",
    "featuredOrder": 172
  },
  {
    "id": "maison-albal-papier-fraicheur-16m",
    "slug": "albal-papier-fraicheur-16m",
    "name": "Albal — Papier fraîcheur (16m)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Albal",
    "volume": "16m",
    "price": 3.25,
    "originalPrice": null,
    "description": "Rouleau de 16m de papier fraîcheur Albal pour préserver la fraîcheur et les arômes de vos aliments.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-albal-papier-fraicheur-16m.jpg",
    "featuredOrder": 173
  },
  {
    "id": "maison-belle-france-papier-toilette-douceur-310g",
    "slug": "belle-france-papier-toilette-douceur-310g",
    "name": "Belle France — Papier toilette douceur (310g)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Belle France",
    "volume": "6 rouleaux · 310g",
    "price": 3.13,
    "originalPrice": null,
    "description": "Pack de 6 rouleaux de papier toilette double épaisseur douceur Belle France (310g).",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-belle-france-papier-toilette-douceur-310g.jpg",
    "featuredOrder": 174
  },
  {
    "id": "maison-albal-papier-cuisson-16-feuilles",
    "slug": "albal-papier-cuisson-en-feuilles-16",
    "name": "Albal — Papier cuisson en feuilles (16 feuilles)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Albal",
    "volume": "16 feuilles",
    "price": 4.99,
    "originalPrice": null,
    "description": "Boîte de 16 feuilles prédécoupées de papier cuisson anti-adhésif Albal prêtes à l’emploi.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-albal-papier-cuisson-16-feuilles.jpg",
    "featuredOrder": 175
  },
  {
    "id": "maison-kleenex-family-mouchoirs-207g",
    "slug": "kleenex-family-boite-mouchoirs-en-papier-207g",
    "name": "Kleenex — Family boîte mouchoirs en papier (207g)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Kleenex",
    "volume": "140 mouchoirs · 207g",
    "price": 2.87,
    "originalPrice": null,
    "description": "Boîte maxi pack de 140 mouchoirs doux et résistants Kleenex Family (207g), emballage recyclable.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-kleenex-family-mouchoirs-207g.jpg",
    "featuredOrder": 176
  },
  {
    "id": "maison-belle-france-papier-toilette-decore-6",
    "slug": "belle-france-papier-toilette-decore-double-epaisseur-6",
    "name": "Belle France — Papier toilette décoré double épaisseur (×6)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Belle France",
    "volume": "6 rouleaux",
    "price": 3.05,
    "originalPrice": null,
    "description": "Pack de 6 rouleaux de papier toilette décoré double épaisseur Belle France Douceur.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-belle-france-papier-toilette-decore-6.jpg",
    "featuredOrder": 177
  },
  {
    "id": "maison-kleenex-mouchoirs-balsam",
    "slug": "kleenex-mouchoirs-en-papier-balsam",
    "name": "Kleenex — Mouchoirs en papier Balsam",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Kleenex",
    "volume": "Boîte",
    "price": 2.87,
    "originalPrice": null,
    "description": "Boîte de mouchoirs apaisants Kleenex Balsam enrichis au baume protecteur doux pour la peau.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-kleenex-mouchoirs-balsam.jpg",
    "featuredOrder": 178
  },
  {
    "id": "maison-fessnett-papier-humidifie-vert-aloe",
    "slug": "fessnett-papier-toilette-humidifie-vert-aloe-50",
    "name": "Fess’nett — Papier toilette humidifié Vert Aloe",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Fess’nett",
    "volume": "50 lingettes",
    "price": 2.93,
    "originalPrice": null,
    "description": "Paquet de 50 lingettes humides 100% fibres végétales Fess’nett Vert Aloe, jetables dans les toilettes.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-fessnett-papier-humidifie-vert-aloe.jpg",
    "featuredOrder": 179
  },
  {
    "id": "maison-lotus-confort-sans-tube-4x8",
    "slug": "lotus-confort-sans-tube-rouleaux-papier-toilette-4-8",
    "name": "Lotus — Confort sans tube rouleaux de papier toilette (4=8)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Lotus",
    "volume": "4 doubles rouleaux",
    "price": 4.85,
    "originalPrice": null,
    "description": "Pack de 4 doubles rouleaux sans tube Lotus Confort (équivalent à 8 rouleaux standards), fabriqués en France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-lotus-confort-sans-tube-4x8.jpg",
    "featuredOrder": 180
  },
  {
    "id": "maison-lotus-papier-toilette-confort-blanc-360g",
    "slug": "lotus-papier-toilette-confort-blanc-3en1-360g",
    "name": "Lotus — Papier toilette Confort blanc 3-en-1 (360g)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Lotus",
    "volume": "360g",
    "price": 5.32,
    "originalPrice": null,
    "description": "Papier toilette blanc doux, résistant et absorbant Lotus Confort 3-en-1 (360g), fabriqué en France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-lotus-papier-toilette-confort-blanc-360g.jpg",
    "featuredOrder": 181
  },
  {
    "id": "maison-exacompta-sous-chemises-rocks",
    "slug": "exacompta-sous-chemises-220x310-rocks-teintes-vives",
    "name": "Exacompta — Sous-chemises 220×310 Rock’s teintes vives",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Exacompta",
    "volume": "220×310 mm · 80g",
    "price": 6.19,
    "originalPrice": null,
    "description": "Assortiment de sous-chemises en papier 80g Exacompta Rock’s format 220×310 mm pour documents A4, teintes vives.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-exacompta-sous-chemises-rocks.jpg",
    "featuredOrder": 182
  },
  {
    "id": "maison-belle-france-papier-cuisson-15m",
    "slug": "belle-france-papier-cuisson-15m-30cm",
    "name": "Belle France — Papier cuisson 15m × 30cm",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Belle France",
    "volume": "15m × 30cm",
    "price": 2.52,
    "originalPrice": null,
    "description": "Rouleau de papier cuisson anti-adhésif Belle France, longueur 15m × largeur 30cm.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-belle-france-papier-cuisson-15m.jpg",
    "featuredOrder": 183
  },
  {
    "id": "maison-lotus-papier-toilette-just1-6",
    "slug": "lotus-papier-toilette-just-1-6",
    "name": "Lotus — Papier toilette Just 1 (×6)",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Lotus",
    "volume": "6 rouleaux",
    "price": 7.8,
    "originalPrice": null,
    "description": "Pack de 6 rouleaux de papier toilette épais et ultra-absorbant Lotus Just 1, fabriqué en France.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-lotus-papier-toilette-just1-6.jpg",
    "featuredOrder": 184
  },
  {
    "id": "maison-le-trefle-papier-toilette-maxi-feuille",
    "slug": "le-trefle-papier-toilette-maxi-feuille-douceur",
    "name": "Le Trèfle — Papier toilette maxi feuille douceur",
    "category": "Hygiène & Maison",
    "categories": [
      "Hygiène & Maison"
    ],
    "brand": "Le Trèfle",
    "volume": "Lot de rouleaux",
    "price": 6.03,
    "originalPrice": null,
    "description": "Papier toilette maxi feuille douceur Le Trèfle, emballage papier recyclable.",
    "ribbon": "",
    "inStock": true,
    "image": "/src/assets/products/maison-le-trefle-papier-toilette-maxi-feuille.jpg",
    "featuredOrder": 185
  }
];

export const ITEMS_PER_PAGE = 6;

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
}
