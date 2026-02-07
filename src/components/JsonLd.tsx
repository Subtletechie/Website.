export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SubtleTech",
    url: "https://subtletech.io",
    description:
      "Cloud security consulting and education. Helping organizations secure cloud and AI environments while empowering engineers to build security expertise.",
    sameAs: [
      "https://linkedin.com",
      "https://twitter.com",
      "https://github.com",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@subtletech.io",
      contactType: "customer service",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "SubtleTech",
    jobTitle: "Cloud Security Engineer & Consultant",
    url: "https://subtletech.io",
    knowsAbout: [
      "Cloud Security",
      "AI Security",
      "Azure",
      "AWS",
      "GCP",
      "RBAC",
      "IAM",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

interface BlogPostJsonLdProps {
  title: string;
  description: string;
  date: string;
  url: string;
  tags: string[];
}

export function BlogPostJsonLd({
  title,
  description,
  date,
  url,
  tags,
}: BlogPostJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description,
    datePublished: date,
    url: url,
    author: {
      "@type": "Person",
      name: "SubtleTech",
    },
    keywords: tags.join(", "),
    publisher: {
      "@type": "Organization",
      name: "SubtleTech",
      url: "https://subtletech.io",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
