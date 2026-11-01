import React from "react";
import { MarketplacePlatform, SocialPlatform } from "@/types";

export interface MarketplaceMeta {
  id: MarketplacePlatform;
  name: string;
  brandColor: string;
  bgLight: string;
  borderColor: string;
  placeholder: string;
  domain: string;
}

export const MARKETPLACE_INFO: Record<MarketplacePlatform, MarketplaceMeta> = {
  shopee: {
    id: "shopee",
    name: "Shopee",
    brandColor: "#EE4D2D",
    bgLight: "rgba(238, 77, 45, 0.08)",
    borderColor: "rgba(238, 77, 45, 0.25)",
    placeholder: "https://shopee.co.id/namatoko",
    domain: "shopee.co.id",
  },
  tokopedia: {
    id: "tokopedia",
    name: "Tokopedia",
    brandColor: "#03AC0E",
    bgLight: "rgba(3, 172, 14, 0.08)",
    borderColor: "rgba(3, 172, 14, 0.25)",
    placeholder: "https://tokopedia.com/namatoko",
    domain: "tokopedia.com",
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok Shop",
    brandColor: "#000000",
    bgLight: "rgba(0, 0, 0, 0.06)",
    borderColor: "rgba(0, 0, 0, 0.2)",
    placeholder: "https://shop.tiktok.com/@namatoko",
    domain: "tiktok.com",
  },
  lazada: {
    id: "lazada",
    name: "Lazada",
    brandColor: "#0F146D",
    bgLight: "rgba(15, 20, 109, 0.08)",
    borderColor: "rgba(15, 20, 109, 0.25)",
    placeholder: "https://lazada.co.id/shop/namatoko",
    domain: "lazada.co.id",
  },
  blibli: {
    id: "blibli",
    name: "Blibli",
    brandColor: "#0095DC",
    bgLight: "rgba(0, 149, 220, 0.08)",
    borderColor: "rgba(0, 149, 220, 0.25)",
    placeholder: "https://blibli.com/merchant/namatoko",
    domain: "blibli.com",
  },
};

export interface SocialMeta {
  id: SocialPlatform;
  name: string;
  brandColor: string;
  bgLight: string;
  borderColor: string;
  placeholder: string;
  handlePrefix: string;
}

export const SOCIAL_INFO: Record<SocialPlatform, SocialMeta> = {
  instagram: {
    id: "instagram",
    name: "Instagram",
    brandColor: "#E4405F",
    bgLight: "rgba(228, 64, 95, 0.08)",
    borderColor: "rgba(228, 64, 95, 0.25)",
    placeholder: "https://instagram.com/namatoko",
    handlePrefix: "@",
  },
  facebook: {
    id: "facebook",
    name: "Facebook",
    brandColor: "#1877F2",
    bgLight: "rgba(24, 119, 242, 0.08)",
    borderColor: "rgba(24, 119, 242, 0.25)",
    placeholder: "https://facebook.com/namatoko",
    handlePrefix: "fb.com/",
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    brandColor: "#FF0000",
    bgLight: "rgba(255, 0, 0, 0.08)",
    borderColor: "rgba(255, 0, 0, 0.25)",
    placeholder: "https://youtube.com/@namachannel",
    handlePrefix: "@",
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok",
    brandColor: "#000000",
    bgLight: "rgba(0, 0, 0, 0.06)",
    borderColor: "rgba(0, 0, 0, 0.2)",
    placeholder: "https://tiktok.com/@namatoko",
    handlePrefix: "@",
  },
  pinterest: {
    id: "pinterest",
    name: "Pinterest",
    brandColor: "#E60023",
    bgLight: "rgba(230, 0, 35, 0.08)",
    borderColor: "rgba(230, 0, 35, 0.25)",
    placeholder: "https://pinterest.com/namatoko",
    handlePrefix: "pinterest.com/",
  },
};

export function MarketplaceIcon({
  platform,
  size = 20,
  className = "",
}: {
  platform: MarketplacePlatform;
  size?: number;
  className?: string;
}) {
  switch (platform) {
    case "shopee":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.5 7.5H16.2C16.05 5.2 14.25 3.5 12 3.5C9.75 3.5 7.95 5.2 7.8 7.5H4.5C3.67 7.5 3 8.17 3 9L4.4 19.5C4.5 20.35 5.2 21 6.05 21H17.95C18.8 21 19.5 20.35 19.6 19.5L21 9C21 8.17 20.33 7.5 19.5 7.5ZM12 5C13.4 5 14.55 6.1 14.7 7.5H9.3C9.45 6.1 10.6 5 12 5Z"
            fill="#EE4D2D"
          />
          <path
            d="M12.9 11.2C12.8 10.9 12.5 10.7 12 10.7C11.4 10.7 11 11 11 11.5C11 12.8 13.5 12.5 13.5 14.4C13.5 15.6 12.5 16.3 11.4 16.3C10.1 16.3 9.6 15.3 9.6 15.3L10.3 14.6C10.3 14.6 10.7 15.3 11.4 15.3C11.9 15.3 12.5 15 12.5 14.4C12.5 13.1 10 13.3 10 11.5C10 10.3 11 9.7 12 9.7C13 9.7 13.6 10.3 13.6 10.3L12.9 11.2Z"
            fill="white"
          />
        </svg>
      );

    case "tokopedia":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 7.5C4.5 6.4 5.4 5.5 6.5 5.5H17.5C18.6 5.5 19.5 6.4 19.5 7.5V18.5C19.5 19.6 18.6 20.5 17.5 20.5H6.5C5.4 20.5 4.5 19.6 4.5 18.5V7.5Z"
            fill="#03AC0E"
          />
          <path
            d="M8.5 5.5V4C8.5 2.9 9.4 2 10.5 2H13.5C14.6 2 15.5 2.9 15.5 4V5.5"
            stroke="#03AC0E"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="8.5" cy="11.5" r="3" fill="white" />
          <circle cx="8.5" cy="11.5" r="1.5" fill="#1A1A2E" />
          <circle cx="15.5" cy="11.5" r="3" fill="white" />
          <circle cx="15.5" cy="11.5" r="1.5" fill="#1A1A2E" />
          <path d="M11 14.5L12 16L13 14.5H11Z" fill="#F7931E" />
        </svg>
      );

    case "tiktok":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="6" fill="#000000" />
          <path
            d="M16.5 8.2C15.4 8.2 14.4 7.6 13.9 6.7V13.8C13.9 16.1 12 18 9.7 18C7.4 18 5.5 16.1 5.5 13.8C5.5 11.5 7.4 9.6 9.7 9.6C10.2 9.6 10.6 9.7 11 9.9V12.1C10.6 11.9 10.2 11.8 9.7 11.8C8.6 11.8 7.7 12.7 7.7 13.8C7.7 14.9 8.6 15.8 9.7 15.8C10.8 15.8 11.7 14.9 11.7 13.8V4.5H13.9C13.9 5.8 14.9 6.8 16.2 6.8H16.5V8.2Z"
            fill="white"
          />
          <circle cx="17" cy="17" r="2.5" fill="#FE2C55" />
          <path d="M16.2 15.5L17.8 17L16.2 18.5" stroke="white" strokeWidth="1" />
        </svg>
      );

    case "lazada":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
            fill="url(#lazada-gradient)"
          />
          <defs>
            <linearGradient id="lazada-gradient" x1="2" y1="3" x2="22" y2="21.35" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0F146D" />
              <stop offset="0.6" stopColor="#F83B4F" />
              <stop offset="1" stopColor="#FF6B35" />
            </linearGradient>
          </defs>
        </svg>
      );

    case "blibli":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="3" y="6" width="18" height="15" rx="3.5" fill="#0095DC" />
          <path
            d="M8.5 6V4.5C8.5 3.1 9.6 2 11 2H13C14.4 2 15.5 3.1 15.5 4.5V6"
            stroke="#0095DC"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="9" cy="13.5" r="1.8" fill="white" />
          <circle cx="15" cy="13.5" r="1.8" fill="white" />
        </svg>
      );

    default:
      return null;
  }
}

export function SocialIcon({
  platform,
  size = 20,
  className = "",
}: {
  platform: SocialPlatform;
  size?: number;
  className?: string;
}) {
  switch (platform) {
    case "instagram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="2" width="20" height="20" rx="5.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
        </svg>
      );

    case "facebook":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 2H15C12.7909 2 11 3.79086 11 6V9H8V13H11V22H15V13H18L19 9H15V6C15 5.44772 15.4477 5 16 5H18V2Z"
            fill="currentColor"
          />
        </svg>
      );

    case "youtube":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <polygon
            points="10,15.2 15.8,12 10,8.8"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tiktok":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.5 8.2C15.4 8.2 14.4 7.6 13.9 6.7V13.8C13.9 16.1 12 18 9.7 18C7.4 18 5.5 16.1 5.5 13.8C5.5 11.5 7.4 9.6 9.7 9.6C10.2 9.6 10.6 9.7 11 9.9V12.1C10.6 11.9 10.2 11.8 9.7 11.8C8.6 11.8 7.7 12.7 7.7 13.8C7.7 14.9 8.6 15.8 9.7 15.8C10.8 15.8 11.7 14.9 11.7 13.8V4.5H13.9C13.9 5.8 14.9 6.8 16.2 6.8H16.5V8.2Z"
            fill="currentColor"
          />
        </svg>
      );

    case "pinterest":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12C2 16.23 4.63 19.85 8.36 21.28C8.27 20.49 8.19 19.27 8.39 18.42C8.57 17.65 9.56 13.46 9.56 13.46C9.56 13.46 9.26 12.86 9.26 11.97C9.26 10.58 10.07 9.54 11.07 9.54C11.92 9.54 12.33 10.18 12.33 10.95C12.33 11.81 11.78 13.08 11.5 14.26C11.26 15.26 12 16.08 12.99 16.08C14.77 16.08 16.14 14.2 16.14 11.49C16.14 9.09 14.41 7.42 11.95 7.42C9.11 7.42 7.44 9.55 7.44 11.75C7.44 12.61 7.77 13.53 8.18 14.03C8.26 14.13 8.27 14.21 8.25 14.31C8.17 14.63 8 15.34 7.95 15.54C7.88 15.82 7.68 15.91 7.42 15.79C5.71 14.99 4.65 12.51 4.65 10.51C4.65 6.74 7.39 3.25 12.28 3.25C16.21 3.25 19.26 6.06 19.26 9.85C19.26 13.75 16.8 16.89 13.39 16.89C12.24 16.89 11.16 16.29 10.79 15.58L10.08 18.29C9.82 19.28 9.12 20.52 8.65 21.28C9.72 21.61 10.84 21.79 12 21.79C17.52 21.79 22 17.31 22 11.79C22 6.27 17.52 2 12 2Z"
            fill="currentColor"
          />
        </svg>
      );

    default:
      return null;
  }
}
