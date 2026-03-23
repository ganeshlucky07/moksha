"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🧁</span>
              <div>
                <h3 className="text-lg font-bold text-white">Moksha Bakers</h3>
                <p className="text-xs text-gray-400">& Fast Food</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Delicious bakery items and fast food made with love, served fresh
              every day in Hyderabad.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              మోక్ష బేకర్స్ & ఫాస్ట్ ఫుడ్
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span>
                  Anurag University Road, Venkatapur Rd, Pocharam, Jodimetla,
                  Hyderabad, Telangana 500088
                </span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone size={16} className="text-primary shrink-0" />
                <span>+91 7675056600</span>
              </li>

            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4">Opening Hours</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm">
                <Clock size={16} className="text-primary shrink-0" />
                <span>Morning – 12:00 AM</span>
              </li>
              <li className="text-sm text-gray-400">Open all 7 days</li>
            </ul>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="https://wa.me/917675056600"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded-full transition-colors w-fit"
              >
                💬 WhatsApp Us
              </a>
              <div className="flex gap-2">
                <a
                  href="https://www.zomato.com/hyderabad/moksha-bakers-fast-food-narapally/order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E23744] hover:bg-[#c62f3b] text-white text-sm rounded-full transition-colors"
                >
                  🍽️ Zomato
                </a>
                <a
                  href="https://www.swiggy.com/city/hyderabad/moksha-bakers-and-fast-food-uppal-rest1318508?is_retargeting=true&media_source=GooglePlaceOrder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FC8019] hover:bg-[#e0710f] text-white text-sm rounded-full transition-colors"
                >
                  🛵 Swiggy
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Moksha Bakers & Fast Food. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
