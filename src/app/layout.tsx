import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { CustomCursor } from "@/components/layout/CustomCursor";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Global HR — Make HR Process Quick, Easy and Simple",
    template: "%s | Global HR",
  },
  description: siteConfig.description,
  keywords: [
    "Global HR",
    "HR software",
    "HR analytics",
    "performance management",
    "talent management",
    "HRIS",
    "SaaS HR platform",
  ],
  openGraph: {
    title: "Global HR — Make HR Process Quick, Easy and Simple",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "Global HR Software Dashboard",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem("globalhr-theme") || localStorage.getItem("globalhr-admin-theme");
    if (t !== "dark" && t !== "light") {
      t = "light";
    }
    var r = document.documentElement;
    if (t === "dark") r.classList.add("dark");
    else r.classList.remove("dark");
    r.dataset.theme = t;
    r.style.colorScheme = t;
  } catch (e) {
    document.documentElement.classList.remove("dark");
    document.documentElement.dataset.theme = "light";
    document.documentElement.style.colorScheme = "light";
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${openSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#F0F7FF] text-[#0C2340] transition-colors duration-300 dark:bg-[#050506] dark:text-white selection:bg-[#38BDF8]/30 selection:text-[#0C2340] dark:selection:bg-[#FFFFFF]/30 dark:selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#0284C7] focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white dark:focus:bg-[#FFFFFF] dark:focus:text-[#050506] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
