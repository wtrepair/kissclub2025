import React from "react";
import Head from "next/head";

interface SEOMetadataProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
  canonical?: string;
}

const SEOMetadata: React.FC<SEOMetadataProps> = ({
  title,
  description,
  keywords,
  ogImage = "/images/kisstech-og-image.jpg",
  ogUrl,
  canonical,
}) => {
  // If title is 'Kisstech', use it directly, otherwise append '| Kisstech' or use default
  const siteTitle =
    title === "Kisstech"
      ? "Kisstech"
      : title
        ? `${title} | Kisstech`
        : "Kisstech - Innovative Technology Solutions";

  return (
    <Head>
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      {ogUrl && <meta property="og:url" content={ogUrl} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}
    </Head>
  );
};

export default SEOMetadata;
