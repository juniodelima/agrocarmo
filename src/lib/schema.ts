import { SITE, SERVICOS, FAQ_GERAL } from "../data/site";

const U = SITE.url;
export const BIZ_ID = `${U}/#negocio`;

export function businessSchema() {
  return {
    "@type": ["PetStore", "LocalBusiness"],
    "@id": BIZ_ID,
    name: SITE.nomeCompleto,
    alternateName: ["AgroCarmo", "Agro Carmo", "Agro Carmo Agropecuária e Petshop"],
    description:
      "Pet shop e agropecuária em Ceilândia Norte, Brasília-DF. Banho e tosa, aquarismo, rações e produtos para cães, gatos, peixes, papagaios, pássaros e animais de criação.",
    url: `${U}/`,
    telephone: SITE.telefoneSchema,
    ...(SITE.email ? { email: SITE.email } : {}),
    image: [`${U}/og-image.jpg`, `${U}/images/fachada-agrocarmo-ceilandia-norte.webp`],
    logo: `${U}/logo-agrocarmo.png`,
    priceRange: "$$",
    currenciesAccepted: "BRL",
    paymentAccepted: "Pix, Dinheiro, Cartão de débito, Cartão de crédito",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.endereco.linha1,
      addressLocality: `${SITE.endereco.bairro}, ${SITE.endereco.cidade}`,
      addressRegion: SITE.endereco.uf,
      postalCode: SITE.endereco.cep,
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsLink,
    openingHoursSpecification: SITE.horarios.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schema,
      opens: h.abre,
      closes: h.fecha,
    })),
    areaServed: SITE.areaAtendida.map((name) => ({ "@type": "Place", name: `${name}, Brasília - DF` })),
    sameAs: [`https://www.instagram.com/${SITE.instagram}/`, SITE.mapsLink],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços e produtos AgroCarmo",
      itemListElement: SERVICOS.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${s.titulo} em Ceilândia`,
          description: s.curto,
          url: `${U}${s.href}`,
          provider: { "@id": BIZ_ID },
          areaServed: { "@type": "City", name: "Ceilândia, Brasília - DF" },
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${U}/#site`,
    url: `${U}/`,
    name: "AgroCarmo",
    inLanguage: "pt-BR",
    publisher: { "@id": BIZ_ID },
  };
}

export function faqSchema(items: { p: string; r: string }[] = FAQ_GERAL) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.p,
      acceptedAnswer: { "@type": "Answer", text: f.r },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${U}${it.href}`,
    })),
  };
}

export function serviceSchema(s: { name: string; description: string; href: string; serviceType: string }) {
  return {
    "@type": "Service",
    "@id": `${U}${s.href}#servico`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: `${U}${s.href}`,
    provider: { "@id": BIZ_ID },
    areaServed: SITE.areaAtendida.map((name) => ({ "@type": "Place", name: `${name}, Brasília - DF` })),
  };
}
