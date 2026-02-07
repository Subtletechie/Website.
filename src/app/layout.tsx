import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OrganizationJsonLd } from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://subtletech.io"),
  title: {
    default: "SubtleTech | Cloud Security Consulting & Education",
    template: "%s | SubtleTech",
  },
  description:
    "Helping organizations secure cloud and AI environments while empowering engineers to build cutting-edge security expertise. Cloud security consulting, mentorship, and training.",
  keywords: [
    "cloud security",
    "AI security",
    "cloud consulting",
    "security training",
    "mentorship",
    "Azure security",
    "AWS security",
    "GCP security",
    "RBAC",
    "IAM",
  ],
  authors: [{ name: "SubtleTech" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://subtletech.io",
    siteName: "SubtleTech",
    title: "SubtleTech | Cloud Security Consulting & Education",
    description:
      "Helping organizations secure cloud and AI environments while empowering engineers to build cutting-edge security expertise.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SubtleTech | Cloud Security Consulting & Education",
    description:
      "Helping organizations secure cloud and AI environments while empowering engineers to build cutting-edge security expertise.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300..800&family=Space+Grotesk:wght@400..700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <OrganizationJsonLd />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
