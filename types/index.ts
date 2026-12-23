export interface ProductImage {
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductVideo {
  url: string;
  type: "upload" | "youtube";
  title?: string;
  poster?: string;
}

export interface ProductSpecs {
  dimensions?: string;
  material?: string;
  color?: string;
  weight?: string;
  style?: string;
  assembly?: string;
}

export interface OrderColorOption {
  label: string;
  swatch: string;
}

export interface ProductOrderOptions {
  showColors: boolean;
  colorLabel: string;
  colors: OrderColorOption[];
  showQuantity: boolean;
  unitLabel: string;
  wholesaleMinQty: number;
  wholesaleNote: string;
  showAddon: boolean;
  addonTitle: string;
  addonDescription: string;
}

export interface ProductOrderOverrides extends Partial<ProductOrderOptions> {
  useGlobalDefaults?: boolean;
}

export interface Product {
  id: string;
  originalId?: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice?: number | null;
  categoryId: string;
  categoryName: string;
  images: ProductImage[];
  videos?: ProductVideo[];
  specs: ProductSpecs;
  orderOptions?: ProductOrderOverrides;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  views: number;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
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

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  sections?: BlogSection[];
  coverImage: string;
  category?: string;
  tags?: string[];
  author?: string;
  readTime?: string;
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
  ctaText?: string;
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
  heroBannerUrl?: string;
  heroBannerAlt?: string;
  instagram: string;
  facebook: string;
  siteUrl?: string;
  mapsUrl?: string;
  mapsEmbedUrl?: string;
  mapsPlaceName?: string;
  marketplaces?: MarketplaceAccount[];
  socials?: SocialAccount[];
  defaultOrderOptions?: ProductOrderOptions;
}
