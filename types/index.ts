export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice?: number;
  categoryId: string;
  categoryName: string;
  images: ProductImage[];
  specs: ProductSpecs;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  views: number;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductSpecs {
  dimensions?: string;
  material?: string;
  color?: string;
  weight?: string;
  style?: string;
  assembly?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  productCount: number;
  isActive: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  isPublished: boolean;
  publishedAt: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  linkUrl: string;
  isActive: boolean;
  sortOrder: number;
}

export type MarketplacePlatform = "shopee" | "tokopedia" | "tiktok" | "lazada" | "blibli";

export interface MarketplaceAccount {
  id: MarketplacePlatform;
  name: string;
  url: string;
  isActive: boolean;
}

export type SocialPlatform = "instagram" | "facebook" | "youtube" | "tiktok" | "pinterest";

export interface SocialAccount {
  id: SocialPlatform;
  name: string;
  url: string;
  isActive: boolean;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  waNumber: string;
  waTemplate: string;
  address: string;
  email: string;
  phone: string;
  logoUrl: string;
  instagram: string;
  facebook: string;
  siteUrl?: string;
  marketplaces?: MarketplaceAccount[];
  socials?: SocialAccount[];
}