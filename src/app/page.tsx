"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/components/CartContext";
import { menuItems } from "@/lib/menuData";
import {
  UtensilsCrossed,
  Car,
  Package,
  Star,
  ArrowRight,
  ChevronRight,
  MapPin,
  ExternalLink,
} from "lucide-react";

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

// Service cards data
const services = [
  {
    icon: UtensilsCrossed,
    title: "Dine-in",
    desc: "Enjoy meals in our cozy restaurant",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Car,
    title: "Kerbside Pickup",
    desc: "Order ahead & we'll bring it to your car",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Package,
    title: "No-contact Delivery",
    desc: "Safe & fast delivery to your doorstep",
    gradient: "from-green-500 to-emerald-500",
  },
];

// Customer reviews
const reviews = [
  {
    name: "Priya S.",
    text: "Best bakery in Pocharam! Their butter croissants are absolutely addictive. 🥐",
    rating: 5,
    avatar: "👩",
  },
  {
    name: "Ravi K.",
    text: "Amazing chicken burgers and super fast delivery. My go-to place near Anurag University!",
    rating: 5,
    avatar: "👨",
  },
  {
    name: "Sneha M.",
    text: "The cold coffee and pastries here are unbeatable. Love the ambience too!",
    rating: 4,
    avatar: "👩‍🦱",
  },
  {
    name: "Arjun D.",
    text: "Great prices, tasty food. The shawarma is a must-try. Highly recommended! 🌯",
    rating: 5,
    avatar: "🧑",
  },
];

export default function HomePage() {
  const { addItem } = useCart();
  const featured = menuItems.filter((i) => i.badge).slice(0, 6);

  return (
    <div className="overflow-hidden">
      {/* ── Hero Section ── */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-dark dark:via-dark-card dark:to-dark-surface overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center lg:text-left"
          >


            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight"
            >
              Delicious{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Bakery
              </span>
              <br />& Fast Food in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-dark to-primary">
                Hyderabad
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-gray-600 dark:text-gray-400 text-lg mt-4 max-w-lg mx-auto lg:mx-0"
            >
              మోక్ష బేకర్స్ & ఫాస్ట్ ఫుడ్ — Fresh bakery, sizzling burgers,
              pizzas, and more. Made with love, served with a smile.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row flex-wrap gap-3 mt-8 justify-center lg:justify-start"
            >
              <Link
                href="/menu"
                className="w-full sm:w-auto justify-center px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-full shadow-lg shadow-primary/30 transition-all flex items-center gap-2"
              >
                View Menu <ArrowRight size={18} />
              </Link>
              <a
                href="https://www.zomato.com/hyderabad/moksha-bakers-fast-food-narapally/order"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center px-6 py-3.5 bg-[#E23744] hover:bg-[#c62f3b] text-white font-bold rounded-full shadow-lg shadow-[#E23744]/20 transition-all flex items-center gap-2"
              >
                🍽️ Zomato
              </a>
              <a
                href="https://www.swiggy.com/city/hyderabad/moksha-bakers-and-fast-food-uppal-rest1318508?is_retargeting=true&media_source=GooglePlaceOrder"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto justify-center px-6 py-3.5 bg-[#FC8019] hover:bg-[#e0710f] text-white font-bold rounded-full shadow-lg shadow-[#FC8019]/20 transition-all flex items-center gap-2"
              >
                🛵 Swiggy
              </a>
            </motion.div>
          </motion.div>

          {/* Right — hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative hidden lg:block"
          >
            <div className="relative w-[420px] h-[420px] mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl" />
              <div className="relative bg-gradient-to-br from-primary to-primary-dark rounded-full w-full h-full flex items-center justify-center shadow-2xl">
                <span className="text-[160px]">🧁</span>
              </div>
              {/* Floating food emojis */}
              {["🍔", "🍕", "☕", "🥐"].map((emoji, i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2 + i * 0.5,
                    ease: "easeInOut",
                  }}
                  className={`absolute text-4xl ${
                    i === 0
                      ? "top-4 right-4"
                      : i === 1
                      ? "bottom-4 right-8"
                      : i === 2
                      ? "top-8 left-0"
                      : "bottom-8 left-4"
                  }`}
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Services Section ── */}
      <section className="py-20 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-extrabold"
            >
              How We Serve You
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto"
            >
              Multiple ways to enjoy our food — pick what suits you best!
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group p-8 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-100 dark:border-gray-800 overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-4`}
                >
                  <s.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Order Online Section ── */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-red-50 to-amber-50 dark:from-dark dark:via-dark-card dark:to-dark-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-extrabold"
            >
              Order Online 🛵
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto"
            >
              Get your favourite meals delivered to your doorstep through our partners
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto"
          >
            {/* Zomato Card */}
            <motion.a
              href="https://www.zomato.com/hyderabad/moksha-bakers-fast-food-narapally/order"
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              custom={0}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-8 rounded-2xl bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-2xl transition-shadow cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#E23744]/10 to-[#E23744]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-[#E23744] flex items-center justify-center mb-5 shadow-lg shadow-[#E23744]/20">
                  <span className="text-3xl">🍽️</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Zomato</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                  Order from Zomato for fast delivery and exclusive offers
                </p>
                <span className="inline-flex items-center gap-1 text-[#E23744] font-semibold text-sm group-hover:gap-2 transition-all">
                  Order Now <ExternalLink size={16} />
                </span>
              </div>
            </motion.a>

            {/* Swiggy Card */}
            <motion.a
              href="https://www.swiggy.com/city/hyderabad/moksha-bakers-and-fast-food-uppal-rest1318508?is_retargeting=true&media_source=GooglePlaceOrder"
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              custom={1}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-8 rounded-2xl bg-white dark:bg-dark-card border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-2xl transition-shadow cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FC8019]/10 to-[#FC8019]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-[#FC8019] flex items-center justify-center mb-5 shadow-lg shadow-[#FC8019]/20">
                  <span className="text-3xl">🛵</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Swiggy</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                  Order via Swiggy for quick delivery and great deals
                </p>
                <span className="inline-flex items-center gap-1 text-[#FC8019] font-semibold text-sm group-hover:gap-2 transition-all">
                  Order Now <ExternalLink size={16} />
                </span>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Items Section ── */}
      <section className="py-20 bg-gray-50 dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
          >
            <div>
              <motion.h2
                variants={fadeUp}
                custom={0}
                className="text-3xl md:text-4xl font-extrabold"
              >
                Our Bestsellers 🔥
              </motion.h2>
              <motion.p
                variants={fadeUp}
                custom={1}
                className="text-gray-500 dark:text-gray-400 mt-2"
              >
                Most loved picks by our customers
              </motion.p>
            </div>
            <motion.div variants={fadeUp} custom={2}>
              <Link
                href="/menu"
                className="inline-flex items-center gap-1 text-primary font-semibold hover:underline mt-4 md:mt-0"
              >
                See full menu <ChevronRight size={18} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featured.map((item, i) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                className="group relative bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-shadow"
              >
                {item.badge && (
                  <span className="absolute top-3 left-3 z-10 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                    {item.badge}
                  </span>
                )}
                <div className="h-44 bg-gradient-to-br from-orange-100 to-amber-50 dark:from-dark-surface dark:to-dark flex items-center justify-center overflow-hidden">
                  {item.image.startsWith("/") || item.image.startsWith("http") ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
                      {item.image}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-primary text-xl font-extrabold">
                      ₹{item.price}
                    </span>
                    <button
                      onClick={() => addItem(item)}
                      className="px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-full transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Reviews Section ── */}
      <section className="py-20 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-extrabold"
            >
              What Our Customers Say
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="text-gray-500 dark:text-gray-400 mt-2"
            >
              Real reviews from our happy customers
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {reviews.map((r, i) => (
              <motion.div
                key={r.name}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-gray-50 dark:bg-dark-surface border border-gray-100 dark:border-gray-800"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{r.avatar}</span>
                  <div>
                    <p className="font-bold text-sm">{r.name}</p>
                    <div className="flex">
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <Star
                          key={j}
                          size={14}
                          className="text-yellow-500 fill-yellow-500"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  &ldquo;{r.text}&rdquo;
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Location Section ── */}
      <section className="py-20 bg-gray-50 dark:bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-4xl font-extrabold"
            >
              Find Us Here
            </motion.h2>
            <motion.div
              variants={fadeUp}
              custom={1}
              className="flex items-center justify-center gap-2 text-gray-500 dark:text-gray-400 mt-2"
            >
              <MapPin size={18} className="text-primary" />
              <span className="text-sm">
                Anurag University Road, Venkatapur Rd, Pocharam, Jodimetla,
                Hyderabad, Telangana 500088
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700"
          >
            <iframe
              src="https://maps.google.com/maps?q=Moksha+Bakers+%26+Fast+food+Pocharam+Hyderabad&z=17&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Moksha Bakers & Fast Food Location"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
