import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ThemeProvider } from "@/components/shared/theme-provider";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DevPortfolio.ui — Raka Pratama",
    template: "%s | DevPortfolio.ui",
  },
  description:
    "Portofolio pribadi Raka Pratama, frontend developer yang membangun antarmuka web modern dengan Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, dan Motion.",
  keywords: [
    "portofolio",
    "frontend developer",
    "Next.js 16",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Aceternity UI",
    "Motion",
  ],
  authors: [{ name: "Raka Pratama" }],
  openGraph: {
    title: "DevPortfolio.ui — Raka Pratama",
    description:
      "Portofolio frontend developer dengan desain dark mode modern, komponen shadcn/ui, dan efek visual ala Aceternity UI.",
    type: "website",
    locale: "id_ID",
    siteName: "DevPortfolio.ui",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevPortfolio.ui — Raka Pratama",
    description:
      "Portofolio frontend developer yang dibangun dengan Next.js 16 dan shadcn/ui.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b13",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
