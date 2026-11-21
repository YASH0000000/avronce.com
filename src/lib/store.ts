import storeDb from '@/data/store-db.json';

export interface LittleboxVariant {
  id: string;
  title: string;
  sku: string;
  price: number;
  compareAtPrice: number;
  available: boolean;
  option1?: string | null;
  option2?: string | null;
}

export interface LittleboxProduct {
  id: string;
  title: string;
  handle: string;
  slug: string;
  description: string;
  productType: string;
  category: string;
  collectionHandle: string;
  type: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  images: string[];
  available: boolean;
  options: { name: string; values: string[] }[];
  variants: LittleboxVariant[];
  tags: string[];
  rating: string;
  reviewsCount: number;
  isFeatured: boolean;
  isBestseller: boolean;
  isNew: boolean;
  createdAt: string;
  publishedAt?: string;
  stock?: number;
  status?: string;
}

export type AvronceProduct = LittleboxProduct;

export interface LittleboxCollection {
  id: number | string;
  title: string;
  handle: string;
  type: string;
  productsCount: number;
  image: string;
  description: string;
}

export interface LittleboxMood {
  id: string;
  name: string;
  handle: string;
  color: string;
  image: string;
  productsCount: number;
}

export interface LittleboxBrand {
  name: string;
  tagline: string;
  logo?: string;
  announcements: string[];
  contact?: {
    email: string;
    phone: string;
    address: string;
  };
  social: {
    instagram: string;
    facebook: string;
  };
}

const data = storeDb as unknown as {
  brand: LittleboxBrand;
  cms: {
    announcements: string[];
    heroSlides: any[];
  };
  featuredCollections: LittleboxCollection[];
  moodCollections: LittleboxMood[];
  products: LittleboxProduct[];
};

function getActiveData() {
  if (typeof globalThis !== 'undefined' && (globalThis as any).__avronce_db_cache__) {
    return (globalThis as any).__avronce_db_cache__ as typeof data;
  }
  return data;
}

export function getBrand(): LittleboxBrand {
  return (getActiveData().brand as any) || data.brand;
}

export function getCms() {
  return getActiveData().cms || data.cms;
}

export function getCollections(): LittleboxCollection[] {
  return (getActiveData().featuredCollections as any) || data.featuredCollections;
}

export function getMoods(): LittleboxMood[] {
  return (getActiveData().moodCollections as any) || data.moodCollections;
}

export function getAllProducts(): LittleboxProduct[] {
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  return products.filter((p) => p.status !== 'archived');
}

export function getProductBySlug(slug: string): LittleboxProduct | null {
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  const p = products.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase() || item.handle.toLowerCase() === slug.toLowerCase() || item.id === slug
  );
  return p || null;
}

export function getProductsByCategory(category: string, limit?: number): LittleboxProduct[] {
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  const filtered = products
    .filter((p) => p.status !== 'archived')
    .filter(
      (p) =>
        p.category.toLowerCase().includes(category.toLowerCase()) ||
        p.collectionHandle.toLowerCase() === category.toLowerCase() ||
        p.productType.toLowerCase().includes(category.toLowerCase()) ||
        p.type.toLowerCase().includes(category.toLowerCase())
    );
  return limit ? filtered.slice(0, limit) : filtered;
}

export function getProductsByMood(moodId: string, limit?: number): LittleboxProduct[] {
  const mood = moodId.toLowerCase();
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  let filtered: LittleboxProduct[] = [];

  if (mood === 'edgy') {
    filtered = products.filter(
      (p) => p.category === 'Boots' || p.category === 'Bottoms' || p.tags?.some((t) => t.toLowerCase().includes('edgy') || t.toLowerCase().includes('club'))
    );
  } else if (mood === 'cute') {
    filtered = products.filter(
      (p) => p.category === 'Dresses' || p.category === 'Tops' || p.tags?.some((t) => t.toLowerCase().includes('pink') || t.toLowerCase().includes('lace'))
    );
  } else if (mood === 'kpop') {
    filtered = products.filter(
      (p) => p.category === 'Coords' || p.category === 'Tops' || p.category === 'Boots'
    );
  } else if (mood === 'sexy') {
    filtered = products.filter(
      (p) => p.category === 'Dresses' || p.category === 'Heels & Platforms'
    );
  } else if (mood === 'cozy') {
    filtered = products.filter(
      (p) => p.category === 'Bottoms' || p.category === 'Tops' || p.category === 'Flats & Mary Janes'
    );
  } else {
    filtered = products.slice(0, 8);
  }

  if (filtered.length < 4 && products.length >= 4) {
    filtered = products.slice(0, 6);
  }

  return limit ? filtered.slice(0, limit) : filtered;
}

export function getBestsellers(limit = 8): LittleboxProduct[] {
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  return products.filter((p) => p.isBestseller).slice(0, limit);
}

export function getFeaturedProducts(limit = 8): LittleboxProduct[] {
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  return products.filter((p) => p.isFeatured).slice(0, limit);
}

export function getFootwear(limit = 8): LittleboxProduct[] {
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  return products.filter((p) => p.type === 'Footwear').slice(0, limit);
}

export function getDresses(limit = 8): LittleboxProduct[] {
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  return products.filter((p) => p.category === 'Dresses').slice(0, limit);
}

export function searchProducts(query: string): LittleboxProduct[] {
  const q = query.toLowerCase().trim();
  const products = (getActiveData().products || []) as unknown as LittleboxProduct[];
  if (!q) return products;
  return products.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.productType.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q))
  );
}
