import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cow Harbor Car Wash | Northport, NY",
  description:
    "Northport's trusted car wash since 2005. Professional car wash services from Basic to Full Detail. Serving Northport, Huntington, and the North Shore of Long Island.",
  keywords: "car wash, Northport, Long Island, auto detailing, full detail, NY",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className + " antialiased"}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
