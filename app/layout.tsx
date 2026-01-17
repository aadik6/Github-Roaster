import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "GitHub Roaster - Get Roasted by AI",
  description: "Enter any GitHub username and let our AI analyze their profile to deliver a brutally honest roast. No mercy, just facts and fire.",
  keywords: ["GitHub", "AI", "Roast", "Developer", "Fun"],
  authors: [
    { name: "Aadarsh Kushwaha", url: "https://aadarshkushwaha.com.np" },
  ],
  openGraph: {
    title: "GitHub Roaster - Get Roasted by AI",
    description: "Get your GitHub profile roasted by AI",
    type: "website",
    siteName: "GitHub Roaster",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitHub Roaster",
    description: "Get your GitHub profile roasted by AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
