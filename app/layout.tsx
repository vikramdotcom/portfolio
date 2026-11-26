import type { Metadata, Viewport } from "next"
import "./globals.css"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"
import { MobileCta } from "@/components/layout/mobile-cta"
import { AnalyticsListener } from "@/components/layout/analytics-listener"
import { ChatLauncher } from "@/components/chat/chat-launcher"
import { ThemeProvider } from "@/components/layout/theme-provider"
import { site } from "@/content/site"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { PersonStructuredData, WebsiteStructuredData } from "@/components/seo/structured-data"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"], // Choose weights you need
  style: ["normal", "italic"], // Optional styles
  display: "swap",
})

/** Browser UI color (address bar on mobile) for each theme. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#18181b" },
  ],
}

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.description} View my portfolio, projects, and experience in web development.`,
  keywords: [
    "Vikram Singh",
    "Full-Stack Developer",
    "Frontend Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "AI Developer",
    "Agentic AI",
    "Web Developer",
    "Portfolio",
    "Software Engineer",
    "JavaScript Developer",
    "Node.js Developer",
    "Hire Developer",
    "Remote Developer",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} | ${site.role}`,
    description: site.description,
    // Image: app/opengraph-image.tsx (generated share card)
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description: site.description,
    creator: site.twitterHandle,
    // Image: app/twitter-image.tsx
  },
  icons: {
    icon: "/images/po.jpg",
    shortcut: "/images/po.jpg",
    apple: "/images/po.jpg",
  },
  metadataBase: new URL(site.url),
  // Set GOOGLE_SITE_VERIFICATION in the environment (Search Console → HTML tag method).
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
  alternates: {
    canonical: "/",
  },
  category: "Portfolio",
  classification: "Personal Portfolio Website",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // next-themes sets the theme class on <html> before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Without JavaScript, scroll-reveal content must still be visible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;translate:none!important}`}</style>
        </noscript>
        <PersonStructuredData />
        <WebsiteStructuredData />
      </head>
      <body className={poppins.className}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <MobileCta />
          <ChatLauncher />
        </ThemeProvider>
        <Analytics />
        <AnalyticsListener />
      </body>
    </html>
  )
}
