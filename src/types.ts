export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  partsCount?: number;
}

export interface Product {
  id: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  price?: string; // e.g. "$45" or "Contact for Price"
  description: string;
  benefit: string;
  image: string;
  inStock: boolean;
  partNumber: string;
  compatibleBrands: string[];
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  mapAddress: string;
  phone: string;
  whatsapp: string;
  email: string;
  googleMapEmbedUrl: string;
  directionsUrl: string;
  hours: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'products' | 'store' | 'team' | 'arrivals';
  image: string;
}
