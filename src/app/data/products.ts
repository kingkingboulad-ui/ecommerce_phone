export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  category: string;
  inStock: boolean;
  featured?: boolean;
  bestDeal?: boolean;
  storage: string;
  ram: string;
  color: string;
  specs: {
    display: string;
    processor: string;
    camera: string;
    battery: string;
    os: string;
  };
  description: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    price: 1199,
    originalPrice: 1299,
    discount: 8,
    rating: 4.9,
    reviews: 2453,
    image: 'https://images.unsplash.com/photo-1677144677444-9ab5de19143f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcGhvbmUlMjBwcm8lMjBwdXJwbGV8ZW58MXx8fHwxNzc0Nzc4NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1677144677444-9ab5de19143f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcGhvbmUlMjBwcm8lMjBwdXJwbGV8ZW58MXx8fHwxNzc0Nzc4NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1761906976176-0559a6d130dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwYmxhY2t8ZW58MXx8fHwxNzc0NzU5NDAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'iPhone',
    inStock: true,
    featured: true,
    bestDeal: true,
    storage: '256GB',
    ram: '8GB',
    color: 'Natural Titanium',
    specs: {
      display: '6.7" Super Retina XDR',
      processor: 'A17 Pro Chip',
      camera: '48MP Main + 12MP Ultra Wide + 12MP Telephoto',
      battery: '4422 mAh',
      os: 'iOS 17',
    },
    description: 'The ultimate iPhone with the most advanced camera system, titanium design, and the powerful A17 Pro chip.',
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    price: 1099,
    originalPrice: 1199,
    discount: 8,
    rating: 4.8,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1721864428861-e4a9e9f9a5ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1zdW5nJTIwZ2FsYXh5JTIwcGhvbmV8ZW58MXx8fHwxNzc0NjkyNjY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1721864428861-e4a9e9f9a5ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1zdW5nJTIwZ2FsYXh5JTIwcGhvbmV8ZW58MXx8fHwxNzc0NjkyNjY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1760483144305-7c04a6cec114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwdGVjaG5vbG9neSUyMGJsdWV8ZW58MXx8fHwxNzc0Nzc4NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Samsung',
    inStock: true,
    featured: true,
    storage: '512GB',
    ram: '12GB',
    color: 'Titanium Gray',
    specs: {
      display: '6.8" Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      camera: '200MP Main + 50MP Periscope + 12MP Ultra Wide',
      battery: '5000 mAh',
      os: 'Android 14',
    },
    description: 'Experience the power of Galaxy AI with the most advanced camera, S Pen, and stunning display.',
  },
  {
    id: '3',
    name: 'Xiaomi 14 Pro',
    brand: 'Xiaomi',
    price: 799,
    originalPrice: 899,
    discount: 11,
    rating: 4.7,
    reviews: 945,
    image: 'https://images.unsplash.com/photo-1760173012724-02c0b8522ada?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx4aWFvbWklMjBzbWFydHBob25lJTIwd2hpdGV8ZW58MXx8fHwxNzc0Nzc4NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1760173012724-02c0b8522ada?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh4aWFvbWklMjBzbWFydHBob25lJTIwd2hpdGV8ZW58MXx8fHwxNzc0Nzc4NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1606299420579-baacab12fede?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwaG9uZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0Nzc4NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Xiaomi',
    inStock: true,
    bestDeal: true,
    storage: '256GB',
    ram: '12GB',
    color: 'White',
    specs: {
      display: '6.73" AMOLED',
      processor: 'Snapdragon 8 Gen 3',
      camera: '50MP Leica Triple Camera',
      battery: '4880 mAh',
      os: 'HyperOS',
    },
    description: 'Premium flagship with Leica optics, blazing-fast performance, and exceptional value.',
  },
  {
    id: '4',
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    price: 999,
    rating: 4.7,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1598522017610-edbea54edd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb29nbGUlMjBwaXhlbCUyMHBob25lfGVufDF8fHx8MTc3NDczOTA0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1598522017610-edbea54edd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb29nbGUlMjBwaXhlbCUyMHBob25lfGVufDF8fHx8MTc3NDczOTA0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1761906976176-0559a6d130dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwYmxhY2t8ZW58MXx8fHwxNzc0NzU5NDAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Google',
    inStock: true,
    featured: true,
    storage: '256GB',
    ram: '12GB',
    color: 'Bay Blue',
    specs: {
      display: '6.7" LTPO OLED',
      processor: 'Google Tensor G3',
      camera: '50MP Main + 48MP Telephoto + 48MP Ultra Wide',
      battery: '5050 mAh',
      os: 'Android 14',
    },
    description: 'The most intelligent Pixel phone yet with AI-powered features and incredible camera capabilities.',
  },
  {
    id: '5',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    price: 799,
    originalPrice: 849,
    discount: 6,
    rating: 4.6,
    reviews: 678,
    image: 'https://images.unsplash.com/photo-1652352545956-34c26af007da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmVwbHVzJTIwc21hcnRwaG9uZXxlbnwxfHx8fDE3NzQ3Nzg3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1652352545956-34c26af007da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmVwbHVzJTIwc21hcnRwaG9uZXxlbnwxfHx8fDE3NzQ3Nzg3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1760483144305-7c04a6cec114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwdGVjaG5vbG9neSUyMGJsdWV8ZW58MXx8fHwxNzc0Nzc4NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'OnePlus',
    inStock: true,
    storage: '256GB',
    ram: '16GB',
    color: 'Flowy Emerald',
    specs: {
      display: '6.82" AMOLED 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      camera: '50MP Hasselblad Triple Camera',
      battery: '5400 mAh',
      os: 'OxygenOS 14',
    },
    description: 'Never Settle with flagship performance, Hasselblad cameras, and super-fast charging.',
  },
  {
    id: '6',
    name: 'iPhone 15',
    brand: 'Apple',
    price: 899,
    rating: 4.8,
    reviews: 3456,
    image: 'https://images.unsplash.com/photo-1677144677444-9ab5de19143f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcGhvbmUlMjBwcm8lMjBwdXJwbGV8ZW58MXx8fHwxNzc0Nzc4NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1677144677444-9ab5de19143f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcGhvbmUlMjBwcm8lMjBwdXJwbGV8ZW58MXx8fHwxNzc0Nzc4NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1606299420579-baacab12fede?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwaG9uZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0Nzc4NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'iPhone',
    inStock: true,
    storage: '128GB',
    ram: '6GB',
    color: 'Pink',
    specs: {
      display: '6.1" Super Retina XDR',
      processor: 'A16 Bionic',
      camera: '48MP Main + 12MP Ultra Wide',
      battery: '3349 mAh',
      os: 'iOS 17',
    },
    description: 'The perfect iPhone with Dynamic Island, 48MP camera, and all-day battery life.',
  },
  {
    id: '7',
    name: 'Samsung Galaxy S24',
    brand: 'Samsung',
    price: 799,
    rating: 4.7,
    reviews: 2134,
    image: 'https://images.unsplash.com/photo-1721864428861-e4a9e9f9a5ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1zdW5nJTIwZ2FsYXh5JTIwcGhvbmV8ZW58MXx8fHwxNzc0NjkyNjY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1721864428861-e4a9e9f9a5ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1zdW5nJTIwZ2FsYXh5JTIwcGhvbmV8ZW58MXx8fHwxNzc0NjkyNjY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1760483144305-7c04a6cec114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwdGVjaG5vbG9neSUyMGJsdWV8ZW58MXx8fHwxNzc0Nzc4NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Samsung',
    inStock: true,
    storage: '256GB',
    ram: '8GB',
    color: 'Cobalt Violet',
    specs: {
      display: '6.2" Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      camera: '50MP Main + 12MP Ultra Wide + 10MP Telephoto',
      battery: '4000 mAh',
      os: 'Android 14',
    },
    description: 'Compact powerhouse with Galaxy AI and pro-grade camera in a pocket-friendly size.',
  },
  {
    id: '8',
    name: 'Xiaomi 13T Pro',
    brand: 'Xiaomi',
    price: 599,
    originalPrice: 699,
    discount: 14,
    rating: 4.6,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1760173012724-02c0b8522ada?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh4aWFvbWklMjBzbWFydHBob25lJTIwd2hpdGV8ZW58MXx8fHwxNzc0Nzc4NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    images: [
      'https://images.unsplash.com/photo-1760173012724-02c0b8522ada?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh4aWFvbWklMjBzbWFydHBob25lJTIwd2hpdGV8ZW58MXx8fHwxNzc0Nzc4NzY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1606299420579-baacab12fede?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBwaG9uZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzc0Nzc4NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Xiaomi',
    inStock: true,
    bestDeal: true,
    storage: '256GB',
    ram: '12GB',
    color: 'Meadow Green',
    specs: {
      display: '6.67" CrystalRes AMOLED',
      processor: 'MediaTek Dimensity 9200+',
      camera: '50MP Leica Triple Camera',
      battery: '5000 mAh',
      os: 'MIUI 14',
    },
    description: 'Flagship performance with Leica cameras and 120W HyperCharge at an incredible price.',
  },
];

export const categories = [
  { id: 'iphone', name: 'iPhone', icon: '🍎' },
  { id: 'samsung', name: 'Samsung', icon: '📱' },
  { id: 'xiaomi', name: 'Xiaomi', icon: '⚡' },
  { id: 'google', name: 'Google', icon: '🔍' },
  { id: 'oneplus', name: 'OnePlus', icon: '🚀' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Verified Buyer',
    avatar: 'https://images.unsplash.com/photo-1556740714-a8395b3bf30f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwc2hvcHBpbmd8ZW58MXx8fHwxNzc0Nzc4NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    review: 'Best online shopping experience! Fast delivery and the phone was exactly as described. Highly recommend!',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Tech Enthusiast',
    avatar: 'https://images.unsplash.com/photo-1556740714-a8395b3bf30f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwc2hvcHBpbmd8ZW58MXx8fHwxNzc0Nzc4NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    review: 'Amazing prices and great customer service. Got my new Samsung Galaxy with a fantastic deal!',
  },
  {
    id: 3,
    name: 'Emma Davis',
    role: 'Long-time Customer',
    avatar: 'https://images.unsplash.com/photo-1556740714-a8395b3bf30f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGN1c3RvbWVyJTIwc2hvcHBpbmd8ZW58MXx8fHwxNzc0Nzc4NzY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    review: 'This is my third purchase from this store. Quality products and unbeatable prices every time!',
  },
];

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: '1',
    userName: 'John D.',
    rating: 5,
    comment: 'Absolutely love this phone! The camera quality is outstanding and the titanium design feels premium.',
    date: '2026-03-15',
    helpful: 45,
  },
  {
    id: 'r2',
    productId: '1',
    userName: 'Lisa M.',
    rating: 5,
    comment: 'Best iPhone yet! The A17 Pro chip is incredibly fast and battery life is excellent.',
    date: '2026-03-10',
    helpful: 32,
  },
  {
    id: 'r3',
    productId: '2',
    userName: 'David K.',
    rating: 5,
    comment: 'Galaxy AI features are game-changing. The S Pen integration is perfect for productivity.',
    date: '2026-03-20',
    helpful: 28,
  },
];
