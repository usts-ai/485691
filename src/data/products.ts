export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
}

export const categories = [
  { id: 'all', label: 'Tout voir' },
  { id: 'mode', label: 'Mode' },
  { id: 'tech', label: 'Technologie' },
  { id: 'maison', label: 'Maison' },
  { id: 'beaute', label: 'Beauté' },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Montre Minimaliste Or',
    category: 'mode',
    price: 189,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    badge: 'Nouveau',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'Casque Audio Premium',
    category: 'tech',
    price: 299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    badge: 'Best-seller',
    rating: 4.9,
  },
  {
    id: 3,
    name: 'Lunettes de Soleil',
    category: 'mode',
    price: 129,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Baskets Running Pro',
    category: 'mode',
    price: 159,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    badge: '-20%',
    rating: 4.6,
  },
  {
    id: 5,
    name: 'Sac à Main Cuir',
    category: 'mode',
    price: 219,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    rating: 4.8,
  },
  {
    id: 6,
    name: 'Enceinte Connectée',
    category: 'tech',
    price: 89,
    originalPrice: 119,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    badge: 'Promo',
    rating: 4.5,
  },
  {
    id: 7,
    name: 'Lampe Design Scandinave',
    category: 'maison',
    price: 79,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    rating: 4.4,
  },
  {
    id: 8,
    name: 'Kit Soin Visage',
    category: 'beaute',
    price: 49,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80',
    badge: 'Tendance',
    rating: 4.7,
  },
];

export const heroImage =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80';

export const categoryImages = [
  {
    id: 'mode',
    label: 'Mode',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    count: 124,
  },
  {
    id: 'tech',
    label: 'Technologie',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80',
    count: 86,
  },
  {
    id: 'maison',
    label: 'Maison',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80',
    count: 67,
  },
  {
    id: 'beaute',
    label: 'Beauté',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    count: 93,
  },
];
