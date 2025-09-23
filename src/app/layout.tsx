import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/auth-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KalaConnect AI - Empowering Indian Artisans",
  description: "AI-powered platform for Indian artisans to showcase their crafts, generate marketing content, and connect with buyers worldwide.",
  keywords: ["KalaConnect AI", "Indian artisans", "handmade crafts", "AI marketing", "artisan platform"],
  authors: [{ name: "KalaConnect AI Team" }],
  openGraph: {
    title: "KalaConnect AI",
    description: "Empowering Indian artisans with AI-powered tools for digital growth",
    url: "https://kalaconnect.ai",
    siteName: "KalaConnect AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KalaConnect AI",
    description: "Empowering Indian artisans with AI-powered tools for digital growth",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
