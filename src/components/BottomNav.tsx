"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CopySlash as Home, Menu as MenuIcon, ShoppingCart, Info, MessageSquare } from "lucide-react";
import { useCart } from "./CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Menu", href: "/menu", icon: MenuIcon },
    { label: "About", href: "/about", icon: Info },
    { label: "Contact", href: "/contact", icon: MessageSquare },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-dark-card/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 pb-safe z-40">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                isActive ? "text-primary" : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <item.icon
                size={24}
                className={`transition-transform duration-200 ${
                  isActive ? "scale-110" : ""
                }`}
              />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
        
        {/* Cart Button as part of Bottom Nav (distinct look) */}
        <button
          onClick={() => document.getElementById("cart-trigger")?.click()}
          className="relative flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-500 dark:text-gray-400"
        >
          <div className="relative">
            <ShoppingCart size={24} />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-dark-card"
                >
                  {totalItems}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <span className="text-[10px] font-medium">Cart</span>
        </button>
      </div>
    </div>
  );
}
