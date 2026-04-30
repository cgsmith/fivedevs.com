import {
  ADDRESS,
  ORG_LEGAL_NAME,
  PERSON_EMAIL,
  PERSON_NAME,
  SITE_NAME,
  SITE_URL,
  SOCIAL,
} from "./site";

const orgRef = {
  "@type": "Organization",
  name: ORG_LEGAL_NAME,
  url: SITE_URL,
};

const personRef = {
  "@type": "Person",
  name: PERSON_NAME,
  url: `${SITE_URL}/about`,
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}#organization`,
    name: ORG_LEGAL_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/og-image.png`,
    description:
      "Senior PHP help for the unglamorous, mission-critical glue between your store, your warehouse, and your books. Fifteen years of e-commerce and 3PL/logistics integration work.",
    founder: {
      ...personRef,
      jobTitle: "Senior PHP Developer",
    },
    address: {
      "@type": "PostalAddress",
      ...ADDRESS,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: PERSON_EMAIL,
      contactType: "customer service",
      availableLanguage: ["English", "German"],
    },
    sameAs: [SOCIAL.linkedin, SOCIAL.github, SOCIAL.twitter],
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/about#person`,
    name: PERSON_NAME,
    jobTitle: "Senior PHP Developer",
    worksFor: orgRef,
    url: `${SITE_URL}/about`,
    email: PERSON_EMAIL,
    sameAs: [SOCIAL.linkedin, SOCIAL.github, SOCIAL.twitter],
    knowsAbout: [
      "PHP",
      "Laravel",
      "Symfony",
      "E-commerce",
      "Third-party logistics (3PL)",
      "Order management systems",
      "EDI integrations",
      "Shipping and fulfillment integrations",
      "Inventory synchronization",
      "Magento",
      "MySQL",
      "PostgreSQL",
    ],
    knowsLanguage: ["English", "German"],
    address: {
      "@type": "PostalAddress",
      addressLocality: ADDRESS.addressLocality,
      addressRegion: ADDRESS.addressRegion,
      addressCountry: ADDRESS.addressCountry,
    },
  };
}

type ServiceInput = {
  name: string;
  description: string;
  url: string;
  /** Total / starting price in USD. Omit for "custom quote" services. */
  price?: number;
  /** "OneTime" | "Subscription" */
  priceType?: "OneTime" | "Subscription";
};

export function serviceSchema(s: ServiceInput) {
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: s.url,
    availability: "https://schema.org/InStock",
  };
  if (s.price !== undefined) {
    offer.price = s.price.toString();
    offer.priceCurrency = "USD";
    if (s.priceType === "Subscription") {
      offer.priceSpecification = {
        "@type": "UnitPriceSpecification",
        price: s.price,
        priceCurrency: "USD",
        unitText: "MONTH",
      };
    }
  }
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    provider: orgRef,
    serviceType: "Software development",
    areaServed: { "@type": "Country", name: "United States" },
    url: s.url,
    offers: offer,
  };
}

type ArticleInput = {
  title: string;
  description: string;
  slug: string;
  date: string;
  basePath: "blog" | "work";
};

export function articleSchema(a: ArticleInput) {
  const url = `${SITE_URL}/${a.basePath}/${a.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    author: personRef,
    publisher: {
      ...orgRef,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/og-image.png`,
      },
    },
    datePublished: a.date,
    dateModified: a.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
