export default function StructuredData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "بالم هيلز للتعمير",
    alternateName: "Palm Hills Developments",
    url: baseUrl,
    logo: `${baseUrl}/assets/images/logos/main-logo.svg`,
    description:
      "بالم هيلز للتعمير هي شركة رائدة في مجال التطوير العقاري في مصر، متخصصة في بناء مجتمعات سكنية وتجارية وسياحية متكاملة منذ عام 1997.",
    foundingDate: "1997",
    founder: [
      {
        "@type": "Person",
        name: "ياسين منصور",
      },
    ],
    sameAs: [
      "https://www.facebook.com/palmhillsdevelopments",
      "https://www.instagram.com/palmhillsdevelopments",
      "https://www.linkedin.com/company/palm-hills-developments",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
      addressRegion: "Giza",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "بالم هيلز للتعمير",
    url: baseUrl,
    description: "مجتمعات متكاملة ومستدامة",
    potentialAction: {
      "@type": "SearchAction",
      target: `${baseUrl}/?s={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const realEstateSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "بالم هيلز للتعمير",
    url: baseUrl,
    logo: `${baseUrl}/assets/images/logos/main-logo.svg`,
    description:
      "شركة رائدة في التطوير العقاري في غرب القاهرة وشرق القاهرة والساحل الشمالي والإسكندرية والعين السخنة",
    areaServed: [
      {
        "@type": "City",
        name: "غرب القاهرة",
      },
      {
        "@type": "City",
        name: "شرق القاهرة",
      },
      {
        "@type": "City",
        name: "الساحل الشمالي",
      },
      {
        "@type": "City",
        name: "الإسكندرية",
      },
      {
        "@type": "City",
        name: "البحر الأحمر",
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "من نحن",
        item: `${baseUrl}/#about-us`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "مشاريعنا",
        item: `${baseUrl}/#projects`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "العقارات",
        item: `${baseUrl}/#properties`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
