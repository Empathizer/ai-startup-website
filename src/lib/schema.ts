import { site } from "@/lib/site";

// Structured data (schema.org JSON-LD) shared by several pages. Google reads it to understand
// who the company is, how pages fit together (breadcrumbs) and what each article is.
// Everything here comes from src/lib/site.ts: change the details there, not here.

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

/** Short reference to the company, for "author", "provider" and similar fields. */
export const orgRef = { "@type": "Organization", "@id": orgId, name: site.name, url: site.url };

/** The company as an Organization and a local ProfessionalService (home page). */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: site.name,
    url: site.url,
    logo: { "@type": "ImageObject", url: `${site.url}${site.logo}` },
    image: `${site.url}${site.logo}`,
    description: site.description,
    email: site.email,
    telephone: site.phone.tel,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phone.tel,
      email: site.email,
    },
    sameAs: Object.values(site.socials).filter(Boolean),
  };
}

/** The website itself (home page). */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: site.url,
    publisher: { "@id": orgId },
    inLanguage: "en",
  };
}

/** Breadcrumb trail: the same steps a visitor sees above the page title. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
