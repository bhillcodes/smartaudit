import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { AutoLoginProvider } from "@/components/AutoLoginProvider";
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
  title: "Smart Audit Theory",
  description: "A comprehensive platform for audit planning, execution, and close",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#fafbfc] text-[#1a1f2e] min-h-screen`}
      >
        <AutoLoginProvider>
          <Navigation />
          <main role="main">{children}</main>
        </AutoLoginProvider>
      </body>
    </html>
  );
}

