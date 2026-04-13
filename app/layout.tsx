import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rishikeshwaran B R - Full Stack Developer & AI/IoT Engineer",
  description:
    "Portfolio showcasing AI-powered drone systems, IoT solutions, and full-stack development projects. Specialized in machine learning, embedded systems, and innovative technology solutions.",
  keywords: [
    "portfolio",
    "developer",
    "full-stack",
    "IoT",
    "drone development",
    "machine learning",
    "JavaScript",
    "Java",
    "Python",
  ],
  authors: [{ name: "Rishikeshwaran B R" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourportfolio.com",
    title: "Developer Portfolio",
    description: "Full-Stack Developer Portfolio",
    siteName: "Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-white dark:bg-slate-950 text-slate-900 dark:text-white`}
      >
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
