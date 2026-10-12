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
  title: {
    default: "Rishi | Portfolio",
    template: "%s | Rishi Portfolio",
  },
  description:
    "Portfolio of Rishikeshwaran B R — Data Analyst, Data Scientist, ML & AI Engineer specializing in computer vision, real-time analytics, and autonomous systems.",
  keywords: [
    "Rishikeshwaran B R",
    "Data Analyst",
    "Data Scientist",
    "Machine Learning Engineer",
    "AI Engineer",
    "Computer Vision",
    "YOLO11",
    "Python",
    "SQL",
    "Pandas",
    "IoT",
  ],
  authors: [{ name: "Rishikeshwaran B R" }],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rishikeshwaran.dev",
    title: "Rishi | Portfolio",
    description: "Data Analyst · Data Scientist · ML & AI Engineer Portfolio",
    siteName: "Rishi Portfolio",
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
