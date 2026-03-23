import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { CartProvider } from "@/components/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";
import WhatsAppButton from "@/components/WhatsAppButton";
import BottomNav from "@/components/BottomNav";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Moksha Bakers & Fast Food | Delicious Bakery & Fast Food in Hyderabad",
  description:
    "Moksha Bakers & Fast Food (మోక్ష బేకర్స్ & ఫాస్ట్ ఫుడ్) — Fresh bakery items, burgers, pizzas, and beverages near Anurag University, Hyderabad. Dine-in, takeaway & delivery.",
  keywords: [
    "Moksha Bakers",
    "Fast Food Hyderabad",
    "Bakery Pocharam",
    "Anurag University food",
    "Restaurant Jodimetla",
  ],
  openGraph: {
    title: "Moksha Bakers & Fast Food",
    description: "Delicious Bakery & Fast Food in Hyderabad",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <body className="min-h-screen flex flex-col antialiased font-[Outfit,sans-serif] pb-16 md:pb-0">
        <ThemeProvider>
          <CartProvider>
            <Navbar />
            <Cart />
            <main className="flex-1 pt-16 md:pt-20">{children}</main>
            <Footer />
            <BottomNav />
            <WhatsAppButton />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
