"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, ShoppingCart } from "lucide-react";
import { menuItems, categories } from "@/lib/menuData";
import { useCart } from "@/components/CartContext";

// eslint-disable-next-line @typescript-eslint/no-unused-vars

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const { addItem, setIsOpen, totalItems, totalPrice } = useCart();

  const filtered = useMemo(() => {
    let items = menuItems;
    if (activeCategory !== "all") {
      items = items.filter((i) => i.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-transparent dark:from-dark-card dark:via-dark dark:to-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Menu
              </span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-md mx-auto">
              Explore our delicious range of bakery items, fast food, and
              refreshing beverages
            </p>
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-lg mx-auto mt-8"
          >
            <div className="relative">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="menu-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for items..."
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category tabs + items */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex overflow-x-auto snap-x hide-scrollbar gap-2 px-4 pb-4 -mx-4 md:px-0 md:mx-0 md:flex-wrap md:justify-center mb-6 md:mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex-shrink-0 snap-start px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat.key
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-white dark:bg-dark-card text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary"
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + search}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              visible: { transition: { staggerChildren: 0.04 } },
              hidden: {},
            }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.length === 0 ? (
              <motion.div
                variants={fadeUp}
                className="col-span-full text-center py-20 text-gray-400"
              >
                <p className="text-5xl mb-4">🔍</p>
                <p className="text-lg font-medium">No items found</p>
                <p className="text-sm">Try a different search or category</p>
              </motion.div>
            ) : (
              filtered.map((item) => (
                <motion.div
                  key={item.id}
                  variants={fadeUp}
                  layout
                  whileHover={{ y: -6 }}
                  className="group bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-shadow"
                >
                  {/* Image area */}
                  <div className="relative h-36 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-dark-surface dark:to-dark flex items-center justify-center">
                    {item.badge && (
                      <span className="absolute top-2 left-2 px-2.5 py-0.5 bg-primary text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                        {item.badge}
                      </span>
                    )}
                    {item.image.startsWith("/") || item.image.startsWith("http") ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                        {item.image}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-bold text-sm truncate">{item.name}</h3>
                    <p className="text-gray-400 text-xs mt-0.5 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-primary text-lg font-extrabold">
                        ₹{item.price}
                      </span>
                      <button
                        onClick={() => addItem(item)}
                        className="p-2.5 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-full transition-all"
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* Floating cart indicator */}
        {totalItems > 0 && (
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 px-6 py-3 bg-primary text-white font-bold rounded-full shadow-xl shadow-primary/30 flex items-center gap-2 hover:bg-primary-dark transition-colors"
          >
            <ShoppingCart size={20} />
            {totalItems} items — ₹{totalPrice} · View Cart
          </motion.button>
        )}
      </section>
    </div>
  );
}
