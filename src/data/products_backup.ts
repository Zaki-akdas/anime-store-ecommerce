import type { Product, Category, Review } from '../types';
import { ShoppingBag, BookOpen, Shirt, Heart, Gamepad2 } from 'lucide-react';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Figures & Collectibles',
    slug: 'figures-collectibles',
    description: 'Premium anime figures and limited edition collectibles from top Japanese manufacturers',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    icon: ShoppingBag,
    productCount: 156,
    subcategories: [
      { id: '1-1', name: 'Scale Figures', slug: 'scale-figures', parentId: '1' },
      { id: '1-2', name: 'Nendoroids', slug: 'nendoroids', parentId: '1' },
      { id: '1-3', name: 'Figmas', slug: 'figmas', parentId: '1' },
      { id: '1-4', name: 'Prize Figures', slug: 'prize-figures', parentId: '1' },
      { id: '1-5', name: 'Limited Edition', slug: 'limited-edition', parentId: '1' }
    ]
  },
  {
    id: '2',
    name: 'Manga & Light Novels',
    slug: 'manga-light-novels',
    description: 'Latest manga volumes, light novels, and exclusive art books from Japan',
    image: 'https://images.unsplash.com/photo-1544716278-e513176f20a5?w=400&h=300&fit=crop',
    icon: BookOpen,
    productCount: 234,
    subcategories: [
      { id: '2-1', name: 'Manga', slug: 'manga', parentId: '2' },
      { id: '2-2', name: 'Light Novels', slug: 'light-novels', parentId: '2' },
      { id: '2-3', name: 'Art Books', slug: 'art-books', parentId: '2' },
      { id: '2-4', name: 'Doujinshi', slug: 'doujinshi', parentId: '2' }
    ]
  },
  {
    id: '3',
    name: 'Apparel & Fashion',
    slug: 'apparel-fashion',
    description: 'Premium anime-themed clothing and fashion accessories for true otaku style',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
    icon: Shirt,
    productCount: 89,
    subcategories: [
      { id: '3-1', name: 'Japanese T-Shirts', slug: 'japanese-t-shirts', parentId: '3' },
      { id: '3-2', name: 'Hoodies & Sweaters', slug: 'hoodies-sweaters', parentId: '3' },
      { id: '3-3', name: 'Cosplay Outfits', slug: 'cosplay-outfits', parentId: '3' },
      { id: '3-4', name: 'Accessories', slug: 'accessories', parentId: '3' },
      { id: '3-5', name: 'Limited Collabs', slug: 'limited-collabs', parentId: '3' }
    ]
  },
  {
    id: '4',
    name: 'Toys & Plushies',
    slug: 'toys-plushies',
    description: 'Adorable plushies, toys, and collectible items for anime fans of all ages',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    icon: Heart,
    productCount: 67,
    subcategories: [
      { id: '4-1', name: 'Plushies', slug: 'plushies', parentId: '4' },
      { id: '4-2', name: 'Model Kits', slug: 'model-kits', parentId: '4' },
      { id: '4-3', name: 'Trading Cards', slug: 'trading-cards', parentId: '4' },
      { id: '4-4', name: 'Keychains', slug: 'keychains', parentId: '4' }
    ]
  },
  {
    id: '5',
    name: 'Home & Lifestyle',
    slug: 'home-lifestyle',
    description: 'Anime-themed home decor and lifestyle products for your otaku space',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    icon: Gamepad2,
    productCount: 112,
    subcategories: [
      { id: '5-1', name: 'Posters & Wall Art', slug: 'posters-wall-art', parentId: '5' },
      { id: '5-2', name: 'Home Decor', slug: 'home-decor', parentId: '5' },
      { id: '5-3', name: 'Phone Cases', slug: 'phone-cases', parentId: '5' },
      { id: '5-4', name: 'Stationery', slug: 'stationery', parentId: '5' }
    ]
  }
];

const sampleReviews: Review[] = [
  {
    id: '1',
    userId: '1',
    userName: 'AnimeOtaku2024',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop',
    rating: 5,
    title: 'Amazing Quality!',
    comment: 'The detail on this figure is incredible. Highly recommend!',
    date: '2024-07-15',
    helpful: 12
  },
  {
    id: '2',
    userId: '2',
    userName: 'MangaCollector',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616c03e4d8c?w=50&h=50&fit=crop',
    rating: 4,
    title: 'Great addition to collection',
    comment: 'Love the packaging and quality. Worth the price!',
    date: '2024-07-10',
    helpful: 8
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Demon Slayer Tanjiro Kamado Scale Figure',
    slug: 'demon-slayer-tanjiro-scale-figure',
    description: 'High-quality 1/8 scale figure of Tanjiro Kamado from Demon Slayer. Features incredible detail and comes with multiple accessories including his Nichirin sword.',
    shortDescription: 'Premium 1/8 scale Tanjiro figure with sword accessory',
    price: 189.99,
    originalPrice: 219.99,
    discount: 14,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1629057616982-8b4e1eff9e1d?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552820728-fdf8d4a947ce?w=600&h=600&fit=crop'
    ],
    category: categories[0],
    subcategory: 'Scale Figures',
    tags: ['demon-slayer', 'tanjiro', 'figure', 'anime', 'collectible'],
    rating: 4.8,
    reviewCount: 127,
    stock: 15,
    isNew: false,
    isFeatured: true,
    isOnSale: true,
    specifications: {
      'Scale': '1/8',
      'Height': '23cm',
      'Material': 'PVC, ABS',
      'Manufacturer': 'Good Smile Company',
      'Series': 'Demon Slayer: Kimetsu no Yaiba'
    },
    reviews: sampleReviews
  },
  {
    id: '2',
    name: 'Attack on Titan Mikasa Ackerman Nendoroid',
    slug: 'attack-on-titan-mikasa-nendoroid',
    description: 'Adorable Nendoroid figure of Mikasa Ackerman featuring her iconic Survey Corps uniform and ODM gear. Includes multiple face plates and accessories.',
    shortDescription: 'Cute Mikasa Nendoroid with ODM gear accessories',
    price: 59.99,
    images: [
      'https://images.unsplash.com/photo-1587731556938-38755b4803a6?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=600&h=600&fit=crop'
    ],
    category: categories[0],
    subcategory: 'Nendoroids',
    tags: ['attack-on-titan', 'mikasa', 'nendoroid', 'cute', 'collectible'],
    rating: 4.9,
    reviewCount: 203,
    stock: 28,
    isNew: true,
    isFeatured: true,
    isOnSale: false,
    specifications: {
      'Height': '10cm',
      'Material': 'ABS, PVC',
      'Manufacturer': 'Good Smile Company',
      'Series': 'Attack on Titan'
    }
  },
  {
    id: '3',
    name: 'My Hero Academia Vol. 35 Manga',
    slug: 'my-hero-academia-vol-35',
    description: 'Latest volume of the hit manga series My Hero Academia. Follow Deku and his classmates in their continued journey to become heroes.',
    shortDescription: 'Latest MHA manga volume with exciting new chapters',
    price: 9.99,
    images: [
      'https://images.unsplash.com/photo-1544716278-e513176f20a5?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=600&fit=crop'
    ],
    category: categories[1],
    subcategory: 'Manga',
    tags: ['my-hero-academia', 'manga', 'deku', 'superhero'],
    rating: 4.7,
    reviewCount: 89,
    stock: 156,
    isNew: true,
    isFeatured: false,
    isOnSale: false,
    specifications: {
      'Pages': '192',
      'Language': 'English',
      'Publisher': 'VIZ Media',
      'ISBN': '978-1974732333'
    }
  },
  {
    id: '4',
    name: 'Spirited Away Chihiro Hoodie',
    slug: 'spirited-away-chihiro-hoodie',
    description: 'Premium quality hoodie featuring beautiful Spirited Away artwork. Made from soft cotton blend material with detailed embroidered design.',
    shortDescription: 'Premium Spirited Away themed hoodie with embroidered design',
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1620052966903-a4b1b8a9b6f7?w=600&h=600&fit=crop'
    ],
    category: categories[2],
    subcategory: 'Hoodies',
    tags: ['spirited-away', 'hoodie', 'ghibli', 'chihiro', 'apparel'],
    rating: 4.6,
    reviewCount: 45,
    stock: 32,
    isNew: false,
    isFeatured: true,
    isOnSale: true,
    specifications: {
      'Material': '80% Cotton, 20% Polyester',
      'Sizes': 'S, M, L, XL, XXL',
      'Care': 'Machine wash cold',
      'Origin': 'Officially Licensed'
    }
  },
  {
    id: '5',
    name: 'One Piece Luffy Gaming Mouse Pad',
    slug: 'one-piece-luffy-gaming-mouse-pad',
    description: 'Large gaming mouse pad featuring Monkey D. Luffy in Gear 5 form. Non-slip rubber base with smooth fabric surface.',
    shortDescription: 'Gaming mouse pad with Luffy Gear 5 design',
    price: 24.99,
    images: [
      'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=600&fit=crop'
    ],
    category: categories[3],
    subcategory: 'Gaming Gear',
    tags: ['one-piece', 'luffy', 'gaming', 'mousepad', 'gear-5'],
    rating: 4.4,
    reviewCount: 67,
    stock: 89,
    isNew: false,
    isFeatured: false,
    isOnSale: false,
    specifications: {
      'Size': '80cm x 40cm',
      'Thickness': '3mm',
      'Material': 'Fabric + Rubber',
      'Edge': 'Stitched'
    }
  },
  {
    id: '6',
    name: 'Naruto Ramen Bowl Set',
    slug: 'naruto-ramen-bowl-set',
    description: 'Authentic ramen bowl set inspired by Ichiraku Ramen from Naruto. Includes ceramic bowl, wooden chopsticks, and spoon.',
    shortDescription: 'Ichiraku Ramen inspired bowl set with chopsticks',
    price: 34.99,
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop'
    ],
    category: categories[4],
    subcategory: 'Mugs & Cups',
    tags: ['naruto', 'ramen', 'bowl', 'ichiraku', 'kitchen'],
    rating: 4.5,
    reviewCount: 34,
    stock: 67,
    isNew: true,
    isFeatured: false,
    isOnSale: false,
    specifications: {
      'Material': 'Ceramic',
      'Bowl Diameter': '18cm',
      'Dishwasher Safe': 'Yes',
      'Microwave Safe': 'Yes'
    }
  },
  {
    id: '7',
    name: 'Evangelion Unit-01 Model Kit',
    slug: 'evangelion-unit-01-model-kit',
    description: 'Real Grade Evangelion Unit-01 model kit with incredible detail and articulation. Perfect for both beginners and experienced builders.',
    shortDescription: 'RG Evangelion Unit-01 model kit with detailed parts',
    price: 49.99,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552820728-fdf8d4a947ce?w=600&h=600&fit=crop'
    ],
    category: categories[0],
    subcategory: 'Prize Figures',
    tags: ['evangelion', 'unit-01', 'model-kit', 'mecha', 'bandai'],
    rating: 4.8,
    reviewCount: 156,
    stock: 23,
    isNew: false,
    isFeatured: true,
    isOnSale: false,
    specifications: {
      'Scale': '1/144',
      'Height': '19cm',
      'Pieces': '200+',
      'Manufacturer': 'Bandai',
      'Series': 'Real Grade'
    }
  },
  {
    id: '8',
    name: 'Jujutsu Kaisen Gojo Satoru T-Shirt',
    slug: 'jujutsu-kaisen-gojo-t-shirt',
    description: 'High-quality cotton t-shirt featuring Gojo Satoru with his iconic blindfold. Available in multiple sizes and colors.',
    shortDescription: 'Premium Gojo Satoru t-shirt in multiple sizes',
    price: 29.99,
    originalPrice: 39.99,
    discount: 25,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f37f82f4?w=600&h=600&fit=crop'
    ],
    category: categories[2],
    subcategory: 'T-Shirts',
    tags: ['jujutsu-kaisen', 'gojo', 'satoru', 't-shirt', 'apparel'],
    rating: 4.7,
    reviewCount: 92,
    stock: 145,
    isNew: false,
    isFeatured: false,
    isOnSale: true,
    specifications: {
      'Material': '100% Cotton',
      'Sizes': 'XS, S, M, L, XL, XXL',
      'Colors': 'Black, White, Navy',
      'Care': 'Machine wash cold'
    }
  }
];

export const featuredProducts = products.filter(p => p.isFeatured);
export const newProducts = products.filter(p => p.isNew).slice(0, 4);
export const saleProducts = products.filter(p => p.isOnSale);
