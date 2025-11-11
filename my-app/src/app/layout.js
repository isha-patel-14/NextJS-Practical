import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Layout from "@/components/Layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "FoodExpress - Delicious Food Delivered",
  description: "Order delicious food from the best restaurants in town. Fast delivery and great prices!",
  keywords: ["food delivery", "restaurant", "order food online", "food express"],
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
