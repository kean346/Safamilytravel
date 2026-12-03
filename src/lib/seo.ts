import { site } from "@/data/site";

export const siteOrigin = new URL(process.env.SITE_URL || site.url);
export const homeUrl = new URL("/", siteOrigin).href;
export const indexable = process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export const homeTitle = "South Africa Family Safaris & Holidays | SA Family Travel";
export const homeDescription = "Plan a tailor-made South African family holiday. Explore self-drive and fly-in safaris, guided tours, Cape Town and the Garden Route with SA Family Travel.";

export const socialImage = {
  url: "/images/social/sa-family-travel.jpg",
  width: 1200,
  height: 630,
  alt: "SA Family Travel elephant emblem beside a photograph of elephants at sunset",
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": new URL("#website", homeUrl).href,
      name: site.name,
      url: homeUrl,
      inLanguage: "en-ZA",
    },
    {
      "@type": "TravelAgency",
      "@id": new URL("#travel-agency", homeUrl).href,
      name: site.name,
      url: homeUrl,
      description: homeDescription,
      logo: new URL("/icon.png", homeUrl).href,
      image: new URL(socialImage.url, homeUrl).href,
      telephone: site.phone[0],
      address: { "@type": "PostalAddress", addressLocality: "Pretoria", addressCountry: "ZA" },
      areaServed: { "@type": "Country", name: "South Africa" },
      sameAs: [site.instagram],
    },
  ],
};
