import type { Product, Category } from '../types';

// Helper function to generate random prices
const randomPrice = (min: number, max: number) => 
  Math.floor(Math.random() * (max - min + 1)) + min;

// Helper function to generate random rating
const randomRating = () => 
  Math.floor(Math.random() * 2) + 4; // 4-5 stars

// Categories for anime products
export const categories: Category[] = [
  {
    id: 'figures',
    name: 'Figures & Collectibles',
    slug: 'figures',
    description: 'Premium anime figures and collectibles',
    icon: '🎎',
    productCount: 8
  },
  {
    id: 'apparel',
    name: 'Apparel & Accessories',
    slug: 'apparel', 
    description: 'Anime-inspired clothing and accessories',
    icon: '👕',
    productCount: 12
  },
  {
    id: 'bags',
    name: 'Bags & Backpacks',
    slug: 'bags',
    description: 'Stylish anime-themed bags and backpacks',
    icon: '🎒',
    productCount: 6
  },
  {
    id: 'accessories',
    name: 'Gaming & Accessories',
    slug: 'accessories',
    description: 'Gaming gear and anime accessories',
    icon: '🎮',
    productCount: 8
  },
  {
    id: 'collectibles',
    name: 'Home & Lifestyle',
    slug: 'collectibles',
    description: 'Cups, masks, and lifestyle items',
    icon: '🏠',
    productCount: 6
  }
];

// Actual anime products based on your images
export const products: Product[] = [
  // Figures & Collectibles
  {
    id: '1',
    name: 'Demon Slayer Zenitsu Agatsuma Premium Figure',
    slug: 'demon-slayer-zenitsu-figure',
    description: 'High-quality collectible figure featuring Zenitsu Agatsuma from Demon Slayer with detailed craftsmanship and authentic design.',
    shortDescription: 'Premium Zenitsu Agatsuma collectible figure',
    price: randomPrice(45, 89),
    originalPrice: randomPrice(90, 120),
    discount: 25,
    images: ['/images/products/Anime-Demon-Slayer-Agatsuma-Zenitsu-Kamado.jpg'],
    category: categories[0],
    subcategory: 'Action Figures',
    tags: ['demon-slayer', 'zenitsu', 'figure', 'collectible', 'premium'],
    rating: randomRating(),
    reviewCount: randomPrice(50, 200),
    stock: randomPrice(5, 25),
    isNew: true,
    isFeatured: true,
    isOnSale: true,
    specifications: {
      'Height': '15cm',
      'Material': 'PVC',
      'Series': 'Demon Slayer',
      'Character': 'Zenitsu Agatsuma'
    }
  },
  {
    id: '2',
    name: 'Demon Slayer Premium Figure Collection',
    slug: 'demon-slayer-figure-collection',
    description: 'Exclusive Demon Slayer figure collection featuring multiple characters with exceptional detail and premium packaging.',
    shortDescription: 'Demon Slayer figure collection set',
    price: randomPrice(89, 149),
    images: ['/images/products/Anime-Figure-Demon-Slayer.jpg'],
    category: categories[0],
    subcategory: 'Figure Sets',
    tags: ['demon-slayer', 'figure', 'collection', 'premium', 'set'],
    rating: randomRating(),
    reviewCount: randomPrice(30, 150),
    stock: randomPrice(3, 15),
    isFeatured: true,
    specifications: {
      'Height': '12-18cm',
      'Material': 'PVC & ABS',
      'Series': 'Demon Slayer',
      'Count': 'Multiple Figures'
    }
  },
  {
    id: '3',
    name: 'Anime Figure Charms Collection',
    slug: 'anime-figure-charms',
    description: 'Adorable collection of anime figure charms perfect for bags, keychains, or display. Features popular anime characters.',
    shortDescription: 'Collectible anime figure charms',
    price: randomPrice(15, 35),
    images: ['/images/products/anime-figure-charms.jpg'],
    category: categories[0],
    subcategory: 'Charms',
    tags: ['anime', 'charms', 'keychain', 'collectible', 'cute'],
    rating: randomRating(),
    reviewCount: randomPrice(75, 300),
    stock: randomPrice(20, 50),
    isNew: true,
    specifications: {
      'Size': '3-5cm',
      'Material': 'PVC',
      'Type': 'Keychain Charm'
    }
  },

  // Apparel & Accessories
  {
    id: '4',
    name: 'Sukuna Jujutsu Kaisen Premium T-Shirt',
    slug: 'sukuna-jjk-tshirt',
    description: 'High-quality cotton t-shirt featuring Sukuna from Jujutsu Kaisen with premium DTF print design that won\'t fade.',
    shortDescription: 'Sukuna JJK premium anime t-shirt',
    price: randomPrice(25, 45),
    originalPrice: randomPrice(50, 65),
    images: ['/images/products/Anime-T-Shirt-Designs-Sukuna.jpg'],
    category: categories[1],
    subcategory: 'T-Shirts',
    tags: ['jujutsu-kaisen', 'sukuna', 't-shirt', 'apparel', 'cotton'],
    rating: randomRating(),
    reviewCount: randomPrice(100, 400),
    stock: randomPrice(15, 40),
    isFeatured: true,
    isOnSale: true,
    specifications: {
      'Material': '100% Cotton',
      'Print': 'DTF High Quality',
      'Sizes': 'S, M, L, XL, XXL',
      'Series': 'Jujutsu Kaisen'
    }
  },
  {
    id: '5',
    name: 'One Piece Half Sleeve Premium T-Shirt',
    slug: 'one-piece-half-sleeve-tshirt',
    description: 'Comfortable half-sleeve t-shirt featuring One Piece designs with premium fabric and authentic anime artwork.',
    shortDescription: 'One Piece half sleeve t-shirt',
    price: randomPrice(22, 42),
    images: ['/images/products/one-piece-half-sleev-tesirt.jpg'],
    category: categories[1],
    subcategory: 'T-Shirts',
    tags: ['one-piece', 't-shirt', 'half-sleeve', 'anime', 'comfortable'],
    rating: randomRating(),
    reviewCount: randomPrice(80, 250),
    stock: randomPrice(20, 35),
    specifications: {
      'Material': 'Cotton Blend',
      'Sleeve': 'Half Sleeve',
      'Sizes': 'S, M, L, XL',
      'Series': 'One Piece'
    }
  },
  {
    id: '6',
    name: 'Sakamoto Days Premium T-Shirt',
    slug: 'sakamoto-tshirt',
    description: 'Stylish t-shirt featuring Sakamoto Days anime artwork with premium printing and comfortable fit.',
    shortDescription: 'Sakamoto Days anime t-shirt',
    price: randomPrice(24, 44),
    images: ['/images/products/sakamoto-t-sirt.jpg'],
    category: categories[1],
    subcategory: 'T-Shirts',
    tags: ['sakamoto-days', 't-shirt', 'anime', 'premium', 'style'],
    rating: randomRating(),
    reviewCount: randomPrice(45, 180),
    stock: randomPrice(12, 30),
    isNew: true,
    specifications: {
      'Material': 'Premium Cotton',
      'Print': 'Screen Print',
      'Sizes': 'S, M, L, XL',
      'Series': 'Sakamoto Days'
    }
  },
  {
    id: '7',
    name: 'Premium Anime DTF T-Shirt Collection',
    slug: 'premium-anime-dtf-tshirt',
    description: 'Professional grade anime t-shirt with DTF printing technology for vibrant colors and long-lasting design.',
    shortDescription: 'Premium DTF anime t-shirt',
    price: randomPrice(28, 48),
    images: ['/images/products/Premium-Anime-T-Shirt-Designs-For-DTF--DTG-Prit.jpg'],
    category: categories[1],
    subcategory: 'Premium T-Shirts',
    tags: ['anime', 'dtf', 'premium', 't-shirt', 'professional'],
    rating: randomRating(),
    reviewCount: randomPrice(60, 220),
    stock: randomPrice(18, 35),
    isFeatured: true,
    specifications: {
      'Material': 'Premium Cotton',
      'Print': 'DTF Technology',
      'Quality': 'Professional Grade',
      'Sizes': 'XS, S, M, L, XL, XXL'
    }
  },
  {
    id: '8',
    name: 'Age Junior Anime Hoodie',
    slug: 'age-junior-hoodie',
    description: 'Comfortable anime-themed hoodie perfect for casual wear with quality fabric and modern design.',
    shortDescription: 'Age Junior anime hoodie',
    price: randomPrice(45, 75),
    images: ['/images/products/Age-JUNIORT-hodee.jpg'],
    category: categories[1],
    subcategory: 'Hoodies',
    tags: ['hoodie', 'anime', 'casual', 'comfortable', 'junior'],
    rating: randomRating(),
    reviewCount: randomPrice(35, 120),
    stock: randomPrice(8, 20),
    specifications: {
      'Material': 'Cotton Polyester Blend',
      'Type': 'Pullover Hoodie',
      'Sizes': 'S, M, L, XL',
      'Features': 'Kangaroo Pocket'
    }
  },

  // Bags & Backpacks
  {
    id: '9',
    name: 'Demon Slayer Premium Backpack',
    slug: 'demon-slayer-backpack',
    description: 'High-quality backpack featuring Demon Slayer designs with multiple compartments and durable construction.',
    shortDescription: 'Demon Slayer themed backpack',
    price: randomPrice(35, 65),
    images: ['/images/products/demon-slayer-bag.jpg'],
    category: categories[2],
    subcategory: 'Backpacks',
    tags: ['demon-slayer', 'backpack', 'bag', 'school', 'durable'],
    rating: randomRating(),
    reviewCount: randomPrice(90, 280),
    stock: randomPrice(15, 30),
    isFeatured: true,
    specifications: {
      'Material': 'Polyester',
      'Capacity': '20L',
      'Compartments': 'Multiple',
      'Series': 'Demon Slayer'
    }
  },
  {
    id: '10',
    name: 'Nezuko Character Bag',
    slug: 'nezuko-character-bag',
    description: 'Adorable Nezuko-themed bag perfect for daily use with cute character design and practical functionality.',
    shortDescription: 'Nezuko character themed bag',
    price: randomPrice(28, 48),
    images: ['/images/products/nezuko-bag.jpg'],
    category: categories[2],
    subcategory: 'Character Bags',
    tags: ['nezuko', 'demon-slayer', 'bag', 'character', 'cute'],
    rating: randomRating(),
    reviewCount: randomPrice(70, 200),
    stock: randomPrice(20, 40),
    isNew: true,
    specifications: {
      'Character': 'Nezuko Kamado',
      'Material': 'Canvas',
      'Type': 'Shoulder Bag',
      'Series': 'Demon Slayer'
    }
  },
  {
    id: '11',
    name: 'Japanese Anime Style Bag',
    slug: 'japanese-anime-bag',
    description: 'Authentic Japanese-style anime bag with traditional design elements and modern functionality.',
    shortDescription: 'Japanese style anime bag',
    price: randomPrice(32, 58),
    images: ['/images/products/japnise-anime-bag.jpg'],
    category: categories[2],
    subcategory: 'Messenger Bags',
    tags: ['japanese', 'anime', 'bag', 'traditional', 'authentic'],
    rating: randomRating(),
    reviewCount: randomPrice(55, 170),
    stock: randomPrice(12, 25),
    specifications: {
      'Style': 'Japanese Traditional',
      'Material': 'Canvas & Leather',
      'Type': 'Messenger Bag',
      'Origin': 'Japan Inspired'
    }
  },

  // Gaming & Accessories
  {
    id: '12',
    name: 'Bleach Ultra Sound Gaming Headphones',
    slug: 'bleach-gaming-headphones',
    description: 'Professional gaming headphones with Bleach anime design, ultra-clear sound quality and comfortable fit.',
    shortDescription: 'Bleach themed gaming headphones',
    price: randomPrice(85, 155),
    originalPrice: randomPrice(180, 220),
    images: ['/images/products/bleach-ultra-sound-headphone.jpg'],
    category: categories[3],
    subcategory: 'Gaming Headphones',
    tags: ['bleach', 'headphones', 'gaming', 'audio', 'professional'],
    rating: randomRating(),
    reviewCount: randomPrice(120, 350),
    stock: randomPrice(8, 18),
    isFeatured: true,
    isOnSale: true,
    specifications: {
      'Audio': 'Ultra Clear Sound',
      'Compatibility': 'PC, Console, Mobile',
      'Features': 'Noise Cancelling',
      'Series': 'Bleach'
    }
  },
  {
    id: '13',
    name: 'Demon Slayer Hashira Keychain Set',
    slug: 'demon-slayer-hashira-keychain',
    description: 'Custom Demon Slayer Hashira keychain collection featuring all the pillars with premium metal construction.',
    shortDescription: 'Demon Slayer Hashira keychain set',
    price: randomPrice(18, 35),
    images: ['/images/products/Custom-Demon-Slayer-Hashira-key-chain.jpg'],
    category: categories[3],
    subcategory: 'Keychains',
    tags: ['demon-slayer', 'hashira', 'keychain', 'metal', 'custom'],
    rating: randomRating(),
    reviewCount: randomPrice(150, 400),
    stock: randomPrice(25, 50),
    isNew: true,
    specifications: {
      'Material': 'Premium Metal',
      'Characters': 'All Hashira',
      'Type': 'Keychain Set',
      'Series': 'Demon Slayer'
    }
  },
  {
    id: '14',
    name: 'JJK Premium Keychain',
    slug: 'jjk-premium-keychain',
    description: 'High-quality Jujutsu Kaisen keychain with detailed character design and durable construction.',
    shortDescription: 'JJK character keychain',
    price: randomPrice(12, 25),
    images: ['/images/products/jjk-key-chain.jpg'],
    category: categories[3],
    subcategory: 'Keychains',
    tags: ['jujutsu-kaisen', 'jjk', 'keychain', 'character', 'premium'],
    rating: randomRating(),
    reviewCount: randomPrice(80, 220),
    stock: randomPrice(30, 60),
    specifications: {
      'Material': 'Metal & Acrylic',
      'Series': 'Jujutsu Kaisen',
      'Type': 'Character Keychain',
      'Quality': 'Premium'
    }
  },
  {
    id: '15',
    name: 'One Piece Character Keychain',
    slug: 'one-piece-keychain',
    description: 'Collectible One Piece keychain featuring popular characters with authentic design and quality materials.',
    shortDescription: 'One Piece character keychain',
    price: randomPrice(14, 28),
    images: ['/images/products/one-peice-key-chain.jpg'],
    category: categories[3],
    subcategory: 'Keychains',
    tags: ['one-piece', 'keychain', 'character', 'collectible', 'authentic'],
    rating: randomRating(),
    reviewCount: randomPrice(95, 280),
    stock: randomPrice(35, 70),
    specifications: {
      'Material': 'PVC & Metal',
      'Series': 'One Piece',
      'Type': 'Character Keychain',
      'Size': '5cm'
    }
  },
  {
    id: '16',
    name: 'Satoru Gojo Keychain Premium',
    slug: 'satoru-gojo-keychain',
    description: 'Premium Satoru Gojo keychain from Jujutsu Kaisen with detailed craftsmanship and collector quality.',
    shortDescription: 'Satoru Gojo premium keychain',
    price: randomPrice(16, 32),
    images: ['/images/products/Saturo-Gojo-key-chain.jpg'],
    category: categories[3],
    subcategory: 'Character Keychains',
    tags: ['gojo', 'jujutsu-kaisen', 'keychain', 'premium', 'collector'],
    rating: randomRating(),
    reviewCount: randomPrice(110, 320),
    stock: randomPrice(20, 45),
    isFeatured: true,
    specifications: {
      'Character': 'Satoru Gojo',
      'Material': 'Premium Metal',
      'Series': 'Jujutsu Kaisen',
      'Quality': 'Collector Grade'
    }
  },
  {
    id: '17',
    name: 'Ninja Pro Throwing Star Shuriken',
    slug: 'ninja-throwing-star',
    description: 'Professional grade ninja throwing star (shuriken) replica with authentic design and premium metal construction.',
    shortDescription: 'Ninja throwing star shuriken',
    price: randomPrice(22, 45),
    images: ['/images/products/Ninja-Pro-Throwing-StarShuriken.jpg'],
    category: categories[3],
    subcategory: 'Collectible Weapons',
    tags: ['ninja', 'shuriken', 'throwing-star', 'replica', 'metal'],
    rating: randomRating(),
    reviewCount: randomPrice(60, 180),
    stock: randomPrice(10, 25),
    specifications: {
      'Material': 'Stainless Steel',
      'Type': 'Throwing Star',
      'Quality': 'Professional Grade',
      'Size': '10cm'
    }
  },
  {
    id: '18',
    name: 'Demon Slayer Stylus Ballpen Set',
    slug: 'demon-slayer-stylus-pen',
    description: 'Functional stylus ballpen featuring Demon Slayer design, perfect for school, office, or digital devices.',
    shortDescription: 'Demon Slayer stylus ballpen',
    price: randomPrice(8, 18),
    images: ['/images/products/Demon-Slayer-Stylus-Ballpen.jpg'],
    category: categories[3],
    subcategory: 'Stationery',
    tags: ['demon-slayer', 'stylus', 'pen', 'stationery', 'functional'],
    rating: randomRating(),
    reviewCount: randomPrice(90, 250),
    stock: randomPrice(40, 80),
    isNew: true,
    specifications: {
      'Type': 'Stylus Ballpen',
      'Ink': 'Blue Ballpoint',
      'Series': 'Demon Slayer',
      'Features': 'Touch Screen Compatible'
    }
  },
  {
    id: '19',
    name: 'Nintendo Game Collection',
    slug: 'nintendo-game-collection',
    description: 'Rare Nintendo game collection featuring classic anime-inspired titles with authentic cartridges.',
    shortDescription: 'Nintendo anime game collection',
    price: randomPrice(125, 225),
    images: ['/images/products/nine-game.jpg'],
    category: categories[3],
    subcategory: 'Gaming',
    tags: ['nintendo', 'game', 'collection', 'anime', 'classic'],
    rating: randomRating(),
    reviewCount: randomPrice(45, 150),
    stock: randomPrice(5, 12),
    specifications: {
      'Platform': 'Nintendo',
      'Condition': 'Excellent',
      'Type': 'Game Collection',
      'Authenticity': 'Original'
    }
  },

  // Home & Lifestyle
  {
    id: '20',
    name: 'Luffy Premium Glass Tumbler',
    slug: 'luffy-glass-tumbler',
    description: 'High-quality glass tumbler featuring Monkey D. Luffy design, perfect for daily use with durability.',
    shortDescription: 'Luffy character glass tumbler',
    price: randomPrice(18, 35),
    images: ['/images/products/luffy-glass.jpg'],
    category: categories[4],
    subcategory: 'Drinkware',
    tags: ['luffy', 'one-piece', 'glass', 'tumbler', 'drinkware'],
    rating: randomRating(),
    reviewCount: randomPrice(85, 220),
    stock: randomPrice(20, 40),
    specifications: {
      'Material': 'Premium Glass',
      'Capacity': '350ml',
      'Character': 'Monkey D. Luffy',
      'Series': 'One Piece'
    }
  },
  {
    id: '21',
    name: 'Satoru Gojo Premium Cup',
    slug: 'satoru-gojo-cup',
    description: 'Premium ceramic cup featuring Satoru Gojo from Jujutsu Kaisen with high-quality print and comfortable handle.',
    shortDescription: 'Satoru Gojo ceramic cup',
    price: randomPrice(16, 32),
    images: ['/images/products/satoru-gojo-cup.jpg'],
    category: categories[4],
    subcategory: 'Mugs & Cups',
    tags: ['gojo', 'jujutsu-kaisen', 'cup', 'ceramic', 'premium'],
    rating: randomRating(),
    reviewCount: randomPrice(70, 190),
    stock: randomPrice(25, 50),
    isFeatured: true,
    specifications: {
      'Material': 'Premium Ceramic',
      'Capacity': '300ml',
      'Character': 'Satoru Gojo',
      'Features': 'Microwave Safe'
    }
  },
  {
    id: '22',
    name: 'Obito Uchiha Premium Mask',
    slug: 'obito-uchiha-mask',
    description: 'High-quality replica of Obito Uchiha\'s mask from Naruto with authentic design and comfortable fit.',
    shortDescription: 'Obito Uchiha character mask',
    price: randomPrice(35, 65),
    images: ['/images/products/obito-mask.jpg'],
    category: categories[4],
    subcategory: 'Cosplay',
    tags: ['obito', 'naruto', 'mask', 'cosplay', 'replica'],
    rating: randomRating(),
    reviewCount: randomPrice(55, 160),
    stock: randomPrice(8, 20),
    specifications: {
      'Character': 'Obito Uchiha',
      'Material': 'High-Grade Resin',
      'Series': 'Naruto',
      'Type': 'Cosplay Mask'
    }
  },
  {
    id: '23',
    name: 'Luffy Collectible Toy Figure',
    slug: 'luffy-toy-figure',
    description: 'Collectible Luffy toy figure with moveable parts and authentic One Piece design for fans and collectors.',
    shortDescription: 'Luffy collectible toy figure',
    price: randomPrice(25, 48),
    images: ['/images/products/luffy-toy.jpg'],
    category: categories[4],
    subcategory: 'Toys',
    tags: ['luffy', 'one-piece', 'toy', 'figure', 'collectible'],
    rating: randomRating(),
    reviewCount: randomPrice(80, 240),
    stock: randomPrice(15, 35),
    isNew: true,
    specifications: {
      'Character': 'Monkey D. Luffy',
      'Material': 'PVC',
      'Height': '12cm',
      'Features': 'Moveable Parts'
    }
  },

  // Stickers & Covers
  {
    id: '24',
    name: 'Demon Slayer Phone Cover Stickers',
    slug: 'demon-slayer-phone-stickers',
    description: 'Premium phone cover stickers featuring Demon Slayer characters with strong adhesive and vibrant colors.',
    shortDescription: 'Demon Slayer phone stickers',
    price: randomPrice(8, 18),
    images: ['/images/products/demon-slayer-cover-steeker.jpg'],
    category: categories[3],
    subcategory: 'Phone Accessories',
    tags: ['demon-slayer', 'stickers', 'phone', 'cover', 'adhesive'],
    rating: randomRating(),
    reviewCount: randomPrice(120, 350),
    stock: randomPrice(50, 100),
    specifications: {
      'Material': 'Vinyl',
      'Compatibility': 'Universal',
      'Series': 'Demon Slayer',
      'Quantity': 'Set of 5'
    }
  },
  {
    id: '25',
    name: 'Demon Slayer Girls Character Stickers',
    slug: 'demon-slayer-girls-stickers',
    description: 'Cute sticker collection featuring female characters from Demon Slayer with kawaii art style.',
    shortDescription: 'Demon Slayer girls stickers',
    price: randomPrice(6, 15),
    images: ['/images/products/demon-slayer-girls-steeker.jpg'],
    category: categories[3],
    subcategory: 'Stickers',
    tags: ['demon-slayer', 'girls', 'stickers', 'kawaii', 'cute'],
    rating: randomRating(),
    reviewCount: randomPrice(95, 280),
    stock: randomPrice(60, 120),
    isNew: true,
    specifications: {
      'Style': 'Kawaii Art',
      'Characters': 'Female Cast',
      'Material': 'Premium Vinyl',
      'Series': 'Demon Slayer'
    }
  },
  {
    id: '26',
    name: 'JJK Phone Cover',
    slug: 'jjk-phone-cover',
    description: 'Protective phone cover featuring Jujutsu Kaisen designs with durable construction and precise fit.',
    shortDescription: 'JJK protective phone cover',
    price: randomPrice(15, 28),
    images: ['/images/products/jjk-cover.jpg'],
    category: categories[3],
    subcategory: 'Phone Cases',
    tags: ['jujutsu-kaisen', 'jjk', 'phone', 'cover', 'protection'],
    rating: randomRating(),
    reviewCount: randomPrice(110, 300),
    stock: randomPrice(30, 60),
    specifications: {
      'Material': 'TPU',
      'Protection': 'Drop Resistant',
      'Series': 'Jujutsu Kaisen',
      'Compatibility': 'Multiple Models'
    }
  },
  {
    id: '27',
    name: 'One Piece Character Stickers',
    slug: 'one-piece-stickers',
    description: 'Vibrant One Piece character sticker collection perfect for laptops, phones, and personal items.',
    shortDescription: 'One Piece character stickers',
    price: randomPrice(7, 16),
    images: ['/images/products/onr-piece-stecker.jpg'],
    category: categories[3],
    subcategory: 'Stickers',
    tags: ['one-piece', 'stickers', 'character', 'collection', 'vibrant'],
    rating: randomRating(),
    reviewCount: randomPrice(140, 380),
    stock: randomPrice(70, 150),
    specifications: {
      'Series': 'One Piece',
      'Material': 'Waterproof Vinyl',
      'Quantity': 'Pack of 10',
      'Size': 'Various'
    }
  },
  {
    id: '28',
    name: 'JJK Nail Art Collection',
    slug: 'jjk-nail-art',
    description: 'Professional Jujutsu Kaisen themed nail art stickers and accessories for anime-inspired manicure.',
    shortDescription: 'JJK nail art collection',
    price: randomPrice(12, 25),
    images: ['/images/products/jjk-nailjpg.jpg'],
    category: categories[1],
    subcategory: 'Beauty & Accessories',
    tags: ['jujutsu-kaisen', 'nail-art', 'beauty', 'manicure', 'professional'],
    rating: randomRating(),
    reviewCount: randomPrice(65, 180),
    stock: randomPrice(25, 45),
    isNew: true,
    specifications: {
      'Type': 'Nail Art Kit',
      'Series': 'Jujutsu Kaisen',
      'Application': 'Easy Apply',
      'Duration': 'Long Lasting'
    }
  }
];

// Export default products for compatibility
export default products;
