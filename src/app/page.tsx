import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import {
  buildOrganizationJsonLd,
  buildProductJsonLd,
  getSeoContext,
  ORG_ID,
  serializeJsonLd,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { meta, ogLocale, alternateOgLocale } = await getSeoContext();

  return {
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      siteName: "Orbita",
      url: "/",
      title: meta.ogTitle,
      description: meta.description,
      locale: ogLocale,
      alternateLocale: alternateOgLocale,
      images: [
        {
          url: "/images/og.jpg",
          width: 1200,
          height: 630,
          alt: meta.ogImageAlt,
        },
      ],
    },
  };
}

export default async function HomePage() {
  const { locale, meta, messages } = await getSeoContext();
  const faqEntries = Object.values(messages?.FAQ?.items ?? {});

  const jsonLdGraph = [
    buildOrganizationJsonLd(),
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "Orbita",
      url: SITE_URL,
      inLanguage: locale,
      description: meta.description,
      publisher: {
        "@id": ORG_ID,
      },
    },
    buildProductJsonLd(meta.description),
    ...(faqEntries.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: locale,
            mainEntity: faqEntries.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdGraph) }}
      />
      <HomeClient />
    </>
  );
}
