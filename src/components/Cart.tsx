"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "./CartContext";

export default function Cart() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice, clearCart } =
    useCart();

  const handleWhatsAppOrder = () => {
    const itemsList = items
      .map((i) => `• ${i.name} x${i.quantity} — ₹${i.price * i.quantity}`)
      .join("\n");
    const message = `Hi! I'd like to place an order:\n\n${itemsList}\n\nTotal: ₹${totalPrice}\n\nPlease confirm!`;
    window.open(
      `https://wa.me/917675056600?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-dark-card z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <ShoppingBag className="text-primary" size={22} />
                <h2 className="text-lg font-bold">Your Cart</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
                  <ShoppingBag size={64} className="mb-4 opacity-30" />
                  <p className="text-lg font-medium">Cart is empty</p>
                  <p className="text-sm">Add some delicious items!</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-dark-surface"
                  >
                    {item.image.startsWith("/") || item.image.startsWith("http") ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    ) : (
                      <span className="text-3xl">{item.image}</span>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.name}</p>
                      <p className="text-primary font-bold text-sm">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-primary hover:text-white transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-primary hover:text-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 rounded-full text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Total</span>
                  <span className="text-2xl font-bold text-primary">₹{totalPrice}</span>
                </div>
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <span>🟢</span> Order via WhatsApp
                </button>
                <div className="flex gap-2">
                  <a
                    href="https://www.zomato.com/hyderabad/moksha-bakers-fast-food-narapally/order"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-[#E23744] hover:bg-[#c62f3b] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
                  >
                    🍽️ Zomato
                  </a>
                  <a
                    href="https://www.swiggy.com/city/hyderabad/moksha-bakers-and-fast-food-uppal-rest1318508?is_retargeting=true&media_source=GooglePlaceOrder"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-[#FC8019] hover:bg-[#e0710f] text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
                  >
                    🛵 Swiggy
                  </a>
                </div>
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-sm text-red-400 hover:text-red-500 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
